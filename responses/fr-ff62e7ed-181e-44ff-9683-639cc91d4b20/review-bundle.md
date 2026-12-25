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
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-b740989b-154d-4f4b-aef6-7ffb31326279

- inputSha256: `a4aa99fe0dc554a2a67b2a607f3a3c6c40344bf1babfb7e1e5e4e3fc09829a6d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0f07f6c1861030e82e10e41e (context), labour-act-1971/p-abb8772fdeca0eb1eabd55b5 (cited), labour-act-1971/p-7b7b4e6eb61a3da721b2ce49 (context), labour-act-1971/p-0e1bab590e7724cb8fa67aa9 (context), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (cited), labour-act-1971/p-5d0a561bb84f5e46f9d4566b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b740989b-154d-4f4b-aef6-7ffb31326279","kind":"prohibition","title":"Intermediaries may not promote child performances for which no individual derogation is requested (Labour Act art. 7.11)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-abb8772fdeca0eb1eabd55b5","quote":"Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-1c1aa5f9cdfd7bbb7db4ce61","quote":"Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :\n1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :\na) toneel, opera, operette, ballet of circus;\nb) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;\n1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;\n1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;\n1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-abb8772fdeca0eb1eabd55b5","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Anyone acting as intermediary or broker, whether or not for payment.","evidenceIds":["e1"]},"action":{"text":"Must not make proposals, perform legal acts or advertise in order to promote or help bring about art. 7.2 activities for which no individual derogation is requested.","evidenceIds":["e1"]},"conditions":[{"text":"The activities are those listed in art. 7.2, 1, which include recordings and photo sessions for advertising.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the Act of 5 August 1992, in force from 1 February 1993 according to the consolidation note.","evidenceIds":["e3"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","Ordinary construction labour is not in the list of art. 7.2. The list does include recordings and photo sessions for advertising (1.2 and 1.3), so a company in any sector that organises such an activity with a child can fall under this rule. It must then act as intermediary or broker for the activity; ordinary advertising for its own business is not addressed by art. 7.11.","No royal decree under art. 7.2, 2, that restricts or extends the list of activities was found in the archive; whether one exists is UNKNOWN.","The trigger is that no derogation is requested. The separate prohibition of art. 7.9 concerns performance before the derogation has been obtained.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-02-01","evidenceIds":["e3"],"note":"Art. 7.11 of the Labour Act was inserted by art. 1 of the Act of 5 August 1992; Justel shows entry into force on 1 February 1993 and no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b9de5988-4bc6-458a-abab-43296e568523

- inputSha256: `1571108e886b9cf6efdb51e4eefa718a56b68428058f87a463f52b0f68dcb559`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9de5988-4bc6-458a-abab-43296e568523","kind":"financial","title":"Labour Act art. 35, § 2: in the distribution and related sectors, premiums linked to the hours between 20:00 and 06:00 apply to workers who start from 1 June 2026 only for work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het aanvullend paritair comité voor de bedienden;"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"},{"id":"e24","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, and their new workers who start from 1 June 2026, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e9"]},"action":{"text":"Premiums and benefits linked to the hours between 20:00 and 06:00 under agreements, regulations or the work rules apply only to work performed between 23:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"A new worker is a person employed under an employment relationship whose performance starts from 1 June 2026.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° (among them the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians; not PC 124) and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e22","e23"]}],"exceptions":[{"text":"An agreement, a regulation or the work rules may depart from this, if the departure takes effect after 1 June 2026.","evidenceIds":["e6"]},{"text":"Workers who worked for this employer as an employee or agency worker under another employment relationship during all or part of the period from 1 June 2025 to 31 May 2026 do not count as new workers.","evidenceIds":["e7"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e9","e17","e18"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e8","e24"],"note":"Art. 35 of the Labour Act was replaced by art. 12 of the Act of 18 May 2026; art. 27 of that Act brings its sections 1, 2 and 4 into force on 1 June 2026, and Justel shows the same date. Before that date art. 35 had another wording. Other quoted articles are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cac3c222-329a-44f3-9796-ba332ae18595

- inputSha256: `1f09b4ec9dcefc65f69b32be8d99dfdd92f0f36454f6287c070324d7aa176cd2`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), fod-waso-working-time-and-reduction/p-88a64ad87b5aa5b35c3e0337 (context), fod-waso-working-time-and-reduction/p-de9e5a1463245a42a8635da7 (cited), fod-waso-working-time-and-reduction/p-03ae110d663997c6f25dc841 (context), fod-waso-working-time-and-reduction/p-7633838c7183bddd99cde9c5 (context), fod-waso-working-time-and-reduction/p-ffc76f633abdf02364d7023e (cited), fod-waso-working-time-and-reduction/p-45faf50505d414e8c0bd5190 (cited), fod-waso-working-time-and-reduction/p-e0d25d476532a1335b17f056 (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cac3c222-329a-44f3-9796-ba332ae18595","kind":"threshold","title":"Labour Act art. 26bis § 1: exceedances under arts. 22, 1°-2°, 23, 24, 25 and 26, § 1, 3° and § 2 allowed only if the average over a quarter (extendable to one year) does not exceed an average of 40 hours a week (art. 28, § 4 also takes the working time of the collective agreement applicable in the company into account); young workers have a fixed limit of 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"of bij ontstentenis, door het arbeidsreglement"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e11","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-de9e5a1463245a42a8635da7","quote":"De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28)."},{"id":"e12","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"Wekelijkse arbeidsduur\nbepaald in de wet of de CAO\n=\nMaximum aantal arbeidsuren"},{"id":"e13","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-45faf50505d414e8c0bd5190","quote":"De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren)."},{"id":"e14","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);"},{"id":"e15","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode"},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e43","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027."}],"actor":{"text":"Employer, within the scope of chapter III, section 2 of the Labour Act (see exceptions), whose employees exceed the working-time limits under arts. 22, 1° and 2°, 23, 24, 25 or 26, § 1, 3° and § 2 (art. 22, 3° falls under § 2 of this article; art. 26, § 1, 1° and 2° are not listed).","evidenceIds":["e1","e23"]},"action":{"text":"Such exceedances are only allowed if, over a reference period of a quarter, the average working time does not exceed 40 hours a week.","evidenceIds":["e1"]},"conditions":[{"text":"Rest days fixed by the Public Holidays Act of 4 January 1974 and rest days fixed by or under a collective agreement, suspension periods of the employment contract under the Act of 3 July 1978 and rest days granted under art. 29, § 4 count as working time for the average.","evidenceIds":["e6","e8"]},{"text":"Internal limit: at no moment in the reference period may the total working time exceed the permitted average, multiplied by the weeks or parts of weeks already elapsed, by more than 143 hours; a generally binding collective agreement may raise this limit (§ 1bis; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444).","evidenceIds":["e36","e37"]}],"exceptions":[{"text":"For the application of arts. 26bis and 29, account is taken of the working time fixed by the collective agreement applicable in the company, even if not made generally binding by royal decree (art. 28, § 4).","evidenceIds":["e9","e10"]},{"text":"According to the FPS Employment (guidance, not law), a limit set by a sector or company collective agreement takes the place of the statutory limit, and the hours allowed over the reference period are the number of weeks multiplied by the weekly working time fixed by the law or the agreement; the average to respect is then the lower weekly working time of the agreement instead of 40 hours. Where the reduction to an average of 38 hours was made by granting extra rest days, the FPS keeps the weekly working time at 40 hours, and the rest days granted under a collective agreement count as working time.","evidenceIds":["e11","e12","e13","e14"]},{"text":"The reference period may be extended to at most one year by royal decree, collective agreement or, failing that, the work rules; for night workers only by royal decree or a generally binding agreement. Voluntary overtime (art. 25bis) and art. 26, § 1, 1° and 2° are left out of the average.","evidenceIds":["e2","e3","e4","e5"]},{"text":"At the worker's request, 91 hours a calendar year worked under art. 25 or art. 26, § 1, 3° are left out of the average and of the limit of § 1bis. The worker must make the request before the end of the pay period in which the hours were worked. The 91 hours can be raised to 130 or 143 hours under procedures set by the King (§ 2bis).","evidenceIds":["e38","e39","e40"]},{"text":"Under arts. 25 and 26, § 2, and only where the derogation of art. 20bis is not used at the same time, the average may be exceeded by 65 hours, or a higher number set by the King, if the catch-up rest is given within three months, or a longer period set by the King, after the reference period in which the excess occurred (§ 3; see lk-6540f0df-2a16-4299-956e-722ddb0b395c).","evidenceIds":["e41"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). That limit applies in each week and is not an average. Young workers may do overtime only in the cases of art. 26 (art. 32, § 1), so not under arts. 22 to 25, and take the catch-up rest at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83).","evidenceIds":["e16","e17","e18","e19","e20","e21","e22"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e23","e31","e32"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e33","e34","e35"]}],"timing":[{"text":"A quarter is the period covered by pay runs whose closing day falls in the same calendar quarter.","evidenceIds":["e7"]},{"text":"According to the FPS Employment (guidance, not law), the Act of 10 August 2001 reduced the maximum weekly working time to 38 hours from 1 January 2003, either as an average over a reference period with compensatory rest days or as an effective weekly duration.","evidenceIds":["e15"]}],"quantities":[{"text":"Average not exceeding 40 hours per week (subject to art. 28, § 4: the working time of the collective agreement applicable in the company is taken into account; per the FPS Employment a lower limit of that agreement replaces the 40 hours). For young workers 40 hours is a limit for each week, not an average (art. 31).","evidenceIds":["e1","e9","e11","e18"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The second paragraph of § 1 (not quoted) applies the same condition to exceedances committed in breach of the Act or other legal provisions; where art. 20bis is applied, the reference period for arts. 25 and 26 is the one set by the agreement or work rules (not quoted). Arts. 22 to 26 (the grounds for overtime) are not in this package; the internal limit and catch-up rest are separate propositions. The PC 124 recovery year (1 April to 31 March) recorded in REG-f8914123 rests on a sector agreement.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","Whether royal decrees set a higher number of hours or a longer rest period under § 3, and the decrees on the procedures of § 2bis, were not checked.","Art. 28, § 4: the Act says only that account is taken ('wordt rekening gehouden met') of the working time of the collective agreement for arts. 26bis and 29, and does not state in so many words that it replaces the 40-hour figure of art. 26bis, § 1; art. 29, § 2 separately names the lower limits fixed under art. 28 for overtime pay. That the lower limit of the agreement takes the place of the statutory limit is the reading of the FPS Employment (fod-waso-working-time-and-reduction, INSTRUCTION, not law); no case law was read. Do not use 40 hours as the limit for a company whose applicable collective agreement sets a lower working time without checking art. 28, § 4 with the company's advisor. The Act of 10 August 2001 (38-hour week) is not itself archived; its content is known here only from that FPS page, and how it relates to the 40 hours in the text of art. 26bis was not verified from the Act.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked.","That the 40 hours of art. 31 apply to each week is read from its words ('niet meer bedragen dan acht uren per dag en veertig uren per week'), which name no reference period."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e42","e43"],"note":"Start of the current wording of art. 26bis of the Labour Act, last amended by art. 3 of the Act of 18 May 2026. The change concerns § 1bis, whose 143-hour limit the record also states. The averaging rule of § 1 is older (last changed on 1 February 2017, for voluntary overtime), so the same rule applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a

- inputSha256: `1fa4c20b2a547ad20872d3d3389701026287b6be26a4f453168119ef71a6be92`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a","kind":"exception","title":"Labour Act art. 14, § 1: in retail shops where Sunday work is not already allowed under art. 13, workers may work on Sunday from 08:00 to noon; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"Nochtans kan de Koning in bepaalde gemeenten :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag verbieden of de duur ervan beperken;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>"}],"actor":{"text":"Employers of retail shops other than those where Sunday work is allowed under art. 13, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"May employ workers on Sunday from 08:00 to noon.","evidenceIds":["e1"]},"exceptions":[{"text":"In certain municipalities the King may prohibit this Sunday work or limit its duration.","evidenceIds":["e2","e3"]},{"text":"In certain municipalities the King may allow it for at most six weeks a year at other hours or for longer when special circumstances require.","evidenceIds":["e2","e4"]},{"text":"Section 1 of chapter III, which holds art. 14, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e13","e10","e11","e12"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The Sunday work of art. 14, § 1, is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"08:00 to 12:00; at most six weeks a year of other or longer hours by royal decree.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Royal decrees made under this paragraph for certain municipalities were not searched. The royal decree of 3 December 1987 repealed two earlier municipal decrees: that of 30 December 1920 (sixteen Brussels municipalities) and that of 9 October 1922 (Ghent, Liège, Antwerp and suburbs).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that extend or limit these exclusions were not read for this record.","Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop covered by this record is a retail shop within the meaning of that decree, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-01","evidenceIds":["e26"],"note":"Art. 14, § 1, of the Labour Act shows no amendment mark of its own; the rules for young workers in the record start on 1 February 1993 and 1 May 1995. The latest part used is art. 3ter, one of the exclusions the record lists, last amended with effect from 1 February 2011. The other quoted parts are older, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8a8e493-9a64-4ef9-ba45-18260654f134

- inputSha256: `794c59b933dc7e54590f4951bf004620a0ae4ad467af577814aa83a6c2cf5173`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8a8e493-9a64-4ef9-ba45-18260654f134","kind":"reference","title":"Labour Act art. 28: limits may be lowered by generally binding agreement; reductions may not reduce pay; the company's agreed working time counts for arts. 26bis and 29","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>"}],"actor":{"text":"Employers and social partners setting working time, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e6"]},"action":{"text":"Maximum working-time limits may be shortened by a generally binding collective agreement; reductions resulting from the Act may never cause a pay cut; for arts. 26bis and 29 the working time set by the collective agreement applicable in the company counts, even if not generally binding.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"In unhealthy, dangerous or arduous sectors the King may reduce working time below 40 hours a week.","evidenceIds":["e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 28 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Consequence for overtime: under art. 29, § 2 overtime is work above lower limits set under art. 28, so the sector or company working time (e.g. a PC 124 weekly schedule below 40 h) can determine when overtime pay starts; the applicable PC 124 working-time agreement must be checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-01","evidenceIds":["e19"],"note":"Art. 28 of the Labour Act shows no change after 1985 in the quoted parts. The latest part used is art. 3ter, one of the exclusions the record lists, last amended with effect from 1 February 2011. The other quoted parts are older, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ecb35ede-df15-407e-b77d-40b916fa75a4

- inputSha256: `df06f611350a980da143b6d5b687d0396c22b92ee685850ad5dacd946f9f67cc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-6b4a079e62415b622caf782f (context), labour-act-1971/p-45521bacb179f4b394b39679 (cited), labour-act-1971/p-0ec5088b892517cd43f0ded6 (context), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (context), labour-act-1971/p-5d0a561bb84f5e46f9d4566b (cited), labour-act-1971/p-732901de47fb9a9845ea42ae (cited), labour-act-1971/p-89d4f0389f29a19cc1a11f78 (context), child-labour-royal-decree-1993-03-11/p-f3efabc928c4d3c599621315 (context), child-labour-royal-decree-1993-03-11/p-92b5173d1902ce9781b8aa53 (cited), child-labour-royal-decree-1993-03-11/p-2963a3cf06d5e994133f8329 (cited), child-labour-royal-decree-1993-03-11/p-1a55b4465805b327a3a6bfe7 (cited), child-labour-royal-decree-1993-03-11/p-5fe4bb79acde3f694333660d (context), child-labour-royal-decree-1993-03-11/p-7dc7996ed6a2ac1357dfe92a (context), child-labour-royal-decree-1993-03-11/p-2f3468aa173e82238370332d (cited), child-labour-royal-decree-1993-03-11/p-411fde9fbeb18aa2f4abd985 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ecb35ede-df15-407e-b77d-40b916fa75a4","kind":"obligation","title":"Individual derogations for child performers set additional special conditions (Labour Act art. 7.8)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"In de individuele afwijking bepaalt de bevoegde ambtenaar bijkomende bijzondere voorwaarden voor het uitvoeren van de werkzaamheden bedoeld bij artikel 7.2."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2. Deze bijkomende bijzondere voorwaarden hebben onder meer betrekking op :\n2.1. het geheel van de voorwaarden in verband met het aanvangs- en het einduur, de duur en de frequentie van de werkzaamheden waarvoor een individuele afwijking kan worden toegestaan, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede in verband met de reistijden;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.2. de begeleiding en de opvang van het kind tijdens deze werkzaamheden, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede tijdens de reistijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"een individuele afwijking kan enkel worden toegestaan indien een dergelijk verzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren en nadat daaromtrent het advies van het betrokken schoolhoofd werd ingewonnen;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.4. de verplichting om het kind een deskundigenonderzoek te laten ondergaan of een begeleiding te voorzien door een deskundige, inzonderheid wanneer de kans op het creëren van een zogenaamde kindster reëel is;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"het sluiten van de nodige verzekeringen;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.6. de maatregelen die de aanvrager moet treffen om te voorkomen dat het uitvoeren van de werkzaamheid waarvoor de individuele afwijking wordt toegestaan een nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit in gevaar brengt of schadelijk is voor enig aspect van zijn welzijn;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.7. de vaststelling van het feit of het kind al dan niet instemt met het uitvoeren van de werkzaamheid waarbij aan de mening van het kind passend belang wordt gehecht in overeenstemming met zijn leeftijd en rijpheid."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-5d0a561bb84f5e46f9d4566b","quote":"1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-732901de47fb9a9845ea42ae","quote":"2. Voor werkzaamheden van een kind tot en met 6 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 19 uur.\n3. Voor werkzaamheden van een kind van 7 tot en met 11 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 22 uur.\n4. Voor werkzaamheden van een kind van 12 tot 15 jaar of dat nog onderworpen is aan de voltijdse leerplicht kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 23 uur."},{"id":"e11","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-92b5173d1902ce9781b8aa53","quote":"De maximumduur van de in artikel 1 bedoelde werkzaamheden wordt vastgesteld als volgt :\n- vier uren per dag voor werkzaamheden van kinderen tot en met 6 jaar;\n- zes uren per dag voor werkzaamheden van kinderen van 7 tot en met 11 jaar;\n- acht uren per dag voor werkzaamheden van kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de vltijdse leerplicht."},{"id":"e12","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-2963a3cf06d5e994133f8329","quote":"Een half uur ononderbroken rust moet worden toegekend aan :\n- kinderen tot en met 6 jaar wanneer de werkzaamheden twee uren hebben geduurd;\n- kinderen van 7 tot en met 11 jaar wanneer de werkzaamheden drie uren hebben geduurd;\n- kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht wanneer de werkzaamheden vier uren hebben geduurd; wanneer de werkzaamheden meer dan zes uren duren, moet een bijkomende rustperiode van een half uur worden gegeven.\n§ 2. In afwijking van § 1 kan de bevoegde ambtenaar bedoeld bij artikel 6 van dit besluit een andere spreiding van de rusttijden toestaan, op voorwaarde dat elke rusttijd minimum vijftien minuten duurt.\n§ 3. De tijd tussen de beëindiging en de hervatting van de werkzaamheid moet ten minste veertien achtereenvolgende uren bedragen."},{"id":"e13","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-1a55b4465805b327a3a6bfe7","quote":"Kinderen tot en met 6 jaar mogen niet meer dan zes werkzaamheden in het totaal binnen die leeftijdscategorie uitvoeren.\nKinderen van 7 tot en met 11 jaar mogen niet meer dan twaalf werkzaamheden per jaar uitvoeren.\nKinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht mogen niet meer dan vierentwintig werkzaamheden per jaar uitvoeren.\n§ 2. In afwijking van § 1 kan de bevoegde ambtenaar bedoeld bij artikel 6 van dit besluit voor de kinderen van 7 tot 15 jaar, of die nog onderworpen zijn aan de voltijdse leerplicht, een groter aantal werkzaamheden per jaar toestaan voor de werkzaamheden bedoeld bij artikel 7.2.1.1.a en bij artikel 7.2.1.2. van de voormelde wet van 16 maart 1971 waneer zij geen reclamedoeleinden hebben, op voorwaarde dat :\n- de kinderen van 7 tot en met 11 jaar niet méér dan vierentwintig werkzaamheden per jaar uitvoeren;\n- de kinderen van 12 tot 15 jaar, of die nog onderworpen zijn aan de voltijdse leerplicht, niet méér dan zesendertig werkzaamheden per jaar uitvoeren.\nIn geen geval mogen de in de §§ 1 en 2 bedoelde werkzaamheden verricht worden gedurende méér dan vijf achtereenvolgende dagen zonder een onderbreking van minstens achtenveertig opeenvolgende uren in te lassen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-5d0a561bb84f5e46f9d4566b","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"},{"id":"e15","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-2f3468aa173e82238370332d","quote":"Dit besluit heeft uitwerking met ingang van 1 februari 1993."}],"actor":{"text":"The competent official who grants an individual derogation for an art. 7.2 activity.","evidenceIds":["e1"]},"action":{"text":"Sets additional special conditions in the individual derogation for carrying out the activity.","evidenceIds":["e1"]},"conditions":[{"text":"Among other things on start and end times, duration and frequency, including preparation, waiting and rest times and travel times (2.1).","evidenceIds":["e2"]},{"text":"On supervision and care of the child during the activity, including preparation, waiting, rest and travel times (2.2).","evidenceIds":["e3"]},{"text":"On absence from school: a derogation can then be given only if the absence is indispensable for the activity and after the advice of the head teacher concerned (2.3).","evidenceIds":["e4"]},{"text":"On the obligation to have the child examined by an expert or to provide guidance by an expert, in particular where there is a real chance of creating a child star (2.4).","evidenceIds":["e5"]},{"text":"On taking out the necessary insurance (2.5).","evidenceIds":["e6"]},{"text":"On the measures the applicant must take to prevent the activity from harming the development, integrity or well-being of the child (2.6).","evidenceIds":["e7"]},{"text":"On establishing whether the child agrees to the activity, with appropriate weight given to the opinion of the child in accordance with its age and maturity (2.7).","evidenceIds":["e8"]},{"text":"The applicant must undertake to observe these special conditions (art. 7.3, 1.4).","evidenceIds":["e9"]}],"timing":[{"text":"Statutory time windows apply next to the special conditions: between 8 and 19 hours up to and including age 6, between 8 and 22 hours from age 7 to 11, and between 8 and 23 hours from age 12 to 15 or while subject to full-time compulsory education (art. 7.4, 2 to 4).","evidenceIds":["e10"]}],"quantities":[{"text":"General maximum duration per day: four hours up to and including age 6, six hours from age 7 to 11, eight hours from age 12 to 15 or while subject to full-time compulsory education (royal decree of 11 March 1993, art. 2).","evidenceIds":["e11"]},{"text":"General rest: an uninterrupted half hour after two, three or four hours of activity for these age groups, a further half hour for the oldest group when the activity lasts more than six hours, and at least fourteen consecutive hours between end and resumption; the official may allow another spread of rest times if each lasts at least fifteen minutes (art. 3).","evidenceIds":["e12"]},{"text":"General frequency: at most six activities in total up to and including age 6, twelve a year from age 7 to 11 and twenty-four a year for the oldest group; under art. 4, § 2, the official may allow up to twenty-four and thirty-six a year for certain activities without advertising purposes; never more than five consecutive days without a break of at least forty-eight consecutive hours (art. 4).","evidenceIds":["e13"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","Ordinary construction labour is not in the list of art. 7.2. The list does include recordings and photo sessions for advertising (1.2 and 1.3), so a company in any sector that organises such an activity with a child can fall under this rule.","The royal decree of 11 March 1993 on child labour was read in the archived Justel text updated to 15 June 1999; later changes, including the present name of the competent service, were not checked.","The list in art. 7.8, 2, is not exhaustive (\"onder meer\").","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-02-01","evidenceIds":["e14","e15"],"note":"Art. 7.8 of the Labour Act applies since 1 February 1993 (Act of 5 August 1992). The royal decree of 11 March 1993 gives itself effect from the same day (now art. 18), although it was published later. Justel shows no later amendment of the quoted conditions."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd

- inputSha256: `f7cc3e3cf0b73e0e125aed7398006e1cbe852a2912c84b171cce85d9e8114abe`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd","kind":"obligation","title":"Labour Act art. 16: employees who work on Sunday under arts. 12 to 15 get catch-up rest within the following six days: a full day after more than four hours, at least half a day otherwise","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>"}],"actor":{"text":"Employees who do Sunday work under arts. 12, 13, 14 or 15 (the right); their employer grants the rest.","evidenceIds":["e1"]},"action":{"text":"Are entitled to catch-up rest for the Sunday work.","evidenceIds":["e1"]},"conditions":[{"text":"Half-day rest (Sunday work of four hours or less) is granted before or after 13:00, and on that day no more than five hours of work may be done.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The King may prescribe another catch-up rest scheme, but may not change the duration set in the second paragraph except to set it at the actual duration of the Sunday work done.","evidenceIds":["e4"]},{"text":"Section 1 of chapter III, which holds art. 16, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]}],"timing":[{"text":"Within the six days following the Sunday concerned.","evidenceIds":["e1"]}],"quantities":[{"text":"A full day if the Sunday work lasted more than four hours; at least half a day if it lasted four hours or less; at most five hours of work on a half-rest day.","evidenceIds":["e2","e3"]}],"limitations":["Added 9 December 2026 outside the research queue: arts. 15 and 16 were not covered by the P1-035 Labour Act propositions. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","Read the original.","Change 2026-12-09: quote e3 extended from \"of na 13 uur ...\" to the whole clause starting \"in dit laatste geval moet de inhaalrust worden verleend\", because the shorter quote did not carry the duty to grant the half-day rest nor the \"before\" alternative that the condition states; claims unchanged. Royal decree no. 213 art. 4 and the PC 124 rest-days agreements give their own catch-up rest for work on sector rest days (not Sundays); they do not prescribe another art. 16 scheme.","No royal decree prescribing another catch-up scheme under the third paragraph for construction (PC 124) is archived; sector rules or a collective agreement may change when the rest is taken. Young workers have their own catch-up rule in art. 33 (proposition lk-9159858f-fae9-474e-9543-e38d9e618a83).","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exclusions of arts. 3 to 3quater were added as an exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-01","evidenceIds":["e16"],"note":"Art. 16 of the Labour Act shows no amendment mark of its own. The latest part used is art. 3ter, one of the exclusions the record lists, last amended with effect from 1 February 2011. The other quoted parts are older, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc876204-834e-4308-a492-f7c53de4dfde

- inputSha256: `be1604e66cf67ccc6add2e74a83d51025ee69a1d32695d813ac823190ebaaec0`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-51ce779de9f4a93954cf8def (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c5a0e00693e5bd052c361646 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-abe38a8be61fbd4d86700f45 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-6491765f99fa656867a79d08 (context), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (context), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context), flexi-job-act-2015-11-16/p-f1c160fcdf42a9afa201be99 (context), flexi-job-act-2015-11-16/p-df8bf2bbf90f3a6131585f5e (cited), flexi-job-act-2015-11-16/p-777b6cbeaf69a9d8960a0eaa (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-8dd885806e7bf645e3bb084c (cited), labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc876204-834e-4308-a492-f7c53de4dfde","kind":"exception","title":"Labour Act art. 25bis (from 1 April 2026): voluntary overtime up to 360 hours a calendar year by prior written one-year agreement, within the art. 27 caps of 11 hours a day and 50 hours a week and not for young or pregnant workers; overtime pay does not apply to 240 of those hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026"},{"id":"e10","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027."},{"id":"e11","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan."},{"id":"e12","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan."},{"id":"e13","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-abe38a8be61fbd4d86700f45","quote":"Publicatie: 1 juni 2026"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e18","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comit"},{"id":"e19","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"bedoelde gevallen mag de arbeidsduur nooit"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorie"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, "},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"recht op ten minste elf opeenvolgende uren rust."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in de gevallen bedoeld bij artikel 26;"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"van de artikelen 25bis en"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e44","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e47","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employee within the scope of Labour Act chapter III, section 2 who, on own initiative and to the extent the employer wishes the hours to be worked, performs voluntary overtime, and that employer. Young workers (art. 2) and pregnant employees are excluded by arts. 32 and 44 (see exceptions).","evidenceIds":["e1","e24","e26","e27","e33"]},"action":{"text":"Working-time limits of Labour Act chapter III, section 2 may be exceeded by at most 360 hours per calendar year, only under an express, prior, written agreement of one year (tacitly renewed yearly, terminable by either party with one month's notice), and never beyond 11 hours a day or 50 hours a week (art. 27, § 1).","evidenceIds":["e1","e2","e3","e20"]},"conditions":[{"text":"Employee's initiative and agreement, and only to the extent the employer wants the hours worked; no compulsion or detrimental treatment for refusing.","evidenceIds":["e1","e4"]},{"text":"Absolute daily and weekly cap (Labour Act art. 27, § 1, same section 2): except in the cases of art. 22, 2° and art. 26, § 1, 1° and 2°, and § 2 (not art. 25bis), working time may never exceed 11 hours a day or 50 hours a week, even when several provisions apply together. Art. 27, § 3 lets the King allow the 50-hour limit to be exceeded in certain branches (no such royal decree for construction was checked); art. 27, § 5 preserves Directive 2003/88/EC (not archived here). Record lk-c72c620b-67d4-4732-90b2-9849d7377dd4. Negative scenario: a worker with an 8-hour schedule who asks for 4 extra hours in one day may work only 3 of them; a worker with a 38-hour week may add at most 12 voluntary hours that week.","evidenceIds":["e20","e21","e22","e23"]},{"text":"Art. 25bis lifts only the limits set by or under section 2 (working time). Other sections still apply, among them the 11 consecutive hours of daily rest of art. 38ter, § 1, whose derogations (art. 38ter, § 2) do not include art. 25bis. Record lk-af825911-9d79-4342-8805-891ef5b0d19a. Negative scenario: voluntary overtime ending at 22:00 followed by a start at 07:00 the next day (9 hours of rest) is not allowed.","evidenceIds":["e1","e29","e30"]}],"exceptions":[{"text":"Not for workers reducing performance under career-break rules (Recovery Act 22 January 1985, ch. IV, s. 5); other part-timers only with a temporary increase of work and at least three years on a part-time contract (transitional exception for existing agreements).","evidenceIds":["e6","e7","e9"]},{"text":"Four-day week (Labour Act art. 20bis/1, § 3, inserted by the Act of 3 October 2022, in force 20 November 2022; record lk-03457308-3e95-4256-86b9-7162b3060927): a full-time worker who, under art. 20bis/1, performs normal full-time work in four days a week cannot work art. 25bis voluntary overtime on the other days of the week. Negative scenario: such a worker asking to work voluntary overtime on the fifth weekday is not allowed under art. 25bis.","evidenceIds":["e14","e15"]},{"text":"Alternating-week regime (Labour Act art. 20quater, § 8, inserted by the Act of 3 October 2022, in force 20 November 2022; record lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3): art. 25bis applies only in the weeks of the cycle in which the schedule exceeds the normal weekly working time; in the short weeks of the cycle no art. 25bis voluntary overtime is allowed.","evidenceIds":["e16","e17"]},{"text":"Hotel industry (flexi-job Act of 16 November 2015, art. 31/1, as amended by the Act of 18 May 2026 from 1 April 2026): the 360 hours of art. 25bis, § 1, first paragraph, are raised to 450 hours for employers (or users of temporary agency work) in PC 302 (hotel industry) that use the registered cash system in every place of business. Not relevant to a typical PC 124 construction employer.","evidenceIds":["e18","e19"]},{"text":"Young workers (Labour Act art. 2: minors aged 15 or over no longer in full-time compulsory schooling) may work overtime only in the cases of art. 26 (art. 32, § 1; overtime for them is defined in art. 30, 2°), so art. 25bis voluntary overtime is not open to them. Record lk-70c8b821-a27d-49c7-8788-86fe44aad10c. Negative scenario: a 17-year-old apprentice who asks to work voluntary overtime is not allowed to under art. 25bis.","evidenceIds":["e24","e25","e26"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 (art. 44), that is work above 9 hours a day or 40 hours a week or above the lower limits set under art. 28; voluntary overtime under art. 25bis beyond those limits is therefore not allowed for them. Negative scenario: a pregnant employee who has signed a voluntary-overtime agreement may not work a 10-hour day under it.","evidenceIds":["e27","e28"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 25bis is in section 2) do not apply to the following groups, who therefore have no section 2 limits to exceed and do not need art. 25bis: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e35","e36","e37","e38","e39","e40","e41","e42"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3); art. 25bis is not needed for them either.","evidenceIds":["e35","e43","e44","e34"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e45","e46","e47"]}],"timing":[{"text":"Agreement for one year, renewed tacitly; one month's notice from the day after termination; amended wording in force 1 April 2026 (Act of 18 May 2026).","evidenceIds":["e2","e3","e8","e10"]},{"text":"Transitional (Act of 18 May 2026, art. 8, second and third paragraphs): an employee's agreement to work voluntary overtime given before 1 April 2026 for a period ending after that date stays valid under the rules applying from that date until it expires; an agreement for six months given from 1 April 2026 up to the day before the Act's publication in the Belgian Official Gazette (published 1 June 2026) is valid under the rules applying from 1 April 2026 until it expires.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Maximum 360 hours per calendar year; the overtime premium of art. 29, § 1 does not apply to 240 of those 360 hours.","evidenceIds":["e1","e5"]},{"text":"Overruns of the limits of arts. 19 and 20 that result from art. 25bis are not counted when calculating the average working time over the reference period of art. 26bis, § 1 (so they do not create catch-up rest under that average).","evidenceIds":["e31","e32"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The amending Act of 18 May 2026 is archived (voluntary-overtime-social-penal-code-act-2026-05-18, Justel, published in the Belgian Official Gazette on 1 June 2026); its art. 8 gives chapter 2, which amends art. 25bis, effect from 1 April 2026 (art. 7, an annual RSZ report, from 1 January 2027). Tax and social-security treatment of voluntary overtime is outside this proposition; whether PC 124 rules restrict it was not checked.","LR5 improvement 2026-12-11: the transitional rules of art. 8 of the Act of 18 May 2026 on existing agreements were added to timing with quotations from the archived amending Act, and the limitation asking to verify the Gazette publication was replaced because the Act is archived.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: restrictions of art. 25bis in other provisions were added to exceptions with quotations: Labour Act art. 20bis/1, § 3 (no voluntary overtime on the other days of a four-day week; the archive labels this passage 'Art. 20bis' but the HTML anchor is art. 20bis/1), art. 20quater, § 8 (only in weeks of the alternating cycle with planned extra hours) and flexi-job Act art. 31/1 (450 hours in PC 302 with a registered cash system). Art. 20ter, § 4 only allows exceeding its limits under art. 25bis and adds no restriction. Other sector or Royal Decree derogations were not searched exhaustively.","LR5 improvement 2026-12-11: the rest of Labour Act chapter III, section 2 and linked rules were checked and added: the absolute cap of 11 hours a day and 50 hours a week of art. 27, § 1 (with § 3 and § 5), the exclusion of young workers (arts. 2, 30, 2° and 32, § 1) and of pregnant employees (arts. 44 and 29, § 2), the daily rest of art. 38ter, the scope exclusions of art. 3 and the exclusion of art. 25bis hours from the art. 26bis, § 1 average; title and actor were narrowed accordingly. Arts. 19 to 26 and 28 add no further restriction on art. 25bis; art. 38bis, 8° only exempts art. 25bis hours from the ban on work outside the work-rules hours. Directive 2003/88/EC, any royal decree under art. 27, § 3 and the well-being Codex rules on maternity protection were not read.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Recovery hours (relance-uren) worked in the first quarter of 2026: reported by secondary sources, not verified in the archive. The website of FOD WASO (guidance, not law) says that they count towards the total of 360 voluntary overtime hours in 2026. The transitional article of the Act of 18 May 2026 (art. 8) does not mention them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e8","e10"],"note":"Start of the current wording of art. 25bis of the Labour Act: art. 8 of the Act of 18 May 2026 gives chapter 2 effect from 1 April 2026, although the Act was published on 1 June 2026. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-109ac083-a305-425a-a366-743a8d0f4081

- inputSha256: `71b2485f99bdcab5cb2bfb6759ef3efab89aaf52edb3c8673ef77f779d9764ce`
- dependencyDigests: `{}`
- passages: labour-relations-commission-annual-report-2023/p-ea761e342d3be4ca35fd3495 (cited), labour-relations-commission-annual-report-2023/p-b9f9ef4a6e1ed2f1869562cf (cited), labour-relations-commission-annual-report-2023/p-f41d707a3b87d586a891fcb6 (context), labour-relations-commission-annual-report-2023/p-37d321e1b3a0b0cca9f045b3 (cited), labour-relations-commission-annual-report-2023/p-06af2bb9e340670d7f591f89 (cited), labour-relations-commission-annual-report-2023/p-71e905d61bbc49066f9a951c (cited), labour-relations-commission-annual-report-2023/p-113b852e81770eeee189942d (context), programme-act-2006-12-27/p-36b798a508a2a69aa05bf051 (cited), programme-act-2006-12-27/p-f5ea0ab9f4a550c0ddaf3a60 (cited), programme-act-2006-12-27/p-99ed02cb476a0226e91e353f (context), construction-labour-relations-royal-decree-2013-06-07/p-e724ae7986ec5754f147c238 (cited), construction-labour-relations-royal-decree-2013-06-07/p-0542dc753c47b2c702379999 (cited), construction-labour-relations-royal-decree-2013-06-07/p-7703eab45d89716f788bdc62 (context), construction-labour-relations-royal-decree-2013-06-07/p-fda8de635dd50658c7f425a3 (cited), construction-labour-relations-royal-decree-2013-06-07/p-46bc135223c6fec54420a15c (cited), construction-labour-relations-royal-decree-2013-06-07/p-dc00b2de2b37863536feddda (cited), construction-labour-relations-royal-decree-2013-06-07/p-4fa13276411003f21c80cdaa (context), programme-act-2006-12-27/p-7108203ffceec1c9d0494415 (context), joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), cao-deposit-notice-2023-12-15/p-122d9885c548002599a6d196 (context), cao-deposit-notice-2023-12-15/p-75072585d51f96525ed93e55 (cited), cao-deposit-notice-2023-12-15/p-8d86f2bfe2c0534cf8c4a1f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-109ac083-a305-425a-a366-743a8d0f4081","kind":"definition","title":"Royal decree of 7 June 2013 arts. 1-2 (under art. 337/2 § 3 Labour Relations Act): for labour relations in art. 20 § 2 RD No. 1 works within PC 124, PC 126, PC 111 or the electricians' joint subcommittee PSC 149.01 (not the other PC 149 subcommittees), nine construction-specific criteria a) to i) replace the nine statutory presumption criteria","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-ea761e342d3be4ca35fd3495","quote":"3.13. Koninklijk besluit van 7 juni 2013 tot uitvoering van artikel 337/2,"},{"id":"e2","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-b9f9ef4a6e1ed2f1869562cf","quote":"sommige onroerende werkzaamheden"},{"id":"e3","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"§2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten"},{"id":"e4","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de"},{"id":"e5","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"binnen het toepassingsgebied van één van de volgende bepalingen vallen:"},{"id":"e6","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;"},{"id":"e7","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal"},{"id":"e8","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"3. artikel 1, §1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de"},{"id":"e9","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan."},{"id":"e10","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:"},{"id":"e11","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch"},{"id":"e12","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"3. bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware"},{"id":"e13","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en"},{"id":"e14","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het"},{"id":"e15","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de"},{"id":"e16","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;"},{"id":"e17","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan"},{"id":"e18","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant,"},{"id":"e19","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;"},{"id":"e20","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of"},{"id":"e21","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de"},{"id":"e22","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen."},{"id":"e23","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld"},{"id":"e24","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-e724ae7986ec5754f147c238","quote":"Inhoudstafel van 25 juni 2013"},{"id":"e25","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-0542dc753c47b2c702379999","quote":"Koninklijk besluit tot uitvoering van artikel 337/2"},{"id":"e26","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op"},{"id":"e27","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor zover deze activiteit ook binnen het toepassingsgebied van"},{"id":"e28","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting"},{"id":"e29","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting"},{"id":"e30","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"van het koninklijk besluit van 5 juli 1978 tot oprichting"},{"id":"e31","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"van het koninklijk besluit van 13 maart 1985 tot oprichting"},{"id":"e32","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"De criteria bedoeld in artikel 337/2"},{"id":"e33","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch risico"},{"id":"e34","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en beslissingsmacht"},{"id":"e35","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het aankoop- en prijsbeleid"},{"id":"e36","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert."},{"id":"e37","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;"},{"id":"e38","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant"},{"id":"e39","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"g) werken hoofdzakelijk of gewoonlijk voor"},{"id":"e40","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of huurder is"},{"id":"e41","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant"},{"id":"e42","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-dc00b2de2b37863536feddda","quote":"Gegeven te Brussel, 7 juni 2013."},{"id":"e43","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties."},{"id":"e44","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden"},{"id":"e45","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap."},{"id":"e47","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn."},{"id":"e48","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"4° artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn"},{"id":"e49","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"3° artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978"},{"id":"e50","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten,"},{"id":"e51","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :\n1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :"},{"id":"e52","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-75072585d51f96525ed93e55","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.\n- onderwerp : Nationaal akkoord 2023-2024\n- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen\n- registratienummer : 183590/CO/1490100."},{"id":"e53","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft."},{"id":"e54","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"(1)<Ingevoegd bij W 2012-08-25/07, art. 10, 015; Inwerkingtreding : 21-09-2012>"}],"actor":{"text":"Parties to a labour relationship (other than a family labour relationship, see exceptions) concerning one of the activities listed in art. 20 § 2 of Royal Decree No. 1 of 29 December 1992 on VAT, where that activity also falls within art. 1 of the royal decree of 18 May 1973 (Joint Committee for upholstery and woodworking, PC 126), art. 1 of the royal decree of 4 March 1975 (Joint Committee for construction, PC 124), art. 1 § 1, 1) of the royal decree of 5 July 1978 (Joint Committee for metal, machine and electrical construction, manual workers, PC 111), or art. 1, 1) of the royal decree of 13 March 1985 (only the joint subcommittee for electricians: installation and distribution, PSC 149.01), and the institutions assessing the relationship.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e25","e26","e27","e28","e29","e30","e31","e48","e49","e50","e51","e52"]},"action":{"text":"For these relationships the nine criteria of art. 337/2 § 1 of the Programme Act (I) of 27 December 2006 are replaced by nine criteria: a) no financial or economic risk for the person performing the work (for example no personal and substantial investment with own means, no personal and substantial share in profits and losses, or no personal liability other than for fraud, gross or habitual light fault); b) no responsibility or decision-making power over the undertaking's financial means; c) no decision-making power over purchasing and pricing policy or freedom to find customers, negotiate or conclude contracts; d) a guaranteed fixed payment regardless of results or volume of work (fixed advances to buy materials not counted); e) no possibility to hire staff or be replaced for the agreed work; f) not presenting oneself as an undertaking towards others, for example no logos, vehicle lettering, signboards or slogans; g) working mainly or habitually for one contracting party; h) working in premises outside the site or with materials one neither owns nor rents, or with vehicles, equipment or tools not owned or leased or made available by the other party; i) not working independently of the work teams of the other party or of the undertaking in which the person performing the work is a working partner.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e53"]},"conditions":[{"text":"Art. 337/2 § 3 allows the King to set specific criteria for sectors or professions that replace or complete the statutory criteria. Read with art. 337/2 § 1, the presumption of an employment contract still applies when more than half of the (replaced) criteria are met; the decree replaces only the criteria. Conversely, when more than half of the criteria are not met, the relationship is rebuttably presumed to be a self-employment agreement (art. 337/2 § 2).","evidenceIds":["e22","e23","e47"]}],"exceptions":[{"text":"Family labour relationships are outside the whole chapter of the Programme Act (I) (art. 337/1 § 3), so neither these criteria nor the art. 337/2 presumption apply to them: relationships between relatives by blood or marriage up to the third degree and between legal cohabitants, and relationships between a company and a natural person who is such a relative of, or legally cohabits with, the person who alone, or the persons who together, hold more than 50 percent of the company's shares.","evidenceIds":["e43","e44","e45"]}],"timing":[{"text":"Royal decree of 7 June 2013, published in the Official Gazette of 25 June 2013 (Numac 2013203501). It has no entry-into-force article, so it entered into force on the tenth day after publication, 5 July 2013 (derived from the general rule).","evidenceIds":["e24","e25","e42"]}],"quantities":[{"text":"Nine criteria, a) to i).","evidenceIds":["e10","e11","e21","e32","e33","e41"]}],"limitations":["Source: the decree as published in the Official Gazette of 25 June 2013 (construction-labour-relations-royal-decree-2013-06-07, Numac 2013203501), checked against the Administrative Commission for the regulation of the labour relationship's reproduction in its 2023 annual report (labour-relations-commission-annual-report-2023, section 3.13, PDF pages 45-46). The two texts of arts. 1 § 2 and 2 match except for typography in the reproduction: criterion c) reads 'aankoop en prijsbeleid' for 'aankoop- en prijsbeleid', criterion d) has a stray semicolon after 'prestaties', and its heading misprints the Programme Act's date as '287 december 2006'. The decree has no entry-into-force article; the tenth day after publication is 5 July 2013, which Justel's consolidated page (read on 9 December 2026, not archived) also shows. That Justel page shows no amending act, no archived versions and the same text, so no amendment after 2013 was found. The published Dutch text ends its preamble with the French formula 'Nous avons arrêté et arrêtons'; this changes nothing in substance.","Art. 1 § 1 (definitions of 'the law' and 'the undertaking', the latter including an undertaking in which the person performing the works holds shares) is context and is not proposed here. The criteria are paraphrased; criteria a) and d) are quoted only in part because they continue over several lines of the extracted text.","Which activities art. 20 § 2 RD No. 1 covers is in the archived vat-royal-decree-1-art-20 (text from 1 January 2024); of the joint-committee decrees, art. 1 § 1, 1) of the 1978 decree (joint-committees-royal-decree-1978-07-05, passage p-c4853f5050fa1c3503282af3) and art. 1, 1) of the 1985 decree (joint-subcommittees-royal-decree-1985-03-13, passage p-9972530511d59e4ff1b0966e) were read to identify the committees. Points 2 to 4 of art. 1 of the 1985 decree (coachwork, precious metals, metal trade) are not referred to. The committee numbers 111 and 149.01 are customary and do not stand in these decrees; the activity descriptions of the 1973 and 1975 decrees were not read.","The combination of this decree with the statutory presumption (more than half of the criteria) is a reading of art. 337/2 §§ 1 and 3 (see lk-6bb085be-f14a-4607-8377-04acd857dc07); the presumption remains rebuttable by any legal means.","For Flie: a subcontractor self-assessment aid for construction relationships within this scope should list these nine criteria instead of the statutory nine, and must not apply them to family labour relationships (art. 337/1 § 3). It stays an office-side warning aid; Flie must not present the result as a legal qualification or block an engagement on it.","LR5 improvement 2026-12-12: added the art. 337/1 § 3 exclusion of family labour relationships (p-36b798a508a2a69aa05bf051) as an exception and in the actor, the reverse presumption of self-employment of art. 337/2 § 2 as part of the condition. The presumption record lk-6bb085be-f14a-4607-8377-04acd857dc07 records the same exclusion; no typed relationship was added because this schema 1.1.0 record does not carry relationships.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-05","evidenceIds":["e24","e42","e54"],"note":"Derived: the royal decree of 7 June 2013 has no start clause and appeared in the Gazette of 25 June 2013, so it starts on the tenth day after publication, 5 July 2013 (general rule for federal acts, itself not archived). Arts. 337/1 and 337/2 of the Programme Act (I) of 27 December 2006 apply since 21 September 2012; the 2019 change of art. 337/1 only renames a minister. The archived decree is the original Gazette text, so later amendments are not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived original text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60643af3-448d-40f1-9551-22d7e9b1e0fe

- inputSha256: `fc55a41c60ab35a6e04b498bc447855268c400c0fec339d50d44dec2919af9f1`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-a4066e06c352bcce4773202e (context), nar-cao-108-temporary-work-coordinated/p-37146261ce389e1db803172b (cited), nar-cao-108-temporary-work-coordinated/p-75f5345b229089a1227b6c91 (cited), nar-cao-108-temporary-work-coordinated/p-ac0de99c0d447c7a3e1a998e (context), nar-cao-108-3-temporary-agency-work-2022/p-79cfe269e8e0775b093810f1 (context), nar-cao-108-3-temporary-agency-work-2022/p-67701f441734aac36ce69e8a (cited), nar-cao-108-3-temporary-agency-work-2022/p-eb1a2c6b090bff4f7867db71 (cited), nar-cao-108-temporary-work-coordinated/p-37ff7e0d2f78e84c01648b46 (context), nar-cao-108-temporary-work-coordinated/p-1cd564fa59dba156d3fc16d6 (cited), nar-cao-108-temporary-work-coordinated/p-a912797047f318a627127ef5 (context), nar-cao-108-3-temporary-agency-work-2022/p-b2cbd58fddd6413611ff0ea4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60643af3-448d-40f1-9551-22d7e9b1e0fe","kind":"obligation","title":"National Labour Council agreement no. 108, art. 34: a user of successive daily agency contracts informs the works council or, failing that, the union delegation every semester and consults it once a year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk\nsemester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-\nzendarbeid."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-75f5345b229089a1227b6c91","quote":"§ 2. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt\njaarlijks geraadpleegd over het gebruik van opeenvolgende dagcontracten voor uitzendarbeid en de moti-\nvatie om blijvend gebruik te maken van opeenvolgende dagcontracten."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"- Het aantal opeenvolgende dagcontracten in voorgaand semester\n- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-\nwerkgesteld."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-\nstentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per\nschijf van opeenvolgende dagcontracten."},{"id":"e5","sourceId":"nar-cao-108-3-temporary-agency-work-2022","passageId":"p-67701f441734aac36ce69e8a","quote":"\"2° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers\ndie zitting hebben in de ondernemingsraad en, bij ontstentenis van een ondernemingsraad, de\nvakbondsafvaardiging, wordt het bewijs voor de nood aan flexibiliteit, dat de gebruiker krach-\ntens artikel 33 moet aanleveren om gebruik te maken van opeenvolgende dagcontracten voor\nuitzendarbeid, statistisch onderbouwd en kan dit aangevuld worden met elementen die aanto-\nnen dat de gebruiker alternatieven heeft onderzocht voor het gebruik van opeenvolgende dag-\ncontracten voor uitzendarbeid.\""},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1)."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-\nbruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld\nworden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik\nvan opeenvolgende dagcontracten."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-1cd564fa59dba156d3fc16d6","quote":"§ 3. Bij de rechtbanken kan maar beroep worden ingesteld indien de in § 1 en § 2 bepaalde procedure niet tot\neen compromis heeft geleid."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-75f5345b229089a1227b6c91","quote":"Deze informatie- en raadplegings-\nverplichting moet samenvallen met één van de twee semestriële informatieverstrekkingen zoals voorzien\nin § 1."},{"id":"e11","sourceId":"nar-cao-108-3-temporary-agency-work-2022","passageId":"p-eb1a2c6b090bff4f7867db71","quote":"Ze treedt in werking op 1 januari 2023."}],"actor":{"text":"A user of successive daily agency contracts that has a works council or, failing that, a union delegation.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the works council or, failing that, the union delegation every semester about the use of successive daily agency contracts, and consults it every year about that use and the reasons for continuing it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The semester information gives the number of successive daily contracts in the past semester and the number of agency workers employed under them; at the express request of the representatives also the number of agency workers per bracket of successive daily contracts.","evidenceIds":["e3","e4"]},{"text":"From 1 January 2023 (agreement no. 108/3) the proof of the need for flexibility is statistically supported at the express request of the worker representatives and may be supplemented with elements showing that the user examined alternatives. Before that date this proof was part of the information in every case.","evidenceIds":["e5","e6","e7"]},{"text":"A court action is possible only if the dispute procedure of art. 35, §§ 1 and 2 brought no compromise.","evidenceIds":["e8"]}],"timing":[{"text":"Information once at the start of each semester about the past semester; the yearly consultation coincides with one of the two semester rounds.","evidenceIds":["e9","e10"]},{"text":"Agreement no. 108/3 of 29 November 2022 is in force from 1 January 2023 for an indefinite period.","evidenceIds":["e11"]}],"limitations":["Sources: National Labour Council agreement no. 108 of 16 July 2013, coordinated with no. 108/2 of 24 July 2018, and agreement no. 108/3 of 29 November 2022, in the texts of the Council. The coordinated text stops at no. 108/2. The royal decree that makes no. 108/3 generally binding is not archived.","Not recorded: the procedure for users without a works council or union delegation (arts. 36 to 38) and art. 39, which lets joint committees set their own arrangements.","The recitals of agreement no. 108/3 mention a special social security contribution for users above certain thresholds of successive daily contracts; its legal basis was not read and no contribution is recorded here.","In construction, daily agency contracts are excluded (lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e), so this duty should not arise for a PC 124 user that follows the ban.","Split on 23 December 2026 from lk-e3535fea-65e8-49d5-842e-95019cfa7b82; this record states only the duty to inform and consult worker representatives (agreement no. 108, art. 34).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-e3535fea-65e8-49d5-842e-95019cfa7b82","evidenceIds":["e1"],"note":"Atomic successor: the duty to inform and consult worker representatives (agreement no. 108, art. 34)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Start of the quoted wording of art. 34 of National Labour Council agreement no. 108, as changed by agreement no. 108/3, in force 1 January 2023. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d159d78d-d242-44a5-999f-c713f03bc7b4

- inputSha256: `c55596e9c7ed9867f1f08dfd2b7ec7d9582ccb44c2e6236582043fd359894c64`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (cited), nar-cao-108-temporary-work-coordinated/p-f2eb84e3e94e1cd80644d0d0 (cited), nar-cao-108-temporary-work-coordinated/p-d492200b2426ca6cc882ecaa (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), temporary-work-act-1987/p-e5de4690e307dfe89bd5fd83 (cited), temporary-work-act-1987/p-1be59d853ac438320f9e79d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d159d78d-d242-44a5-999f-c713f03bc7b4","kind":"obligation","title":"National Labour Council agreement no. 108, art. 5: temporary work without an agency for a temporary increase in work needs the prior consent of the union delegation, or without one of the worker organisations in the joint committee; each request covers at most one calendar month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de\nvakbondsafvaardiging."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de\nbij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-\nrende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-\nben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de\nrepresentatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-\nderneming ressorteert."},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord\nbinnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-\nlijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-\nnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-\nloop van de termijn van zeven dagen."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"§ 3. Wanneer er geen vakbondsafvaardiging is, mag de werkgever, niettegenstaande de bepalingen van het eerste\nen het derde tot en met het vijfde lid van de vorige paragraaf, voorlopig een beroep doen op de tijdelijke ar-\nbeid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de\nrepresentatieve werknemersorganisaties waarvan sprake in het eerste lid van dezelfde paragraaf."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"Indien er in de loop van eenzelfde kalenderjaar meerdere aanvragen zijn, is deze bepaling enkel van toepas-\nsing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-\nnemers wordt gedaan."},{"id":"e8","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende\nde tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"An employer who wants temporary work because of a temporary increase in work.","evidenceIds":["e1","e3"]},"action":{"text":"Obtains the prior consent of the union delegation, and states in the request the number of workers and the period of the temporary work.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Without a union delegation the employer asks the prior consent of the representative worker organisations in the joint committee of the undertaking.","evidenceIds":["e4"]},{"text":"If those organisations consent, or do not answer within seven days of the request, the employer may use temporary work, provided the designated official is informed.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without a union delegation the employer may provisionally use temporary work for at most fifteen days from the day of the request. With several requests in one calendar year this holds only for the first request for a technical business unit and a given category of workers.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The employer informs the designated official within three working days of receiving the consent of the union delegation.","evidenceIds":["e2"]},{"text":"Without a union delegation: within three working days of receiving the consent, or of the end of the seven days.","evidenceIds":["e5"]},{"text":"A request never covers more than one calendar month and can be renewed each time.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e8","e9"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","Not stated here: the fallback when no joint committee is competent or it does not function, the conciliation when the organisations disagree, the duty to stop the provisional work when consent is refused, and employment abroad (§ 4).","Temporary agency work for the same reason has its own rules in the agreement (for construction see lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e).","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the consent procedure for a temporary increase in work (art. 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the consent procedure for a temporary increase in work (art. 5)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e10","e11"],"note":"Art. 43 of National Labour Council agreement no. 108 starts it on the same date as the provisions amending the Act of 24 July 1987. Those are the Act of 26 June 2013, in force 1 September 2013 (footnote to art. 8bis of the 1987 Act); that link is a reading, art. 43 gives no calendar date. The coordinated text shows no later change to art. 5. The agreement was made generally binding by a royal decree of 26 January 2014, whose own effect date is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-05d3cb71-2149-4869-a045-a379854792ff

- inputSha256: `1ec9ee43cf19af98cf68dd4608715611e03de8518aaf10060eeee1304aa5569e`
- dependencyDigests: `{}`
- passages: nar-cao-164-bicycle/p-51a01b365c0ad7fefa9d0efd (cited), nar-cao-164-bicycle/p-34540cdb280ebc7f5f541afe (cited), nar-cao-164-bicycle/p-ffe2c51b5c491b7cce8845f8 (context), nar-cao-164-bicycle/p-171c714859019f6e855b33b6 (context), nar-cao-164-bicycle/p-58fb1b8ebc9a2fb4c661819a (cited), nar-cao-164-bicycle/p-e670f7d2cff5ecc0865fa43a (cited), nar-cao-164-bicycle/p-b9fc6041e2dcecc04c906238 (cited), nar-cao-164-bicycle/p-4a7cb9ad341cb7dc2755f78a (cited), nar-cao-164-bicycle/p-0313fc13869b425e8170af06 (cited), nar-cao-164-bicycle/p-dfb8e7d7d4c0d47a691f208f (context), nar-cao-164-bicycle/p-a18fc40941859168a257ac1b (cited), nar-cao-164-bicycle/p-dbc2d4f4cd65052ff1ba1273 (context), nar-cao-164-bicycle/p-0c9564fdbaa76405f6ba9323 (context), nar-cao-164-bicycle/p-73264091c900d1551d0133f1 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (cited), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (cited), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), nar-cao-table-2026-04/p-482137d899c15f3fdcd0e7d8 (context), nar-cao-table-2026-04/p-5cfe90c14dd0bc08166ad85e (cited), nar-cao-table-2026-04/p-af8b63a82e21d27574bbec81 (cited), nar-cao-table-2026-04/p-64ea0d627b2b73178a3740d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05d3cb71-2149-4869-a045-a379854792ff","kind":"financial","title":"NAR collective agreement no. 164: bicycle allowance of €0.145 per km (indexed yearly, €0.27 in 2023) for regular cycling to work, up to 20 km per one-way trip, no double allowance for the same distance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-164-bicycle","passageId":"p-34540cdb280ebc7f5f541afe","quote":"Het basisbedrag van de vergoeding is 0,145 euro per met de fiets"},{"id":"e2","sourceId":"nar-cao-164-bicycle","passageId":"p-34540cdb280ebc7f5f541afe","quote":"Dit bedrag wordt jaarlijks aangepast volgens het indexeringsmecha-"},{"id":"e3","sourceId":"nar-cao-164-bicycle","passageId":"p-34540cdb280ebc7f5f541afe","quote":"Voor het jaar 2023 bedraagt de vergoeding 0,27 euro per met de"},{"id":"e4","sourceId":"nar-cao-164-bicycle","passageId":"p-34540cdb280ebc7f5f541afe","quote":"moet ervoor zorgen dat het bedrag van de fietsvergoeding niet hoger ligt dan het maximale"},{"id":"e5","sourceId":"nar-cao-164-bicycle","passageId":"p-58fb1b8ebc9a2fb4c661819a","quote":"woonplaats en zijn plaats van tewerkstelling regelmatig per fiets verricht."},{"id":"e6","sourceId":"nar-cao-164-bicycle","passageId":"p-51a01b365c0ad7fefa9d0efd","quote":"stand van maximum 20 kilometer per enkel traject."},{"id":"e7","sourceId":"nar-cao-164-bicycle","passageId":"p-e670f7d2cff5ecc0865fa43a","quote":"hetzelfde moment wordt afgelegd niet meer dan één vergoeding kan worden toegekend"},{"id":"e8","sourceId":"nar-cao-164-bicycle","passageId":"p-b9fc6041e2dcecc04c906238","quote":"mobiliteitsbehoeften, rekening houdend met de frequentie van zijn woon-werktrajecten."},{"id":"e9","sourceId":"nar-cao-164-bicycle","passageId":"p-0313fc13869b425e8170af06","quote":"wordt verstaan onder \"fiets\": een rijwiel, een gemotoriseerd rijwiel of een speed pedelec, zoals"},{"id":"e10","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e11","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-"},{"id":"e12","sourceId":"nar-cao-164-bicycle","passageId":"p-73264091c900d1551d0133f1","quote":"ning van een specifieke vergoeding voor woon-werkverkeer per fiets. In dat geval zijn"},{"id":"e13","sourceId":"nar-cao-164-bicycle","passageId":"p-73264091c900d1551d0133f1","quote":"de vastgestelde toekenningsmodaliteiten en bedragen van toepassing."},{"id":"e14","sourceId":"nar-cao-164-bicycle","passageId":"p-4a7cb9ad341cb7dc2755f78a","quote":"per fiets tussen 1 mei 2023 en 31 december 2023 van werknemers die tewerkgesteld"},{"id":"e15","sourceId":"nar-cao-164-bicycle","passageId":"p-4a7cb9ad341cb7dc2755f78a","quote":"zijn in de paritaire comités die sinds 1 januari 2020 voor het eerst zijn samengesteld."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer."},{"id":"e17","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e19","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e21","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"},{"id":"e22","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"fietsvergoeding gelijk aan het bedrag per"},{"id":"e23","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"bedrag hoger zou zijn dan het in vorige lid"},{"id":"e24","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e31","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e32","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten"},{"id":"e33","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e34","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978"},{"id":"e35","sourceId":"nar-cao-table-2026-04","passageId":"p-5cfe90c14dd0bc08166ad85e","quote":"164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7"},{"id":"e36","sourceId":"nar-cao-table-2026-04","passageId":"p-af8b63a82e21d27574bbec81","quote":"verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)"}],"actor":{"text":"Employer of an employee who regularly cycles between home and workplace (bicycle includes e-bikes and speed pedelecs if electrically powered).","evidenceIds":["e5","e9"]},"action":{"text":"Pays an allowance per kilometre cycled: base €0.145, adjusted yearly by the indexation mechanism of art. 178, § 3 WIB 92; €0.27 per km for 2023.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Regular cycling (commentary: e.g. at least once a week, or seasonally); only one allowance for the same distance at the same time; the employee picks the most suitable subscription formula for his travel frequency (commentary).","evidenceIds":["e5","e7","e8"]}],"exceptions":[{"text":"Suppletive (art. 2, § 2): where a sector or company collective agreement grants a specific allowance for cycling to work, that agreement's modalities and amounts apply instead of these.","evidenceIds":["e12","e13"]},{"text":"Not applicable to cycling between 1 May and 31 December 2023 by workers in joint committees first constituted since 1 January 2020 (art. 2, § 3).","evidenceIds":["e14","e15"]},{"text":"For workers of PC 124 (construction), the sector travel agreement of 30 September 2019 (art. 6) gives a worker who cycles a bicycle allowance instead of the travel refund and mobility allowance: EUR 0.24 per km actually travelled until 31 August 2023; from 1 September 2023 the per-km amount equals the amount fixed under art. 6 of CAO no. 164 (PC 124 agreement of 26 June 2023, art. 4, in force 1 September 2023 under its art. 6, made generally binding by royal decree of 1 September 2024 published in the Gazette of 7 January 2025); from 1 October 2026 EUR 0.32 per km, or the CAO 164 art. 6 amount where that is higher (PC 124 agreement of 5 February 2026, art. 4, in force 1 October 2026 under its art. 6). Binding force under the Act of 5 December 1968: an agreement concluded in a joint committee binds the signatory organisations and their member employers from its entry into force, and all workers of a bound employer (art. 19); its clauses on individual employment relations also bind the other employers and workers of the joint committee within the agreement's scope, unless a written clause of the individual employment contract departs from them, from fifteen days after the Gazette notice of its deposit (arts. 25 and 26). No royal decree making the 5 February 2026 agreement generally binding is archived, but its deposit was announced in the Gazette of 1 April 2026 (registration 198496/CO/124, amending the travel-cost agreement of 30 September 2019, for manual workers). Reading the bicycle allowance as a clause on individual employment relations, the EUR 0.32 rate therefore binds PC 124 employers of manual workers from 1 October 2026 under arts. 19 and 26, unless a written clause of the individual contract departs from it (for an employer bound under art. 26); general binding force under art. 31 remains unverified. Under art. 32 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication; read with the 7 January 2025 publication, the 2024 decree's general binding force reaches back to 7 January 2024 at the earliest (a reading, not checked against case law). That limit does not remove the force the 26 June 2023 agreement already had from 1 September 2023 under art. 19, nor under art. 26 from fifteen days after its own Gazette deposit notice; that notice is not archived, so the art. 26 start date for the 2023 agreement is unknown.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"timing":[{"text":"In force 1 May 2023 (art. 10), concluded for an indefinite period; the EUR 0.27 rate for 2023 therefore applies from 1 May 2023.","evidenceIds":["e10","e11","e3"]},{"text":"General binding force: The archived NAR table of national collective agreements (April 2026; a list, not law) records CAO 164 as made generally binding by royal decree of 7 April 2023 (Gazette 19 May 2023); under art. 32 of the Act such a decree would take effect from the agreement's entry into force on 1 May 2023, which is within one year before its publication. The decree text itself is not archived, so this is not verified against the decree.","evidenceIds":["e35","e36","e10","e25"]}],"quantities":[{"text":"€0.145 base; €0.27 in 2023; cap of 20 km per one-way trip.","evidenceIds":["e1","e3","e6"]},{"text":"Commentary to art. 6: the indexation is meant to keep the allowance from exceeding the maximum tax-exempt amount (not a derogation).","evidenceIds":["e4"]}],"limitations":["Research package rq-d4a20c2c26a20713a23372c75b6db4b7. Reading of the archived National Labour Council collective agreement no. 164 of 24 January 2023 (PDF). It is an interprofessional collective agreement, not legislation; the NAR asked for it to be made generally binding by royal decree. The decree text is not archived; the archived NAR table of national agreements (a list, not law) records a binding royal decree of 7 April 2023 (Gazette 19 May 2023), so general binding force for non-signatory employers is recorded but not verified against the decree.","PDF extraction splits sentences over lines with hyphenation; quotes are single extracted lines.","Arts. 3, 4 and 5 are in passages outside this package (p-0313fc13869b425e8170af06, p-58fb1b8ebc9a2fb4c661819a, p-e670f7d2cff5ecc0865fa43a, p-51a01b365c0ad7fefa9d0efd) and were cited as context. Amounts after 2023 are not in the source; do not use €0.27 as a current rate.","Sector or company agreements with a specific bicycle allowance take precedence (art. 2, § 2); the PC 124 sector allowance is recorded in the exceptions. No executable rule; Flie computes no pay. Empty collections do not imply absence.","Opus review 10 December 2026: the agreement is suppletive (art. 2, § 2 and its commentary): where a sector or company agreement grants a specific allowance for cycling to work, that agreement's conditions and amounts apply instead (lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99). Check the joint committee's own mobility agreement (for construction, PC 124) before applying these figures.","LR5 improvement 2026-12-11: the statement that PC 124 pays EUR 0.24 per km under the 2019 travel agreement was stale and has been replaced by the exception citing the PC 124 agreements of 26 June 2023 (binding decree of 1 September 2024) and 5 February 2026 (binding status unknown) and the Act of 5 December 1968, art. 32. CAO 164 amounts after 2023 are not archived, so the current per-km amount for PC 124 from 1 September 2023 to 30 September 2026 cannot be stated here, and whether the CAO 164 amount exceeds EUR 0.32 from 1 October 2026 is unknown.","LR5 improvement 2026-12-11: timing now records entry into force on 1 May 2023 for an indefinite period (art. 10); the art. 2, § 2 suppletive rule and the art. 2, § 3 exclusion for 2023 moved into exceptions, and the indexation commentary, which is not a derogation, moved from exceptions to quantities.","LR5 improvement 2026-12-11: binding force corrected. The PC 124 agreement of 5 February 2026 is no longer called 'binding status unknown': its deposit was announced in the archived Gazette notice of 1 April 2026 (198496/CO/124), so under arts. 19, 25 and 26 of the Act of 5 December 1968 its EUR 0.32 rate binds PC 124 employers of manual workers from 1 October 2026 unless a written clause of the individual contract departs from it; only general binding force (art. 31) stays unverified. The art. 32 reading now notes that the 26 June 2023 agreement already applied from 1 September 2023 under art. 19 (art. 26 start date unknown, deposit notice not archived). A timing entry and limitation 0 now report the NAR table's record of a binding decree of 7 April 2023 for CAO 164 (not verified against the decree)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e24","e10"],"note":"Latest part: the PC 124 allowance of EUR 0.32 per km (agreement of 5 February 2026) from 1 October 2026. National agreement no. 164 itself applies from 1 May 2023; the date is later than needed for that part, and its EUR 0.27 was the amount for 2023 only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99

- inputSha256: `449f8ad017e1a1d88edf0e13be7d16db94252d6d6dfdec2410dbbde260b8a805`
- dependencyDigests: `{}`
- passages: nar-cao-164-bicycle/p-0a90d4ab4e9bc3242e4107db (cited), nar-cao-164-bicycle/p-4b704bde073af81aeebdd30e (context), nar-cao-164-bicycle/p-a43175e73fc31502ffbe4bbb (context), nar-cao-164-bicycle/p-d3d8840d059340fdd4762a41 (cited), nar-cao-164-bicycle/p-5e1ba367ed4f3aa9dadf7941 (context), nar-cao-164-bicycle/p-0c9564fdbaa76405f6ba9323 (cited), nar-cao-164-bicycle/p-73264091c900d1551d0133f1 (cited), nar-cao-164-bicycle/p-4a7cb9ad341cb7dc2755f78a (cited), nar-cao-164-bicycle/p-0313fc13869b425e8170af06 (context), nar-cao-164-bicycle/p-a18fc40941859168a257ac1b (cited), nar-cao-164-bicycle/p-dbc2d4f4cd65052ff1ba1273 (cited), nar-cao-164-bicycle/p-dfb8e7d7d4c0d47a691f208f (context), collective-agreements-act-1968/p-6c6820da51515252faf89b69 (context), collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (cited), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (cited), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (cited), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), nar-cao-table-2026-04/p-482137d899c15f3fdcd0e7d8 (context), nar-cao-table-2026-04/p-5cfe90c14dd0bc08166ad85e (cited), nar-cao-table-2026-04/p-af8b63a82e21d27574bbec81 (cited), nar-cao-table-2026-04/p-64ea0d627b2b73178a3740d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99","kind":"reference","title":"NAR collective agreement no. 164 (24 January 2023): suppletive interprofessional agreement on the employer's bicycle allowance for home-work travel; sector or company agreements prevail","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-164-bicycle","passageId":"p-0a90d4ab4e9bc3242e4107db","quote":"COLLECTIEVE ARBEIDSOVEREENKOMST NR. 164"},{"id":"e2","sourceId":"nar-cao-164-bicycle","passageId":"p-0a90d4ab4e9bc3242e4107db","quote":"Zitting van dinsdag 24 januari 2023"},{"id":"e3","sourceId":"nar-cao-164-bicycle","passageId":"p-d3d8840d059340fdd4762a41","quote":"voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van"},{"id":"e4","sourceId":"nar-cao-164-bicycle","passageId":"p-0c9564fdbaa76405f6ba9323","quote":"§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werknemers en op de"},{"id":"e5","sourceId":"nar-cao-164-bicycle","passageId":"p-73264091c900d1551d0133f1","quote":"ning van een specifieke vergoeding voor woon-werkverkeer per fiets. In dat geval zijn"},{"id":"e6","sourceId":"nar-cao-164-bicycle","passageId":"p-73264091c900d1551d0133f1","quote":"de vastgestelde toekenningsmodaliteiten en bedragen van toepassing."},{"id":"e7","sourceId":"nar-cao-164-bicycle","passageId":"p-4a7cb9ad341cb7dc2755f78a","quote":"Deze collectieve arbeidsovereenkomst is een suppletieve collec-"},{"id":"e8","sourceId":"nar-cao-164-bicycle","passageId":"p-4a7cb9ad341cb7dc2755f78a","quote":"per fiets tussen 1 mei 2023 en 31 december 2023 van werknemers die tewerkgesteld"},{"id":"e9","sourceId":"nar-cao-164-bicycle","passageId":"p-4a7cb9ad341cb7dc2755f78a","quote":"zijn in de paritaire comités die sinds 1 januari 2020 voor het eerst zijn samengesteld."},{"id":"e10","sourceId":"nar-cao-164-bicycle","passageId":"p-dbc2d4f4cd65052ff1ba1273","quote":"dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard."},{"id":"e11","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-8462a02d0ef836167a2befdd","quote":"3. paritair orgaan : de Nationale Arbeidsraad"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer."},{"id":"e18","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e19","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e22","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"},{"id":"e23","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"fietsvergoeding gelijk aan het bedrag per"},{"id":"e24","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"bedrag hoger zou zijn dan het in vorige lid"},{"id":"e25","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e30","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e31","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten"},{"id":"e32","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e33","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978"},{"id":"e34","sourceId":"nar-cao-table-2026-04","passageId":"p-5cfe90c14dd0bc08166ad85e","quote":"164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7"},{"id":"e35","sourceId":"nar-cao-table-2026-04","passageId":"p-af8b63a82e21d27574bbec81","quote":"verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)"}],"actor":{"text":"Employees and the employers that employ them (interprofessional scope). Without a binding decree, under the Act of 5 December 1968 the agreement of the NAR (a joint body, art. 1, 3°) binds the signatory organisations, their member employers and all workers of a bound employer (art. 19), and its clauses on individual employment relations also bind the other employers and workers in its scope unless a written clause of the individual employment contract departs from them, from fifteen days after the Gazette notice of its deposit (arts. 25 and 26); a generally binding agreement binds all employers and workers in its scope (art. 31).","evidenceIds":["e4","e12","e13","e14","e15","e29","e27","e28","e16"]},"action":{"text":"Collective agreement no. 164 of 24 January 2023 sets the conditions, amount and modalities of the employer's contribution for the employee's cycling between home and workplace.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"It is suppletive: where a sector or company agreement grants a specific allowance for cycling to work, that agreement's modalities and amounts apply.","evidenceIds":["e5","e6","e7"]},{"text":"Not applicable between 1 May and 31 December 2023 to workers in joint committees first constituted since 1 January 2020.","evidenceIds":["e8","e9"]},{"text":"For workers of PC 124 (construction), the sector travel agreement of 30 September 2019 (art. 6) gives a worker who cycles a bicycle allowance instead of the travel refund and mobility allowance: EUR 0.24 per km actually travelled until 31 August 2023; from 1 September 2023 the per-km amount equals the amount fixed under art. 6 of CAO no. 164 (PC 124 agreement of 26 June 2023, art. 4, in force 1 September 2023 under its art. 6, made generally binding by royal decree of 1 September 2024 published in the Gazette of 7 January 2025); from 1 October 2026 EUR 0.32 per km, or the CAO 164 art. 6 amount where that is higher (PC 124 agreement of 5 February 2026, art. 4, in force 1 October 2026 under its art. 6). Binding force under the Act of 5 December 1968: an agreement concluded in a joint committee binds the signatory organisations and their member employers from its entry into force, and all workers of a bound employer (art. 19); its clauses on individual employment relations also bind the other employers and workers of the joint committee within the agreement's scope, unless a written clause of the individual employment contract departs from them, from fifteen days after the Gazette notice of its deposit (arts. 25 and 26). No royal decree making the 5 February 2026 agreement generally binding is archived, but its deposit was announced in the Gazette of 1 April 2026 (registration 198496/CO/124, amending the travel-cost agreement of 30 September 2019, for manual workers). Reading the bicycle allowance as a clause on individual employment relations, the EUR 0.32 rate therefore binds PC 124 employers of manual workers from 1 October 2026 under arts. 19 and 26, unless a written clause of the individual contract departs from it (for an employer bound under art. 26); general binding force under art. 31 remains unverified. Under art. 32 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication; read with the 7 January 2025 publication, the 2024 decree's general binding force reaches back to 7 January 2024 at the earliest (a reading, not checked against case law). That limit does not remove the force the 26 June 2023 agreement already had from 1 September 2023 under art. 19, nor under art. 26 from fifteen days after its own Gazette deposit notice; that notice is not archived, so the art. 26 start date for the 2023 agreement is unknown.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e13","e14","e29","e15","e27","e28","e30","e31","e32","e33"]}],"timing":[{"text":"In force 1 May 2023 (art. 10), concluded for an indefinite period.","evidenceIds":["e11"]},{"text":"Binding force: the NAR asked for a royal decree declaring the agreement generally binding (art. 28 of the Act of 5 December 1968). The archived NAR table of national collective agreements (April 2026; a list, not law) records CAO 164 as made generally binding by royal decree of 7 April 2023 (Gazette 19 May 2023); under art. 32 of the Act such a decree would take effect from the agreement's entry into force on 1 May 2023, which is within one year before its publication. The decree text itself is not archived, so this is not verified against the decree.","evidenceIds":["e10","e34","e35","e11","e26"]}],"limitations":["Research package rq-d4a20c2c26a20713a23372c75b6db4b7. Reading of the archived National Labour Council collective agreement no. 164 of 24 January 2023 (PDF). It is an interprofessional collective agreement, not legislation; the NAR asked for it to be made generally binding by royal decree. The decree text is not archived; the archived NAR table of national agreements (a list, not law) records a binding royal decree of 7 April 2023 (Gazette 19 May 2023), so general binding force for non-signatory employers is recorded but not verified against the decree.","PDF extraction splits sentences over lines with hyphenation; quotes are single extracted lines.","Context passages outside this package (p-0c9564fdbaa76405f6ba9323, p-73264091c900d1551d0133f1, p-dbc2d4f4cd65052ff1ba1273, p-a18fc40941859168a257ac1b) were cited for scope and binding status.","Sector or company agreements with a specific bicycle allowance take precedence (art. 2, § 2); the PC 124 sector allowance is recorded in the exceptions. No executable rule; Flie computes no pay. Empty collections do not imply absence.","LR5 improvement 2026-12-11: the statement that PC 124 pays EUR 0.24 per km under the 2019 travel agreement was stale and has been replaced by the exception citing the PC 124 agreements of 26 June 2023 (binding decree of 1 September 2024) and 5 February 2026 (binding status unknown) and the Act of 5 December 1968, art. 32. CAO 164 amounts after 2023 are not archived, so the current per-km amount for PC 124 from 1 September 2023 to 30 September 2026 cannot be stated here, and whether the CAO 164 amount exceeds EUR 0.32 from 1 October 2026 is unknown.","LR5 improvement 2026-12-11: the NAR's request for a binding decree is not a condition of application and moved from conditions to timing as binding-status context; the actor now states, from the archived Act of 5 December 1968 (arts. 1, 19, 26 and 31), whom the agreement binds without a binding decree. Whether a binding royal decree exists remains unverified.","LR5 improvement 2026-12-11: binding force corrected. The PC 124 agreement of 5 February 2026 is no longer called 'binding status unknown': its deposit was announced in the archived Gazette notice of 1 April 2026 (198496/CO/124), so under arts. 19, 25 and 26 of the Act of 5 December 1968 its EUR 0.32 rate binds PC 124 employers of manual workers from 1 October 2026 unless a written clause of the individual contract departs from it; only general binding force (art. 31) stays unverified. The art. 32 reading now notes that the 26 June 2023 agreement already applied from 1 September 2023 under art. 19 (art. 26 start date unknown, deposit notice not archived). The actor now states the art. 26 fifteen-day start, and the binding-force timing entry and limitation 0 report the NAR table's record of a binding decree of 7 April 2023 for CAO 164 (not verified against the decree)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e25","e11"],"note":"Latest part: the PC 124 allowance of EUR 0.32 per km (agreement of 5 February 2026) from 1 October 2026. National agreement no. 164 itself applies from 1 May 2023; the date is later than needed for that part, and its EUR 0.27 was the amount for 2023 only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06028ed3-7348-42f0-bd77-b0923562beae

- inputSha256: `903574a3608e544b81b82a2e2ba609831b9923b39c9b9a623d15915c59220b69`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-cebba5999f63dc7685530551 (context), nar-cao-68-binding-royal-decree-1998/p-ca632064e5bb74c69b6c0a08 (cited), nar-cao-68-binding-royal-decree-1998/p-5e4f74aed70f9648d39a63fd (cited), nar-cao-68-camera-surveillance/p-16aaadc30bee52ba9498429c (context), nar-cao-68-camera-surveillance/p-ff1f1a1f2a6fde50ff2afe7a (cited), nar-cao-68-camera-surveillance/p-c0065a3f980542b43018764e (context), nar-cao-68-binding-royal-decree-1998/p-102bdf1dc17fe68004e82955 (context), nar-cao-68-camera-surveillance/p-842421425a0e4778b6b320ac (context), nar-cao-68-camera-surveillance/p-1e94d5a7664ada31b0b6e733 (cited), nar-cao-68-camera-surveillance/p-aaea1793d1ceff5b9e7040eb (context), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (cited), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-camera-surveillance/p-7f4073c25848411909a54235 (cited), nar-cao-68-camera-surveillance/p-0b49bfcde410fed8c4c81433 (context), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06028ed3-7348-42f0-bd77-b0923562beae","kind":"definition","title":"NLC collective agreement no. 68 (camera surveillance at work), arts. 2-3: camera surveillance is any system with one or more cameras monitoring places or activities at the workplace from a geographically remote point, with or without storing images, and is allowed only under the conditions of arts. 4 to 11","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-ca632064e5bb74c69b6c0a08","quote":"dat ertoe strekt om bepaalde plaatsen of activiteiten op de arbeidsplaats te bewaken vanuit een punt dat zich geografisch op een afstand van die plaatsen of activiteiten bevindt met of zonder het oog op bewaring van de beeldgegevens die het inzamelt en overbrengt."},{"id":"e2","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-ff1f1a1f2a6fde50ff2afe7a","quote":"Voor de toepassing van deze collectieve arbeidsovereenkomst dient onder camerabewaking te worden verstaan"},{"id":"e3","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-5e4f74aed70f9648d39a63fd","quote":"Camerabewaking op de arbeidsplaats met of zonder bewaring van de beeldgegevens is enkel toegelaten voor zover voldaan is aan de voorwaarden zoals bepaald in de artikelen 4 tot en met 11."},{"id":"e4","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-1e94d5a7664ada31b0b6e733","quote":"camerabewaking op de arbeidsplaats ongeacht of de gegevens bewaard worden of niet."},{"id":"e5","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-31eac5397b0fc4067c503a82","quote":"een aantal specifieke waarborgen voor het gebruik van camerabewaking op de arbeidsplaats uit te werken;"},{"id":"e6","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-7f4073c25848411909a54235","quote":"Overwegende dat het aanbeveling verdient om, onverminderd de toepassing van deze bepalingen, een aantal"},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e8","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e9","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e10","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-ff1f1a1f2a6fde50ff2afe7a","quote":"elk bewakingssysteem met één of meer camera"},{"id":"e11","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998, gesloten in de Nationale Arbeidsraad"},{"id":"e12","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."}],"actor":{"text":"Employer that uses cameras to monitor places or activities at the workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Treats as camera surveillance any monitoring system with one or more cameras that watches places or activities at the workplace from a geographically remote point, whether or not the images are stored, and uses it only when the conditions of arts. 4 to 11 are met.","evidenceIds":["e10","e1","e3","e4"]},"conditions":[{"text":"The agreement adds specific safeguards for camera surveillance at the workplace, without prejudice to the general data-protection rules (the 1992 privacy law in the preamble).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e7","e8","e9"]}],"limitations":["Research packages rq-77ad53e4179e6e58584efe3bd4f0e8b4 and rq-83dd3c11a1a9dd1411c8c23587508231. Art. 3 (passage p-5e4f74aed70f9648d39a63fd) and art. 1 of the royal decree (p-aac54a04598046209726d291) are outside the packages and cited for scope and binding force.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. Its art. 3/1 (passage p-a6d584493e8fc8b72d5c8187, inserted by the law of 21 March 2018, in force 25 May 2018) adds that when the same controller places and uses surveillance cameras for several purposes, one of which is a purpose of its art. 3, first paragraph (preventing, establishing or detecting offences against persons or goods, or nuisance and public-order purposes), the different laws apply at the same time and, where their provisions conflict, the rules of the camera act apply. A site or depot camera that protects company property and also serves to prevent or detect theft may therefore fall under both this agreement and the camera act, with the camera act prevailing on conflict. The camera act's own obligations were not reviewed here.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: the camera-act limitation now records art. 3/1 of the law of 21 March 2007 (multi-purpose cameras: both laws apply, camera act prevails on conflict), so the exclusion in its art. 3, second paragraph, 2° is not read as making this agreement the only applicable regime."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e11","e12","e13","e14"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date; under art. 16, 6°, of the Act of 5 December 1968 it then starts on the day it is concluded. The royal decree making it generally binding was published on 2 October 1998 and takes effect from the start of the agreement (art. 32 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad

- inputSha256: `142a821268d01e6da0ff2ca0225a0d1f19b3fe879809966b55c128dc1a499ac2`
- dependencyDigests: `{}`
- passages: nar-cao-98-12-binding-royal-decree-2026-03-22/p-cdd8aad6fcd5f27157c0497b (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-1fa3e03fc7828621cdb9f92b (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-72626e88560c1320dd710dba (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-078bc36012699945ab3a048e (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-c8c41ec594c56cff3fc5e8f4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-f1edbaaf037d1fddbc033c6c (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-784379ba8348ceafc2de85bc (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-15d3e96dc609065281927e5f (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-ba66c865b45a030a31288ab4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-3eb9b22483b791b64c14a430 (context), nar-cao-98-12-eco-cheques/p-df982aa52700cba24e8d4acb (context), nar-cao-98-12-eco-cheques/p-d0cb57ec6052497b7fa44e4d (cited), nar-cao-98-12-eco-cheques/p-42030bcb15be10057629cba4 (cited), nar-cao-98-12-eco-cheques/p-570221e2ae9e46116c617b83 (context), nar-cao-98-eco-cheques-coordinated/p-3e96ce6746c054e9321c8cf1 (context), nar-cao-98-eco-cheques-coordinated/p-87e08f1213616fdda2974ddf (cited), nar-cao-98-eco-cheques-coordinated/p-07c87184a80ba11389543429 (context), nar-cao-98-eco-cheques-coordinated/p-e07471d84f5cdf2657b6e287 (cited), nar-cao-98-eco-cheques-coordinated/p-2e26fec89ff4f034a7919f3b (context), rsz-royal-decree-1969/p-baae330effe622dcc1d59cd0 (context), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (cited), rsz-royal-decree-1969/p-07b3d2990cf0800dbe7b6f71 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-dc6c9939733605f84981d786 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-bc2a5fac5f75e30364fa878c (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-c2e25403a46848eefff1377d (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-7c42e9ddcd3593e7de0b2380 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-45792e92a3a5979181a37ba8 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-b37ae64fa60f9d84ede1fa20 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-cdc8f33f4240d13ce158fdce (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-107d68eb2363a61a4aa2b5d0 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-6112366562f3ee8733f520c4 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-be91438f23c8d1fa263e288e (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-898ea5fba0968a5a2fc78028 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-07bbd872c96faeae45bce516 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-1cd9d78bb596ab27043a2022 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-af60c37b19c5bd0ac48987bc (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-84d3114bca0d74baaf949805 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-abea7509a58d40820fed0cdc (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-7f0b94d174dcc178b1b2f4a3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad","kind":"amendment","title":"National CAO no. 98/12 of 24 February 2026 (generally binding by royal decree of 22 March 2026, Gazette 1 April 2026): new list of products and services payable with eco-cheques from 1 June 2026, adding Fairtrade and ASC products and tightening the energy classes of fridges (A, B or C; was A to D) and dishwashers (A; was A, B or C) and widening washer-dryers to A, B or C (was A; washing machines stay class A)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-1fa3e03fc7828621cdb9f92b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026"},{"id":"e2","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Publicatie: 1 april 2026"},{"id":"e3","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Inwerkingtreding : 1 juni 2026"},{"id":"e4","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-15d3e96dc609065281927e5f","quote":"wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst."},{"id":"e5","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026."},{"id":"e6","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-72626e88560c1320dd710dba","quote":"(Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)"},{"id":"e7","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"• Alle producten met het Fairtrade-label"},{"id":"e8","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"• Alle producten van de zee uit aquacultuur met het ASC-label"},{"id":"e9","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"• Koelapparaten voor huishoudelijk gebruik"},{"id":"e10","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"van klassen A, B of C"},{"id":"e11","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"• Huishoudelijke vaatwassers van klasse A"},{"id":"e12","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"• Huishoudelijke wasmachines van klasse A"},{"id":"e13","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-d0cb57ec6052497b7fa44e4d","quote":"• Huishoudelijke was-droogcombinaties van"},{"id":"e14","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-42030bcb15be10057629cba4","quote":"klassen A, B of C"},{"id":"e15","sourceId":"nar-cao-98-12-eco-cheques","passageId":"p-42030bcb15be10057629cba4","quote":"• Alle textielproducten met het Fairtrade-label"},{"id":"e16","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-87e08f1213616fdda2974ddf","quote":"van klassen A, B, C of D"},{"id":"e17","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-87e08f1213616fdda2974ddf","quote":"• Huishoudelijke vaatwassers van klassen"},{"id":"e18","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-87e08f1213616fdda2974ddf","quote":"A, B of C"},{"id":"e19","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-87e08f1213616fdda2974ddf","quote":"• Huishoudelijke wasmachines en huishoudelijke"},{"id":"e20","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-87e08f1213616fdda2974ddf","quote":"was-droogcombinaties van klasse A"},{"id":"e21","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-e07471d84f5cdf2657b6e287","quote":"NR. 98/11 VAN 15 JULI 2025"},{"id":"e22","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n"},{"id":"e23","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-dc6c9939733605f84981d786","quote":"BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635"},{"id":"e24","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-7c42e9ddcd3593e7de0b2380","quote":"22 MAART 2026. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e25","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-cdc8f33f4240d13ce158fdce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-be91438f23c8d1fa263e288e","quote":"wordt vervangen door de bij deze collectieve arbeidsover-"},{"id":"e27","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e28","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Vu pour être annexé à l’arrêté royal du 22 mars 2026."},{"id":"e29","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-"},{"id":"e30","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-af60c37b19c5bd0ac48987bc","quote":"Gezienomtewordengevoegdbijhetkoninklijkbesluitvan"},{"id":"e31","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-af60c37b19c5bd0ac48987bc","quote":"°98/12du24février2026,conclueauseinduConseilnationalduTravail,modifiantlaconvention"},{"id":"e32","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-7f0b94d174dcc178b1b2f4a3","quote":"Vupourêtreannexeàl’arrêtéroyaldu"}],"actor":{"text":"National Labour Council; the King declared the agreement generally binding.","evidenceIds":["e1"]},"action":{"text":"Replaces the list annexed to CAO no. 98 by a new list. Compared with the 98/11 list (in force 15 July 2025, as in the coordinated text): added all products with the Fairtrade label (food and textiles) and aquaculture seafood with the ASC label; household refrigerating appliances now classes A, B or C (was A to D); household dishwashers class A only (was A, B or C); household washing machines class A (unchanged) but household washer-dryers now classes A, B or C (were grouped with washing machines at class A).","evidenceIds":["e4","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e26","e29","e31"]},"conditions":[{"text":"Eco-cheques may be used only for products and services on the list annexed to CAO no. 98, so from 1 June 2026 the 98/12 list governs which purchases qualify.","evidenceIds":["e22","e4"]}],"timing":[{"text":"In force 1 June 2026 (agreement registered on 12 March 2026 under 198462/CO/300); made generally binding by royal decree of 22 March 2026, published 1 April 2026.","evidenceIds":["e1","e2","e3","e5","e6","e23","e24","e25","e27"]},{"text":"Gazette publication: the decree and the agreement are printed in the Belgian Official Gazette of 1 April 2026 from p. 19635; the annexed list follows as images, Dutch on pp. 19638-19639 and French on pp. 19640-19641, each headed as the annex to agreement no. 98/12 of 24 February 2026 and marked 'In werking op 1 juni 2026' / 'En vigueur le 1er juin 2026'. The closing formula on the list pages ('Gezien om te worden gevoegd bij het koninklijk besluit van' / 'Vu pour être annexé à l'arrêté royal du') is printed without a date, while under the agreement's articles it reads 22 March 2026.","evidenceIds":["e23","e29","e31","e28","e30","e32"]}],"limitations":["Sources: NAR bilingual text of 98/12 (nar-cao-98-12-eco-cheques, CAO, VERIFIED), Justel page of its binding decree (nar-cao-98-12-binding-royal-decree-2026-03-22, LEGISLATION), the Belgian Official Gazette of 1 April 2026, pp. 19635-19641 (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01, LEGISLATION, VERIFIED; excerpt pages 1-7) and the NAR coordinated text up to 98/11 for comparison. The Justel page does not reproduce the annexed list ('Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638'). Gazette check, 9 December 2026: the list is printed in the Gazette as rotated images whose text layer does not extract (the indexed passages p-07bbd872c96faeae45bce516 to p-abea7509a58d40820fed0cdc hold only garbled characters); excerpt pages 4-7 were rendered at 200 dpi and read from the images. Read that way, the Dutch list (pp. 19638-19639) and the French list (pp. 19640-19641) match the NAR PDF rubric by rubric and entry by entry: the same headings, the same energy classes (refrigerating appliances A, B or C; dishwashers A; washing machines A; washer-dryers A, B or C; tumble dryers A or B; smartphones and tablets A; displays A to E; light sources A to D; other appliances A+ to A+++), the new Fairtrade (food and textile) and ASC entries in bold, the same exclusions (non-electric and hybrid motors for second-hand goods and repairs, peat and non-compliant plant-protection products, commuting season tickets), the same general remark on rental, installation, maintenance, repair and filters, and the '© Nationale Arbeidsraad' / '© Conseil national du Travail' notice. No difference in content was found. Differences of form only: (1) the closing formula on the list pages, 'Gezien om te worden gevoegd bij het koninklijk besluit van' and 'Vu pour être annexé à l'arrêté royal du', is printed without the date, whereas the same formula under the agreement's articles (p. 19637) carries 22 maart / 22 mars 2026; (2) the Gazette pages add the Gazette running heads and the minister's signature (D. Clarinval); (3) logos are reproduced at low resolution. Because the list content was read from images and is not indexed text, the entries themselves are quoted from the NAR PDF; the Gazette evidence here proves only the decree, the agreement's articles, the annex headings and the closing formulas.","The comparison was made line by line on the PDF extraction, whose two-column layout interleaves lines; the other rubrics (energy and water, renewable energy, dryers, smartphones and tablets class A, displays A to E, light sources A to D, other appliances A+ to A+++, organic, MSC, Ecogarantie, COSMEBIO, GOTS, FSC/PEFC, EU Ecolabel, mobility, second-hand, repairs, garden, short chain, Green Key) appeared unchanged. Whether eco-cheques granted before 1 June 2026 remain usable for products dropped from the list is not regulated in 98/12 (art. 7 of CAO 98 keeps the list for cheques already granted only on termination of the agreement).","LR5 improvement 2026-12-11: the title said 98/12 tightened the class of washing machines; the lists show household washing machines at class A before (98/11) and after (98/12) and washer-dryers widened from class A to classes A, B or C, so the title now states that, as the action already did.","For Flie: out of scope; Flie does not grant or redeem eco-cheques. Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e5","e3"],"note":"Art. 2 of national agreement no. 98/12 of 24 February 2026: in force on 1 June 2026. The binding royal decree of 22 March 2026 was published before that date. Whether eco-cheques granted earlier stay usable for dropped products is not stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-80e0eba0-01d0-41d6-871e-47eb74b488ea

- inputSha256: `87f1e00c9930684492b81b3a7c670fb66c774e6253c0dd9d44a56fb4092993d1`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-645a626208329011953d9970 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-ca01f3724b1f31c26668eb19 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-09e8d20d1e90c7302fe01e7d (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (context), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (cited), nar-cao-98bis-binding-royal-decree/p-c645a61b5706043d231463a8 (cited), nar-cao-98bis-binding-royal-decree/p-931175570bd6c4dd2ebc1dda (context), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98-eco-cheques-coordinated/p-68455a30b6bdfe91ebc317c1 (context), nar-cao-98-eco-cheques-coordinated/p-a01a0aaed1e574c4e1986115 (cited), nar-cao-98-eco-cheques-coordinated/p-361107f8289966be5798355a (context), nar-cao-98-eco-cheques-coordinated/p-cc293823a1f946e1ed1a76ab (cited), nar-cao-98-eco-cheques-coordinated/p-d25e2e943f07592df04ef24c (context), nar-cao-98-binding-royal-decree-2009-06-28/p-c2a2fac6a61a2609eb50fb84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80e0eba0-01d0-41d6-871e-47eb74b488ea","kind":"obligation","title":"National CAO no. 98 art. 6 (generally binding; as amended by 98bis for eco-cheques issued from 1 January 2011): for workers who join or leave during the calendar year or change staff category, the employer calculates the eco-cheques owed at least pro rata of the periods employed (§ 1, § 2); where the contract is suspended, the calculation takes into account at least the paid days, the holiday-suspension days, maternity leave days and incapacity days covered by guaranteed-pay allowances under CAO 12bis or 13bis (§ 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-b89479c0846d006c68adc35c","quote":"gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar."},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-645a626208329011953d9970","quote":"De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie."},{"id":"e3","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening van het aantal toe te kennen eco-cheques op zijn minst rekening houdend met het aantal dagen waarvoor de betrokken werknemers loon of vakantiegeld hebben gekregen."},{"id":"e4","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;"},{"id":"e5","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis van 26 februari 1979"},{"id":"e6","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-ca01f3724b1f31c26668eb19","quote":"de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 13bis van 26 februari 1979"},{"id":"e7","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e8","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-7a34097b7b3ca0860d51fd29","quote":"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."},{"id":"e9","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-c645a61b5706043d231463a8","quote":"worden de woorden \"of vakantiegeld\" opgeheven en wordt de zin verder aangevuld als volgt : \"of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1"},{"id":"e10","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-c645a61b5706043d231463a8","quote":"worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering."},{"id":"e11","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e12","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven."},{"id":"e13","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-a01a0aaed1e574c4e1986115","quote":"pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever"},{"id":"e14","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-cc293823a1f946e1ed1a76ab","quote":"betrokken werknemers loon hebben gekregen [of het aantal dagen tijdens welke de uitvoering van de arbeids-"},{"id":"e15","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-09e8d20d1e90c7302fe01e7d","quote":"Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater"}],"actor":{"text":"The employer that grants eco-cheques, for its workers under an employment contract.","evidenceIds":["e1","e7"]},"action":{"text":"Calculates the number of eco-cheques due at least pro rata temporis of the periods during which the worker was employed under an employment contract with that employer in the calendar year concerned.","evidenceIds":["e1","e7","e13"]},"conditions":[{"text":"Applies to workers who entered or left the employer's service during the calendar year, and equally on a change of staff category (e.g. from blue-collar to white-collar).","evidenceIds":["e1","e2"]},{"text":"Ordinary inactivity days lying between two periods of employment do not interrupt them and count towards the length of the employment period (inserted by 98bis, art. 2).","evidenceIds":["e8","e11"]},{"text":"If the contract is suspended during the calendar year, the calculation takes into account at least the days for which the worker received pay or the days of suspension under art. 28, 1°, of the Act of 3 July 1978 (holidays; per the commentary this includes periods covered by a youth or senior holiday allowance). 98bis removed the original words 'or holiday pay' (of vakantiegeld). The coordinated text has the amended wording.","evidenceIds":["e3","e9","e10","e11","e14"]},{"text":"Assimilated to paid days: maternity leave days under art. 39 of the Labour Act of 16 March 1971, and incapacity days covered by an allowance under national CAOs no. 12bis (blue-collar) and 13bis (certain white-collar workers), i.e. guaranteed pay in case of incapacity (the cited text does not limit this to sickness).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Original rule in force with art. 19quater of the RSZ royal decree (CAO 98 made generally binding by royal decree of 28 June 2009); the 98bis changes to art. 6 apply to eco-cheques issued from 1 January 2011 (royal decree of 24 March 2011).","evidenceIds":["e7","e15","e11","e12"]}],"limitations":["Sources: Gazette annex of the 2009 binding decree (nar-cao-98-binding-royal-decree-2009-06-28; the annex numbers this article 8, the NAR text art. 6, see lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13), the 98bis binding decree with its annex (nar-cao-98bis-binding-royal-decree) and the NAR coordinated text up to 98/11 (nar-cao-98-eco-cheques-coordinated). Art. 6 was not changed by 98ter to 98/12, which only replaced the list. Read 9 December 2026.","'Op zijn minst' (at least): the rule is a floor; a sector or company agreement may be more favourable. CAO 98 does not say who is entitled to eco-cheques, their amount, the reference period, the date of grant or a part-time rule; those follow from the sector or company agreement or the written individual agreement required by art. 19quater of the RSZ royal decree (lk-d3b40283-fe16-4362-945e-4a141fbf269f). For employers bound by agreement 199088/CO/124 of 19 March 2026, the PC 124 sector eco-cheques for manual workers ended on 31 March 2026: a last grant was due in May 2026 for 1 April 2025 to 31 March 2026 and no rights accrue from 1 April 2026, meal vouchers taking their place (agreements 199088 and 200904; lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa, lk-ed9c1317-4a97-4e9a-b129-df522db1d617); for other PC 124 employers the end is unknown, because the agreement of 26 June 2023 (181687/CO/124) is generally binding by royal decree of 12 September 2024 and no repeal of that decree is archived. A company agreement in construction may still grant them. White-collar staff of construction companies under PC 200 keep, as far as the archive shows, the PC 200 sector eco-cheques (agreement of 9 June 2016: June-to-May reference period, paid in June, pro rata for an incomplete period; lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628).","The Gazette annex and the coordinated text use U+FFFD or '°' for the degree sign in 'artikel 28, 1°'; quotes stop before it.","For Flie: Flie does not calculate eco-cheques. Contract start and end dates and approved absence types in Flie could serve as input for a payroll provider's pro rata calculation, but the classification of absence days (paid, suspended under art. 28, 1°, assimilated) belongs to payroll. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The statement that the original rule entered into force together with art. 19quater rests on art. 9 of the annexed agreement (evidence e15); art. 6 holds three calculation bases (§ 1 entry and exit, § 2 change of category, § 3 suspension) with one actor and one consequence, so the record is kept as one proposition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e12","e11"],"note":"National agreement no. 98, art. 6, as changed by agreement no. 98bis: arts. 2 and 3 of 98bis apply to eco-cheques issued from 1 January 2011. An earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-0f07f6c1861030e82e10e41e (context by lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.10. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De schriftelijke individuele afwijking die de aanvrager ontvangen heeft van de bevoegde ambtenaar moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek.
```

### labour-act-1971 p-abb8772fdeca0eb1eabd55b5 (cited by lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.11. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen.
Onderafdeling 4. - Loon.
```

### labour-act-1971 p-7b7b4e6eb61a3da721b2ce49 (context by lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.12. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Met loon wordt gelijkgesteld :
1.1. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind ontvangt overeenkomstig de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.2. het geld of de in geld waardeerbare voordelen dat het kind, zijn vader, moeder of voogd ontvangt in strijd met de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.3. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind, zijn vader, moeder of voogd ontvangt ingevolge het verrichten van arbeid door het kind, verboden op grond van artikel 7.1 of ingevolge het uitvoeren van een werkzaamheid door het kind waarvoor geen individuele afwijking, zoals bedoeld bij artikel 7.2 werd toegestaan.
2. Onverminderd de bepalingen van de artikelen 7.13 en 7.14 is de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van overeenkomstige toepassing op het in 1 bedoelde loon van het kind.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (context by lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (cited by lk-b740989b-154d-4f4b-aef6-7ffb31326279, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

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

### labour-act-1971 p-5d0a561bb84f5e46f9d4566b (cited by lk-b740989b-154d-4f4b-aef6-7ffb31326279, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.3. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De bij artikel 7.2 bedoelde individuele afwijkingen kunnen enkel worden toegestaan op voorwaarde dat :
1.1. de persoon die de individuele afwijking aanvraagt zich ertoe verbindt erop toe te zien dat het uitvoeren van de bij artikel 7.2 bedoelde werkzaamheid, waarvoor de afwijking aangevraagd wordt, geen nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit niet in gevaar brengt en niet schadelijk is voor enig aspect van zijn welzijn;
1.2. de vader, moeder of de voogd, voorafgaand hun schriftelijke toelating geven voor het uitvoeren van deze werkzaamheid;
1.3. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende algemene voorwaarden die de Koning kan bepalen voor het uitvoeren van deze werkzaamheid, na te leven;
1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven.
2. Deze individuele afwijkingen worden maar toegestaan voor een bepaalde tijd en voor een bepaalde werkzaamheid.
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (context by lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-25f9b0ff362a185c4190da2a (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 7. De Rijksdienst voor Sociale Zekerheid bezorgt jaarlijks, uiterlijk op 1 juni, aan de ministers van Werk, Sociale Zaken en Financiën een verslag met betrekking tot het gebruik van de vrijwillige overuren, zoals bedoeld in artikel 25bis van de Arbeidswet van 16 maart 1971, in het voorafgaande kalenderjaar.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c9752298e6496306b6c58778 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027.
Het akkoord van de werknemer dat vóór 1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan.
Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan.
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c1a57754649aa12425fd8167 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 9. In artikel 153, eerste lid, 1°, van het Sociaal Strafwetboek, worden de woorden "een werknemer of" opgeheven.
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

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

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

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### labour-act-1971 p-6b4a079e62415b622caf782f (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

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

### labour-act-1971 p-45521bacb179f4b394b39679 (cited by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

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

### labour-act-1971 p-0ec5088b892517cd43f0ded6 (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.9. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen.
De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens één maand, te rekenen van de indiening van de geldige aanvraag.
```

### labour-act-1971 p-732901de47fb9a9845ea42ae (cited by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.4. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Binnen de grenzen bepaald door deze afdeling stelt de Koning de voorwaarden en nadere regelen vast voor het uitvoeren van de werkzaamheden waarvoor een individuele afwijking bedoeld bij artikel 7.2 kan toegestaan worden, onder andere inzake het aanvangs- en einduur, de duur en de frequentie van deze werkzaamheden, alsmede inzake de rusttijden.
2. Voor werkzaamheden van een kind tot en met 6 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 19 uur.
3. Voor werkzaamheden van een kind van 7 tot en met 11 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 22 uur.
4. Voor werkzaamheden van een kind van 12 tot 15 jaar of dat nog onderworpen is aan de voltijdse leerplicht kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 23 uur.
```

### labour-act-1971 p-89d4f0389f29a19cc1a11f78 (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.5. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De Koning stelt de nadere procedureregelen vast tot het verkrijgen van de in artikel 7.2 bedoelde individuele afwijking.
Hij wijst de ambtenaren aan die deze individuele afwijkingen kunnen toestaan.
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

### child-labour-royal-decree-1993-03-11 p-5fe4bb79acde3f694333660d (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 5. De Inspecteur-generaal van de Inspectie van de Sociale Wetten van de Administratie van de Arbeidsbetrekkingen en reglementering van het Ministerie van Tewerkstelling en Arbeid wordt belast met het verlenen van individuele afwijkingen bedoeld in artikel 7.2 van voormelde wet.
Bij afwezigheid wordt hij vervangen door de hoofdinspecteur-directeur van dezelfde administratie met de meeste graadanciënniteit.
```

### child-labour-royal-decree-1993-03-11 p-7dc7996ed6a2ac1357dfe92a (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 17. <Ingevoegd bij KB 1999-05-31/34, art. 2; Inwerkingtreding : 15-06-1999> Een secretaris en een adjunct-secretaris worden belast met het bijstaan van de Adviesraad en de werkgroepen.
De secretaris en de adjunct-secretaris worden aangewezen door de Minister bevoegd inzake tewerkstelling en arbeid en gekozen uit de personeelsleden van het Ministerie van Tewerkstelling en Arbeid.
Hoofdstuk IV. <Ingevoegd bij KB 1999-05-31/34, art. 1; Inwerkingtreding : 15-06-1999> - Slotbepalingen.
```

### child-labour-royal-decree-1993-03-11 p-2f3468aa173e82238370332d (cited by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 18. (oud art. 8) Dit besluit heeft uitwerking met ingang van 1 februari 1993. <KB 1999-05-31/34, art. 1, 002; Inwerkingtreding : 15-06-1999>
```

### child-labour-royal-decree-1993-03-11 p-411fde9fbeb18aa2f4abd985 (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 19. (oud art. 9) Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit. <KB 1999-05-31/34, art. 1, 002; Inwerkingtreding : 15-06-1999>
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c5a0e00693e5bd052c361646 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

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
Dossiernummer : 2026051809
Naar boven
Naar boven
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-abe38a8be61fbd4d86700f45 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Titel
2026201466
18 MEI 2026. - Wet houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201466
bladzijde: 29768
Dossiernummer: 2026-05-18/09
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1971031602 2015205102 2010A09589
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-6491765f99fa656867a79d08 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (context by lk-fc876204-834e-4308-a492-f7c53de4dfde; excerpt; retrieve the complete passage with source.passages)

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
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door de werkgever worden bewaard gedurende een periode van 5 jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid die tijdens de arbeidsregeling, bedoeld in dit artikel, van toepassing zijn. De overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke de arbeidsregeling, bedoeld in dit artikel, wordt toegepast zonder de maximale duur van zes maanden bedoeld in het tweede lid te overschrijden. Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd.
Een afschrift van de overeenkomst bedoeld in het vierde lid wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in het vierde lid, of een afschrift ervan, moet zich, gedurende de periode waarop ze betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de 
[... 332 more characters]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### flexi-job-act-2015-11-16 p-f1c160fcdf42a9afa201be99 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 31.De [1 91 uren]1 als bedoeld in [1 artikel 26bis, § 2bis, eerste lid]1, van de arbeidswet van 16 maart 1971, die op vraag van de werknemer niet moeten worden ingehaald, worden verhoogd tot 300 uren per kalenderjaar bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het paritair comité voor het hotelbedrijf (PC 302).
Zij worden verhoogd tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.
----------
(1)<W 2016-08-03/17, art. 25, 003; Inwerkingtreding : 01-01-2016>
```

### flexi-job-act-2015-11-16 p-df8bf2bbf90f3a6131585f5e (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 31/1.[1 De [2 360 uren]2 bedoeld in artikel 25bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971 worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comité voor het hotelbedrijf (PC 302), die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 49, 007; Inwerkingtreding : 15-02-2018>
(2)<W 2026-05-18/09, art. 4, 018; Inwerkingtreding : 01-04-2026>
```

### flexi-job-act-2015-11-16 p-777b6cbeaf69a9d8960a0eaa (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 32.
<Opgeheven bij W 2026-05-18/09, art. 5, 018; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-cfefbe4c84cc587e828a584e (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 44. Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten.
De Koning kan de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, toepasselijk verklaren op de zwangere werkneemsters die niet onder die bepalingen vallen.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-8dd885806e7bf645e3bb084c (cited by lk-fc876204-834e-4308-a492-f7c53de4dfde)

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

### labour-act-1971 p-0f2c99baac6e50da0355314b (context by lk-fc876204-834e-4308-a492-f7c53de4dfde)

```text
Art. 38quater. <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998> § 1. De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren.
De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34.
§ 2. Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door de Koning voor de werkgevers die niet onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 3. Bij ontstentenis van een collectieve arbeidsovereenkomst gesloten in toepassing van § 2 of van een koninklijk besluit, wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt.
§ 4. Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval.
HOOFDSTUK IV. - Moederschapsbescherming.
```

### labour-relations-commission-annual-report-2023 p-ea761e342d3be4ca35fd3495 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
De Administratieve Commissie ter regeling van de arbeidsrelatie JAARVERSLAG 2023
3.13. Koninklijk besluit van 7 juni 2013 tot uitvoering van artikel 337/2,
```

### labour-relations-commission-annual-report-2023 p-b9f9ef4a6e1ed2f1869562cf (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
§3, van de programmawet (I) van 287 december 2006 wat betreft de aard
van de arbeidsrelaties die bestaan in het kader van de uitoefening van
sommige onroerende werkzaamheden
```

### labour-relations-commission-annual-report-2023 p-f41d707a3b87d586a891fcb6 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1. §1. Voor de toepassing van dit besluit moet worden verstaan onder:
1. “de wet“: de programmawet (I) van 27 december 2006;
2. “de onderneming“: de onderneming die de werken uitvoert of de onderneming die de werken uitvoert
en waarin de persoon die de werken uitvoert aandelen bezit.
```

### labour-relations-commission-annual-report-2023 p-37d321e1b3a0b0cca9f045b3 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
§2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten
opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook
binnen het toepassingsgebied van één van de volgende bepalingen vallen:
1. artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2. artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal
leden ervan;
3. artikel 1, §1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal
leden ervan;
4. artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-,
machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### labour-relations-commission-annual-report-2023 p-06af2bb9e340670d7f591f89 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch
risico,zoals dit onder meer het geval is:
1. bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen
middelen, of,
2. bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van
de onderneming, of,
3. bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware
fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het
bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en
beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval
is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van
de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het
aankoop en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het
onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de
prestaties;
geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen
```

### labour-relations-commission-annual-report-2023 p-71e905d61bbc49066f9a951c (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan
te werven of zich te laten vervangen;
45
JAARVERSLAG 2023 De Administratieve Commissie ter regeling van de arbeidsrelatie
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant,
zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die
kenmerkend zijn voor de onderneming, zoals logo’s, belettering op voertuigen, uithangborden of publicitaire
slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of
huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag-
of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen
eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de
onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### labour-relations-commission-annual-report-2023 p-113b852e81770eeee189942d (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 3. De Eerste Minister, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor
Zelfstandigen en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering
van dit besluit.
46
```

### programme-act-2006-12-27 p-36b798a508a2a69aa05bf051 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 337/1.[1 � 1. Dit hoofdstuk is van toepassing op de arbeidsrelaties die bestaan in het raam van :
1� de uitoefening van de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2� de uitoefening van de activiteit die erin bestaat om voor rekening van derden alle soorten bewakings- en/of toezichtsdiensten uit te oefenen;
3� het vervoer van goederen en of personen voor rekening van derden, met uitzondering van de ambulancediensten en het vervoer van personen met een handicap;
4� De activiteiten die vallen onder het toepassingsgebied van het paritair comit� voor de schoonmaak, die nog niet beoogd worden in 1�.
� 2. De in de eerste paragraaf bepaalde lijst kan door de Koning worden uitgebreid, nadat het advies werd ingewonnen van :
1) het Directiecomit� van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst zoals bepaald in artikel 6 van het Sociaal Strafwetboek,
2) de bevoegde paritaire comit�s of subcomit�s. Dit advies wordt gegeven door de Nationale Arbeidsraad wanneer verschillende paritaire comit�s bevoegd zijn. Bij ontstentenis van bevoegd of werkend paritair comit� of subcomit� wordt dit advies gegeven door de Nationale Arbeidsraad,
3) de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld.
Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan door de Minister bevoegd voor Werk, de Minister bevoegd voor Sociale Zaken of de Minister bevoegd voor [2 het sociaal statuut der zelfstandigen]2.
Indien binnen de gestelde termijn geen eensluidend eenparig advies werd verstrekt, kan de Koning de betrokken sector(en), beroep(en), categorie(�n) van beroepen of beroepsactiviteit(en), slechts bij een besluit vastgesteld na overleg in de Ministerraad onder de toepassing van dit hoofdstuk brengen.
De in het tweede lid bedoelde ministers kunnen de in het eerste lid vermelde organen hetzij op hun eigen initiatief hetzij op vraag van het bevoegde paritaire comit� of subcomit�, de Nationale Arbeidsraad, de Hoge Raad voor de Zelfstandigen en de K.M.O.of van de organisaties die erin vertegenwoordigd zijn, verzoeken hun adviezen te verstrekken.
Indien de bevoegde ministers gelijktijdig meerdere verzoeken ontvangen om een advies te vragen aan de in het eerste lid vermelde organen, bepalen ze een kalender voor de indiening van de desbetreffende adviesaanvragen.
� 3. Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties.
Wordt begrepen onder familiale arbeidsrelaties :
a) de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden zoals bedoeld in de wet van 23 november 1998 tot invoering van de wettelijke samenwoning;
b) de arbeidsrelaties tussen een vennootschap en een natuurlijk persoon, waarbij de natuurlijk persoon een bloedverwant of aanverwant is tot de derde graad van, of wettelijk samenwoont met, hetzij degene die alleen hetzij zij die samen, meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 9, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2019-05-07/07, art. 35, 036; Inwerkingtreding : 01-04-2019>
```

### programme-act-2006-12-27 p-f5ea0ab9f4a550c0ddaf3a60 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 337/2. [1 � 1. De in artikel 337/1 bedoelde arbeidsrelaties, worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld :
a) ontstentenis van enig financieel of economisch risico in hoofde van diegene die de werkzaamheden uitvoert, zoals dit onder meer het geval is :
- bij ontstentenis van een persoonlijke en substanti�le investering in de onderneming met eigen middelen, of,
- bij ontstentenis van een persoonlijke en substanti�le deelname in de winsten en de verliezen van de onderneming;
b) ontstentenis van verantwoordelijkheid en beslissingsmacht aangaande de financi�le middelen van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
c) ontstentenis van beslissingsmacht over het aankoopbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
d) ontstentenis van beslissingsmacht over het prijsbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert, behoudens wanneer de prijzen wettelijk zijn vastgelegd;
e) de ontstentenis van resultaatsverbintenis betreffende de overeengekomen arbeid;
f) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert;
g) het zelf geen werkgever zijn van persoonlijk en vrij aangeworven personeel of het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
h) het zich niet voordoen als een onderneming ten overstaan van andere personen of hoofdzakelijk of gewoonlijk voor ��n medecontractant werken;
i) in ruimtes werken waarvan men niet de eigenaar of de huurder is of werken met materiaal dat ter beschikking wordt gesteld, gefinancierd of gewaarborgd door de medecontractant.
� 2. Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn.
Dit vermoeden kan worden weerlegd door alle middelen van recht, onder andere op basis van de in deze wet bepaalde algemene criteria.
� 3. De Koning kan volgens dezelfde procedure als deze bepaald in artikel 335, specifieke criteria bepalen die eigen zijn aan ��n of meerdere sectoren, ��n of meerdere beroepen of ��n meerdere categorie�n van beroepenof ��n of meerdere beroepsactiviteiten die Hij bepaalt, en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen.
Deze criteria dienen elementen te bevatten die verband houden met een socio-economische afhankelijkheid of juridische ondergeschiktheid.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 10, 015; Inwerkingtreding : 21-09-2012>
HOOFDSTUK V/2. [1 - Vermoeden betreffende de aard van de arbeidsrelatie voor de digitale platformen die opdrachten geven.]1
----------
```

### programme-act-2006-12-27 p-99ed02cb476a0226e91e353f (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
(1)<Ingevoegd bij W 2022-10-03/06, art. 14, 044; Inwerkingtreding : 01-01-2023>
```

### construction-labour-relations-royal-decree-2013-06-07 p-e724ae7986ec5754f147c238 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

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
Inhoudstafel van 25 juni 2013
Numac : 2013203501
2013203501
```

### construction-labour-relations-royal-decree-2013-06-07 p-0542dc753c47b2c702379999 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 JUNI 2013. - Koninklijk besluit tot uitvoering van artikel 337/2, § 3, van de programmawet (I) van 27 december 2006 wat betreft de aard van de arbeidsrelaties die bestaan in het kader van de uitoefening van sommige onroerende werkzaamheden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de programmawet (I) van 27 december 2006, artikel 337/2, § 3, ingevoegd bij de wet van 25 augustus 2012;
Gelet op het advies van de inspecteur van Financiën, gegeven op 4 maart 2013;
Gelet op het advies van het paritair comité voor de stoffering en de houtbewerking (PC 126), gegeven op 6 maart 2013;
Gelet op het advies van het paritair comité voor het bouwbedrijf (PC 124), gegeven op 14 maart 2013;
Gelet op het advies van het paritair comité voor de metaal-, machine- en elektrische bouw (PC 111), gegeven op 18 maart 2013;
Gelet op het advies van de Hoge Raad voor de Zelfstandigen en de K.M.O.'s, gegeven op 18 maart 2013;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 21 maart 2013;
Gelet op het advies van het Directiecomité van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst, gegeven op 22 maart 2013;
Gelet op het advies van het paritair subcomité voor de elektriciens : installatie en distributie (PSC 149.01), gegeven op 27 maart 2013;
Gelet op advies 53.296/1 van de Raad van State, gegeven op 30 mei 2013 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Eerste Minister, de Minister van Sociale Zaken, de Minister van Zelfstandigen, de Minister van Werk en de Staatssecretaris voor de Bestrijding van sociale en fiscale fraude en op het advies van de in Raad vergaderde Ministers,
Nous avons arrêté et arrêtons :
```

### construction-labour-relations-royal-decree-2013-06-07 p-7703eab45d89716f788bdc62 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1. § 1. Voor de toepassing van dit besluit moet worden verstaan onder :
1° « de wet » : de programmawet (I) van 27 december 2006;
2° « de onderneming » : de onderneming die de werken uitvoert of de onderneming die de werken uitvoert en waarin de persoon die de werken uitvoert aandelen bezit.
```

### construction-labour-relations-royal-decree-2013-06-07 p-fda8de635dd50658c7f425a3 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
§ 2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten opgesomd in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen vallen :
1° artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2° artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
3° artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
4° artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### construction-labour-relations-royal-decree-2013-06-07 p-46bc135223c6fec54420a15c (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 2. De criteria bedoeld in artikel 337/2, § 1, van de wet worden vervangen als volgt :
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch risico, zoals dit onder meer het geval is :
1° bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen middelen, of,
2° bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van de onderneming, of,
3° bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het aankoop- en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant, zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die kenmerkend zijn voor de onderneming, zoals logo's, belettering op voertuigen, uithangborden of publicitaire slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag- of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### construction-labour-relations-royal-decree-2013-06-07 p-dc00b2de2b37863536feddda (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 3. De Eerste Minister, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 juni 2013.
ALBERT
Van Koningswege :
De Eerste Minister,
E. DI RUPO
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Zelfstandigen,
Mevr. S. LARUELLE
De Minister van Werk,
Mevr. M. DE CONINCK
De Staatssecretaris voor de Bestrijding van sociale en fiscale fraude,
J. CROMBEZ
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 27 december 2006, Belgisch Staatsblad van 28 december 2006.
Wet van 25 augustus 2012, Belgisch Staatsblad van 11 september 2012.
```

### construction-labour-relations-royal-decree-2013-06-07 p-4fa13276411003f21c80cdaa (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2013/06/07/2013203501/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 25 juni 2013
JUSTEL - Geconsolideerde wetgeving
```

### programme-act-2006-12-27 p-7108203ffceec1c9d0494415 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 337.
<Opgeheven bij W 2012-08-25/07, art. 16, 015; Inwerkingtreding : 21-09-2012>
Hoofdstuk V/1. [1 Vermoeden betreffende de aard van de arbeidsrelatie.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 8, 015; Inwerkingtreding : 21-09-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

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

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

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

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### cao-deposit-notice-2023-12-15 p-122d9885c548002599a6d196 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Statuut van de vakbondsafvaardigingen
- vervanging van overeenkomst nummer 172506 van 21/01/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183585/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het fonds voor bestaanszekerheid
- vervanging van overeenkomst nummer 173805 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183586/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nieuwe arbeidsregelingen
- vervanging van overeenkomst nummer 181239 van 03/07/2023
- geldigheidsduur : van 01/01/2024 tot 30/06/2025
- registratienummer : 183587/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerskosten
```

### cao-deposit-notice-2023-12-15 p-75072585d51f96525ed93e55 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- vervanging van overeenkomst nummer 174155 van 30/03/2022
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183588/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 173806 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183589/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
- registratienummer : 183590/CO/1490100.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, met opzeggingsbeding
- registratienummer : 183591/CO/1420200.
```

### cao-deposit-notice-2023-12-15 p-8d86f2bfe2c0534cf8c4a1f4 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 01/10/2023 tot 31/12/2024
- registratienummer : 183592/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerkosten
- vervanging van overeenkomst nummer 173490 van 18/01/2022
- uitvoering van overeenkomst nummer 183591 van 16/10/2023
- geldigheidsduur : m.i.v. 01/11/2023, voor onbepaalde duur
- registratienummer : 183593/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 177363 van 08/12/2022
- geldigheidsduur : m.i.v. 01/09/2023, voor onbepaalde duur
- registratienummer : 183594/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
```

### nar-cao-108-temporary-work-coordinated p-a4066e06c352bcce4773202e (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de
nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden bewezen
door de gebruiker.
[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume
bij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is
aan de aard van de opdracht.]1
Commentaar
Het begrip "gewone inactiviteitsdag", bedoeld in § 1, zoals het al is opgenomen in artikel 6 van de wet van 4
januari 1974 betreffende de feestdagen, heeft volgens het arrest van het Hof van Cassatie van 22 september 1980
betrekking op de inactiviteitsdagen die eigen zijn aan de arbeidsregeling die van toepassing is in de onderneming
of in een van de afdelingen van de onderneming, en niet op de gewone inactiviteitsdagen die eigen zijn aan de
arbeidsregeling die voor elke werknemer individueel geldt.
Afdeling II - Informatieverstrekking, raadpleging en betwistingen
Onderafdeling I - Gebruiker met een ondernemingsraad of een vakbondsafvaardiging
[Artikel 34
```

### nar-cao-108-temporary-work-coordinated p-37146261ce389e1db803172b (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk
semester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid.
1
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1).
cao 108/17. 24.07.2018
In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester
ter beschikking gesteld van de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vak-
bondsafvaardiging, ongeacht de concrete datum van het sociaal overleg:
1° Gedetailleerde informatie over het gebruik van opeenvolgende dagcontracten:
- Het aantal opeenvolgende dagcontracten in voorgaand semester
- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-
werkgesteld.
2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-
bruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld
worden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik
van opeenvolgende dagcontracten.
3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-
stentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per
schijf van opeenvolgende dagcontracten.
```

### nar-cao-108-temporary-work-coordinated p-75f5345b229089a1227b6c91 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt
jaarlijks geraadpleegd over het gebruik van opeenvolgende dagcontracten voor uitzendarbeid en de moti-
vatie om blijvend gebruik te maken van opeenvolgende dagcontracten. Deze informatie- en raadplegings-
verplichting moet samenvallen met één van de twee semestriële informatieverstrekkingen zoals voorzien
in § 1.
Commentaar
Het aantal opeenvolgende dagcontracten moet proportioneel zijn ten opzichte van de aangetoonde nood aan
flexibiliteit.
Het aantal uitzendkrachten per schijf van opeenvolgende dagcontracten wordt collectief en niet-nominatief mee-
gedeeld. Het indicatief modelformulier dat als bijlage bij deze overeenkomst is gevoegd, kan hiervoor gebruikt
worden. Indien gebruik wordt gemaakt van een bedrijfseigen systeem van informatieverstrekking moeten min-
stens de in het modelformulier opgenomen rubrieken worden weergegeven.
De informatie- en raadplegingsverplichting opgenomen in § 1 en § 2 heeft de bedoeling om het oneigenlijk ge-
bruik van opeenvolgende dagcontracten te bestrijden."]2
```

### nar-cao-108-temporary-work-coordinated p-ac0de99c0d447c7a3e1a998e (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 35
```

### nar-cao-108-3-temporary-agency-work-2022 p-79cfe269e8e0775b093810f1 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
- De organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en
Middelgrote Ondernemingen
- De Boerenbond
- “La Fédération wallonne de l’Agriculture”
- De Unie van socialprofitondernemingen
- Het Algemeen Christelijk Vakverbond van België
- Het Algemeen Belgisch Vakverbond
- De Algemene Centrale der Liberale Vakbonden van België
op 29 november 2022 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereen-
komst gesloten.
```

### nar-cao-108-3-temporary-agency-work-2022 p-67701f441734aac36ce69e8a (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 1
In artikel 34 van de collectieve arbeidsovereenkomst nr. 108 van 16
juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid, wordt paragraaf 1, 2°, als volgt
vervangen:
"2° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers
die zitting hebben in de ondernemingsraad en, bij ontstentenis van een ondernemingsraad, de
vakbondsafvaardiging, wordt het bewijs voor de nood aan flexibiliteit, dat de gebruiker krach-
tens artikel 33 moet aanleveren om gebruik te maken van opeenvolgende dagcontracten voor
uitzendarbeid, statistisch onderbouwd en kan dit aangevuld worden met elementen die aanto-
nen dat de gebruiker alternatieven heeft onderzocht voor het gebruik van opeenvolgende dag-
contracten voor uitzendarbeid."
cao nr. 108/3
-3-
```

### nar-cao-108-3-temporary-agency-work-2022 p-eb1a2c6b090bff4f7867db71 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 2
Deze collectieve arbeidsovereenkomst wordt voor onbepaalde
tijd gesloten.
Ze treedt in werking op 1 januari 2023.
Ze heeft dezelfde geldigheidsduur en kan volgens dezelfde ter-
mijnen en nadere regels worden herzien of opgezegd als de collectieve arbeidsovereenkomst
die ze wijzigt. Zij kan op verzoek van de meest gerede ondertekenende partij geheel of ge-
deeltelijk worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes
maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een ge-
wone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en
amendementsvoorstellen indienen. De andere organisaties verbinden er zich toe deze binnen
een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 be-
treffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening
van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de perso-
nen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werk-
geversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goed-
gekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gedaan te Brussel op, negenentwintig november tweeduizend
tweeëntwintig.
```

### nar-cao-108-temporary-work-coordinated p-37ff7e0d2f78e84c01648b46 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. Wanneer wordt geconstateerd dat eventueel oneigenlijk gebruik wordt gemaakt van opeenvolgende dag-
contracten voor uitzendarbeid, wordt het geschil voorgelegd aan het paritair comité.
```

### nar-cao-108-temporary-work-coordinated p-1cd564fa59dba156d3fc16d6 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 3. Bij de rechtbanken kan maar beroep worden ingesteld indien de in § 1 en § 2 bepaalde procedure niet tot
een compromis heeft geleid.
2
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 2).
cao 108/18. 24.07.2018
Onderafdeling II - Gebruiker zonder ondernemingsraad of vakbondsafvaardiging
```

### nar-cao-108-temporary-work-coordinated p-a912797047f318a627127ef5 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 36
[§ 1. Dezelfde informatie zoals bepaald in artikel 34 van deze overeenkomst wordt voor elke betrokken ge-
bruiker en volgens dezelfde periodiciteit door het Fonds voor bestaanszekerheid voor de uitzendkrachten
ter beschikking gesteld van de representatieve werknemersorganisaties. Daartoe bezorgt elk uitzendkan-
toor de nodige gegevens aan het Fonds voor bestaanszekerheid voor de uitzendkrachten.]3
```

### nar-cao-108-3-temporary-agency-work-2022 p-b2cbd58fddd6413611ff0ea4 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Voor goedkeuring Voor goedkeuring
J.-P. Delcroix R. Delarue
Secretaris Voorzitter
Voor het Verbond van Belgische Ondernemingen
C. VERMEERSCH
cao nr. 108/3
-4-
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
M. DEWEVRE
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. DE GOLS
Voor het Algemeen Christelijk Vakverbond van België
M. VERJANS
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-f2eb84e3e94e1cd80644d0d0 (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 3. Wanneer er geen vakbondsafvaardiging is, mag de werkgever, niettegenstaande de bepalingen van het eerste
en het derde tot en met het vijfde lid van de vorige paragraaf, voorlopig een beroep doen op de tijdelijke ar-
beid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de
representatieve werknemersorganisaties waarvan sprake in het eerste lid van dezelfde paragraaf.
Indien er in de loop van eenzelfde kalenderjaar meerdere aanvragen zijn, is deze bepaling enkel van toepas-
sing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-
nemers wordt gedaan.
Ingeval de werkgever met toepassing van dit artikel geen beroep mag doen op tijdelijke arbeid, moet hij de-
ze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het be-
drag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd geno-
men.
```

### nar-cao-108-temporary-work-coordinated p-d492200b2426ca6cc882ecaa (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 4. In geval van tewerkstelling in het buitenland dient dezelfde procedure te worden gevolgd als voor de te-
werkstelling in het binnenland, met uitzondering evenwel van de in § 1, tweede lid bedoelde termijn van één
maand, die overschreden mag worden.
Gedurende de periode van tewerkstelling in het buitenland is de tijdelijke werknemer onderworpen aan het
algemeen stelsel van de sociale zekerheid of aan het stelsel van de overzeese sociale zekerheid.
Afdeling IV - Uitvoering van een uitzonderlijk werk
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
nachtarbeid hebben verricht of tewerkgesteld zijn in het
bouwbedrijf en arbeidsongeschikt zijn
107 28.03.2013 Cao betreffende het kliksysteem voor het behoud van de 10.04.2013 Algemeen verbindend verklaard bij KB van 7
aanvullende vergoeding in het kader van bepaalde stelsels van november 2013 (BS van 21 november 2013)
werkloosheid met bedrijfstoeslag
108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26
januari 2014 (BS van 10 februari 2014)
108/2 24.07.2018 Cao tot aanpassing van de cao nr. 108 van 16 juli 2013 betreffende 07.11.2018 Algemeen verbindend verklaard bij KB van 20
de tijdelijke arbeid en de uitzendarbeid januari 2019 (BS van 4 februari 2019)
108/3 29.11.2022 Cao tot wijziging van de cao nr. 108 van 16 juli 2013 betreffende 22.12.2022 Algemeen verbindend verklaard bij KB van 15
de tijdelijke arbeid en de uitzendarbeid januari 2023 (BS van 27 maart 2023)
109 12.02.2014 Cao betreffende de motivering van het ontslag 18.02.2014 Algemeen verbindend verklaard bij KB van 9
maart 2014 (BS van 20 maart 2014)
110 12.02.2014 Cao betreffende de techniek voor de omrekening van het "gezond- 18.02.2014 Algemeen verbindend verklaard bij KB van 9
heidsindexcijfer" (basis 2004 = 100) naar het "gezondheidsindex- maart 2014 (BS van 20 maart 2014)
cijfer" (basis 2013 = 100) in de collectieve arbeidsovereenkomsten
51.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
111 27.04.2015 Cao tot vaststelling, voor 2015 en 2016, van de voorwaarden voor 19.05.2015 Algemeen verbindend verklaard bij KB van 19
```

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
de toekenning van een bedrijfstoeslag in het kader van het stelsel juni 2015 (BS van 15 juli 2015)
van werkloosheid met bedrijfstoeslag voor sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en arbeids-
ongeschikt zijn
112 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015 en 19.05.2015 Algemeen verbindend verklaard bij KB van 19
2016, van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en
arbeidsongeschikt zijn
113 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015-2016, 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers in een zwaar beroep die worden ontslagen
114 27.04.2015 Cao tot vaststelling van de voorwaarden voor de toekenning van 19.05.2015 Algemeen verbindend verklaard bij KB van 19
een bedrijfstoeslag in het kader van de werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987 p-e5de4690e307dfe89bd5fd83 (cited by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-1be59d853ac438320f9e79d5 (context by lk-d159d78d-d242-44a5-999f-c713f03bc7b4)

```text
Art. 8ter. [1 � 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1� de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2� door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
� 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comit� voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
� 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anci�nniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comit� voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comit� voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
� 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
� 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### nar-cao-164-bicycle p-51a01b365c0ad7fefa9d0efd (cited by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
Artikel 5
De toekenning van de vergoeding wordt geplafonneerd op een af-
stand van maximum 20 kilometer per enkel traject.
cao nr. 164
-5-
HOOFDSTUK V – BEDRAG VAN DE FIETSVERGOEDING
```

### nar-cao-164-bicycle p-34540cdb280ebc7f5f541afe (cited by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
Artikel 6
Het basisbedrag van de vergoeding is 0,145 euro per met de fiets
afgelegde kilometer.
Dit bedrag wordt jaarlijks aangepast volgens het indexeringsmecha-
nisme zoals vastgesteld in artikel 178, § 3, eerste lid, 2° van het Wetboek van de Inkomsten-
belastingen 1992, namelijk door op het basisbedrag de coëfficiënt toe te passen die wordt ver-
kregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten vooraf-
gaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de
verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
Voor het jaar 2023 bedraagt de vergoeding 0,27 euro per met de
fiets afgelegde kilometer.
Commentaar
Het indexeringsmechanisme dat in deze bepaling wordt gebruikt,
moet ervoor zorgen dat het bedrag van de fietsvergoeding niet hoger ligt dan het maximale
fiscaal vrijgestelde bedrag.
HOOFDSTUK VI –TERUGBETALINGSTIJDSTIP
```

### nar-cao-164-bicycle p-ffe2c51b5c491b7cce8845f8 (context by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
Artikel 7
De tegemoetkoming van de werkgever wordt gestort ter gelegen-
heid van de betaalperiode die in de onderneming gebruikelijk is.
cao nr. 164
-6-
HOOFDSTUK VII – MODALITEITEN VOOR DE TERUGBETALING
```

### nar-cao-164-bicycle p-171c714859019f6e855b33b6 (context by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
Artikel 4
```

### nar-cao-164-bicycle p-58fb1b8ebc9a2fb4c661819a (cited by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
§ 1. De vergoeding wordt toegekend aan de werknemer die de verplaatsingen tussen zijn
woonplaats en zijn plaats van tewerkstelling regelmatig per fiets verricht.
cao nr. 164
-4-
```

### nar-cao-164-bicycle p-e670f7d2cff5ecc0865fa43a (cited by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
§ 2. Indien de werknemer voor die verplaatsingen gebruik maakt van verschillende ver-
voerswijzen, waaronder de fiets, heeft hij de mogelijkheid om voor elk daarvan een
vergoeding van zijn werkgever te ontvangen, op voorwaarde dat die verschillende ver-
goedingen betrekking hebben op hetzij verschillende gedeelten van het woon-werktra-
ject, hetzij hetzelfde traject (of hetzelfde gedeelte daarvan) dat in verschillende perio-
den van het jaar wordt afgelegd.
Commentaar
1. Uit de eerste paragraaf van deze bepaling vloeit voort dat deze collectieve arbeidsovereen-
komst betrekking heeft op regelmatige verplaatsingen met de fiets tussen de woonplaats
van de werknemer en zijn plaats van tewerkstelling, en niet op occasionele verplaatsingen.
Een voorbeeld: wanneer de werknemer zich ten minste één keer per week met de fiets van
zijn woonplaats naar het werk begeeft, wordt dit beschouwd als een regelmatige verplaat-
sing. Hetzelfde geldt voor de werknemer die in de zomer met de fiets naar het werk komt.
Bovendien mag het woord "regelmatig" geen belemmering vormen
voor de werknemer om bij wijze van test in het systeem voor de toekenning van een fiets-
vergoeding te stappen.
2. Uit de tweede paragraaf van deze bepaling vloeit voort dat voor eenzelfde afstand die op
hetzelfde moment wordt afgelegd niet meer dan één vergoeding kan worden toegekend
door de werkgever. Een werknemer die bijvoorbeeld een voltijds jaarabonnement voor de
trein heeft, kan geen vergoeding ontvangen wanneer hij af en toe met de fiets naar het werk
```

### nar-cao-164-bicycle p-b9fc6041e2dcecc04c906238 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff)

```text
komt. Bovendien moet de werknemer uit de abonnementsformules die in zijn onderneming
beschikbaar zijn, steeds de meest gepaste formule kiezen die het beste aansluit bij zijn
mobiliteitsbehoeften, rekening houdend met de frequentie van zijn woon-werktrajecten.
```

### nar-cao-164-bicycle p-4a7cb9ad341cb7dc2755f78a (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
§ 3. Deze collectieve arbeidsovereenkomst is niet van toepassing op het woon-werkverkeer
per fiets tussen 1 mei 2023 en 31 december 2023 van werknemers die tewerkgesteld
zijn in de paritaire comités die sinds 1 januari 2020 voor het eerst zijn samengesteld.
Commentaar
Deze collectieve arbeidsovereenkomst is een suppletieve collec-
tieve arbeidsovereenkomst.
In de sectoren of ondernemingen die een collectieve arbeidsover-
eenkomst hebben gesloten of sluiten die voorziet in de toekenning van een specifieke vergoe-
ding voor woon-werkverkeer per fiets, is die collectieve arbeidsovereenkomst van toepassing.
HOOFDSTUK III – DEFINITIE
```

### nar-cao-164-bicycle p-0313fc13869b425e8170af06 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 3
Voor de toepassing van deze collectieve arbeidsovereenkomst
wordt verstaan onder "fiets": een rijwiel, een gemotoriseerd rijwiel of een speed pedelec, zoals
gedefinieerd in het algemeen reglement op de politie van het wegverkeer, met dien verstande
dat de gemotoriseerde rijwielen en de speed pedelecs enkel in aanmerking komen wanneer
ze elektrisch worden aangedreven.
HOOFDSTUK IV – VOORWAARDEN VOOR DE TOEKENNING VAN DE FIETSVERGOE-
DING
```

### nar-cao-164-bicycle p-dfb8e7d7d4c0d47a691f208f (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 9
De interprofessionele organisaties die deze collectieve arbeidsover-
eenkomst ondertekenen, verbinden zich ertoe in de tweede helft van het jaar 2024 een eerste
evaluatie aan te vatten van de tenuitvoerlegging van de bepalingen van deze collectieve ar-
beidsovereenkomst.
Commentaar
Deze evaluatie heeft betrekking op de tenuitvoerlegging van de be-
palingen van deze collectieve arbeidsovereenkomst, en met name op de invloed ervan op het
vlak van de bevordering van het gebruik van de fiets voor het woon-werkverkeer, op de ge-
zondheid van de werknemers en op het aantal ongevallen op weg naar het werk en de ernst
daarvan, evenals op de door de regering geplande compensatiemaatregelen.
HOOFDSTUK IX – SLOTBEPALINGEN
```

### nar-cao-164-bicycle p-a18fc40941859168a257ac1b (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 10
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-
paalde tijd.
cao nr. 164
-7-
Ze treedt in werking op 1 mei 2023.
Ze kan op verzoek van de meest gerede ondertekenende partij wor-
den herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt,
moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan
aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe
die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op vierentwintig januari tweeduizend drieën-
twintig.
Voor het Verbond van Belgische Ondernemingen
M.-N. VANDERHOVEN
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
P. VAN WALLEGHEM
```

### nar-cao-164-bicycle p-dbc2d4f4cd65052ff1ba1273 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. SAYGIN
cao nr. 164
-8-
Voor het Algemeen Christelijk Vakverbond van België
P. VAN den BERGH
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
O. VALENTIN
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de
collectieve arbeidsovereenkomsten en de paritaire comités, vraagt de Nationale Arbeidsraad
dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
-------------------------
cao nr. 164
```

### nar-cao-164-bicycle p-0c9564fdbaa76405f6ba9323 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werknemers en op de
werkgevers die hen tewerkstellen.
cao nr. 164
-3-
```

### nar-cao-164-bicycle p-73264091c900d1551d0133f1 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
§ 2. Deze collectieve arbeidsovereenkomst doet geen afbreuk aan de op sector- of onder-
nemingsniveau gesloten collectieve arbeidsovereenkomsten die voorzien in de toeken-
ning van een specifieke vergoeding voor woon-werkverkeer per fiets. In dat geval zijn
de vastgestelde toekenningsmodaliteiten en bedragen van toepassing.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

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
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99, lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99, lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99, lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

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
Inhoudstafel van 1 april 2026
Numac : 2026200879
2026200879
```

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 194549 van 08/07/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198440/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198441/CO/1490100.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2028-2029
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
```

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
- registratienummer : 198491/CO/2250100.
PARITAIR SUBCOMITE VOOR DE BEDIENDEN VAN DE INRICHTINGEN VAN HET GESUBSIDIEERD VRIJ ONDERWIJS VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 02/03/2026, neergelegd op 03/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- Inrichtingen van het gesubsidieerd vrij onderwijs waarvan de maatschappelijke zetel gevestigd is in het Vlaams Gewest, en inrichtingen gesubsidieerd door de Vlaamse Gemeenschap, waarvan de maatschappelijke zetel in het Brussel Hoofdstedelijk Gewest gevestigd is en die bij de Rijksdienst voor Sociale Zekerheid ingeschreven zijn op de Nederlandse taalrol
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige mindervalide werknemers en werknemers met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198492/CO/2250100.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- niet van toepassing op :
- Handel in bier en drinkwaters en technische functies in de slagerij, spekslagerij en penserij
- onderwerp : Lonen
- vervanging van overeenkomst nummer 191692 van 15/01/2025
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 198493/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Maaltijdcheques
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
- registratienummer : 198494/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 198495/CO/1190000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978
- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten
- wijziging van overeenkomst nummer 156421 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198496/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement
- wijziging van overeenkomst nummer 176761 van 17/11/2022
- verlenging van overeenkomst nummer 176761 van 17/11/2022
- wijziging van overeenkomst nummer 181690 van 26/06/2023
```

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
- verlenging van overeenkomst nummer 181690 van 26/06/2023
- wijziging van overeenkomst nummer 181689 van 26/06/2023
- verlenging van overeenkomst nummer 181689 van 26/06/2023
- wijziging van overeenkomst nummer 181722 van 26/06/2023
- verlenging van overeenkomst nummer 181722 van 26/06/2023
- wijziging van overeenkomst nummer 181720 van 26/06/2023
- verlenging van overeenkomst nummer 181720 van 26/06/2023
- wijziging van overeenkomst nummer 183902 van 14/09/2023
- verlenging van overeenkomst nummer 183902 van 14/09/2023
- geldigheidsduur : van 01/04/2026 tot 31/12/2026
- registratienummer : 198497/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Toekenning aan sommige oudere arbeiders van een aanvullende vergoeding
- vervanging van overeenkomst nummer 197250 van 11/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2026
- registratienummer : 198498/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ERKENDE MAATSCHAPPIJEN VOOR SOCIALE HUISVESTING VAN HET WAALSE GEWEST
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 10/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
```

### nar-cao-table-2026-04 p-482137d899c15f3fdcd0e7d8 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
beroep en 35 jaar beroepsverleden aantonen, die een lange
loopbaan hebben, of die tewerkgesteld waren in een onderneming
in moeilijkheden of in herstructurering
156 15.07.2021 Cao tot vaststelling, voor 2021 en 2022, van het interprofessioneel 26.08.2021 Algemeen verbindend verklaard bij KB van 16
kader voor de aanpassing naar 55 jaar van de leeftijdsgrens, wat de september 2021 (BS van 28 oktober 2021)
toegang tot het recht op uitkeringen voor een landingsbaan betreft,
voor werknemers met een lange loopbaan, zwaar beroep of uit een
onderneming in moeilijkheden of herstructurering
157 15.07.2021 Cao tot vaststelling, van 1 januari 2023 tot 30 juni 2023, van het 26.08.2021 Algemeen verbindend verklaard bij KB van 16
interprofessioneel kader voor de aanpassing naar 55 jaar van de september 2021 (BS van 28 oktober 2021)
leeftijdsgrens, wat de toegang tot het recht op uitkeringen voor een
landingsbaan betreft, voor werknemers met een lange loopbaan,
die een zwaar beroep uitoefenen of tewerkgesteld zijn in een
onderneming in moeilijkheden of herstructurering
158 15.07.2021 Cao tot toewijzing van een deel van de loonmarge aan het 30.08.2021 Algemeen verbindend verklaard bij KB van 16
wegwerken van het onderscheid tussen arbeiders en bedienden september 2021 (BS van 4 oktober 2021)
inzake aanvullende pensioenen
61.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
```

### nar-cao-table-2026-04 p-5cfe90c14dd0bc08166ad85e (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
159 15.07.2021 Cao tot vaststelling van een regeling van volledige schorsing van 30.08.2021 Algemeen verbindend verklaard bij KB van 16
de uitvoering van de arbeidsovereenkomst en/of een regeling van september 2021 (BS van 4 oktober 2021)
gedeeltelijke arbeid bij gebrek aan werk wegens economische
oorzaken voor bedienden als gevolg van de sociaaleconomische
toestand ten gevolge van de coronacrisis
160 19.11.2021 Cao houdende invoering van een gerechtvaardigde afwezigheid 30.11.2021 Algemeen verbindend verklaard bij KB van 23
van het werk voor een Covid-19-test op basis van de Self december 2021 (BS van 25 maart 2022)
Assessment Testing Tool
161 27.09.2022 Cao betreffende het recht om een vorm van werk met meer 19.10.2022 Algemeen verbindend verklaard bij KB van 7
voorspelbare en zekere arbeidsvoorwaarden te vragen november 2022 (BS van 19 december 2022)
162 27.09.2022 Cao tot invoering van een recht om een flexibele werkregeling aan 19.10.2022 Algemeen verbindend verklaard bij KB van 7
te vragen november 2022 (BS van 19 december 2022)
162/1 24.01.2023 Cao tot wijziging van de cao nr. 162 van 27 september 2022 tot 09.02.2023 Algemeen verbindend verklaard bij KB van 7
invoering van een recht om een flexibele werkregeling aan te april 2023 (BS van 19 mei 2023)
vragen
163 24.01.2023 Cao tot invoering van een kader gericht op de harmonisering van 09.02.2023 Algemeen verbindend verklaard bij KB van 7
de aanvullende pensioenen tussen arbeiders en bedienden in april 2023 (BS van 19 mei 2023)
sectoren met meerdere spiegel-paritairecomites en de onder hen
ressorterende ondernemingen
164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7
```

### nar-cao-table-2026-04 p-af8b63a82e21d27574bbec81 (cited by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)
en zijn plaats van tewerkstelling
62.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
165 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 30 juni 21.06.2023 Algemeen verbindend verklaard bij KB van 5
2025, van de voorwaarden voor de toekenning van een juli 2023 (BS van 25 juli 2023)
bedrijfstoeslag in het kader van de werkloosheid met
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij
worden ontslagen
166 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 30 juni 21.06.2023 Algemeen verbindend verklaard bij KB van 5
2025, van de voorwaarden voor de toekenning van een juli 2023 (BS van 8 augustus 2023)
bedrijfstoeslag in het kader van het stelsel van werkloosheid met
bedrijfstoeslag voor sommige oudere werknemers die worden
ontslagen en die 20 jaar hebben gewerkt in een regeling van
nachtarbeid, die hebben gewerkt in een zwaar beroep of die hebben
gewerkt in het bouwbedrijf en arbeidsongeschikt zijn
167 30.05.2023 Cao tot invoering, voor de periode van 1 juli 2023 tot 30 juni 2025, 21.06.2023 Algemeen verbindend verklaard bij KB van 5
van een stelsel van bedrijfstoeslag voor sommige oudere juli 2023 (BS van 14 juli 2023)
```

### nar-cao-table-2026-04 p-64ea0d627b2b73178a3740d5 (context by lk-05d3cb71-2149-4869-a045-a379854792ff, lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
werknemers met een lange loopbaan die worden ontslagen
168 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 31 21.06.2023 Algemeen verbindend verklaard bij KB van 5
december 2024, van de voorwaarden voor de toekenning van de juli 2023 (BS van 4 augustus 2023)
vrijstelling van de verplichting van aangepaste beschikbaarheid
voor oudere werknemers die worden ontslagen vóór 1 januari 2025
in het raam van een stelsel van werkloosheid met bedrijfstoeslag,
die 20 jaar hebben gewerkt in een stelsel van nachtarbeid, die in
een zwaar beroep hebben gewerkt of in de bouwsector
tewerkgesteld werden en arbeidsongeschikt zijn, die tewerkgesteld
werden in een zwaar beroep en 35 jaar beroepsverleden aantonen,
die een lange loopbaan hebben, of die tewerkgesteld waren in een
onderneming in moeilijkheden of in herstructurering
63.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
169 30.05.2023 Cao tot vaststelling, voor de periode van 1 januari 2025 tot 31 21.06.2023 Algemeen verbindend verklaard bij KB van 5
december 2026, van de voorwaarden voor de toekenning van de juli 2023 (BS van 8 augustus 2023)
vrijstelling van de verplichting van aangepaste beschikbaarheid
voor oudere werknemers die worden ontslagen vóór 1 juli 2025 in
het raam van een stelsel van werkloosheid met bedrijfstoeslag, die
```

### nar-cao-164-bicycle p-0a90d4ab4e9bc3242e4107db (cited by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 164
------------------------------------------------------------------------
Zitting van dinsdag 24 januari 2023
------------------------------------------------
Collectieve arbeidsovereenkomst betreffende de tegemoetkoming van de werkgever voor de
verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerk-
stelling
x x x
3.195
3.316
Blijde Inkomstlaan, 17-21 - 1040 Brussel
Tel: 02 233 88 11 - Fax: 02 233 89 38 - E-mail: cntgreffe-nargriffie@nar-cnt.be - Website: www.nar-cnt.be
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 164 VAN 24 JANUARI 2023 BETREF-
FENDE DE TEGEMOETKOMING VAN DE WERKGEVER VOOR DE VERPLAATSINGEN
PER FIETS VAN DE WERKNEMER TUSSEN ZIJN WOONPLAATS EN ZIJN PLAATS VAN
TEWERKSTELLING
------------------------
Gelet op de wet van 5 december 1968 betreffende de collectieve
arbeidsovereenkomsten en de paritaire comités;
Overwegende de aanbeveling nr. 19 van 9 november 2005 waarin
```

### nar-cao-164-bicycle p-4b704bde073af81aeebdd30e (context by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
de Nationale Arbeidsraad de sectoren en ondernemingen aanbeveelt dat zij in het kader van
hun overleg over duurzame woon-werkvervoersmiddelen de eventuele toekenning van een
fietsvergoeding in overweging zouden nemen;
Overwegende de aanbeveling nr. 27 van 23 april 2019 waarin de
sociale partners de paritaire comités en de ondernemingen naar aanleiding van de in de Nati-
onale Arbeidsraad gesloten akkoorden van 1 april 2019 aanbevelen om, met name om de
keuze voor alternatieve vervoersvormen te stimuleren, gebruik te maken van het mobiliteits-
budget zoals ingevoerd bij de wet van 17 maart 2019, evenals de fietsvergoeding;
Overwegende het begeleidende advies nr. 2.351 dat de Nationale
Arbeidsraad op 24 januari 2023 heeft uitgebracht;
Overwegende het begeleidende advies nr. 2.343 dat de Nationale
Arbeidsraad en de Centrale Raad voor het Bedrijfsleven op 24 januari 2023 hebben uitge-
bracht;
Overwegende de wens van de sociale partners om het gebruik van
duurzame vervoerswijzen, waaronder de fiets, in het kader van het woon-werkverkeer aan te
moedigen;
Overwegende de wens van de sociale partners om de bepalingen
van deze collectieve arbeidsovereenkomst onlosmakelijk te koppelen aan de inwerkingtreding
van de regelgeving waarin het door de regering beoogde compensatiemechanisme wordt vast-
gesteld;
```

### nar-cao-164-bicycle p-a43175e73fc31502ffbe4bbb (context by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Hebben de navolgende interprofessionele organisaties van werkge-
vers en van werknemers:
- Het Verbond van Belgische Ondernemingen
-2-
- De organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en
Middelgrote Ondernemingen
- De Boerenbond
- “La Fédération wallonne de l’Agriculture”
- De Unie van socialprofitondernemingen
- Het Algemeen Christelijk Vakverbond van België
- Het Algemeen Belgisch Vakverbond
- De Algemene Centrale der Liberale Vakbonden van België
op 24 januari 2023 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst
gesloten.
HOOFDSTUK I – ONDERWERP VAN DE OVEREENKOMST
```

### nar-cao-164-bicycle p-d3d8840d059340fdd4762a41 (cited by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 1
Deze collectieve arbeidsovereenkomst heeft tot doel de toeken-
ningsvoorwaarden, het bedrag en de modaliteiten voor de tegemoetkoming van de werkgever
voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van
tewerkstelling te regelen.
HOOFDSTUK II – TOEPASSINGSGEBIED
```

### nar-cao-164-bicycle p-5e1ba367ed4f3aa9dadf7941 (context by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 2
```

### collective-agreements-act-1968 p-6c6820da51515252faf89b69 (context by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Tekst
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (cited by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (context by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### nar-cao-68-binding-royal-decree-1998 p-cebba5999f63dc7685530551 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst heeft tot doel de eerbiediging van de persoonlijke levenssfeer van de werknemers in de onderneming en de bescherming van hun waardigheid en de vrijwaring van het fundamenteel recht hierop te waarborgen door, rekening houdend met de behoeften van een goede werking van de onderneming, de doeleinden en voorwaarden te bepalen waaronder camerabewaking op de arbeidsplaats met of zonder bewaring van de beelden kan ingevoerd worden.
Commentaar
De onderhavige collectieve arbeidsovereenkomst schrijft zich in in de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van de persoonsgegevens voor wat de camerabewaking betreft die onder het toepassingsgebied van de wet ressorteert en waarborgt de toepassing ervan.
Deze wet is van toepassing op camerabewaking van zodra de beelden niet alleen worden opgenomen en onmiddellijk weergegeven maar ook bewaard worden, zoals uiteengezet door de Commissie voor de bescherming van de persoonlijke levenssfeer in haar advies nr. 14/95 van 7 juni 1995 betreffende de toepasselijkheid van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van de persoonsgegevens op beeldopnamen en de gevolgen ervan.
De principes van de genoemde wet van 8 december 1992, met name het finaliteitsprincipe, het proportionaliteitsprincipe en de informatieverplichting, worden in deze collectieve arbeidsovereenkomst geconcretiseerd naar de arbeidsplaats toe.
Aangezien deze principes beschouwd worden als waarborgen die essentieel kunnen geacht worden voor de bescherming van de persoonlijke levenssfeer, voert deze overeenkomst ze ook in voor camerabewaking die op dit ogenblik niet onder het toepassingsgebied van de wet van 8 december 1992 ressorteert. Op deze wijze zet de overeenkomst de richtlijn 95/46/EG van 24 oktober 1995 van het Europees parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrij verkeer van die gegevens, naar het Belgisch recht om voor wat de camerabewaking op de arbeidsplaats betreft.
Bovendien wil deze collectieve arbeidsovereenkomst rekening houden met de wettelijke en conventionele bepalingen inzake informatie en consultatie van de werknemersvertegenwoordigers. In deze context werd ervoor geopteerd om, waar dit voor de bescherming van de persoonlijke levenssfeer noodzakelijk geacht werd, in een aantal bijkomende waarborgen te voorzien die volledig kaderen in de voor de sociale verhoudingen gekenmerkte en algemeen aanvaarde procedures.
HOOFDSTUK II. - Definitie
```

### nar-cao-68-binding-royal-decree-1998 p-ca632064e5bb74c69b6c0a08 (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 2. Voor de toepassing van deze collectieve arbeidsovereenkomst dient onder camerabewaking te worden verstaan elk bewakingssysteem met één of meer camera's dat ertoe strekt om bepaalde plaatsen of activiteiten op de arbeidsplaats te bewaken vanuit een punt dat zich geografisch op een afstand van die plaatsen of activiteiten bevindt met of zonder het oog op bewaring van de beeldgegevens die het inzamelt en overbrengt.
HOOFDSTUK III. - Toepassingsmodaliteiten
Afdeling I. - Algemene toepassingsmodaliteiten
```

### nar-cao-68-binding-royal-decree-1998 p-5e4f74aed70f9648d39a63fd (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 3. Camerabewaking op de arbeidsplaats met of zonder bewaring van de beeldgegevens is enkel toegelaten voor zover voldaan is aan de voorwaarden zoals bepaald in de artikelen 4 tot en met 11.
Onderafdeling 1. - Finaliteits- en proportionaliteitsprincipe
1. Finaliteit
```

### nar-cao-68-camera-surveillance p-16aaadc30bee52ba9498429c (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
scherming van de persoonlijke levenssfeer, voert deze overeenkomst ze ook in voor camerabewaking die op dit
ogenblik niet onder het toepassingsgebied van de wet van 8 december 1992 ressorteert. Op deze wijze zet de
overeenkomst de richtlijn 95/46/EG van 24 oktober 1995 van het Europees parlement en de Raad betreffende de
bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het
vrij verkeer van die gegevens, naar het Belgisch recht om voor wat de camerabewaking op de arbeidsplaats be-
treft.
Bovendien wil deze collectieve arbeidsovereenkomst rekening houden met de wettelijke en conventionele bepa-
lingen inzake informatie en consultatie van de werknemersvertegenwoordigers. In deze context werd ervoor ge-
opteerd om, waar dit voor de bescherming van de persoonlijke levenssfeer noodzakelijk geacht werd, in een aan-
tal bijkomende waarborgen te voorzien die volledig kaderen in de voor de sociale verhoudingen gekenmerkte en
algemeen aanvaarde procedures.
HOOFDSTUK II : DEFINITIE
```

### nar-cao-68-camera-surveillance p-ff1f1a1f2a6fde50ff2afe7a (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Artikel 2
Voor de toepassing van deze collectieve arbeidsovereenkomst dient onder camerabewaking te worden verstaan
elk bewakingssysteem met één of meer camera‟s dat ertoe strekt om bepaalde plaatsen of activiteiten op de ar-
beidsplaats te bewaken vanuit een punt dat zich geografisch op een afstand van die plaatsen of activiteiten be-
vindt met of zonder het oog op bewaring van de beeldgegevens die het inzamelt en overbrengt.
HOOFDSTUK III : TOEPASSINGSMODALITEITEN
Afdeling I - Algemene toepassingsmodaliteiten
```

### nar-cao-68-camera-surveillance p-c0065a3f980542b43018764e (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Artikel 3
Camerabewaking op de arbeidsplaats met of zonder bewaring van de beeldgegevens is enkel toegelaten voor
zover voldaan is aan de voorwaarden zoals bepaald in de artikelen 4 tot en met 11.
Onderafdeling 1 - Finaliteits- en proportionaliteitsprincipe
1. Finaliteit
```

### nar-cao-68-binding-royal-decree-1998 p-102bdf1dc17fe68004e82955 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 4. § 1.Camerabewaking op de arbeidsplaats is enkel toegelaten voor het nastreven van één van de volgende doeleinden :
1° de veiligheid en gezondheid;
2° de bescherming van de goederen van de onderneming;
3° de controle van het productieproces.
De controle van het productieproces kan betrekking hebben op zowel de machines als op de werknemers.
Als de controle enkel betrekking heeft op de machines, beoogt zij de goede werking ervan na te gaan.
Als de controle betrekking heeft op de werknemers, betreft zij de evaluatie en verbetering van de werkorganisatie;
4° de controle van de arbeid van de werknemer conform artikel 9, § 2.
Het nastreven van dit doeleinde mag niet tot gevolg hebben dat beslissingen en beoordelingen door de werkgever enkel gebaseerd worden op gegevens die via camerabewaking verkregen werden.
```

### nar-cao-68-camera-surveillance p-842421425a0e4778b6b320ac (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
de arbeidsrechtelijke context toe.
Meer recentelijk werden de volgende teksten aangenomen :
- de richtlijn 95/46/EG van 24 oktober 1995 van het Europees parlement en de Raad betreffende de bescher-
ming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrij
verkeer van die gegevens ;
- de gedragscode inzake de bescherming van de persoonsgegevens van de werknemers, door de Raad van Be-
stuur van de IAO tijdens zijn 267ste zitting van november 1996 aangenomen en waaraan de Nationale Ar-
beidsraad reeds tijdens de voorbereidende fase deelgenomen heeft, hetgeen geleid heeft tot zijn advies nr.
1.160 van 23 juli 1996.
Rekening houdend met deze elementen heeft de Nationale Arbeidsraad zijn benadering uit het advies nr. 1.160
voortgezet en heeft hij zich toegelegd op het Belgisch positieve recht en op de uitwerking van een aantal waar-
borgen ter bescherming van de persoonlijke levenssfeer van de werknemer op de arbeidsplaats.
In dit kader valt te noteren :
- dat op het vlak van de fundamentele rechten van het individu bij de grondwetsherziening van 1993 het recht
op eerbiediging van het privéleven uitdrukkelijk in artikel 22 van de Belgische grondwet ingeschreven werd ;
- dat op arbeidsrechtelijk vlak het principe leeft dat de relatie tussen werknemer en werkgever plaats heeft in
een sfeer van respect tussen partijen onderling. Dit wordt uitgedrukt in artikel 16, eerste lid van de wet van 3
juli 1978 betreffende de arbeidsovereenkomsten, dat bepaalt dat de werkgever en werknemer elkaar eerbied
en achting verschuldigd zijn.
c.a.o. 68/1. 16.6.1998
```

### nar-cao-68-camera-surveillance p-1e94d5a7664ada31b0b6e733 (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Op deze context sluit het initiatief van de sociale gesprekspartners aan : camerabewaking op de arbeidsplaats kan
in bepaalde gevallen immers repercussies hebben op de persoonlijke levenssfeer van de werknemer, zodat zij van
mening waren dat de toelaatbaarheids- en installatievoorwaarden van de camerabewaking op de arbeidsplaats
dienden vastgelegd te worden.
Gelet op het bijzondere karakter van deze bewaking en de specifieke omstandigheden waarin dit plaats heeft,
waren zij van oordeel dat deze materie tot de autonomie van de sociale gesprekspartners behoort zodat het onder
hun bevoegdheid ressorteert om hiervoor een kader uit te werken.
In dat perspectief hebben de in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkgeversorgani-
saties besloten om een collectieve arbeidsovereenkomst te sluiten om deze materie conventioneel te regelen.
Concreet omschrijft deze collectieve arbeidsovereenkomst wat onder camerabewaking op de arbeidsplaats moet
verstaan worden, onder welke voorwaarden camerabewaking toegelaten is en welke voorschriften terzake dienen
nageleefd te worden.
Deze regeling bevestigt en concretiseert de principes van de wet van 8 december 1992 tot bescherming van de
persoonlijke levenssfeer ten opzichte van de verwerking van de persoonsgegevens, met name het finaliteitsprinci-
pe, het proportionaliteitsprincipe en de voorafgaande informatieverplichting en werkt ze uit voor alle vormen van
camerabewaking op de arbeidsplaats ongeacht of de gegevens bewaard worden of niet.
Bij de uitwerking hiervan hebben de in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkge-
versorganisaties de vigerende wettelijke en conventionele bepalingen inzake informatie en consultatie van de
werknemersvertegenwoordigers willen onderstrepen en hebben zij tegelijkertijd dit kader verstevigd door expli-
ciet te verwijzen naar de procedures waarin voorzien is in de wet van 8 april 1965 op de arbeidsreglementen en
```

### nar-cao-68-camera-surveillance p-aaea1793d1ceff5b9e7040eb (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
de collectieve arbeidsovereenkomsten nr. 9 van 9 maart 1972 en nr. 39 van 13 december 1983 van de Nationale
Arbeidsraad. Dit heeft tot doel om de transparantie met betrekking tot de camerabewaking te vergroten en de
dialoog te bevorderen.
Op deze wijze worden alle aspecten die de camerabewaking op de arbeidsplaats betreffen, in een coherent geheel
van specifieke regels gevat dat beantwoordt aan de eigen kenmerken van de sociale verhoudingen.
x x x
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 68 VAN 16 JUNI 1998
BETREFFENDE DE BESCHERMING VAN DE PERSOONLIJKE
LEVENSSFEER VAN DE WERKNEMERS TEN OPZICHTE
VAN DE CAMERABEWAKING OP
DE ARBEIDSPLAATS
--------------------------
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités ;
Gelet op de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de ver-
werking van de persoonsgegevens ;
c.a.o. 68/2. 16.6.1998
Gelet op de richtlijn 95/46/EG van 24 oktober 1995 van het Europees parlement en de Raad betreffende de be-
scherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrij
verkeer van die gegevens ;
Overwegende dat de wet van 8 april 1965 tot instelling van de arbeidsreglementen voorziet in een aantal speci-
```

### nar-cao-68-binding-royal-decree-1998 p-688ed51529c9f329a84313f3 (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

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
Inhoudstafel van 2 oktober 1998
Numac : 1998012677
1998012677
```

### nar-cao-68-binding-royal-decree-1998 p-31eac5397b0fc4067c503a82 (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
MINISTERIE VAN TEWERKSTELLING en ARBEID
20 SEPTEMBER 1998. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998 gesloten in de Nationale Arbeidsraad, betreffende de bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de camerabewaking op de arbeidsplaats (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkoms-ten en de paritaire comités, inzonderheid op de artikelen 18 en 28;
Gelet op de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van de persoonsgegevens;
Gelet op de richtlijn 95/46/EG van 24 oktober 1995 van het Europees parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrij verkeer van die gegevens;
Gelet op de gedragscode inzake de bescherming van de persoonsgegevens van de werknemers aangenomen door de Raad van Bestuur van de IAO tijdens zijn 267ste zitting van november 1996;
Gelet op het verzoek van de Nationale Arbeidsraad;
Overwegende dat het noodzakelijk is, onverminderd de toepassing van de regels bedoeld in de voormelde wet van 8 december 1992, die betrekkingen hebben op camerabewaking, voor zover beelden met identificeerbare persoonsgegevens bewaard worden, een aantal specifieke waarborgen voor het gebruik van camerabewaking op de arbeidsplaats uit te werken;
Overwegende dat het eveneens noodzakelijk is de specifieke rol van de ondernemingsraad te benadrukken, zoals ook is gebeurd in de collectieve arbeidsovereenkomst nr. 39 van 13 december 1983 betreffende de voorlichting en het overleg inzake de sociale gevolgen van de invoering van nieuwe technologiëen; dat dit gebeurt, rekening houdend met de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de ondernemingsraden;
Overwegende dat rekening moet gehouden worden met een aantal specifieke informatie- en consultatieprocedures inzake de wijziging van het arbeidsreglement, zoals bepaald in de wet van 8 april 1965 tot instelling van de arbeidsreglementen;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-68-binding-royal-decree-1998 p-aac54a04598046209726d291 (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998, gesloten in de Nationale Arbeidsraad, betreffende de bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de camerabewaking op de arbeidsplaats.
```

### nar-cao-68-camera-surveillance p-7f4073c25848411909a54235 (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
fieke informatie- en consultatieprocedures inzake de wijziging van het arbeidsreglement ;
Overwegende dat de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de
Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de onder-
nemingsraden op algemene wijze de rol van de ondernemingsraad regelt ;
Overwegende dat de collectieve arbeidsovereenkomst nr. 39 van 13 december 1983 betreffende de voorlichting
en het overleg inzake de sociale gevolgen van de invoering van nieuwe technologieën een specifieke opdracht
aan de ondernemingsraad toekent met betrekking tot de invoering van nieuwe technologieën ;
Overwegende dat de Raad van Bestuur van de IAO tijdens zijn 267ste zitting van november 1996 een gedragsco-
de inzake de bescherming van de persoonsgegevens van de werknemers aangenomen heeft ;
Overwegende dat de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van
de verwerking van de persoonsgegevens de camerabewaking, voor zover beelden met identificeerbare persoons-
gegevens bewaard worden, aan een aantal regels onderwerpt ;
Overwegende dat het aanbeveling verdient om, onverminderd de toepassing van deze bepalingen, een aantal
specifieke waarborgen voor het gebruik van camerabewaking op de arbeidsplaats uit te werken ;
Overwegende dat de ondertekenende partijen van oordeel zijn dat de materie van de camerabewaking op de ar-
beidsplaats tot de autonomie van de sociale gesprekspartners behoort ;
Overwegende dat die materie dan ook bij collectieve arbeidsovereenkomst moet worden geregeld ;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers ...
in de Nationale Arbeidsraad op 16 juni 1998 de volgende collectieve arbeidsovereenkomst gesloten :
HOOFDSTUK I : DRAAGWIJDTE
```

### nar-cao-68-camera-surveillance p-0b49bfcde410fed8c4c81433 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Artikel 1
Deze collectieve arbeidsovereenkomst heeft tot doel de eerbiediging van de persoonlijke levenssfeer van de
werknemers in de onderneming en de bescherming van hun waardigheid en de vrijwaring van het fundamenteel
recht hierop te waarborgen door, rekening houdend met de behoeften van een goede werking van de onderne-
ming, de doeleinden en voorwaarden te bepalen waaronder camerabewaking op de arbeidsplaats met of zonder
bewaring van de beelden kan ingevoerd worden.
Commentaar
De onderhavige collectieve arbeidsovereenkomst schrijft zich in in de wet van 8 december 1992 tot bescherming
van de persoonlijke levenssfeer ten opzichte van de verwerking van de persoonsgegevens voor wat de camerabe-
waking betreft die onder het toepassingsgebied van de wet ressorteert en waarborgt de toepassing ervan.
c.a.o. 68/3. 16.6.1998
Deze wet is van toepassing op camerabewaking van zodra de beelden niet alleen worden opgenomen en onmid-
dellijk weergegeven maar ook bewaard worden, zoals uiteengezet door de Commissie voor de bescherming van
de persoonlijke levenssfeer in haar advies nr. 14/95 van 7 juni 1995 betreffende de toepasselijkheid van de wet
van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van de
persoonsgegevens op beeldopnamen en de gevolgen ervan.
De principes van de genoemde wet van 8 december 1992, met name het finaliteitsprincipe, het proportionaliteits-
principe en de informatieverplichting, worden in deze collectieve arbeidsovereenkomst geconcretiseerd naar de
arbeidsplaats toe.
Aangezien deze principes beschouwd worden als waarborgen die essentieel kunnen geacht worden voor de be-
```

### nar-cao-68-binding-royal-decree-1998 p-45f80c78add78a1c55a4c5f8 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 2. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 september 1998.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 8 april 1965, Belgisch Staatsblad van 5 mei 1965.
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Wet van 8 december 1992, Belgisch Staatsblad van 18 maart 1993.
Koninklijk besluit van 12 september 1972, Belgisch Staatsblad van 25 november 1972.
Koninklijk besluit van 25 januari 1984, Belgisch Staatsblad van 8 februari 1984.
Richtlijn 95/46/CE, Publikatieblad van 23 november 1995.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998 gesloten in de Nationale Arbeidsraad, betreffende de bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de camerabewaking op de arbeidsplaats
Geregistreerd op 13 juli 1998 onder het nr. 48678/CO/300
HOOFDSTUK I. - Draagwijdte
```

### nar-cao-68-binding-royal-decree-1998 p-50f63c3d2d75aa830d973c33 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 14. De werknemers kunnen op elk moment beroep doen op de bepalingen van de artikelen 10, 12 en 13 van de wet van 8 december 1992.
Zij hebben bij de uitoefening van deze rechten, recht op bijstand van hun vakbondsafgevaardigde.
HOOFDSTUK IV. - Slotbepalingen
```

### nar-cao-68-binding-royal-decree-1998 p-290442e3a81537f9bd75e0da (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 15. Deze overeenkomst is gesloten voor onbepaalde duur.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 1998.
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### nar-cao-68-binding-royal-decree-1998 p-9672f24ca24cef99a7a281ae (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/1998/09/20/1998012677/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 2 oktober 1998
JUSTEL - Geconsolideerde wetgeving
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (cited by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 16.In de overeenkomst moet het volgende voorkomen :
1. de benaming van de organisaties die de overeenkomst aangaan;
2. de benaming van het paritair orgaan, indien de overeenkomst in zulk orgaan wordt aangegaan;
3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;
4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt, tenzij deze toepassing vindt op alle werkgevers en werknemers die ressorteren onder het paritair orgaan waarin de overeenkomst is gesloten;
5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging van de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding;
6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;
7. de datum waarop de overeenkomst wordt gesloten;
8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;
[1 9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;
de vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat.]1
[2 10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven.]2
----------
(1)<W 2010-04-28/01, art. 109, 023; Inwerkingtreding : 10-05-2010>
(2)<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (context by lk-06028ed3-7348-42f0-bd77-b0923562beae)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-cdd8aad6fcd5f27157c0497b (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Tekst
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-1fa3e03fc7828621cdb9f92b (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-72626e88560c1320dd710dba (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage.
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300, de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300 en de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024, nr. 2.452 van 15 juli 2025 en nr. 2.479 van 24 februari 2026;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
Overwegende dat de lijst van de producten en diensten die met ecocheques aangekocht kunnen worden, exhaustief en limitatief is en transparant, duidelijk en makkelijk toepasbaar moet zijn;
Overwegende dat de stabiliteit van de lijst, die voortaan in principe om de twee jaar in de even jaren wordt geëvalueerd, moet worden gewaarborgd;
Overwegende dat de sociale gesprekspartners evenwel zijn overeengekomen dat toekomstige evaluaties van de lijst, als daar reden toe is, op kortere termijn kunnen worden opgestart;
Overwegende dat de sociale gesprekspartners zich er in het advies nr. 2.452 van 15 juli 2025 toe hebben verbonden de rubriek "Energievriendelijke elektro" van de lijst te herzien, op basis van de resultaten van een grondige analyse van de gegevens over de beschikbaarheid op de Belgische markt, per energieklasse, van elektrische apparaten met het Europese energielabel;
Overwegende dat bij die analyse rekening werd gehouden met zowel de EPREL-gegevens van de FOD Economie als met de resultaten van een grondig onderzoek door de Nationale Arbeidsraad naar zowel de beschikbaarheid in een aantal winkels (aantal modellen) als de prijzen van bepaalde elektrische apparaten, uitgesplitst per energieklasse;
Overwegende dat de sociale gesprekspartners de lijst bovendien evalueren rekening houdend met opvallende evoluties van bepaalde ecologische opvattingen, met name op het gebied van duurzame consumptie en productie;
Overwegende de evaluatiecriteria die door de sociale gesprekspartners zijn ontwikkeld in het advies nr. 1.928 van 24 maart 2015 en in hun daaropvolgende adviezen, waaronder het advies nr. 2.479 van 24 februari 2026, voor het al dan niet opnemen van labels in de lijst;
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-078bc36012699945ab3a048e (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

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
Dossiernummer : 2026032203
Naar boven
Naar boven
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-c8c41ec594c56cff3fc5e8f4 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Titel
2026002149
22 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 april 2026
Nummer: 2026002149
bladzijde: 19635
Dossiernummer: 2026-03-22/03
Inwerkingtreding : 1 juni 2026
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-f1edbaaf037d1fddbc033c6c (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Inhoudstafel
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-784379ba8348ceafc2de85bc (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
- het Verbond van Belgische Ondernemingen;
- de organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Ondernemingen;
- De Boerenbond;
- "la Fédération wallonne de l'Agriculture";
- de Unie van socialprofitondernemingen;
- het Algemeen Christelijk Vakverbond van België;
- het Algemeen Belgisch Vakverbond;
- de Algemene Centrale der Liberale Vakbonden van België,
op 24 februari 2026 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-15d3e96dc609065281927e5f (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-ba66c865b45a030a31288ab4 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
(Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638)(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-3eb9b22483b791b64c14a430 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Handtekening
Gegeven te Brussel, 22 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-12-eco-cheques p-df982aa52700cba24e8d4acb (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
domicile – travail), autocar, ainsi que le transport de l’achat de produits de seconde main
personnes partagé sans chauffeur
• Cours d’éco-conduite Abonnements et affiliations à une bibliothèque, une ludothèque,
• Tous les accessoires et abonnements pour les bornes de une bébéthèque ou à une vélothèque
recharge des véhicules électriques
Abonnements et affiliations à un potager collectif
Achat de produits destinés spécifiquement à la réutilisation ou au
Jardinage durable
compostage
• Arbres et plantes
• Tous les produits qui sont spécifiquement destinés à
l’entretien du jardin (à l’exception de la tourbe et des
produits phytopharmaceutiques ne répondant pas aux
Règlements européens applicables) Achat de produits recyclés ou de produits composés de matériaux
• Tous les outils de jardinage électriques (y compris leur(s) recyclés ou récupérés, compostables ou biodégradables
batterie(s)) ou non motorisés
Ecotourisme Réparations
• Toutes les infrastructures touristiques situées en Belgique • Toutes les réparations de produits à l’exception des appareils
qui disposent du label Clé verte pourvus de moteurs non électriques
© Conseil national du Travail
```

### nar-cao-98-12-eco-cheques p-d0cb57ec6052497b7fa44e4d (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
REMARQUE GÉNÉRALE : Pour chaque produit, la location, le placement, l’entretien, la réparation et les filtres peuvent aussi, le cas échéant, être payés avec des éco-chèques.
Bijlage: Lijst van de producten en diensten die met ecocheques aangekocht kunnen worden. In werking op 1 juni 2026 ©
ECOLOGISCHE PRODUCTEN & DIENSTEN
Duurzaam omgaan met energie en water Biologische producten
• Alle producten en diensten die er specifiek op gericht zijn om water en energie te besparen Biologische landbouw – Voedingsproducten
• Alle producten en diensten om woningen te isoleren (thermisch en akoestisch)
• Alle producten die uitsluitend werken op hernieuwbare energie of die hernieuwbare • Alle producten met het EU-logo voor biologische productie
energie kunnen opwekken • Alle producten met het Biogarantie-label
• Alle producten gekocht in een Biogarantie-winkel
• Alle producten met het Fairtrade-label
• Alle producten van de zee met het MSC-label
Energievriendelijke elektro
• Alle producten van de zee uit aquacultuur met het ASC-label
• Koelapparaten voor huishoudelijk gebruik
van klassen A, B of C
Cosmetica-, hygiëne- en verzorgings-, onderhoudsproducten
• Huishoudelijke vaatwassers van klasse A
• Huishoudelijke wasmachines van klasse A
• Alle producten met het Ecogarantie-label
• Huishoudelijke was-droogcombinaties van
```

### nar-cao-98-12-eco-cheques p-42030bcb15be10057629cba4 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
klassen A, B of C
• Alle producten met het COSMEBIO-label die over een “bio”-logo beschikken
• Droogtrommels van klassen A of B
• Smartphones en slatecomputers (tablets) van
klasse A
• Elektronische beeldschermen, met inbegrip
van televisies en schermen, van klassen
Textielproducten
A, B, C, D of E
• Lichtbronnen van klassen A, B, C of D
• Alle textielproducten met het GOTS-label
• Alle andere elektrische apparaten met een
• Alle textielproducten met het Fairtrade-label
Europees energielabel van klassen A+, A++, A+++
Milieuvriendelijke producten met de FSC- of PEFC-labels
Producten en diensten met het Europese ecolabel A.C. FSC-SECR-0045
Algemene opmerking: Voor elk product kunnen in voorkomend geval ook de huur, de plaatsing, het onderhoud, de herstelling en de filters met ecocheques betaald worden.
DUURZAME MOBILITEIT & VRIJE TIJD HERGEBRUIK, RECYCLAGE & AFVALPREVENTIE KORTE KETEN
Milieuvriendelijke en duurzame mobiliteit Aankoop tweedehandsproducten Land- en tuinbouwproducten die in de korte keten
worden verkocht door houders van de licenties
```

### nar-cao-98-12-eco-cheques p-570221e2ae9e46116c617b83 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
• Alle fietsen, speedpedelecs, steps, eenwielers, • Alle tweedehandsproducten, met uitzondering van: “Recht van bij de boer” en “En direct de la ferme”.
hoverboards, zonder motor of met elektrische motor, en - apparaten met niet-elektrische motoren; Deze licentiehouders kunnen worden herkend aan
alle elektrische scooters & toebehoren. (Abonnementen - hybride apparaten (apparaten die zowel op elektriciteit als op de hand van onderstaande logo’s, erkend door de
voor) een parkeerplaats specifiek bedoeld voor fietsen fossiele brandstoffen kunnen werken) VLAM en APAQ-W:
• Openbaar vervoer (met uitsluiting van woon-
werkabonnementen), autocar, alsook gedeeld Huur van producten die beantwoorden aan dezelfde voorwaarden
personenvervoer zonder chauffeur als de aankoop van tweedehandsproducten
• Cursussen ecodriving
• Alle toebehoren en abonnementen voor oplaadpunten Abonnementen en aansluitingen voor een bibliotheek, spelotheek,
voor elektrische voertuigen babytheek of fiets-bieb
Duurzaam tuinieren Aankoop van producten die specifiek bestemd zijn voor hergebruik Abonnementen en aansluitingen voor volkstuinen
of compostering
• Bomen en planten
• Alle producten die specifiek gericht zijn op het onderhoud
van de tuin (met uitsluiting van turf en
gewasbeschermingsmiddelen die niet beantwoorden aan Aankoop van gerecycleerde producten of producten bestaande uit
de toepasselijke Europese verordeningen) gerecycleerd of recuperatiemateriaal, composteerbaar of biologisch
• Alle elektrische tuingereedschappen (met inbegrip van hun afbreekbaar materiaal
batterij(en)) en alle niet gemotoriseerde
tuingereedschappen
```

### nar-cao-98-eco-cheques-coordinated p-3e96ce6746c054e9321c8cf1 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
ecocheques die vanaf 1 januari 2011 worden afgegeven.
- cao nr. 98 ter: 1 juni 2015.
- cao nr. 98 quater: 1 maart 2016
- cao nr. 98 quinquies: 1 juni 2017
- cao nr. 98/6: 1 september 2019
- cao nr. 98/7: 1 maart 2021
- cao nr. 98/8 : 1 september 2021
- cao nr. 98/9 : 1 januari 2022
- cao nr. 98/10 : 1 maart 2023
- cao nr. 98/11 : 15 juli 2025
7 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 4).
cao 98/4. 15.07.2025
Bijlage: Lijst van de producten en diensten die met ecocheques aangekocht kunnen worden. In werking op 15 juli 2025 ©
ECOLOGISCHE PRODUCTEN & DIENSTEN
Duurzaam omgaan met energie en water Biologische producten
• Alle producten en diensten die er specifiek op gericht zijn om water en energie te besparen Biologische landbouw – Voedingsproducten
• Alle producten en diensten om woningen te isoleren (thermisch en akoestisch)
• Alle producten die uitsluitend werken op hernieuwbare energie of die hernieuwbare • Alle producten met het EU-logo voor biologische productie
energie kunnen opwekken
• Alle producten met het Biogarantie-label
```

### nar-cao-98-eco-cheques-coordinated p-87e08f1213616fdda2974ddf (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
• Alle producten gekocht in een Biogarantie-winkel
• Alle producten van de zee met het MSC-label
Energievriendelijke elektro
• Koelapparaten voor huishoudelijk gebruik
Cosmetica-, hygiëne- en verzorgings-, onderhoudsproducten
van klassen A, B, C of D
• Huishoudelijke vaatwassers van klassen
• Alle producten met het Ecogarantie-label
A, B of C
• Huishoudelijke wasmachines en huishoudelijke
• Alle producten met het COSMEBIO-label die over een “bio”-logo beschikken
was-droogcombinaties van klasse A
• Droogtrommels van klassen A of B
• Smartphones en slatecomputers (tablets)
van klasse A
• Elektronische beeldschermen, met inbegrip
Textielproducten
van televisies en schermen van klassen
A, B, C, D of E
• Alle textielproducten met het GOTS-label
```

### nar-cao-98-eco-cheques-coordinated p-07c87184a80ba11389543429 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
• Lichtbronnen van klassen A, B, C of D
• Alle andere elektrische apparaten met een
Europees energielabel van klassen A+, A++, A+++
Milieuvriendelijke producten met de FSC- of PEFC-labels
Producten en diensten met het Europese ecolabel A.C. FSC-SECR-0045
Algemene opmerking: Voor elk product kunnen in voorkomend geval ook de huur, de plaatsing, het onderhoud, de herstelling en de filters met ecocheques betaald worden.
DUURZAME MOBILITEIT & VRIJE TIJD HERGEBRUIK, RECYCLAGE & AFVALPREVENTIE KORTE KETEN
Milieuvriendelijke en duurzame mobiliteit Aankoop tweedehandsproducten Land- en tuinbouwproducten die in de korte keten
worden verkocht door houders van de licenties
• Alle fietsen, speedpedelecs, steps, eenwielers, • Alle tweedehandsproducten, met uitzondering van: “Recht van bij de boer” en “En direct de la ferme”.
hoverboards, zonder motor of met elektrische motor, en - apparaten met niet-elektrische motoren; Deze licentiehouders kunnen worden herkend aan
alle elektrische scooters & toebehoren. (Abonnementen - hybride apparaten (apparaten die zowel op elektriciteit als op de hand van onderstaande logo’s, erkend door de
voor) een parkeerplaats specifiek bedoeld voor fietsen fossiele brandstoffen kunnen werken) VLAM en APAQ-W:
• Openbaar vervoer (met uitsluiting van woon-
werkabonnementen), autocar, alsook gedeeld Huur van producten die beantwoorden aan dezelfde voorwaarden
personenvervoer zonder chauffeur als de aankoop van tweedehandsproducten
• Cursussen ecodriving
• Alle toebehoren en abonnementen voor oplaadpunten Abonnementen en aansluitingen voor een bibliotheek, spelotheek,
voor elektrische voertuigen babytheek of fiets-bieb
Duurzaam tuinieren Aankoop van producten die specifiek bestemd zijn voor hergebruik Abonnementen en aansluitingen voor volkstuinen
```

### nar-cao-98-eco-cheques-coordinated p-e07471d84f5cdf2657b6e287 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
GECOÖRDINEERDE VERSIE
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE
ECOCHEQUES, GEWIJZIGD DOOR DE COLLECTIEVE ARBEIDSOVEREENKOMSTEN NR. 98 BIS
VAN 21 DECEMBER 2010, NR. 98 TER VAN 24 MAART 2015, NR. 98 QUATER VAN 26 JANUARI
2016, NR. 98 QUINQUIES VAN 23 MEI 2017, NR. 98/6 VAN 16 JULI 2019, NR. 98/7 VAN 3 MAART 2021,
NR. 98/8 VAN 13 JULI 2021, NR. 98/9 VAN 21 DECEMBER 2021, NR. 98/10 VAN 24 JANUARI 2023 EN
NR. 98/11 VAN 15 JULI 2025
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van
de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en onderne-
mingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van
de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor
werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zoge-
naamde ecocheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, de infor-
matieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen
ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers …
```

### nar-cao-98-eco-cheques-coordinated p-2e26fec89ff4f034a7919f3b (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
op 20 februari 2009 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I - ONDERWERP EN TOEPASSINGSGEBIED
```

### rsz-royal-decree-1969 p-baae330effe622dcc1d59cd0 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
5° de elektronische sport/cultuurcheques kunnen enkel ter beschikking gesteld worden door een erkende uitgever, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
6° het gebruik van de elektronische sport/cultuurcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van elektronische sport/cultuurcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische sport/cultuurcheques worden toegekend. Indien in de onderneming echter enkel elektronische sport/cultuurcheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.
Alle elektronische sport/cultuurcheques die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden, worden als loon beschouwd.
Elektronische sport/cultuurcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]5
----------
(1)<KB 2013-12-11/02, art. 63, 164; Inwerkingtreding : 01-01-2014>
(2)<KB 2020-05-20/10, art. 3, 211; Inwerkingtreding : 01-03-2020>
(3)<KB 2020-12-22/17, art. 3, 216; Inwerkingtreding : 01-11-2020>
(4)<KB 2021-11-28/06, art. 1, 222; Inwerkingtreding : 30-09-2021>
(5)<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-07b3d2990cf0800dbe7b6f71 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
8° Vóór het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;
9° De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
10° Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer [10 de toekenning van elektronische ecocheques]10 geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische ecocheques worden toegekend. Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.]8
[8 Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd.
Ecocheques in een elektronische vorm, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]8
[3 § 3. [8 ...]8]3
----------
(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>
(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>
(3)<KB 2015-12-16/16, art. 1, 181; Inwerkingtreding : 01-01-2016>
(4)<KB 2020-05-20/10, art. 4, 211; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-20/09, art. 56, 215; Inwerkingtreding : 30-12-2020>
(6)<KB 2020-12-22/17, art. 4, 216; Inwerkingtreding : 01-11-2020>
(7)<W 2021-12-27/01, art. 152, 225; Inwerkingtreding : 31-12-2021>
(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>
(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>
(10)<KB 2024-06-02/05, art. 3, 252; Inwerkingtreding : 01-07-2024>
(11)<W 2024-03-29/20, art. 7, 253; Inwerkingtreding : 01-07-2024>
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-dc6c9939733605f84981d786 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-bc2a5fac5f75e30364fa878c (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden “als Art. 63. Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
dader, mededader of medeplichtige, in België of in het buitenland, tot coauteur ou complice, en Belgique ou à l’étranger, à une peine
een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit principale correctionnelle ou criminelle, même assortie d’un sursis,
een gevangenisstraf, een geldboete, een werkstraf, een elektronisch consistant en un emprisonnement, une amende, une peine de travail,
toezicht of een autonome probatie” vervangen door de woorden “als une surveillance électronique ou une probation autonome” sont
dader of deelnemer, in België of in het buitenland, tot een in remplacés par les mots “qu’auteur ou participant à une peine principale
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-c2e25403a46848eefff1377d (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12 , 14, 16, 17, 18, 19, 20, Art. 64. Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21,
21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°,
1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi
treden in werking op de dag waarop de wet van 29 februari 2024 tot entrent en vigueur le jour de l’entrée en vigueur de la loi
invoering van boek I van het Strafwetboek en de wet du 29 février 2024 introduisant le livre Ier du Code pénal et de la loi
van 29 februari 2024 tot invoering van boek II van het Strafwetboek in du 29 février 2024 introduisant le livre II du Code pénal.
werking treedt.
Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden Promulguons la présente loi, ordonnons qu’elle soit revêtue du sceau
bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt. de l’Etat et publiée par le Moniteur belge.
Gegeven te Brussel, 16 maart 2026. Donné à Bruxelles, le 16 mars 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Justitie, La Ministre de la Justice,
A. VERLINDEN A. VERLINDEN
De Minister van Socialefraudebestrijding, Le Ministre de la Lutte contre la fraude sociale,
R. BEENDERS R. BEENDERS
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-7c42e9ddcd3593e7de0b2380 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
De minister van Zelfstandigen, La Ministre des Indépendants,
E. SIMONET E. SIMONET
Met ’s Lands zegel gezegeld: Scellé du sceau de l’Etat :
De Minister van Justitie, La Ministre de la Justice,
A. VERLINDEN A. VERLINDEN
Nota Note
(1) Kamer van volksvertegenwoordigers (1) Chambre des représentants
(www.dekamer.be) (www.lachambre.be)
Stukken : 56-1373 Documents : 56-1373
Integraal Verslag : 10 maart 2026 Compte rendu intégral : 10 mars 2026
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[C − 2026/002149] [C − 2026/002149]
22 MAART 2026. — Koninklijk besluit waarbij algemeen verbindend 22 MARS 2026. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van collective de travail n° 98/12 du 24 février 2026, conclue au sein du
24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijzi- Conseil national du Travail, modifiant la convention collective de
ging van de collectieve arbeidsovereenkomst nr. 98 van travail n° 98 du 20 février 2009 concernant les éco-chèques (1)
20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-45792e92a3a5979181a37ba8 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-b37ae64fa60f9d84ede1fa20 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij: Nous avons arrêté et arrêtons :
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-cdc8f33f4240d13ce158fdce (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 98/12 van n° 98/12 du 24 février 2026, reprise en annexe, conclue au sein du
24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging Conseil national du Travail, modifiant la convention collective de
van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betref- travail n° 98 du 20 février 2009 concernant les éco-chèques.
fende de ecocheques.
19636 BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-107d68eb2363a61a4aa2b5d0 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 22 maart 2026. Donné à Bruxelles, le 22 mars 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026 Convention collective de travail n° 98/12 du 24 février 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van Modification de la convention collective de travail n° 98 du
20 februari 2009 betreffende de ecocheques (Overeenkomst geregis- 20 février 2009 concernant les éco-chèques (Convention enregistrée le
treerd op 12 maart 2026 onder het nummer 198462/CO/300) 12 mars 2026 sous le numéro 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités; et les commissions paritaires;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering Vu l’arrêté royal du 28 novembre 1969 pris en exécution de la loi du
van de wet van 27 juni 1969 tot herziening van de besluitwet van 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-6112366562f3ee8733f520c4 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
collectieve arbeidsovereenkomst gesloten. la convention collective de travail suivante.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-be91438f23c8d1fa263e288e (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van Article 1er. La liste des produits et services écologiques pouvant être
20 februari 2009 betreffende de ecocheques gevoegde lijst van de acquis avec des éco-chèques annexée à la convention collective de
ecologische producten en diensten die met ecocheques kunnen worden travail n° 98 du 20 février 2009 concernant les éco-chèques est
aangekocht, wordt vervangen door de bij deze collectieve arbeidsover- remplacée par la liste annexée à la présente convention collective de
eenkomst gevoegde lijst. travail.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-898ea5fba0968a5a2fc78028 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 2. La présente convention collective de travail entre en vigueur
1 juni 2026. le 1er juin 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest Elle est conclue pour une durée indéterminée. Elle pourra être révisée
gerede ondertekenende partij worden herzien of opgezegd, met ou dénoncée à la demande de la partie signataire le plus diligente,
inachtneming van een opzeggingstermijn van zes maanden. De orga- moyennant un préavis de six mois. L’organisation qui prend l’initiative
nisatie die het initiatief tot herziening of opzegging neemt, moet in een de la révision ou de la dénonciation doit indiquer, par lettre ordinaire
gewone brief aan de voorzitter van de Nationale Arbeidsraad de adressée au président du Conseil national du Travail, les motifs et
redenen ervan aangeven en amendementsvoorstellen indienen; de déposer des propositions d’amendements que les autres organisations
andere organisaties verbinden zich ertoe die binnen een maand na s’engagent à discuter au sein du Conseil national du Travail dans le
ontvangst ervan, in de Nationale Arbeidsraad te bespreken. délai d’un mois de leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 mars 2026.
22 maart 2026.
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
19638
Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-
tievearbeidsovereenkomstnr.98van20februari2009betreffendedeecocheques
  
           

```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-07bbd872c96faeae45bce516 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
  

"&))*+&,"!'-) .&/"0!1! "0+/"0
!!!!!  
            
        
         #(
(
 
      ! 
  !  
#!  !!!2 3(
"  !  
)"% 
#!  !!!!!!!!#+&3(

 
   !#$!!%!& 


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-1cd9d78bb596ab27043a2022 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
  


 
%(
  





 
 
 


 "
'


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-af60c37b19c5bd0ac48987bc (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text

+ 3 ' 
        
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Gezienomtewordengevoegdbijhetkoninklijkbesluitvan
DeMinistervanWerk,
D.CLARINVAL
19639
19640
Annexeàlac
conventioncollectivedetravailn°9
°98/12du24février2026,conclueauseinduConseilnationalduTravail,modifiantlaconvention
collectivedetravailn°98du20février2009concernantleséco-chèques
      
  
 

()*+!,-.$-$.)/,'.$0'**1,2!.
!""  #   $ ( # 
       
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-84d3114bca0d74baaf949805 (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text


   
     
   
                     *+(

          " 
       "   
- $$ $$$#3 
               ,-&

  - $$ $$$4$$$5  $$$#$.'
 $$%$& '


     
 

  
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-abea7509a58d40820fed0cdc (context by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
      "    
  $
%    !    '# ( ")$ * ")$ *
      ")$ ( ")$
    !   '# ( #4
    !"   # 2$  ( # # 

&&
     !#
! '#" !   
   !      "
()    !"  3      %
! '     3  *  


 #
*  !+   !   #" !  
 %   
- , #  
          
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-7f0b94d174dcc178b1b2f4a3 (cited by lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad)

```text
     
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Vupourêtreannexeàl’arrêtéroyaldu
LeMinistredel’Emploi,
D.CLARINVAL
19641
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-5195610e57855aa4aa3f4587 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 7. Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
HOOFDSTUK V. - Wijze van berekening van het aantal aan de werknemers toe te kennen eco-cheques
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-b89479c0846d006c68adc35c (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-645a626208329011953d9970 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-ca01f3724b1f31c26668eb19 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 3. In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening van het aantal toe te kennen eco-cheques op zijn minst rekening houdend met het aantal dagen waarvoor de betrokken werknemers loon of vakantiegeld hebben gekregen.
Met dagen waarvoor de werknemers loon hebben gekregen worden gelijkgesteld :
1° de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;
2° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis van 26 februari 1979 tot aanpassing van de collectieve arbeidsovereenkomst nr. 12 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon aan de werklieden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 13bis van 26 februari 1979 tot aanpassing van de collectieve arbeidsovereenkomst nr. 13 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon aan sommige bedienden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK VI. - Slotbepalingen
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-09e8d20d1e90c7302fe01e7d (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 9. Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval gelden voor de eco-cheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 juni 2009.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
Bijlage bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE IN AANMERKING KOMEN VOOR BETALING MET ECO-CHEQUES
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24° van het wetboek inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in één van de Gewesten op 1 december 2008 of later, in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten.
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, TL-lampen en LED-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie.
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98bis-binding-royal-decree p-e3d9287a0b6471a1e66c35aa (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Artikel 1. In de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques wordt een artikel 5bis ingevoegd, luidende :
"Art. 5bis. Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven.".
```

### nar-cao-98bis-binding-royal-decree p-7a34097b7b3ca0860d51fd29 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd, luidende :
"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."
```

### nar-cao-98bis-binding-royal-decree p-c645a61b5706043d231463a8 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 3. In artikel 6, § 3, eerste alinea van dezelfde collectieve arbeidsovereenkomst worden de woorden "of vakantiegeld" opgeheven en wordt de zin verder aangevuld als volgt : "of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"
Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering.
```

### nar-cao-98bis-binding-royal-decree p-931175570bd6c4dd2ebc1dda (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 4. Tussen de hoofdstukken V en VI van dezelfde collectieve arbeidsovereenkomst wordt een hoofdstuk Vbis ingevoegd met een artikel 6bis.
"HOOFDSTUK Vbis. - Bijzondere betalingswijzen
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98-eco-cheques-coordinated p-68455a30b6bdfe91ebc317c1 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
Artikel 6
```

### nar-cao-98-eco-cheques-coordinated p-a01a0aaed1e574c4e1986115 (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever
of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen ecocheques op zijn minst
pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever
waren tewerkgesteld tijdens het betreffende kalenderjaar.
[De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes
voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor
de vaststelling van de duur van de tewerkstellingsperiode.]4
```

### nar-cao-98-eco-cheques-coordinated p-361107f8289966be5798355a (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98-eco-cheques-coordinated p-cc293823a1f946e1ed1a76ab (cited by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
§ 3. In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening
van het aantal toe te kennen ecocheques op zijn minst rekening houdend met het aantal dagen waarvoor de
betrokken werknemers loon hebben gekregen [of het aantal dagen tijdens welke de uitvoering van de arbeids-
overeenkomst is geschorst ingevolge artikel 28, 1° van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komst]5.
Met dagen waarvoor de werknemers loon hebben gekregen worden gelijkgesteld:
1° de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;
2° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de
collectieve arbeidsovereenkomst nr. 12 bis van 26 februari 1979 tot aanpassing van de collectieve ar-
beidsovereenkomst nr. 12 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon
aan de werklieden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht,
arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de
collectieve arbeidsovereenkomst nr. 13 bis van 26 februari 1979 tot aanpassing van de collectieve ar-
beidsovereenkomst nr. 13 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon
aan sommige bedienden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen
recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkom-
sten.
[Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1° van de wet
```

### nar-cao-98-eco-cheques-coordinated p-d25e2e943f07592df04ef24c (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door
een jeugdvakantie-uitkering of een seniorvakantie-uitkering.]6
3 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 1).
4 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 2).
5 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 3).
6 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 3).
cao 98/3. 15.07.2025
[HOOFDSTUK V BIS – BIJZONDERE BETALINGSWIJZEN
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-c2a2fac6a61a2609eb50fb84 (context by lk-80e0eba0-01d0-41d6-871e-47eb74b488ea)

```text
III. Bevordering duurzame mobiliteit
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren;
E. Cursussen ecodriving.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat;
C. Kunststofproducten die volledig bestaan uit composteerbaar materiaal die voldoen aan de norm NBN EN 13432, evenals wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is;
V. Bevordering van ecodesign [1] : producten en diensten die voldoen aan de criteria van het Europese Ecolabel
VI. Bevordering van aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC of gelijkwaardig) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, evenals papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet-gemotoriseerde tuingereedschappen, potgrond en teelaarde, meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 juni 2009.
De Vice-Eerste Minister
en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
[1] Dat betekent de integratie van milieuaspecten in het productontwerp met het doel de milieuprestaties van het energieverbruikend product over zijn gehele levenscyclus te verbeteren (artikel 2, 23° van de Richtlijn 2005/32/EG van het Europees Parlement en de Raad van 6 juli 2005 betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energieverbruikende producten en tot wijziging van Richtlijn 92/42/EEG van de Raad en de Richtlijnen 96/57/EG en 2000/55/EG van het Europees Parlement en de Raad)
```


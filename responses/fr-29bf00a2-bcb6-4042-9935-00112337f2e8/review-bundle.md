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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d

- inputSha256: `c6e23f8108b1a68cc61bc947e403cd034435e9312cec7ceb08b4d340cf4cade7`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (cited), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (context), nar-cao-108-temporary-work-coordinated/p-964cc172b2276c6afe8b0083 (context), nar-cao-108-temporary-work-coordinated/p-f96d0b70f3bd9acd107471b3 (cited), nar-cao-108-temporary-work-coordinated/p-301c604c0e1bde1c7dae28e8 (context), nar-cao-108-temporary-work-coordinated/p-05b606ac8ea91f4445b79921 (context), nar-cao-108-temporary-work-coordinated/p-f74993c612f3d1b2b192d10e (cited), nar-cao-108-temporary-work-coordinated/p-894e9ac215f908f661112226 (cited), nar-cao-108-temporary-work-coordinated/p-eb644c969871ccb5b7e2fd5b (cited), nar-cao-108-temporary-work-coordinated/p-a4b85b766fbb5c57039ba74c (cited), nar-cao-108-temporary-work-coordinated/p-c51bd03dda9fa3a206d3888e (cited), nar-cao-108-temporary-work-coordinated/p-0e83c399a4c001477383671a (cited), nar-cao-108-temporary-work-coordinated/p-34a8871027cb8423c8de31ac (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (context), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), nar-cao-108-temporary-work-coordinated/p-b7c27b0310aad07fdd8c0ed4 (context), nar-cao-108-temporary-work-coordinated/p-3ae28d2b76f9698c8c773bc2 (cited), nar-cao-108-temporary-work-coordinated/p-1059d437b5c7e0becb7bbe53 (context), nar-cao-108-temporary-work-coordinated/p-8a1663e9e27badf9253f4189 (cited), nar-cao-108-temporary-work-coordinated/p-22c57d8c92085a95548a4bca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d","kind":"obligation","title":"PC 124 agency work for inflow requires prior information and consultation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft ge"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f96d0b70f3bd9acd107471b3","quote":"De gebruiker moet de vakbondsafvaardiging informeren en raadplegen vooraleer een beroep wordt gedaan op"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f74993c612f3d1b2b192d10e","quote":"§ 1. De gebruiker zal de ondernemingsraad of, bij ontstentenis ervan, de vakbondsafvaardiging om de zes"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f74993c612f3d1b2b192d10e","quote":"maanden een globale informatie bezorgen, uitgesplitst per motief, over het aantal uitzendkrachten en hun"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-eb644c969871ccb5b7e2fd5b","quote":"§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan"},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-eb644c969871ccb5b7e2fd5b","quote":"binnen een periode die in totaal niet langer mag zijn dan negen maanden."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0e83c399a4c001477383671a","quote":"De vakbondsafvaardiging wordt ge"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f96d0b70f3bd9acd107471b3","quote":"2. Dit artikel organiseert een voorafgaande informatieverstrekking en raadpleging, en geen voorafgaande in-"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e15","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-894e9ac215f908f661112226","quote":"§ 2. De in § 1 bedoelde informatie heeft betrekking op de periode van 1 januari tot 30 juni en op de periode\nvan 1 juli tot 31 december."},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0e83c399a4c001477383671a","quote":"§ 4. De vakbondsafvaardiging wordt geïnformeerd over de naleving van § 1 en § 3."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4b85b766fbb5c57039ba74c","quote":"worden gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invul-\nling van de werkpost bij de gebruiker."},{"id":"e21","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-34a8871027cb8423c8de31ac","quote":"§ 5. De gebruiker deelt aan het uitzendbureau mee of het om een eerste, tweede of derde tewerkstellingspo-\nging in het kader van instroom gaat."},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3ae28d2b76f9698c8c773bc2","quote":"De overeenkomst voor uitzendarbeid onder het motief instroom moet schriftelijk worden vastgesteld. Ze moet\nvoor minstens een week en voor ten hoogste zes maanden worden gesloten."},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-c51bd03dda9fa3a206d3888e","quote":"§ 3. Voor de toepassing van § 1 en § 2 worden niet in aanmerking genomen:\n- de periodes van activiteit wanneer de uitzendkracht de overeenkomst voor uitzendarbeid eenzijdig\nverbreekt;\n- de periodes van activiteit wanneer de uitzendkracht wordt ontslagen om dringende reden."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-8a1663e9e27badf9253f4189","quote":"§ 1. Bij ontstentenis van een ondernemingsraad en een vakbondsafvaardiging deelt het uitzendbureau maande-\nlijks op elektronische wijze de volgende informatie mee aan het Fonds voor bestaanszekerheid voor de\nuitzendkrachten:"}],"actor":{"text":"PC 124 employer using agency work for manual workers to fill a vacant post with a view to permanent hiring (inflow).","evidenceIds":["e1","e16","e17"]},"action":{"text":"Must inform and consult the union delegation before invoking the inflow motive, and also give the union delegation the information mentioned in Arts. 22 and 26 of national CAO No. 108.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The information and consultation cover the reasons for invoking the motive and the workstation(s) and function(s) concerned, clearly described.","evidenceIds":["e2"]},{"text":"The information mentioned in arts. 22 and 26 of national agreement no. 108: every six months, global information per motive on the number of agency workers and their work, for the periods 1 January to 30 June and 1 July to 31 December (art. 22); and information on compliance with the inflow limits of art. 26, §§ 1 and 3 (art. 26, § 4). Art. 22, § 1 has the global information go to the works council or, without one, the union delegation; art. 6 of the PC 124 agreement requires the employer to give the information to the union delegation.","evidenceIds":["e3","e5","e6","e9","e18","e19"]},{"text":"The inflow limits: at most three attempts per workstation, at most six months per agency worker, within a period of at most nine months in total (art. 26, § 1), subject to the exception below. The nine months are counted from the agency worker's periods of activity with the agency to fill the workstation at the user (art. 26, § 2).","evidenceIds":["e7","e8","e20"]},{"text":"The user tells the agency whether it is the first, second or third inflow attempt (art. 26, § 5). The inflow contract is in writing, for at least one week and at most six months (art. 27).","evidenceIds":["e21","e22"]},{"text":"Art. 25 of national agreement no. 108 itself requires the user to inform and consult the union delegation before invoking the inflow motive, on the same subjects; its commentary says this is prior information and consultation, not prior consent.","evidenceIds":["e4","e10"]}],"exceptions":[{"text":"Not counted towards the limits of three attempts, six months and nine months: periods of activity where the agency worker unilaterally breaks off the agency contract, or where the agency worker is dismissed for urgent cause (art. 26, § 3 of agreement no. 108).","evidenceIds":["e23"]},{"text":"User without a works council and without a union delegation: the agency gives the Fund for agency workers monthly electronic information on the users and on the assignments per motive (art. 23, § 1 of agreement no. 108). Neither art. 6 of the PC 124 agreement nor art. 25 of agreement no. 108 names another body to inform and consult beforehand when there is no union delegation.","evidenceIds":["e24","e1","e4"]}],"timing":[{"text":"Before agency work is used on the inflow motive.","evidenceIds":["e1"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The archived text has an encoding defect in the word 'geïnformeerd'; quote truncated accordingly. National CAO No. 108: see the follow-up of 2026-12-10.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","What the prior consultation means for a user without a union delegation is not settled by the texts read. The PC 124 agreement covers only PC 124 employers and the manual workers they employ (art. 1); for an inflow vacancy in a white-collar function arts. 22, 23, 25 and 26 of agreement no. 108 apply on their own.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; arts. 22, 23, 25, 26 and 27 are quoted. The sector rule repeats art. 25 of no. 108 and refers to its arts. 22 and 26 for the further information. The inflow limits of art. 26 also bind PC 124 users; they are stated here because the information covers them. Employment contrary to arts. 26 and 27 creates an open-ended contract with the user (art. 41, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e), as does wrong information to the agency on the number of agency workers for one vacancy when the maximum is thereby exceeded (art. 20, 3° of the Act of 24 July 1987, lk-7617a483-8306-4b02-a0d1-0e82138c4c13). The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11","e12","e13","e14","e15"],"note":"Start date that art. 17 of the PC 124 agreement of 4 December 2014 sets for itself, before the day it was concluded. The royal decree of 26 October 2015 makes it generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015. The quoted parts of national agreement no. 108 are older: its art. 43 ties its start to the amended Temporary Work Act, whose amendments Justel dates 1 September 2013, and the coordinated text shows no 2018 amendment on the parts quoted here. An earlier PC 124 agreement may have held similar rules before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e

- inputSha256: `54388ac1efa35b882fbe4e4baae8308604dd6b9c6e2d6e7f66a631105ffabb6c`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (context), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e","kind":"obligation","title":"National Labour Council agreement no. 108, art. 41: a user who employs an agency worker contrary to listed provisions is bound to that worker by an open-ended employment contract, and the agency contract ends; in construction (PC 124) further cases apply and the user may not use agency work for 12 months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-\nbruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft\ntewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;"},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of\nblijft tewerkstellen bij tijdelijke vermeerdering van werk;"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn\nbeslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in\nhet kader van het motief instroom;"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-\nlijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een\nuitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-\novereenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-\nnoemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24\njuli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten\nbehoeve van gebruikers.\nHOOFDSTUK VIII - OPHEFFINGSBEPALINGEN"},{"id":"e8","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;"},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"kan geen prestaties omvatten voor slechts één dag."},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-"},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e24","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e25","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf"},{"id":"e26","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"A user of temporary agency work and the agency worker concerned.","evidenceIds":["e1"]},"action":{"text":"Are bound by an open-ended employment contract; the contract between the agency and the agency worker is ended.","evidenceIds":["e1"]},"conditions":[{"text":"Replacing a worker whose employment contract has ended, contrary to arts. 4 and 8.","evidenceIds":["e2"]},{"text":"A temporary increase in work, contrary to arts. 5, 10 and 11, § 2.","evidenceIds":["e3"]},{"text":"Continuing to employ the agency worker after the agency has announced that it withdraws the worker under art. 19 because of a strike or lock-out.","evidenceIds":["e4"]},{"text":"Use for the entry reason (instroom), contrary to arts. 26 and 27.","evidenceIds":["e5"]},{"text":"Contrary to art. 21 of the Act of 24 July 1987: employment without a concluded employment contract, or for temporary work other than that referred to or permitted in art. 1 of the Act and in the agreement.","evidenceIds":["e6"]},{"text":"Contrary to art. 23 of the Act of 24 July 1987.","evidenceIds":["e7"]},{"text":"Construction (Joint Committee 124), agency work for manual workers: art. 15 of the sector agreement of 4 December 2014 repeats the cases of this art. 41 and adds others. The agency contract also ends, and the open-ended contract with the user also arises, when the user employs an agency worker contrary to arts. 3 (only three permitted cases, lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5; safety certificate and C 3.2 A document, lk-ead865ae-4144-42bb-9548-0e029e1a46fd), 5 (temporary increase in work: consent of the majority of the union delegation or, without a delegation, a notice by the agency to the social fund for agency work), 7 and 8 (conditions for the user, and only a recognised construction agency with a separate legal structure; lk-a4b22e9a-3809-4d73-8ef9-d658e546e175), 11 (no contract for a single day; at most six months in the same undertaking for a temporary increase in work) or 12 (no agency workers for the work of temporarily unemployed workers, nor within six months after a collective dismissal) of that agreement.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Construction (Joint Committee 124): in all cases of art. 15 of the sector agreement, so also in the cases of art. 41 of agreement no. 108, the user may not use agency work for 12 months.","evidenceIds":["e10","e11","e21"]}],"exceptions":[{"text":"Construction (Joint Committee 124): the rules of agreement no. 108 that allow agency work to replace a worker whose contract has ended (arts. 7 and 8) cannot be applied to agency work for PC 124 undertakings (art. 7, § 4). Following the procedure of art. 8 therefore does not make such a replacement permitted there.","evidenceIds":["e22","e23"]}],"timing":[{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e8","e9"]},{"text":"The PC 124 agreement took effect on 1 October 2014 for an indefinite period. The royal decree of 26 October 2015 (Belgian Official Gazette of 24 November 2015) made it generally binding, under art. 32 of the Act of 5 December 1968 from 24 November 2014 at the earliest.","evidenceIds":["e24","e25","e26","e27"]}],"quantities":[{"text":"Construction (PC 124): no agency work for the user for 12 months.","evidenceIds":["e21"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The listed cases are alternatives; one is enough. The articles to which the list refers are not restated here.","The Act has its own rule on an open-ended contract with the user in art. 20 (lk-7617a483-8306-4b02-a0d1-0e82138c4c13). How the two rules relate is not settled here. The last listed case refers to art. 23 of the Act, which since 9 April 2018 concerns the content of collective agreements; how that case applies to a user today is not answered by the archived texts.","PC 124 agreement: read in the archived Gazette text of the binding royal decree; later amendments were not verified. Art. 15 does not say from which day the 12 months run. Whether its limit to three permitted cases (art. 3) survives art. 23 of the Act is an open point set out in lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5. The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the open-ended contract with the user (art. 41).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the open-ended contract with the user (art. 41)."}]}
```

## lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6

- inputSha256: `4c988aedac307e8d20c8a1570ebb0111f9f2c8c3af921ad7562556e9998ffcec`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (cited), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), nar-cao-108-temporary-work-coordinated/p-d4d92bb925ae3108b47eac70 (context), nar-cao-108-temporary-work-coordinated/p-dd7cabfff44bb31ce61c24eb (cited), nar-cao-108-temporary-work-coordinated/p-07745834d80db2585e6e447c (cited), nar-cao-108-temporary-work-coordinated/p-83e7bb4183404f362af8d978 (cited), nar-cao-108-temporary-work-coordinated/p-6059781f1cb375367acfefac (cited), nar-cao-108-temporary-work-coordinated/p-c4b58434123cc17c7bab6788 (context), nar-cao-108-temporary-work-coordinated/p-f9fa110eac293f01ec202c67 (cited), nar-cao-108-temporary-work-coordinated/p-5a58a8742ae155237802955a (cited), nar-cao-108-temporary-work-coordinated/p-6ae1f716bd9aa05acdf6ffac (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6","kind":"definition","title":"National Labour Council agreement no. 108, art. 6: list of works that count as exceptional work when they are outside the employer's ordinary activities, limited to three months, or, for short specialised assignments done by agency workers, to six months, extendable to twelve in total (art. 13); not a permitted reason for agency work by manual workers in construction (PC 124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:\n1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-\nlons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-\nties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;\n2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die\neen beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;\n3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;\n4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-\nsche representatieve werknemersorganisaties vooraf toelating hebben verleend;\n5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een\nbijzondere beroepsbekwaamheid vereisen;\n6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;\n7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-\nven dagen per kalenderjaar."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-\ntenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair\ncomité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert."},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep\nte hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-\ngever gevestigd is."},{"id":"e6","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-dd7cabfff44bb31ce61c24eb","quote":"Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het\nuitzonderlijk werk wordt verricht door uitzendkrachten."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de\nduur verlengd worden zonder een totale duur van 12 maanden te overschrijden."},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In geval van verlenging moet de procedure opnieuw worden gevolgd."},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°\ntoegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-\nging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid."},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-83e7bb4183404f362af8d978","quote":"De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-\nkrachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-\ndracht:\n- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen\nintegreren in de arbeidsmarkt;\n- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die\ngetroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-\ntreffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni\n2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een\nnieuwe arbeidsovereenkomst of dienstbetrekking."},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f9fa110eac293f01ec202c67","quote":"§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden."},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-5a58a8742ae155237802955a","quote":"De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6059781f1cb375367acfefac","quote":"De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de\nvakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde\nprocedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :\n- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;\n- bij tijdelijke vermeerdering van het werkvolume;\n- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"In geval van on-\nenigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair\ncomité."},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-\nroep op uitzendarbeid."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"}],"actor":{"text":"An employer who has exceptional work done as temporary work.","evidenceIds":["e1"]},"action":{"text":"Treats as exceptional work only the listed works, as far as they are outside the employer's ordinary activities: preparing, running and completing fairs, congresses, exhibitions and similar events; unloading lorries; secretarial work for business people who stay in Belgium temporarily; work for embassies, consulates and international bodies; short specialised assignments that require particular professional skill; works referred to in art. 26 of the Labour Act of 16 March 1971; and stocktaking and balance sheets. Two further kinds of work count only when agency workers do them (art. 14, see exceptions).","evidenceIds":["e1","e12"]},"conditions":[{"text":"Unloading lorries requires the prior agreement of the union delegation; work for embassies, consulates and international bodies requires prior permission of the representative worker organisations.","evidenceIds":["e1"]},{"text":"Short specialised assignments (§ 1, 5°): the employer first calls on the director of the subregional employment service and asks the prior consent of the union delegation or, without one, of the representative worker organisations in the joint committee; if the union delegation disagrees internally, the competent joint committee can give the consent. When agency workers do the work, the user counts as the employer for the first two steps, and where there is no union delegation the procedure of the Social Fund for agency workers (art. 17) replaces the consent of the organisations (art. 13).","evidenceIds":["e5","e4","e17","e18","e11"]}],"exceptions":[{"text":"Construction (Joint Committee 124), manual workers (arbeiders and arbeidsters): agency work is allowed only to replace an unfit permanent worker, for a temporary increase in the volume of work and to fill a vacancy with a view to permanent hiring (art. 3 of the agreement of 4 December 2014, generally binding; lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5). Exceptional work is not one of these cases, so a construction undertaking cannot rely on that agreement to use agency workers for it in manual-worker functions, and the longer durations of arts. 13 and 16 are of no use to it. Agency work in white-collar functions is not covered by this limit of the PC 124 agreement (art. 1); the Act of 24 July 1987 and this agreement no. 108 apply to it.","evidenceIds":["e16","e19","e20"]},{"text":"Only when agency workers do the work within an assignment that is clearly defined by content, qualification and duration, two more kinds of work count as exceptional work (arts. 12 and 14): work in training projects that ease entry into the labour market, and work in guidance projects that help workers hit by a collective dismissal or a closure to find a new job through an agency. They last at most six months, extendable by a second period of six months (art. 16), after prior agreement with the union delegation or, without one, the procedure of art. 17 (art. 15).","evidenceIds":["e8","e12","e13","e14","e15"]}],"timing":[{"text":"The works may not exceed three months (art. 6, § 2). For short specialised assignments (§ 1, 5°) done by agency workers the duration is six months instead and can be extended, with the procedure followed again, to at most twelve months in total (art. 13).","evidenceIds":["e2","e9","e10"]},{"text":"Short specialised assignments: the employer notifies the designated official at least 24 hours beforehand.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Stocktaking and balance sheets: at most seven days per calendar year.","evidenceIds":["e1"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. The commentary on its art. 3 speaks of the undertakings as a whole and says that they can use agency workers only in the three cases. National agreement no. 108, art. 7, § 4 and art. 11, also speak of undertakings under PC 124 without that limit, but neither concerns exceptional work.","The first list item is summarised; the quotation gives all its examples.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only exceptional work (art. 6, with the derogations of arts. 12 to 16 for agency workers).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: exceptional work (art. 6)."}]}
```

## lk-70c8b821-a27d-49c7-8788-86fe44aad10c

- inputSha256: `b15da56ebeaa4978fa8a5b15dcfb0333e8cd7b772ae03e09d01c215ae049e3a5`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (context), labour-act-1971/p-51ce779de9f4a93954cf8def (context), labour-act-1971/p-e680b244339027f674172ea0 (cited), labour-act-1971/p-121770d601780853e9c32a7a (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-ad623f544f59068205dde56b (context), fod-waso-working-time-and-reduction/p-15bf4c4012d52f755d486564 (context), fod-waso-working-time-and-reduction/p-ae4bd717561d6e17cb171026 (cited), fod-waso-working-time-and-reduction/p-1244e2d2cbe71e410e478d07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70c8b821-a27d-49c7-8788-86fe44aad10c","kind":"threshold","title":"Labour Act art. 31: young workers may work at most 8 hours a day and 40 hours a week, counting time with all employers and, during part-time compulsory schooling, school or recognised training time (art. 19bis); overtime above these limits only in art. 26 cases (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"of meer werkgevers.)"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-e680b244339027f674172ea0","quote":"arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"<W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"<W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"<W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993>"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd."},{"id":"e19","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ae4bd717561d6e17cb171026","quote":"voor de jonge werknemers die onderworpen zijn aan de deeltijdse leerplicht, de tijd die wordt besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming (Arbeidswet van 16 maart 1971, art. 19bis) ;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."}],"actor":{"text":"Employer of young workers (jeugdige werknemers).","evidenceIds":["e1"]},"action":{"text":"Young workers may not work more than eight hours a day and forty hours a week, counting the time described in the conditions.","evidenceIds":["e1","e6","e7","e18"]},"conditions":[{"text":"Applies to young workers (jeugdige werknemers): minor employees aged 15 or over who are no longer subject to full-time compulsory schooling (art. 2). Minors under 15 or still in full-time compulsory schooling are 'kinderen' (art. 6) and fall under the child-labour rules of chapter II, not this record. The King may extend the young-worker provisions to workers aged 18 to 21 (art. 2); no such royal decree is cited here.","evidenceIds":["e9"]},{"text":"For this section, working time (arbeidsduur) is the time during which the young worker is at the disposal of one or more employers (art. 30, 3°), so hours worked for other employers count toward the 8-hour and 40-hour limits. For a young worker still subject to part-time compulsory schooling, the time spent in education with a reduced curriculum, or in training recognised for meeting compulsory schooling, also counts as working time (art. 19bis; the FPS Employment, guidance and not law, says the same), so school or training hours and hours on the job together may not exceed the limits.","evidenceIds":["e6","e7","e18","e19"]},{"text":"Section 3 of chapter III (arts. 30 to 34ter, young workers) is not among the sections that art. 3, § 1 (sections 1, 2 and 4 to 7) and § 3 (sections 2 and 4 to 7) exclude, so those exclusions, for example for managerial staff under § 3, do not remove young workers from these limits.","evidenceIds":["e10"]}],"exceptions":[{"text":"Young workers may do overtime, defined as work above the hours set by or under art. 31 (art. 30, 2°), only in the cases of art. 26 (art. 32, § 1): work to deal with an accident that has occurred or threatens, urgent work on machines or equipment, and work required by an unforeseen necessity (art. 26, § 1, 3°, with its own union-delegation agreement and notice procedure; § 2 covers the first two for work done for a third party). The employer who has such work done notifies the official designated by the King in writing within three days (art. 32, § 1). Art. 32 states no upper limit for this overtime beyond the King's power in art. 31 below; recorded in lk-06622683-8fe8-435f-9497-52d3f0bf22d9.","evidenceIds":["e3","e4","e5","e11"]},{"text":"Young workers who do overtime are entitled to catch-up rest equal to the overtime worked, counted as working time and taken at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1); recorded in lk-9159858f-fae9-474e-9543-e38d9e618a83.","evidenceIds":["e8","e20"]},{"text":"On the joint body's concurring advice the King may set higher limits up to ten hours a day and fifty hours a week when art. 26 applies.","evidenceIds":["e2"]}],"quantities":[{"text":"8 h/day and 40 h/week; up to 10 h/50 h in art. 26 cases by royal decree.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The exclusion for home workers (art. 3bis) and other special regimes were not assessed for section 3 here; the definition of young worker is now taken from art. 2 (see conditions).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: added the art. 2 definition of young worker and the art. 30, 3° rule that hours with all employers count together as conditions, and the art. 32 overtime exception in art. 26 cases (with three-day written notice) and the art. 33 catch-up rest; title widened accordingly. Whether a royal decree under art. 31, second sentence, has set higher limits is not known: none is archived. No separate record of art. 26 exists to link.","Art. 19bis stands in section 2 of chapter III, while art. 30, 3°, defines working time for section 3. That art. 19bis also counts for the limits of art. 31 is read from its wording, which concerns only young workers; the Act does not refer from one to the other."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-12-27","evidenceIds":["e12","e13","e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 31, Art. 32, Art. 30, Art. 33, Art. 2, Art. 26. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-82b534c6-49a5-4a90-9712-baf863dd9de5

- inputSha256: `c18036daaf21dfc64b2b2e9ca0d795eecadaaa33fc7f4d7a3c0f6f45efb4b6ef`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-f5afdba6443e432595376d7d (cited), labour-act-1971/p-d9190caa9eae66e3b8b1bee8 (context), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-82b534c6-49a5-4a90-9712-baf863dd9de5","kind":"obligation","title":"Labour Act art. 39: maternity leave: prenatal leave from six weeks before the expected birth (eight for multiples; seven in the night-work case of art. 43), compulsory rest from seven days before to nine weeks after birth, extensions and conversion into postnatal rest days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op verzoek van de werkneemster moet de werkgever haar verlof geven ten vroegste vanaf de zesde week v"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkneemster mag geen arbeid verrichten vanaf de zevende dag die de vermoedelijke datum van de bevalling voorafgaat tot het verstrijken van een periode van negen weken die begint te lopen op de dag van de bevalling."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op haar verzoek wordt de arbeidsonderbreking na de negende week verlengd met een periode waarvan de duur gelijk is aan de duur van de periode waarin zij verder gearbeid heeft vanaf de zesde week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Wanneer de werkneemster de arbeidsonderbreking na de negende week met ten minste twee weken kan verlengen, kunnen de laatste twee weken van de postnatale rustperiode op haar verzoek worden omgezet in verlofdagen van postnatale rust."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkneemster moet deze verlofdagen van postnatale rust opnemen volgens een planning die door haar wordt vastgesteld, binnen acht weken te rekenen vanaf het einde van de ononderbroken periode van postnatale rust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"verlengd met een periode van (maximaal) twee weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De duur van deze verlenging mag vierentwintig weken niet overschrijden."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"een geneeskundig voorschrift waaruit deze datum blijkt. Zo de bevalling eerst plaats heeft na de door de geneesheer voorziene datum, wordt het verlof tot de werkelijke datum van de bevalling verlengd."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"<W 2018-12-19/31, art. 2, 042; Inwerkingtreding : 31-03-2019>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De periode van negen weken begint te lopen de dag na de dag van de bevalling wanneer de werkneemster de arbeid nog heeft aangevat op de dag van de bevalling."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Wanneer de werkneemster bevalt van een levenloos kind, wordt de arbeidsonderbreking toegekend op voorwaarde dat de zwangerschap minimaal honderdtachtig dagen heeft geduurd te rekenen van de verwekking."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Deze periode wordt, bij vroeggeboorte, verminderd met de dagen waarop arbeid verricht werd tijdens de periode van zeven dagen die de bevalling voorafgaat."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De Koning kan de periodes bepalen die met periodes van arbeid kunnen worden gelijkgesteld met het oog op de verlenging van de arbeidsonderbreking."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week,"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."}],"actor":{"text":"Employer of a pregnant employee (werkneemster) and the employee.","evidenceIds":["e1"]},"action":{"text":"On the employee's request the employer grants prenatal leave from at the earliest the sixth week before the expected birth (eighth week for a multiple birth; seventh week in the night-work case of art. 43, see the exceptions); the employee may not work from the seventh day before the expected birth until the end of a period of nine weeks that starts on the day of the birth, or on the day after it if she had still started work on the day of the birth.","evidenceIds":["e1","e2","e10","e15"]},"conditions":[{"text":"The employee provides a medical certificate of the expected date (seven weeks before, nine for multiples); if the birth is late the leave runs to the actual birth.","evidenceIds":["e8"]},{"text":"After the birth of a lifeless child the interruption of work is granted only if the pregnancy lasted at least 180 days from conception.","evidenceIds":["e11"]}],"exceptions":[{"text":"On request: extension after the ninth week by the prenatal weeks worked (periods that the King treats as periods of work also count), reduced for a premature birth by the days worked in the seven days before the birth; up to two more weeks for multiples; extension for a newborn hospitalised after its first seven days, at most 24 weeks; where she can extend the break after the ninth week by at least two weeks, conversion of the last two weeks into postnatal rest days taken within eight weeks.","evidenceIds":["e3","e4","e5","e6","e7","e12","e13"]},{"text":"Night work (art. 43, § 1, third paragraph; see lk-bc90678a-e18c-43b6-a186-198a98bc976c): an employee who has informed the employer of her pregnancy, may not be required to do night work and cannot be moved to day work is granted this prenatal leave from the seventh week before the expected birth. From then on her absence is that leave and no longer a suspension of the contract. For a multiple birth the eighth week of art. 39 remains the earliest start.","evidenceIds":["e14","e15","e16","e17","e1"]}],"timing":[{"text":"Postnatal rest days taken within eight weeks after the uninterrupted postnatal period.","evidenceIds":["e5"]}],"quantities":[{"text":"6 (8) weeks prenatal, 7 weeks in the night-work case of art. 43; 7 days before and 9 weeks after compulsory; +2 weeks multiples; max 24 weeks hospitalisation extension; lifeless child: pregnancy of at least 180 days.","evidenceIds":["e1","e2","e6","e7","e11","e15"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Benefits during leave are paid under health-insurance law, not this Act. Absence types in Flie (E2) should record leave without deciding entitlement. Conversion to leave for the father or co-parent is in a separate proposition. REG-f8914123 is used as the employment register entry; no dedicated leave entry exists.","The royal decree that lists the periods treated as periods of work for the extension after the ninth week is not in the archive and was not read. Check it before refusing an extension for days in the prenatal weeks on which the employee did not actually work.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-31","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 39. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-af825911-9d79-4342-8805-891ef5b0d19a

- inputSha256: `b58d3d0b4d6fa77fab83c2d3cff92b6ef1406d2cd4a0563d4d7fb025cb310607`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-8dd885806e7bf645e3bb084c (cited), labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (cited), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (cited), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (cited), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (context), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), wellbeing-at-work-code-2017/p-47f36fc23b1835e765ca1d44 (context), wellbeing-at-work-code-2017/p-444a980b5e9180fe44cd4c72 (cited), wellbeing-at-work-code-2017/p-60054fd6a397ab82fee7ba0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af825911-9d79-4342-8805-891ef5b0d19a","kind":"threshold","title":"Labour Act art. 38ter: employees within its scope have at least 11 consecutive hours of rest in every 24 hours, and a 35-hour weekly break with Sunday or catch-up rest; derogations, scope exclusions (arts. 3 to 3quater) and longer rest for young workers (arts. 32 to 34ter), lorry drivers (Regulation (EC) No 561/2006) and regular work under overpressure apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"hebben in elk tijdvak van vierentwintig uur tussen de be"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"recht op ten minste elf opeenvolgende uren rust."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in de gevallen bedoeld bij artikel 26;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"moet uit ten minste twaalf opeenvolgende uren rust bestaan."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"<W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"<Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006>"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"<W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"<W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002>"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"<Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998>"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut"},{"id":"e29","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e30","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e31","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e32","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e33","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006"},{"id":"e34","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e35","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen"},{"id":"e36","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:"},{"id":"e37","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-4455dd00a60f7c85e5ad38fe","quote":"twee normale wekelijkse rusttijden, of\nb)\néén normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.\nEen wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd."},{"id":"e38","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-4455dd00a60f7c85e5ad38fe","quote":"In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen"},{"id":"e39","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"een periode van rust van ten minste 45 uur;"},{"id":"e40","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren."},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e44","sourceId":"wellbeing-at-work-code-2017","passageId":"p-444a980b5e9180fe44cd4c72","quote":"De werkgever moet elke werknemer die geregeld onder een volstrekte overdruk van meer dan 1.200 hectopascal werkt, wekelijks een ononderbroken rustperiode van 48 uur toekennen."}],"actor":{"text":"Employees covered by chapter III, section 6 of the Labour Act (not the groups excluded by arts. 3, 3bis, 3ter and 3quater; see exceptions), and their employers.","evidenceIds":["e1","e2","e10","e14"]},"action":{"text":"In every 24-hour period employees are entitled to at least eleven consecutive hours of rest between ending and resuming work; this rest is added to Sunday rest or catch-up rest so that the worker has a break of 35 consecutive hours, subject to the exceptions below, which include longer weekly rest for some workers.","evidenceIds":["e1","e2","e6"]},"exceptions":[{"text":"Derogations from the 11-hour rest (§ 2), which also apply to the 35-hour break (§ 3, second paragraph): art. 26 cases; split work periods; continuous or shift work at shift changes only (never two consecutive shifts); cases in a generally binding collective agreement.","evidenceIds":["e3","e4","e5","e8"]},{"text":"Transport workers may instead have 70 consecutive hours in a period of two weeks; a collective agreement made generally binding by the King may extend that two-week period if the break is extended in the same proportion. For most lorry drivers these hours are not enough by themselves, see the next exception.","evidenceIds":["e7","e9","e29","e39"]},{"text":"Lorry drivers: weekly rest of at least 45 hours. Drivers of goods vehicles above 3.5 tonnes, trailer included (since 1 July 2026 above 2.5 tonnes in international transport or cabotage), also when they carry the undertaking's own goods, fall under Regulation (EC) No 561/2006 unless an exemption applies. Examples are vehicles up to 7.5 tonnes that carry materials, equipment or machines the driver needs for the job, within 100 km, not for others and with driving not the main activity (art. 3(aa)), and the transport listed in art. 40 of the Belgian royal decree of 17 October 2016, such as vehicles used in connection with sewerage, water, gas or electricity services or the maintenance of roads. In any two consecutive weeks such a driver takes at least two weekly rests of 45 hours, or one of 45 hours and one of at least 24 hours, and each starts no later than the end of six 24-hour periods after the previous one (art. 8(6); lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006). A shortened rest is made up in one block before the end of the third following week (lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007). Another rule applies to international goods transport outside the Member State of establishment. The 35 or 70 hours of art. 38ter remain a separate minimum.","evidenceIds":["e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e6","e7"]},{"text":"Scope exclusions: chapter III, sections 1, 2 and 4 to 7 (which include art. 38ter) do not apply to staff of the State, provinces, municipalities, their public bodies and institutions of public utility (art. 3, § 1, 1°, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care), family undertakings where usually only relatives by blood or marriage or foster children work under the sole authority of the father, mother or guardian (art. 3, § 1, 3°), fishing-vessel crews (art. 3, § 1, 5°), homeworkers (art. 3bis), physicians, veterinarians, dentists, specialists in training and their student trainees (art. 3ter) and air-transport flying crew (art. 3quater); sections 2 and 4 to 7 also do not apply to managerial or confidential posts designated by the King, domestic workers and commercial representatives (art. 3, § 3). The King may extend the provisions to homeworkers and flying crew; see records lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba and lk-72064e21-63f7-4e94-a74c-ea15809960af.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e28"]},{"text":"Young workers (section 3, art. 34ter): the time between ending and resuming work must be at least twelve consecutive hours of rest, so an 11-hour threshold must not be used for them; see record lk-d42723d8-a053-4efa-a1dd-b5f4099ef4ca. Their weekly rest is also longer than 35 hours in the normal case: besides Sunday they get an additional rest day right before or after it (art. 32, § 1; lk-06622683-8fe8-435f-9497-52d3f0bf22d9), and catch-up rest for work on a Sunday or additional rest day is at least 36 consecutive hours (art. 33, § 2; lk-9159858f-fae9-474e-9543-e38d9e618a83). Young workers are minors aged 15 or over who are no longer subject to full-time compulsory schooling (art. 2).","evidenceIds":["e21","e41","e42","e43"]},{"text":"Work under overpressure: a worker who regularly works at an absolute overpressure above 1,200 hectopascal gets an uninterrupted rest period of 48 hours every week (Code on well-being at work, art. V.4-19; lk-933e74e0-8b43-485b-a879-9b69ce4d5f39).","evidenceIds":["e44"]}],"quantities":[{"text":"11 consecutive hours per 24 h; 35 consecutive hours weekly; 70 hours per two weeks for transport (period extendable by generally binding collective agreement with a proportional break); lorry drivers under Regulation (EC) No 561/2006 45 hours a week, or 24 hours with compensation at most every other week as a rule; young workers 12 consecutive hours (art. 34ter) and an additional rest day next to Sunday; regular work above 1,200 hectopascal 48 hours a week.","evidenceIds":["e2","e6","e7","e9","e21","e37","e39","e41","e44"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Useful for warnings when consecutive shifts leave less than 11 hours; not a basis to block check-in.","No executable rule; empty collections do not imply absence. Not legal advice.","The art. 26 derogation is quoted in e8. The derogations of § 2 also apply to the 35-hour break (§ 3, second paragraph).","LR5 improvement 2026-12-11: narrowed the actor and title to employees within chapter III, section 6, and added as exceptions the scope exclusions of arts. 3 (§§ 1 and 3), 3bis, 3ter and 3quater (e10 to e20), the 12-hour rest for young workers under art. 34ter (e21) and the extension of the two-week transport period by generally binding collective agreement (e9). The words left out of § 1 by Justel ('De werknemers (...)') are not shown in the archive and were not checked. Negative scenario: a commercial representative or a homeworker is outside art. 38ter; a worker under the young-workers section needs 12 hours, not 11.","Regulation (EC) No 561/2006 also has its own daily rest, with a reduced daily rest of at least nine hours. Art. 38ter, § 2, does not name that reduced rest as a derogation from the 11 hours, and the texts read do not settle how the two rules work together for a Belgian driver. The AETR agreement and each point of art. 40 of the royal decree of 17 October 2016 were not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-07","evidenceIds":["e22","e23","e24","e25","e26","e27"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 3quater, Art. 38ter, Art. 3bis, Art. 3ter, Art. 34ter. An earlier wording may have applied before this date. The rules that the exceptions take from other texts have their own start dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bc90678a-e18c-43b6-a186-198a98bc976c

- inputSha256: `e4e04fa722409da030d3f88991224254017a1cb83d809624b4e2155681a930b8`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), nar-cao-46-night-work-coordinated/p-0494df8b4ae7df3ae3b57a1a (context), nar-cao-46-night-work-coordinated/p-967bf46da6cf1b46c60887bb (cited), nar-cao-46-night-work-coordinated/p-ebd6f9095b684debfaa82af2 (context), nar-cao-46-night-work-coordinated/p-afce2d25b0373867f42ec9c5 (context), nar-cao-46-night-work-coordinated/p-25dc738a43515346388e426e (cited), nar-cao-46-night-work-coordinated/p-112edc7e45708a296184ed5a (context), nar-cao-46-binding-gazette-1990-06-13/p-45c7bb2e14017d85d9c2c3cb (context), nar-cao-46-binding-gazette-1990-06-13/p-0c3f07968c0b5ee1276d8fed (cited), nar-cao-46-binding-gazette-1990-06-13/p-32419ed72e7c3cce6e57effa (context), nar-cao-46-binding-gazette-1990-06-13/p-ff814f8a8d022ec41fd940c4 (context), nar-cao-46-binding-gazette-1990-06-13/p-a6d0a7ac5bdbd7ed95cbfdb7 (cited), nar-cao-46-binding-gazette-1990-06-13/p-3f7b8c2b32044577d68fe2d6 (context), nar-cao-46-night-work-coordinated/p-63ffc5210c930603f8e609e1 (context), nar-cao-46-night-work-coordinated/p-af7705916f3cc0cb56cd1fb0 (cited), nar-cao-table-2026-04/p-7a4c9d7d206dc7c627b4995b (context), nar-cao-table-2026-04/p-e30e7ab4a5ced4b41e54800e (cited), nar-cao-table-2026-04/p-0caf1ad1c3938dd28dd4c6d6 (context), wellbeing-at-work-code-2017/p-e53b2216b60bd7b29b66a89a (context), wellbeing-at-work-code-2017/p-bd4276514c0e53ab906bef52 (cited), wellbeing-at-work-code-2017/p-9280169f87544978bea6bd0a (cited), wellbeing-at-work-code-2017/p-93b29b1ac408c019e32cf90d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc90678a-e18c-43b6-a186-198a98bc976c","kind":"prohibition","title":"Labour Act art. 43: pregnant employees may not be required to do night work in the eight weeks before the expected birth, or at other times on medical certificate; transfer to day work or suspension; usual night workers may ask for other work from three months before until three months after the birth (national agreement no. 46, art. 10)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"gedurende een periode van acht weken v"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"gedurende een periode van maximum vier werken die onmiddellijk volgt na de be"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"overplaatsing naar werk overdag;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week,"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"onder dezelfde voorwaarden als tevoren worden tewerkgesteld."},{"id":"e12","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-967bf46da6cf1b46c60887bb","quote":"a) vanaf ten minste drie maanden voor de vermoedelijke bevallingsdatum tot ten minste drie maanden na de\ngeboorte;"},{"id":"e13","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-967bf46da6cf1b46c60887bb","quote":"b) wanneer dit op grond van een medisch attest voor de gezondheid van de moeder of van het kind noodzakelijk\nis :\n* gedurende nog andere perioden tijdens de zwangerschap;\n* gedurende een door een geneesheer te bepalen periode vanaf drie maanden na de bevalling."},{"id":"e14","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-967bf46da6cf1b46c60887bb","quote":"heeft het recht een schriftelijk ver-\nzoek in te dienen om in een niet in dat artikel bedoelde arbeidsregeling te worden tewerkgesteld :"},{"id":"e15","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-25dc738a43515346388e426e","quote":"[Deze overeenkomst is van toepassing op de werkgevers en de werknemers die zij gewoonlijk tewerkstellen in ar-\nbeidsregelingen met prestaties tussen 20 uur en 6 uur, met uitsluiting van :\n- de werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;\n- de werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e16","sourceId":"nar-cao-46-binding-gazette-1990-06-13","passageId":"p-0c3f07968c0b5ee1276d8fed","quote":"Artikel 1. Algemeen verbindend wordt verklaard de, als bijlage"},{"id":"e17","sourceId":"nar-cao-46-binding-gazette-1990-06-13","passageId":"p-a6d0a7ac5bdbd7ed95cbfdb7","quote":"a) vanaf ten. minste drie maanden voor de vermoedelijke beval-\nlingsdatum tot ten minste drie maanden na de geboorte;"},{"id":"e18","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-af7705916f3cc0cb56cd1fb0","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e19","sourceId":"nar-cao-table-2026-04","passageId":"p-e30e7ab4a5ced4b41e54800e","quote":"46 sexies 09.01.1995 Cao tot wijziging van de cao nr. 46 van 23 maart 1990 betreffende 24.01.1995 Algemeen verbindend verklaard bij KB van 8\nde begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 1995 (BS van 24 maart 1995)"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden."},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9280169f87544978bea6bd0a","quote":"vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst"}],"actor":{"text":"Employer of a pregnant or recently delivered employee.","evidenceIds":["e1"]},"action":{"text":"May not require night work during eight weeks before the expected birth, or, on a medical certificate, during other periods of pregnancy or up to four weeks (text reads \"werken\") after the maternity leave; instead transfers her to day work or, if not possible, suspends the contract. A wider right for usual night workers is given in the exceptions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Night work here means work mainly performed between 20:00 and 06:00.","evidenceIds":["e7"]},{"text":"Art. 41bis: art. 43 applies to a pregnant employee once she has informed the employer of her condition, and to an employee during breastfeeding once she has informed the employer of her condition.","evidenceIds":["e9","e10"]},{"text":"Under § 1, first paragraph, 2° (the periods for which a medical certificate is needed), the employee who asks not to do night work is examined without delay by the prevention adviser-occupational physician. The physician states on the health-assessment form that she is unfit for night work for a period that the physician sets, that she is fit for day work, or that she is unfit for day work and must be put on sick leave (Code on well-being at work, art. X.5-9). That form is the justification for a suspension of the contract (art. X.5-10).","evidenceIds":["e21","e22","e23"]}],"exceptions":[{"text":"By way of derogation from the suspension (second paragraph, 2°), the employee is granted the leave of art. 39, first paragraph (prenatal maternity leave) from the seventh week before the expected date of birth; from then on the absence is that leave, not a suspension under art. 43.","evidenceIds":["e8"]},{"text":"Stronger guarantee for usual night workers (national collective agreement no. 46 of 23 March 1990, arts. 1 and 10; art. 43, § 2, leaves it intact). A pregnant employee usually employed in a schedule with work between 20:00 and 06:00 has the right to ask in writing for work outside such a schedule from at least three months before the expected birth until at least three months after the birth, without a medical certificate. With a medical certificate she may ask for it in other periods of the pregnancy, and from three months after the birth for a period set by a physician. The agreement does not cover employees who work only between 06:00 and 24:00 or who usually start from 05:00, nor occasional night work. It gives the right to make the request and does not say how the employer must answer it. It was made generally binding by the royal decree of 10 May 1990 (Gazette of 13 June 1990) and is concluded for an indefinite period.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"Once the period for which a measure applies has ended, the employee must be employed again under the same conditions as before, without prejudice to art. 43bis (§ 1, fourth paragraph).","evidenceIds":["e11"]}],"quantities":[{"text":"Eight weeks before birth; up to four weeks after leave; request by a usual night worker under agreement no. 46: from three months before until three months after the birth.","evidenceIds":["e2","e4","e12"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Generally binding collective agreements may give equal or stronger guarantees (§ 2); agreement no. 46 does so (see the exceptions). It is quoted from the National Labour Council's coordinated text of 30 May 2023. Agreement no. 46 sexies of 9 January 1995 amended the scope article and the reference to it in art. 10; the National Labour Council's table lists a royal decree of 8 March 1995 (Gazette of 24 March 1995) that made it generally binding, but that decree is not in the archive. The binding text of 1990 already gave the same periods in art. 10. No PC 124 agreement on night work by pregnant employees was found in the archive.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-11: added the § 1, third-paragraph derogation (art. 39 leave from the seventh week before the expected birth instead of suspension, e8) and the art. 41bis condition that the employee has informed the employer (pregnancy or breastfeeding, e9 and e10). Not resolved here: whether the post-leave period of § 1, 2°, b) covers an employee who is not breastfeeding, since art. 41bis names only pregnant and breastfeeding employees. Added the return to work under the same conditions when the measure ends (§ 1, fourth paragraph, e11) as timing. Of the rules that implement § 1 (sixth paragraph) only arts. X.5-9 and X.5-10 of the Code on well-being at work were read. Negative scenario: a pregnant employee who has not informed the employer is not yet covered; work mainly done between 06:00 and 20:00 is not night work under this paragraph."]}
```

## lk-c72c620b-67d4-4732-90b2-9849d7377dd4

- inputSha256: `713da0277af8f8383bd33f51f39a46d9838c923d87cb405d3ca86d38cdb49db9`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-ad623f544f59068205dde56b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c72c620b-67d4-4732-90b2-9849d7377dd4","kind":"threshold","title":"Labour Act art. 27: maximum of 11 hours a day and 50 hours a week even when derogations combine (12 h / 50 h or 56 h in art. 22, 2° cases); not for art. 26, § 1, 1°-2° and § 2 cases; young workers have a lower limit of 8 hours a day and 40 hours a week (art. 31); pregnant and breastfeeding employees may not work overtime (art. 44)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"bedoelde gevallen mag de arbeidsduur nooit"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, "},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorie"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"wordt als arbeidsduur beschouwd."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"die nog onderworpen is aan de deeltijdse leerplicht"},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers."}],"actor":{"text":"Employers applying one or more working-time derogations, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31, and pregnant and breastfeeding employees may not work overtime under art. 44).","evidenceIds":["e1","e10","e25","e28","e32"]},"action":{"text":"Working time may never exceed eleven hours a day or fifty hours a week, even when several provisions apply simultaneously, subject to the exceptions below. This is an upper limit and gives no permission to work these hours.","evidenceIds":["e1"]},"conditions":[{"text":"Applying these derogations does not affect Directive 2003/88/EC on working time.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not for cases under art. 22, 2° and art. 26, § 1, 1° and 2° and § 2; in art. 22, 2° cases the limit is 12 h/day and 50 h/week (56 h if no day exceeds 8 h), and those limits too may be exceeded when art. 26, § 1, 1° and 2° and § 2 apply. The King may allow exceeding the 50-hour limit in sectors, categories or branches of undertakings where it cannot be applied, except for workers in an art. 38, § 4 night regime.","evidenceIds":["e2","e3","e6","e7"]},{"text":"The derogations of arts. 22, 1° and 2°, 23 and 24 do not apply to night workers whose work involves special risks or heavy physical or mental strain; a generally binding collective agreement or, failing one, the King defines those risks and strains and may declare some of these derogations wholly or partly applicable to such night workers.","evidenceIds":["e4","e8"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 27 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e10","e18","e19"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e20","e21","e22"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The higher maxima of art. 27 do not raise that limit. Their working time is the time at the disposal of one or more employers (art. 30, 3°). For a young worker still subject to part-time compulsory schooling, time spent in education with a reduced curriculum or in recognised training counts as well (art. 19bis).","evidenceIds":["e23","e24","e25","e26","e27","e35","e34","e33"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 (art. 44): no work above nine hours a day or 40 hours a week, or above the lower limits set under art. 28. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime. The ban applies once the employee has informed the employer of her condition, and in the same way to an employee during breastfeeding (art. 41bis). For them the higher limits of art. 27 therefore matter only for work within such a schedule, not for overtime.","evidenceIds":["e28","e29","e30","e31","e32"]}],"quantities":[{"text":"11 h/day and 50 h/week; 12 h/day, 50 h/week or 56 h/week in art. 22, 2° cases; for young workers 8 h/day and 40 h/week (art. 31); pregnant and breastfeeding employees: no overtime, that is no work above 9 h/day or 40 h/week or the lower limits under art. 28 outside the schedules named in art. 29, § 2 (art. 44).","evidenceIds":["e1","e2","e25","e28","e29","e30"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Arts. 22 and 26 are not in this package. Directive 2003/88/EC remains applicable (§ 5). Useful as an upper bound for schedule warnings, not as permission.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c

- inputSha256: `d4a19b66ef2eb0e5dfc6c69834d8c0929cca25233bacb0541aceaeb9e5b49f00`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-8dd885806e7bf645e3bb084c (context), labour-act-1971/p-0f2c99baac6e50da0355314b (cited), labour-act-1971/p-f5afdba6443e432595376d7d (context), labour-act-1971/p-65c485e814289e2bfdea58c7 (context), labour-act-1971/p-09db5cdadd125c259465466a (cited), labour-act-1971/p-dd3a64de64dbd7a7f1c84725 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (cited), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), wellbeing-at-work-code-2017/p-09c78419d8500a0d74097c07 (context), wellbeing-at-work-code-2017/p-5f1e174b799881b86cb5d4cd (cited), wellbeing-at-work-code-2017/p-b3272ba0eb4173617d05fd2b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context), eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (context), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (cited), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-d0b444a8b58744cfaf5e9236 (context), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-16f64acfeac181fe91d899b2 (cited), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-bd8fefd959f389790bafc391 (cited), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-832c2afe68c83e26e655d6a9 (cited), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-890df2290c37e3287b4bec0c (context), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-38cfa71974bc4305ea5f7c9f (cited), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-5ea66ce3215d9e643acb2572 (context), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-c2736d5ff6b6a99c22724714 (context), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-287fb6bafdeb1277cbec244f (cited), pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10/p-0891f578a7c9662a160d2b1c (context), fps-employment-posting-sheet-pc124-nl/p-a11ee47ad3f77fee0bfde8a6 (context), fps-employment-posting-sheet-pc124-nl/p-208170460c05fa8d44e0f60d (cited), fps-employment-posting-sheet-pc124-nl/p-83d125b0bd5dc200f0719a5b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), wellbeing-at-work-code-2017/p-5b3efcbca2017300606e02d5 (context), wellbeing-at-work-code-2017/p-9bdfe54b7477dce46f54f860 (cited), wellbeing-at-work-code-2017/p-42ac1e244335c3fd1f87d323 (context), wellbeing-at-work-code-2017/p-8383acb388c06a98cc3bf53d (context), wellbeing-at-work-code-2017/p-05ab469a818f0e652c36fd31 (cited), wellbeing-at-work-code-2017/p-c505ba24316ffc70930eec4e (cited), wellbeing-at-work-code-2017/p-b7c4a6cb2c1bc9b0c082a598 (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (context), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), fps-employment-posting-sheet-pc124-nl/p-1be5c5de5b6aa527479980bd (cited), fps-employment-posting-sheet-pc124-nl/p-612b03c89340358d0ac9ee26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c","kind":"obligation","title":"Labour Act art. 38quater: no more than six hours of work without a break; at least a 15-minute break by the sixth hour unless an agreement or royal decree sets the break; earlier or longer breaks for young workers, night and three-shift work in PC 124, asbestos zones, lorry drivers and some other work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"<Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-09db5cdadd125c259465466a","quote":"Afdeling 7. - (Pauzes)."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-eb6a6fa9842a591b0eed81f4","quote":"Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-eb6a6fa9842a591b0eed81f4","quote":"Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-eb6a6fa9842a591b0eed81f4","quote":"de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5f1e174b799881b86cb5d4cd","quote":"Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken."},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5f1e174b799881b86cb5d4cd","quote":"mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt.\nPauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk."},{"id":"e25","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e26","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e27","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e28","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e29","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006"},{"id":"e30","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e31","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen"},{"id":"e32","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.\nDeze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10","passageId":"p-16f64acfeac181fe91d899b2","quote":"Wanneer in drie opeenvolgende ploegen gewerkt wordt krijgt elke ploeg een halfuur dienstonderbreking voor schafttijd, waarvoor het normale loon wordt uitbetaald."},{"id":"e34","sourceId":"pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10","passageId":"p-bd8fefd959f389790bafc391","quote":"'s Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.\nIn dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies."},{"id":"e35","sourceId":"pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10","passageId":"p-38cfa71974bc4305ea5f7c9f","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e36","sourceId":"pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10","passageId":"p-287fb6bafdeb1277cbec244f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10","passageId":"p-832c2afe68c83e26e655d6a9","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014"},{"id":"e38","sourceId":"pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10","passageId":"p-832c2afe68c83e26e655d6a9","quote":"Zij wordt gesloten voor een onbepaalde tijd"},{"id":"e39","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-208170460c05fa8d44e0f60d","quote":"Wanneer in drie opeenvolgende ploegen gewerkt wordt krijgt elke ploeg een halfuur"},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e42","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"De rusttijden of de zittende werktijden moeten ten minste een kwartier tijdens de eerste helft van de arbeidsdag en ten minste een kwartier tijdens de tweede helft van de arbeidsdag bereiken.\nDeze rusttijden of deze zittende werktijden moeten genomen worden ten vroegste na anderhalf uur en ten laatste na twee en een half uur prestaties."},{"id":"e43","sourceId":"wellbeing-at-work-code-2017","passageId":"p-05ab469a818f0e652c36fd31","quote":"Deze verlaging gebeurt door aanwezigheden op de betrokken werkpost af te wisselen met rusttijden ter plaatse of in rustlokalen"},{"id":"e44","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"voert de werkgever een regime in van beperkte aanwezigheid op de werkpost en van rusttijden"},{"id":"e45","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e47","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-1be5c5de5b6aa527479980bd","quote":"In dit geval wordt er eveneens een half uur"}],"actor":{"text":"Employer of employees whose working time exceeds six hours, within the scope of chapter III, section 7 of the Labour Act (see the exceptions, also for workers with a limit below six hours).","evidenceIds":["e1","e2","e7"]},"action":{"text":"Grants a break; employees may not work without interruption for more than six hours. Duration and arrangements are set by collective agreement (or royal decree for employers outside its scope); failing that, at least a quarter of an hour at the latest when six hours are reached. Earlier or longer breaks under other rules are given in the exceptions.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Derogation from art. 38quater is allowed for work dealing with an actual or imminent accident (§ 4).","evidenceIds":["e4"]},{"text":"Young workers (minors aged 15 or over no longer subject to full-time compulsory schooling, art. 2): art. 34 remains applicable. They may not work more than four and a half hours without a break; they get half an hour of rest when the working day exceeds four and a half hours and one hour, half an hour of it in one piece, when it exceeds six hours. With the joint committee's consent the King may reduce the hour to half an hour for technical reasons (see lk-4d5981e9-84de-457d-9d7a-6429c45df1f6).","evidenceIds":["e5","e20","e21","e22","e46"]},{"text":"PC 124 manual workers: a half-hour meal break without loss of pay for each shift when work is done in three successive shifts (art. 6) and for hours worked at night between 22:00 and 06:00 (art. 7) (agreement of 12 June 2014 on wage supplements, 123049/CO/124, in force since 1 July 2014 for an indefinite period). The royal decree of 10 April 2015 (Gazette of 6 May 2015) made it generally binding, so from 1 July 2014 (art. 32 of the Act of 5 December 1968). The agreement does not refer to art. 38quater, so the six-hour limit remains a separate rule. For the night hours see lk-cdffb593-366c-409e-911e-eeb19ccc4d3f.","evidenceIds":["e33","e34","e35","e36","e37","e38","e39","e40","e41","e47"]},{"text":"Asbestos removal in a hermetically sealed zone: no worker may work longer than two hours without interruption, unless the occupational physician gives a favourable opinion for longer periods under well-defined conditions; breaks are added according to the strain of the work (Code on well-being at work, annex VI.3-4, point 3; see lk-03ea1704-403a-4a01-a5a0-d98df80867da). Other asbestos work with respirators needs rest breaks that depend on the physical and climatic strain (art. VI.3-38; lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219).","evidenceIds":["e23","e24","e45"]},{"text":"Lorry drivers: after four and a half hours of driving an uninterrupted break of at least 45 minutes, or one of at least 15 minutes followed by one of at least 30 minutes within that period, unless a rest period starts (Regulation (EC) No 561/2006, art. 7; see lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b). Drivers of goods vehicles above 3.5 tonnes, trailer included (since 1 July 2026 above 2.5 tonnes in international transport or cabotage), also when they carry the undertaking's own goods, fall under Regulation (EC) No 561/2006 unless an exemption applies. Examples are vehicles up to 7.5 tonnes that carry materials, equipment or machines the driver needs for the job, within 100 km, not for others and with driving not the main activity (art. 3(aa)), and the transport listed in art. 40 of the Belgian royal decree of 17 October 2016, such as vehicles used in connection with sewerage, water, gas or electricity services or the maintenance of roads.","evidenceIds":["e32","e25","e26","e27","e28","e29","e30","e31"]},{"text":"Other working conditions (Code on well-being at work): where the risk analysis shows a risk from standing work, rest or seated work of at least a quarter of an hour in each half of the working day, taken after one and a half to two and a half hours of work, unless the occupational physician sets other times (art. VIII.4-1; lk-25d1425c-41a5-43fd-b946-44c12c8365d3); above the action values for heat, when the prescribed technical measures are not possible or do not help, presence at the workstation alternates with rest periods (arts. V.1-10 and V.1-11; lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530).","evidenceIds":["e42","e43","e44"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 38quater is section 7) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"6 hours; minimum 15 minutes. Earlier or longer: young workers 4.5 hours, 30 minutes, or 1 hour when the day exceeds 6 hours; PC 124 three-shift work and night hours 30 minutes, paid; hermetically sealed asbestos zone 2 hours; lorry drivers 45 minutes after 4.5 hours of driving.","evidenceIds":["e1","e3","e20","e21","e33","e34","e23","e32"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","No PC 124 agreement that sets the length of the break for ordinary day work was found in the archive; whether the undertaking has its own agreement is a company fact. The federal employment service's posting sheet for PC 124 (guidance, not law; last adapted on 13 October 2026) still gives arts. 6 and 7 of agreement 123049/CO/124.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-12-27","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 38quater. An earlier wording may have applied before this date. The rules that the exceptions take from other texts have their own start dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6

- inputSha256: `8f4e20caca1fcda16016dbb9414b694f1441f356c70ceb0593a10c813613a8bb`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (cited), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-a2bb0f3293ed0cdf698b30d6 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-6b76761dc4d9830735bae680 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa10f50f0113b0d6d3881354 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6","kind":"threshold","title":"Labour Act art. 19 text: working time may not exceed 8 hours a day or 40 hours a week (weekly limit reported by FOD WASO guidance as reduced to 38 hours since 1 January 2003 by the Act of 10 August 2001, not archived); working time is time at the employer's disposal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e7","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"1° de vervoerondernemingen;\n2° de werknemers tewerkgesteld aan vervoerwerken;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"wordt als arbeidsduur beschouwd."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"die nog onderworpen is aan de deeltijdse leerplicht"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers."},{"id":"e41","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;\n2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;\n3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.\nOnder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens."},{"id":"e42","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.\nVoor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.\nVoor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e43","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.\nVoor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.\nVoor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e44","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-6b76761dc4d9830735bae680","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e45","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd."},{"id":"e46","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"}],"actor":{"text":"Employers and employees within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e15"]},"action":{"text":"Working time may not exceed eight hours a day or 40 hours a week; working time means the time during which personnel are at the employer's disposal. Both the limits and the definition are subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In mines, quarries and pits, working time includes the time normally needed to go down to the place of work and to come back up.","evidenceIds":["e10"]},{"text":"Training that the employee needs for the work and that the employer must provide under a statutory rule or a collective agreement counts as working time (art. 21 of the Act of 7 October 2022 on transparent and predictable working conditions).","evidenceIds":["e45","e46"]}],"exceptions":[{"text":"At the request of the competent joint committee the King may define time at the employer's disposal for transport undertakings, transport workers and workers doing mainly intermittent work; other provisions of the Act (arts. 20 et seq.) allow the limits to be exceeded (not for young workers, and not as overtime for pregnant or breastfeeding employees, see below); for PC 124 transport the King has used the first power (next exception).","evidenceIds":["e3","e8","e4","e41","e33"]},{"text":"PC 124 drivers and loaders (royal decree of 12 July 2009, in force since 14 August 2009, based on art. 19, third paragraph, 2°): part of the waiting time is not working time. This covers manual workers who drive materials and tools to the undertaking's sites, and drivers and non-driving loaders on transport work in undertakings that trade in building materials or that produce or deliver ready-mixed concrete. For drivers it is the waiting time during loading or unloading and because of driving bans; for loaders it is the foreseen time in which they cannot work because vehicles or goods are absent. The limit is two hours a day and ten hours a week, and in ready-mixed concrete one hour a day and five hours a week. In the building-materials trade it may be introduced only with the authorisation of the joint committee (lk-2913503c-da2f-4fd6-bde1-13e67043a102).","evidenceIds":["e41","e42","e43","e44"]},{"text":"For workers of seagoing shipping and inland waterway transport undertakings the King may, on the proposal of the competent joint committee, set how the first paragraph (the daily and weekly limits) applies.","evidenceIds":["e9"]},{"text":"Construction (employers under the construction joint committee and the manual workers they employ, art. 1 of royal decree no. 213 of 26 September 1983): art. 7, § 1 lets the art. 19 limits be exceeded by up to 180 hours a calendar year in the summer period or a period of intense activity, at most 1 h 30 a day (for young workers and for pregnant or breastfeeding employees, see below). The first 130 hours need the prior agreement of the majority of the union delegation (without a delegation, the chair of the joint committee is informed); the other 50 hours follow the procedure of art. 7, § 2, fourth to sixth paragraphs (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e).","evidenceIds":["e6","e11","e12","e13","e14"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 19 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3; see lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba).","evidenceIds":["e15","e23","e5"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e24","e25","e26"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The provisions that let the art. 19 limits be exceeded, such as arts. 20 to 25bis and art. 7, § 1, of royal decree no. 213, do not raise that limit; young workers may do overtime only in the cases of art. 26 (art. 32, § 1). Their working time is the time at the disposal of one or more employers (art. 30, 3°). For a young worker still subject to part-time compulsory schooling, time spent in education with a reduced curriculum, or in training recognised for meeting compulsory schooling, also counts as working time (art. 19bis).","evidenceIds":["e27","e28","e29","e30","e31","e32","e40","e39","e38"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 (art. 44): no work above nine hours a day or 40 hours a week, or above the lower limits set under art. 28. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime. The ban applies once the employee has informed the employer of her condition, and in the same way to an employee during breastfeeding (art. 41bis). The provisions that let the art. 19 limits be exceeded, including the 180 hours of art. 7, § 1, of royal decree no. 213, therefore do not allow overtime for them.","evidenceIds":["e33","e34","e35","e36","e37","e6"]}],"quantities":[{"text":"8 hours per day; 40 hours per week as written in art. 19. FOD WASO guidance (not law) reports a maximum weekly working time of 38 hours since 1 January 2003, either as an average over a reference period with compensating rest days or as an effective weekly limit; not verified against the Act of 10 August 2001.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The definition of working time (at the employer's disposal) is relevant to whether travel and waiting time are working time; sector rules on travel time are not cited here. Lower limits may follow from collective agreements (art. 28).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; apart from art. 7, § 1 of royal decree no. 213 those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","FOD WASO guidance (INSTRUCTION, not law) states that since 1 January 2003 the maximum weekly working time is 38 hours under the Act of 10 August 2001, either as an average over a reference period through compensating rest days or as an effective weekly limit, and that companies without a 38-hour arrangement on 1 January 2003 were brought to 38 hours effective by law. Art. 19 still reads 40 hours in the archived consolidation. The 2001 Act is not archived and was not read, so the 38-hour figure is unverified here; do not use 40 hours as a weekly limit without it. For PC 124 the 38-hour week on an annual basis through rest days is recorded in lk-68bff9be-2200-4e42-b2a7-06fc1e98d246.","Art. 7, § 1 of royal decree no. 213 (archived) is recorded here only as an exception to art. 19; its pay and catch-up rest rules and the remaining paragraphs of art. 7 are recorded in their own records and not restated here. Negative scenario: a commercial representative (art. 3, § 3, 3°) is outside the art. 19 limits.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Act of 10 August 2001 on reconciling employment and quality of life (reduction of the maximum weekly working time to 38 hours from 1 January 2003)","evidenceIds":["e7"],"note":"Not archived; reported only by FOD WASO guidance. Archive the Act and record its reduction before using 40 hours as a weekly limit."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-agency-work-binding-2015-10-26 p-c198da84ead0a28a907b5eee (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
§ 3. Uitzendarbeid bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### nar-cao-108-temporary-work-coordinated p-964cc172b2276c6afe8b0083 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 24
Overeenkomstig artikel 1, § 1 bis van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid
en het ter beschikking stellen van werknemers ten behoeve van gebruikers is tijdelijke arbeid tevens de activiteit
die op grond van een overeenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht
ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om
na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ge-
bruiker voor diezelfde betrekking.
Commentaar
1. De bepalingen van dit hoofdstuk wijzigen geenszins dat voor het motief vervanging van een vaste werknemer
wiens arbeidsovereenkomst geschorst is, noch een procedure, noch een termijn vereist is.
2. Bij de terbeschikkingstelling van een uitzendkracht aan een gebruiker in de zin van artikel 24 is het de bedoe-
ling een vacante betrekking in te vullen waarbij een uitzendkracht de kans gegeven wordt om kennis te ma-
ken met een bepaalde werkomgeving en de gebruiker de kans gegeven wordt om kennis te maken met de
competenties en de attitudes van een bepaalde uitzendkracht.
Het is de bedoeling van de terbeschikkingstelling van een uitzendkracht aan een gebruiker in de zin van arti-
kel 24 om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen
door de gebruiker voor diezelfde betrekking. Met “vaste” indienstneming wordt een indienstneming met een
arbeidsovereenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bedoeld.
cao 108/13. 24.07.2018
Afdeling II - Voorafgaande informatieverstrekking en raadpleging
```

### nar-cao-108-temporary-work-coordinated p-f96d0b70f3bd9acd107471b3 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 25
De gebruiker moet de vakbondsafvaardiging informeren en raadplegen vooraleer een beroep wordt gedaan op
het motief instroom. Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een
beroep te doen op dat motief, de betrokken werkpost of werkposten, de betrokken functie of functies, die duide-
lijk moeten worden beschreven.
Commentaar
1. Onverminderd de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de
Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de
ondernemingsraden hebben de in dit artikel vastgestelde informatieverstrekking en raadpleging tot doel de
vakbondsafvaardiging te informeren en te raadplegen over het gebruik dat wordt gemaakt van het motief in-
stroom en over de betrokken werkpost(en) en functie(s), om een eventueel carrouseleffect te vermijden, dat
wil zeggen dat steeds weer een beroep wordt gedaan op het motief instroom voor dezelfde werkpost en de-
zelfde functie.
2. Dit artikel organiseert een voorafgaande informatieverstrekking en raadpleging, en geen voorafgaande in-
stemming van de vakbondsafvaardiging.
Afdeling III - Maximale aantal pogingen en maximumduur van de tewerkstelling in de instroom
```

### nar-cao-108-temporary-work-coordinated p-301c604c0e1bde1c7dae28e8 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 26
```

### nar-cao-108-temporary-work-coordinated p-05b606ac8ea91f4445b79921 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 22
```

### nar-cao-108-temporary-work-coordinated p-f74993c612f3d1b2b192d10e (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 1. De gebruiker zal de ondernemingsraad of, bij ontstentenis ervan, de vakbondsafvaardiging om de zes
maanden een globale informatie bezorgen, uitgesplitst per motief, over het aantal uitzendkrachten en hun
prestaties tijdens de in § 2 bedoelde periodes.
```

### nar-cao-108-temporary-work-coordinated p-894e9ac215f908f661112226 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 2. De in § 1 bedoelde informatie heeft betrekking op de periode van 1 januari tot 30 juni en op de periode
van 1 juli tot 31 december.
Commentaar
De globale en niet-nominatieve informatie waarin artikel 22 voorziet, doet geen afbreuk aan de informatie die
moet worden verstrekt overeenkomstig de collectieve arbeidsovereenkomsten nr. 5 van 24 mei 1971 betreffende
het statuut van de syndicale afvaardigingen van het personeel der ondernemingen en nr. 9 van 9 maart 1972 hou-
dende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereen-
komsten betreffende de ondernemingsraden.
cao 108/12. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-eb644c969871ccb5b7e2fd5b (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan
binnen een periode die in totaal niet langer mag zijn dan negen maanden.
```

### nar-cao-108-temporary-work-coordinated p-a4b85b766fbb5c57039ba74c (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 2. Voor de berekening van de maximale duur van negen maanden zoals bedoeld in § 1 dient rekening te
worden gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invul-
ling van de werkpost bij de gebruiker.
```

### nar-cao-108-temporary-work-coordinated p-c51bd03dda9fa3a206d3888e (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 3. Voor de toepassing van § 1 en § 2 worden niet in aanmerking genomen:
- de periodes van activiteit wanneer de uitzendkracht de overeenkomst voor uitzendarbeid eenzijdig
verbreekt;
- de periodes van activiteit wanneer de uitzendkracht wordt ontslagen om dringende reden.
```

### nar-cao-108-temporary-work-coordinated p-0e83c399a4c001477383671a (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 4. De vakbondsafvaardiging wordt geïnformeerd over de naleving van § 1 en § 3.
```

### nar-cao-108-temporary-work-coordinated p-34a8871027cb8423c8de31ac (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 5. De gebruiker deelt aan het uitzendbureau mee of het om een eerste, tweede of derde tewerkstellingspo-
ging in het kader van instroom gaat.
Het uitzendbureau vermeldt in de overeenkomst voor uitzendarbeid over de hoeveelste poging het gaat.
Het uitzendbureau is niet aansprakelijk voor de juistheid van deze informatie. In geval van schending van
deze bepaling kan het uitzendbureau niet gesanctioneerd worden.
Commentaar
1. Voor de berekening van de maximale duur van negen maanden, bepaald in § 1, dient rekening te worden
gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invulling van
een werkpost bij de gebruiker, in het kader van het motief instroom.
cao 108/14. 24.07.2018
Voor de berekening van het maximale aantal pogingen en van de maximale duur van negen maanden wordt
met die periodes van activiteit echter geen rekening gehouden wanneer de uitzendkracht het initiatief neemt
om een einde te maken aan de aan de gang zijnde poging of wanneer de uitzendkracht wordt ontslagen om
dringende reden.
2. De wijze waarop de in § 4 bedoelde informatieverstrekking wordt georganiseerd, kan op ondernemingsni-
veau worden bepaald.
3. De Commissie van goede diensten kan, overeenkomstig artikel 23, § 3 van deze overeenkomst, ook aanvul-
lende informatie vragen over de naleving inzake de toepassing van dit artikel.
Afdeling IV - Duur van de overeenkomst voor uitzendarbeid
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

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
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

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

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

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

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987 p-808c90888fb96b2b1e5b75f3 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 1.� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987 p-c29996c6903bb427b9276670 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987 p-bb07aad8446456c000b6324d (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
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
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### nar-cao-108-temporary-work-coordinated p-b7c27b0310aad07fdd8c0ed4 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 23
```

### nar-cao-108-temporary-work-coordinated p-3ae28d2b76f9698c8c773bc2 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 27
De overeenkomst voor uitzendarbeid onder het motief instroom moet schriftelijk worden vastgesteld. Ze moet
voor minstens een week en voor ten hoogste zes maanden worden gesloten.
Afdeling V - Tewerkstellingsgarantie
```

### nar-cao-108-temporary-work-coordinated p-1059d437b5c7e0becb7bbe53 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 28
```

### nar-cao-108-temporary-work-coordinated p-8a1663e9e27badf9253f4189 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 1. Bij ontstentenis van een ondernemingsraad en een vakbondsafvaardiging deelt het uitzendbureau maande-
lijks op elektronische wijze de volgende informatie mee aan het Fonds voor bestaanszekerheid voor de
uitzendkrachten:
- de naam en het adres van de gebruikers, het nummer van het paritair comité waaronder ze ressorteren
en hun identificatienummer bij de Kruispuntbank van Ondernemingen;
- alle opdrachten, uitgesplitst per motief, met betrekking tot de betrokken periode, met uitzondering van
het motief vervanging van een vaste werknemer wegens schorsing van de arbeidsovereenkomst.
```

### nar-cao-108-temporary-work-coordinated p-22c57d8c92085a95548a4bca (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 2. Die mededeling gebeurt uiterlijk op de 20e van de maand. Als die datum op een zaterdag, een zondag of
een feestdag valt, gebeurt de mededeling uiterlijk op de eerstvolgende werkdag.
```

### nar-cao-108-temporary-work-coordinated p-9d414fa2ec0ba5d065f66d2d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 40
De ondertekenende organisaties verbinden er zich toe het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid om de twee jaar te evalueren.
3
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
4
Opgeheven door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
5
Tekst van § 3 is § 2 geworden door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
cao 108/19. 24.07.2018
[Deze evaluatie gebeurt op basis van onder meer de trimestriële schriftelijke rapportering van de RSZ-gegevens
aan de Nationale Arbeidsraad.]6
HOOFDSTUK VII - ARBEIDSOVEREENKOMST VOOR ONBEPAALDE TIJD
```

### nar-cao-108-temporary-work-coordinated p-a533d12b2cc87b0e69fa385a (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 41
De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-
bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :
- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft
tewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;
- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of
blijft tewerkstellen bij tijdelijke vermeerdering van werk;
- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn
beslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;
- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in
het kader van het motief instroom;
- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-
lijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een
uitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-
overeenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-
noemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;
- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24
juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten
behoeve van gebruikers.
HOOFDSTUK VIII - OPHEFFINGSBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-79067585ff06d18e2dad1ae9 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 42
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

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

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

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

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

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

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-15bd395b4ba12898092f47ff (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
§ 2. Uitzendarbeid bij een tijdelijke vermeerdering van het werkvolume
```

### pc124-agency-work-binding-2015-10-26 p-8fda164f08f57466303ad630 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 5. Bij tijdelijke vermeerdering van het werkvolume, kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid.
De toestemming van de syndicale afvaardiging heeft betrekking zowel op het aantal betrokken werknemers als op de periode gedurende welke de uitzendarbeid zal worden uitgeoefend, rekening houdend met de bepalingen van artikel 9.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 8
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-3b2c17a1290a3d0ee05aac78 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 7
```

### nar-cao-108-temporary-work-coordinated p-d4d92bb925ae3108b47eac70 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
artikel 4 bedoelde ambtenaar mee te delen;
- dat paragraaf 4 een bijkomende verplichting oplegt aan het Fonds voor bestaanszekerheid voor de
uitzendkrachten: wanneer de tijdelijke vermeerdering van werk betrekking heeft op een onderneming zonder
vakbondsafvaardiging, die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf, moet de
mededeling, ontvangen van het uitzendbureau actief in het bouwbedrijf, aan het Provinciaal Bouwplatform
van de sector worden toegestuurd.
De aandacht wordt erop gevestigd dat het paritair comité voor het bouwbedrijf negen maanden na de
inwerkingtreding van de voornoemde sectorale overeenkomst de invoering van de uitzendarbeid in de sector
heeft willen evalueren.
Afdeling III - Uitvoering van een uitzonderlijk werk
```

### nar-cao-108-temporary-work-coordinated p-dd7cabfff44bb31ce61c24eb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 12
Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het
uitzonderlijk werk wordt verricht door uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-07745834d80db2585e6e447c (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 13
In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°
toegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-
ging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid.
In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de
duur verlengd worden zonder een totale duur van 12 maanden te overschrijden.
In geval van verlenging moet de procedure opnieuw worden gevolgd.
cao 108/10. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-83e7bb4183404f362af8d978 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 14
De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-
krachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-
dracht:
- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen
integreren in de arbeidsmarkt;
- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die
getroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-
treffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni
2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een
nieuwe arbeidsovereenkomst of dienstbetrekking.
```

### nar-cao-108-temporary-work-coordinated p-6059781f1cb375367acfefac (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 15
De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de
vakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde
procedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-c4b58434123cc17c7bab6788 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 16
```

### nar-cao-108-temporary-work-coordinated p-f9fa110eac293f01ec202c67 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden.
```

### nar-cao-108-temporary-work-coordinated p-5a58a8742ae155237802955a (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd mits de in
```

### nar-cao-108-temporary-work-coordinated p-6ae1f716bd9aa05acdf6ffac (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
artikel 15 bedoelde procedure wordt nageleefd.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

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

### labour-act-1971 p-e680b244339027f674172ea0 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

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

### labour-act-1971 p-121770d601780853e9c32a7a (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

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

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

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

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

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

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-9489352f5707f2246a382bf7 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### fod-waso-working-time-and-reduction p-15bf4c4012d52f755d486564 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Principe
De arbeidswetgeving definieert de arbeidsduur als "de tijd gedurende welke het personeel ter beschikking is van de werkgever" (Arbeidswet van 16 maart 1971, art. 19, lid 2).
De parlementaire voorbereidingen op de wet van 15 juli 1964 betreffende de arbeidsduur in de openbare en particuliere sectoren van 's lands bedrijfsleven (deze wet werd later opgenomen in de coördinatie die thans de Arbeidswet vormt) preciseren dat de werknemer wordt geacht arbeid te presteren wanneer hij onder het bevel van de werkgever staat, d.w.z. wanneer hij zijn activiteit ter beschikking van deze laatste stelt.
A contrario, valt de aanwezigheidstijd waarover de werknemer vrij kan beschikken, zonder zich te moeten verwachten aan een oproep die hem ter beschikking van de werkgever stelt of zonder een bijkomende taak te moeten uitvoeren (b.v. toezicht), niet onder het begrip arbeidsduur.
De arbeidstijd komt dus niet noodzakelijk overeen met alleen maar de tijd gedurende welke de werknemer effectieve arbeidsprestaties levert. De arbeidstijd kan ruimer zijn dan de periodes gedurende welke reële arbeidsprestaties worden geleverd.
Zo worden b.v. als arbeidstijd beschouwd :
de tijd gedurende welke de werknemer een vorming volgt of richtlijnen ontvangt in verband met de arbeid die hij wordt geacht te leveren ;
de tijd gedurende welke de verkoper klanten opwacht in een winkel ;
de tijd waarin de werknemer zich voor rekening van eenzelfde werkgever tussen twee arbeidsplaatsen verplaatst (tussen twee werven, tussen twee klanten of tussen de bedrijfszetel en een klant of een werf).
Zijn uitgesloten van de arbeidstijd:
de verplaatsingstijd tussen de woonplaats en de arbeidsplaats en vice versa ;
de rustpauzes en de periodes die worden besteed aan het nuttigen van eetmalen, zoals voorzien in het arbeidsreglement.
```

### fod-waso-working-time-and-reduction p-ae4bd717561d6e17cb171026 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Wettelijke afwijkingen
Sommige wetsbepalingen stellen bepaalde periodes gedurende welke geen arbeidsprestaties worden geleverd gelijk met arbeidstijd. Zo worden met arbeidstijd gelijkgesteld:
voor de jonge werknemers die onderworpen zijn aan de deeltijdse leerplicht, de tijd die wordt besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming (Arbeidswet van 16 maart 1971, art. 19bis) ;
voor de werknemers in de mijnen, groeven en graverijen, de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen (Arbeidswet van 16 maart 1971, art. 19, lid 5) ;
de tijd besteed aan het bijwonen van de zittingen van de ondernemingsraad (OR) en het comité voor preventie en bescherming op het werk (CPBW) (wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk ; wet van 20 september 1948 houdende organisatie van het bedrijfsleven - (verduidelijking : voor de vergaderingen die plaatsvinden buiten de normale arbeidsuren, geldt de gelijkstelling met arbeidstijd enkel voor wat betreft de bepaling van het recht op loon) ;
de uren waarop een werknemer afwezig is om betaald educatief verlof te volgen.
```

### fod-waso-working-time-and-reduction p-1244e2d2cbe71e410e478d07 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Reglementaire afwijkingen
Op verzoek van het paritair (sub)comité, kan een koninklijk besluit een andere wijze van vaststelling van de arbeidstijd bepalen:
voor de ondernemingen waarvan het vervoer de hoofdactiviteit is (Arbeidswet van 16 maart 1971, art. 19, lid 3, 1° (PDF, 56.55 KB)) ;
voor de vervoerwerken die worden uitgevoerd door een onderneming voor wie het vervoer een bijkomstige activiteit is (Arbeidswet van 16 maart 1971, art. 19, lid 3, 2° (PDF, 302.56 KB)) ;
voor de werknemers die worden tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht (Arbeidswet van 16 maart 1971, art. 19, lid 3 , 3° (PDF, 77.28 KB)).
```

### labour-act-1971 p-0f2c99baac6e50da0355314b (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38quater. <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998> § 1. De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren.
De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34.
§ 2. Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door de Koning voor de werkgevers die niet onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 3. Bij ontstentenis van een collectieve arbeidsovereenkomst gesloten in toepassing van § 2 of van een koninklijk besluit, wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt.
§ 4. Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval.
HOOFDSTUK IV. - Moederschapsbescherming.
```

### labour-act-1971 p-f5afdba6443e432595376d7d (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c; excerpt; retrieve the complete passage with source.passages)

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

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (context by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-bc90678a-e18c-43b6-a186-198a98bc976c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-9bdf5f20376c001a03a4afce (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 43. <W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995> § 1. De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :
1° gedurende een periode van acht weken vóór de vermoedelijke datum van de bevalling;
2° op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :
a) gedurende andere periodes tijdens de zwangerschap;
b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de beëindiging van het verlof bedoeld in artikel 39, tweede lid.
In de gevallen bedoeld in het eerste lid neemt de werkgever één van de volgende maatregelen :
1° overplaatsing naar werk overdag;
2° wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenzijdig door de overheid is geregeld vrijgesteld van arbeid.
In afwijking van het tweede lid, 2°, wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week, vóór de vermoedelijke datum van de bevalling.
Onverminderd de bepalingen van artikel 43bis moet de werkneemster zodra de periode waarvoor één van de in deze paragraaf bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden tewerkgesteld.
Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur.
De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van deze paragraaf.
§ 2. De bepalingen van § 1 doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-bc90678a-e18c-43b6-a186-198a98bc976c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-334bcb8a1bdca3ad7ce53505 (context by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-bc90678a-e18c-43b6-a186-198a98bc976c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 41. <W 1995-04-03/44, art. 3, 014; Inwerkingtreding : 15-05-1995> Voor alle werkzaamheden waarbij zich een specifiek risico kan voordoen van blootstelling aan agentia, procédés of arbeidsomstandigheden, inzonderheid deze waarvan de lijst is vastgesteld door de Koning, evalueert de werkgever de aard, de mate en de duur van deze blootstelling ten einde ieder risico voor de veiligheid of de gezondheid, alsmede iedere terugslag op de zwangerschap of de lactatie van de werkneemster alsmede de gezondheid van het kind te beoordelen en teneinde vast te stellen welke algemene maatregelen moeten worden genomen.
De diensten waaraan met toepassing van de wet van 10 juni 1952 betreffende de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen opdrachten inzake arbeidsveiligheid en -gezondheid zijn toevertrouwd worden betrokken bij de in het eerste lid bedoelde evaluatie.
De Koning bepaalt de voorwaarden en de nadere regels volgens welke de in dit artikel bedoelde evaluatie gebeurt.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-bc90678a-e18c-43b6-a186-198a98bc976c, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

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

### labour-act-1971 p-8dd885806e7bf645e3bb084c (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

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

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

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

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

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

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :
a) voertuigen van, of zonder bestuurder gehuurd door, de overheid voor het verrichten van wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b) voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door, landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c) land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of least;
d) voertuigen of combinaties van voertuigen met een toegestane maximummassa van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieerd in artikel 2, punt 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst voor het bezorgen van goederen in het kader van de universele dienst.
Deze voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
e) voertuigen die worden gebruikt voor autorijlessen en -examens met het oog op het behalen van een rijbewijs of een getuigschrift van vakbekwaamheid, voor zover ze niet worden gebruikt voor het commerciële goederen- of personenvervoer;
f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
g) voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
h) speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
i) speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
j) voertuigen voor het ophalen van melk op de boerderijen en het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar de boerderijen;
k) speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
l) voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafval;
m) voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslaghavens en spoorwegterminals;
n) voertuigen voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd, of van de markten naar de plaatselijke slachthuizen binnen een straal van 100 km;
[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens.
Deze vrijstelling geldt tot 31 augustus 2026.]2
----------
(1)<KB 2024-12-08/04, art. 9, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
```

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
na 1 januari 2014 het betreffende voertuig, indien de rit wordt afgelegd tussen 22.00 en 6.00 uur, dubbel bemand is, of de in artikel 7 bedoelde rijperiode beperkt is tot drie uur.
De Commissie volgt nauwlettend welk gebruik van deze afwijking wordt gemaakt om ervoor te zorgen dat de zeer strikte voorwaarden inzake verkeersveiligheid in acht worden genomen, in het bijzonder door te controleren dat de totale bij elkaar opgetelde rijtijd gedurende de periode die onder de afwijking valt, niet buitensporig is. Uiterlijk op 4 december 2012 stelt de Commissie een verslag op waarin de gevolgen van de afwijking voor de verkeersveiligheid alsmede de sociale aspecten ervan worden geëvalueerd. Als de Commissie dit aangewezen acht, doet zij een voorstel tot desbetreffende wijziging van deze verordening.
▼M4
De Commissie onderzoekt de opties voor digitalisering van het in artikel 16, lid 4, bedoelde reisblad in de context van bredere digitaliseringsinspanningen in de wegvervoerssector.
▼M3
6 ter.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
▼B
7.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
▼M3
8.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
▼M3
8 bis.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 6, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming licht toe hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om deze op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### wellbeing-at-work-code-2017 p-47f36fc23b1835e765ca1d44 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. V.4-18.De werknemer die halfzwaar of zwaar werk heeft verricht, zoals bepaald in artikel V.1-1, � 1, eerste lid, 5�, onder een relatieve overdruk van meer dan 1.200 hectopascal mag enkel met de toestemming van de [1 preventieadviseur-arbeidsarts]1 binnen een termijn van 12 uur na de uitschutting opnieuw in een hyperbare omgeving worden toegelaten of met zwaar of halfzwaar werk worden belast.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-444a980b5e9180fe44cd4c72 (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. V.4-19. De werkgever moet elke werknemer die geregeld onder een volstrekte overdruk van meer dan 1.200 hectopascal werkt, wekelijks een ononderbroken rustperiode van 48 uur toekennen.
Afdeling 6.
<Opgeheven bij KB 2018-02-07/05, art. 2, 003; Inwerkingtreding : 08-03-2018>
```

### wellbeing-at-work-code-2017 p-60054fd6a397ab82fee7ba0f (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. V.4-20.
<Opgeheven bij KB 2018-02-07/05, art. 2, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK III. - Bepalingen betreffende de duikwerkzaamheden
Afdeling 1. - Toepassingsgebied en definities
```

### nar-cao-46-night-work-coordinated p-0494df8b4ae7df3ae3b57a1a (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
§ 4. Deze bepaling is slechts van toepassing bij ontstentenis van een collectieve arbeidsovereenkomst die het
vraagstuk regelt en die voorziet :
- hetzij in gelijkwaardige overstapmogelijkheden als die waarin deze overeenkomst voorziet;
- hetzij in een ten minste gelijkwaardige vergoeding ter aanvulling van de werkloosheidsuitkeringen als
die waarin deze bepaling voorziet.
Commentaar
Wat de aanpassing van de vergoeding ter aanvulling van de werkloosheidsuitkeringen in het licht van de schom-
melingen van het indexcijfer van de consumptieprijzen betreft, moet erop worden gewezen dat het indexcijfer
van de consumptieprijzen dat op 1 mei 1990 van kracht is, het cijfer is dat op 30 april 1990 van kracht is, d.w.z.
[143,14]12 (basis 1981=100). Er moet evenwel rekening worden gehouden met het gemiddelde van de index-
cijfers van de laatste vier maanden (koninklijk besluit nr. 156 van 30 december 1982 tot wijziging van de wet
van 2 augustus 1971 en koninklijk besluit nr. 180 van 30 december 1982 houdende bepaalde maatregelen inzake
loonmatiging). Daardoor bedraagt het in aanmerking te nemen indexcijfer [143,14] (1) (1981=100).
12 Het op 30 april 1990 van kracht zijnde indexcijfer, zoals het in het Belgisch Staatsblad is gepubliceerd, moet in aanmerking
worden genomen.
cao 46/7. 30.05.2023
Het bedrag van de vergoeding ter aanvulling van de werkloosheidsuitkeringen is gebonden aan het op 1 mei
1990 van kracht zijnde spilindexcijfer.
```

### nar-cao-46-night-work-coordinated p-967bf46da6cf1b46c60887bb (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 10
De zwangere werkneemster [bedoeld in artikel 1 van deze overeenkomst]13, heeft het recht een schriftelijk ver-
zoek in te dienen om in een niet in dat artikel bedoelde arbeidsregeling te worden tewerkgesteld :
a) vanaf ten minste drie maanden voor de vermoedelijke bevallingsdatum tot ten minste drie maanden na de
geboorte;
b) wanneer dit op grond van een medisch attest voor de gezondheid van de moeder of van het kind noodzakelijk
is :
* gedurende nog andere perioden tijdens de zwangerschap;
* gedurende een door een geneesheer te bepalen periode vanaf drie maanden na de bevalling.
```

### nar-cao-46-night-work-coordinated p-ebd6f9095b684debfaa82af2 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 11
De werknemer [bedoeld in artikel 1 van deze overeenkomst]14 bedoelde arbeidsregelingen is tewerkgesteld, heeft
het recht om op grond van dwingende redenen te vragen tijdelijk in een niet in dat artikel bedoelde arbeidsregeling
te worden tewerkgesteld.
De werkgever zal trachten bij voorkeur dat verzoek in te willigen voor zover dit gelet op het beschikbare werk en
de kwalificatie van de werknemer mogelijk is.
[Artikel 11 bis
§1- Artikel 146 bis, § 2 van het A.R.A.B. is van toepassing op de in artikel 1 van deze overeenkomst bedoelde
werknemer, wanneer de arbeidsgeneesheer na afloop van een medisch onderzoek, hetzij op eigen initia-
tief, hetzij op verzoek van de werknemer, constateert dat deze laatste gezondheidsproblemen heeft die
verband houden met het feit dat hij een in dat artikel bedoeld werk verricht.
§2- Indien de arbeidsgeneesheer na toepassing van artikel 146 bis, § 2 van het A.R.A.B. een maatregel tot
mutatie of verwijdering voorstelt, wordt de werknemer hiervan op de hoogte gebracht.
De werkgever tracht de werknemer zo vlug mogelijk een ander dan het in artikel 1 van deze overeenkomst
bedoeld werk te geven, rekening houdend met de aanbevelingen van de arbeidsgeneesheer.
§3- In het in de tweede paragraaf bedoelde geval tracht de werkgever de werknemer een met zijn kwalificatie
overeenstemmend en niet in artikel 1 van deze overeenkomst bedoeld werk aan te bieden, hetzij in zijn
onderneming, hetzij in een andere onderneming van dezelfde sociaal-economische regio. Dat aanbod
wordt schriftelijk gedaan.
13 Aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 46 sexies van 9 januari 1995 (artikel 9).
```

### nar-cao-46-night-work-coordinated p-afce2d25b0373867f42ec9c5 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
toepassing van de coëfficiënt 1,0016 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereen-
komst nr. 46 bepaalde aanvullende vergoedingen.
cao 46/2. 30.05.2023
20° De collectieve arbeidsovereenkomst nr. 46/23 van 19 december 2017 voorziet vanaf 1 januari 2018 in de toe-
passing van de coëfficiënt 1,0036 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
21° De collectieve arbeidsovereenkomst nr. 46/24 van 17 december 2019 voorziet vanaf 1 januari 2020 in de toe-
passing van de coëfficiënt 1,0128 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
22° De collectieve arbeidsovereenkomst nr. 46/25 van 15 december 2020 voorziet vanaf 1 januari 2021 in de toe-
passing van de coëfficiënt 1,0032 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
23° De collectieve arbeidsovereenkomst nr. 46/26 van 7 december 2021 voorziet vanaf 1 januari 2022 in de toepas-
sing van de coëfficiënt 1,0026 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
24° De collectieve arbeidsovereenkomst nr. 46/27 van 30 mei 2023 waarin is bepaald dat vanaf 1 juli 2023 de
coëfficiënt 1,0078 toegepast moet worden op het bedrag van de aanvullende vergoeding alsook op de grens
van het bruto-maandloon.
***
HOOFDSTUK I - TOEPASSINGSGEBIED
```

### nar-cao-46-night-work-coordinated p-25dc738a43515346388e426e (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 1
[Deze overeenkomst is van toepassing op de werkgevers en de werknemers die zij gewoonlijk tewerkstellen in ar-
beidsregelingen met prestaties tussen 20 uur en 6 uur, met uitsluiting van :
- de werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;
- de werknemers die gewoonlijk beginnen te werken vanaf 5 uur.
Van het toepassingsgebied van deze overeenkomst zijn eveneens uitgesloten :
- de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten
of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
- het varend personeel van de visserijbedrijven en van de koopvaardij alsmede het varend personeel tewerkgesteld
aan werken van vervoer in de lucht.
Commentaar
Opgemerkt dient te worden, dat met de term "gewoonlijk" de occasionele tewerkstelling wordt uitgesloten van het
toepassingsgebied van deze overeenkomst]1.
1 Aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 46 sexies van 9 januari 1995 (artikel 1).
cao 46/3. 30.05.2023
HOOFDSTUK II - UITVOERINGSBEPALINGEN
[A. Arbeidsovereenkomst voor onbepaalde tijd en tewerkstellingsvoorwaarden]2
```

### nar-cao-46-night-work-coordinated p-112edc7e45708a296184ed5a (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 2
De in deze collectieve arbeidsovereenkomst bedoelde werknemers moeten zijn tewerkgesteld op grond van een
arbeidsovereenkomst voor onbepaalde tijd.
Zij mogen evenwel worden tewerkgesteld binnen het raam van een arbeidsovereenkomst voor bepaalde tijd of
voor een duidelijk omschreven werk :
- in de bedrijfstakken, de ondernemingen en voor de categorieën van werknemers waarvoor deze vorm van
arbeidsovereenkomst strookt met het gebruik ;
- voor de uitvoering van een tijdelijk werk.
De uitvoering van dat tijdelijk werk mag niet meer dan zes maanden in beslag nemen. Die termijn kan echter
door een collectieve arbeidsovereenkomst worden verlengd.
Indien er in de onderneming een vakbondsafvaardiging bestaat, moet die collectieve arbeidsovereenkomst ten
minste met alle in de vakbondsafvaardiging vertegenwoordigde organisaties worden gesloten.
[Artikel 2 bis
§1- Het dagelijkse werkrooster van de in artikel 1 van deze overeenkomst bedoelde werknemers moet even-
veel werkuren bevatten als een volledig dagelijks werkrooster in de onderneming, met een minimum van
6 uur.
§2- De toepassing van paragraaf 1 van deze bepaling is beperkt tot de dagen waarop de werknemer de in
```

### nar-cao-46-binding-gazette-1990-06-13 p-45c7bb2e14017d85d9c2c3cb (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
dé syndicale afvaardigingen van het personeel der ondernemingen,
meer bepaald artikel 8, 2° en 6° en artikel 11;
Gelet op de collectieve arbeidsovereenkomst nr. 19 van
26 raaart 1975 betreffende de financiële bijdrage van de werkgevers
in de prijs van het vervoer van de werknemers, zoals gewijzigd bij
de collectieve arbeidsovereenkomst nr. 19bis van-7 juni 1988, over-
eenkomsten gesloten in de Nationale Arbeidsraad en algemeen
verbindend verklaard bij koninklijk besluit van respectievelijk
7 met 1975 en 29 juli 1988; .
Gelet op de collectieve arbeidsovereenkomst nr, 42 van 2 juni 1987
betreffende de invoering van nieuwe arbeidsregelingen in de onder-
nemingen, zoals gewijzigd bij de collectieve arbeidsovereen komst
nr. 42bis van 10 november 1987, overeenkomsten gesloten in de
Nationale Arbeidsraad en algemeen verbindend verklaard bij
koninklijk besluit van respectievelijk 18 juni 1987 en 14 janua-
ri ÿ d
Gelet op het verzoek van de Nationale Arbeidsraad;
Asp voordracht van Onze Minister van Tewerkstelling en
14,
. Hebben Wij besloten en besluiten Wij :
```

### nar-cao-46-binding-gazette-1990-06-13 p-0c3f07968c0b5ee1276d8fed (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de, als bijlage
overgenomen, collectieve arbeidsovereenkomst nr. van
23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de
begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties
alsook voor andere vormen van arbeid met nachtprestaties,
```

### nar-cao-46-binding-gazette-1990-06-13 p-32419ed72e7c3cce6e57effa (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 2. Onze Minister van Tewerkstelling en Arbeid is belast met
“de uitvoering van dit besluit.
Gegeven te Brussel, 10 mei 1990.
BOUDEWIJN
- Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
L. VAN DEN BRANDE
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 betref-
fende de begeleidingsmaatregelen voor ploegenarbeid met nacht-
prestaties alsook voor andere vormen van erbeid met nachtpres-
es
HOOFDSTUK L — Toepassingsgebied
Artikel {. Deze collectieve arbeidsovereenkomst is van toepas-
sing :
— op de werkgevers die werknemers tewerkstellen in arbeidsre-
gelingen met prestaties tussen 23 en 6 uur binnen het raam
van : ‘
— continuarbeid;
```

### nar-cao-46-binding-gazette-1990-06-13 p-ff814f8a8d022ec41fd940c4 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
voorziet,
Commentaar.
Wat de aanpassing van de vergoeding ter aanvulling van de werk-
loosheidsuitkeringen in het licht van de schommelingen van. het
indexcijfer van de consumptieprijzen betreft, moet erop worden
gewezen dat het indexcijfer van de consumptieprijzen dat op
1 mei 1990 van kracht is, het cijfer is dat op 30 april 1990 van kracht
is, d:w.z. (143,14) (1) (basis 1981 = 100), Er moet evenwel rekening
worden gehouden met het gemiddelde van de indexcijfers van de
laatste vier maanden (koninklijk besluit nr. 156 van 30 decem-
ber 1982 tot wijziging van de wet van 2 augustus 1971 en koninklijk
besluit nr. 180 van 30 december 1982 houdende bepaalde maatre-
gelen inzake loonmätiging). Daardoor bedraagt het in aanmerking
te nemen indexcijfer (142,39) (1981 « 100).
Het bedrag van de vergoeding ter aanvulling van de werkloos-
heidsuitkeringen is gebonden aan het op 1 mei 1990 van kracht
zijnde spilindexcijfer. -
```

### nar-cao-46-binding-gazette-1990-06-13 p-a6d0a7ac5bdbd7ed95cbfdb7 (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 10. De zwangere werkneemster die in één van de in artikel 1
van deze overeenkomst bedoelde arbeidsregelingen is tewerkge-
steld, heeft het recht een schriftelijk verzoek in te dienen om in een
niet in dat artikel bedoelde arbeidsregeling te worden tewerkge-
steld :
a) vanaf ten. minste drie maanden voor de vermoedelijke beval-
lingsdatum tot ten minste drie maanden na de geboorte;
b) wanneer dit op grond van een medisch attest voor de gezond-
heid van de moeder of van het kind noodzakelijk is:
— gedurende nog andere perioden tijdens de zwangerschap;
— gedurende een door een geneesheer te bepalen periode vanaf
drie maanden na de bevalling.
```

### nar-cao-46-binding-gazette-1990-06-13 p-3f7b8c2b32044577d68fe2d6 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 11. De werknemer die in één van de in artikel 1 van deze
overeenkomst bedoelde arbeidsregelingen is tewerkgesteld, heeft
het recht-om op grond van dwingende redenen te vragen tijdelijk in
een niet in dat artikel bedoelde arbeidsregeling te worden tewerkge-
steld.
De werkgever zal trachten bij voorkeur dat verzoek in te willigen
voor zover dit gelet op het beschikbare werk en de kwalificatie van
de werknemer mogelijk is.
Le travailleur dont le contrat a pris fin à l'initiative de l'employeur
pendant le délai de six mois visé au $ 2 de l'article 8, bénéficie égale-
ment d'une indemnité complémentaire aux allocations de chômage
selon des modalités identiques à celles prévues à l'alinéa précédent.
8 2, Le montant de cette indemnité complémentaire varie suivant
les fluctuations de l'indice des prix à la consommation.
En outre, le montant de cette indemnité est révisé par le Conseil
national du Travail au ter jAnvier de chaque année compte tenu de
l'évolution conventionnelle des salaires.
$ 3. Le montant de l'indémnité complémentaire est diminué du
montant de la ourdes indemnités octroyées en complément aux allo-
cations de chômage dans le cadre des possibilités de retour à un
```

### nar-cao-46-night-work-coordinated p-63ffc5210c930603f8e609e1 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 19
De werknemers die in regelingen met ploegenarbeid zijn tewerkgesteld, met inbegrip van degenen die andere dan de
in artikel 1 van deze overeenkomst bedoelde werkzaamheden verrichten, hebben gelijkwaardige rechten als de werk-
nemers die niet in dergelijke regelingen zijn tewerkgesteld, op het stuk van :
- vakbondsvertegenwoordiging en deelneming aan het vakbondsleven ;
- algemene en beroepsopleiding ;
- hygiëne, veiligheid en geneeskundige verzorging ;
- sociale infrastructuur.
cao 46/11. 30.05.2023
Indien er een vakbondsafvaardiging bestaat, moet de vakbondsvertegenwoordiging worden gewaarborgd rekening
houdend met de arbeidsregeling, overeenkomstig artikel 8, 2 en 6 van de collectieve arbeidsovereenkomst nr. 5
betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
HOOFDSTUK V - DUUR, INWERKINGTREDING, HERZIENING EN OPZEGGING
```

### nar-cao-46-night-work-coordinated p-af7705916f3cc0cb56cd1fb0 (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 20
Deze overeenkomst is gesloten voor onbepaalde tijd.
Zij treedt in werking op 1 mei 1990, met uitzondering van artikel 5, § 1 dat in werking treedt op de datum van inwer-
kingtreding van de wijzigingsbepalingen betreffende de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Zij kan op verzoek van de meest gerede ondertekenende partij geheel of gedeeltelijk worden herzien of opgezegd, met
inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendements-
voorstellen indienen. De andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de
Nationale Arbeidsraad te bespreken.
Commentaar
Opgemerkt dient te worden, dat de wettelijke wijzigingsbepalingen waarvan de inwerkingtreding van artikel 5, § 1 van
deze overeenkomst afhangt, betrekking hebben op de automatische vervanging van de in de wet van 8 april 1965
aangegeven procedure voor het opstellen of wijzigen van het arbeidsreglement, door de procedure waarin artikel 5, §
1 voorziet.
Gedaan te Brussel, op drieëntwintig maart negentienhonderd negentig.
***
Inwerkingtreding van de collectieve arbeidsovereenkomsten tot wijziging van de CAO nr. 46 :
- CAO nr. 46 sexies : 1 januari 1995;
- CAO nr. 46 septies : 1 januari 1995.
cao 46/12. 30.05.2023
```

### nar-cao-table-2026-04 p-7a4c9d7d206dc7c627b4995b (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
46 23.03.1990 Cao betreffende de begeleidingsmaatregelen voor ploegenarbeid met 04.04.1990 Algemeen verbindend verklaard bij KB van 10
nachtprestaties alsook voor andere vormen van arbeid met mei 1990 (BS van 13 juni 1990)
nachtprestaties
46 bis 29.01.1991 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 08.02.1991 Algemeen verbindend verklaard bij KB van 4
betreffende de begeleidingsmaatregelen voor ploegenarbeid met april 1991 (BS van 29 mei 1991)
nachtprestaties alsook voor andere vormen van arbeid met
nachtprestaties
46 ter 17.12.1991 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 07.01.1992 Algemeen verbindend verklaard bij KB van 15
betreffende de begeleidingsmaatregelen voor ploegenarbeid met april 1992 (BS van 1 mei 1992)
nachtprestaties alsook voor andere vormen van arbeid met
nachtprestaties
46 quater 22.12.1992 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 06.01.1993 Algemeen verbindend verklaard bij KB van 11
betreffende de begeleidingsmaatregelen voor ploegenarbeid met februari 1993 (BS van 19 maart 1993)
nachtprestaties alsook voor andere vormen van arbeid met
nachtprestaties
46 quinquies 21.12.1993 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 11.01.1994 Algemeen verbindend verklaard bij KB van 28
betreffende de begeleidingsmaatregelen voor ploegenarbeid met februari 1994 (BS van 15 maart 1994)
nachtprestaties alsook voor andere vormen van arbeid met
```

### nar-cao-table-2026-04 p-e30e7ab4a5ced4b41e54800e (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
nachtprestaties
46 sexies 09.01.1995 Cao tot wijziging van de cao nr. 46 van 23 maart 1990 betreffende 24.01.1995 Algemeen verbindend verklaard bij KB van 8
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 1995 (BS van 24 maart 1995)
alsook voor andere vormen van arbeid met nachtprestaties
30.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
46 septies 25.04.1995 Cao tot wijziging van de cao nr. 46 van 23 maart 1990 betreffende 09.05.1995 Algemeen verbindend verklaard bij KB van 7
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties juni 1995 (BS van 27 juni 1995)
alsook voor andere vormen van arbeid met nachtprestaties
46 octies 17.12.1997
46 octies Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 08.01.1998 Algemeen verbindend verklaard bij KB van 9
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties februari 1998 (BS van 11 maart 1998)
alsook voor andere vormen van arbeid met nachtprestaties
46 nonies 15.12.1998 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 26.01.1999 Algemeen verbindend verklaard bij KB van 8
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 1999 (BS van 24 maart 1999)
alsook voor andere vormen van arbeid met nachtprestaties
46 decies 20.12.1999 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 28.01.2000 Algemeen verbindend verklaard bij koninklijk
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties besluit van 1 maart 2000 (BS van 15 maart
alsook voor andere vormen van arbeid met nachtprestaties 2000)
```

### nar-cao-table-2026-04 p-0caf1ad1c3938dd28dd4c6d6 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
46 undecies 19.12.2000 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 22.01.2001 Algemeen verbindend verklaard bij KB van 15
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 2001 (BS van 3 april 2001)
alsook voor andere vormen van arbeid met nachtprestaties.
46 duodecies 19.12.2001 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 11.01.2002 Algemeen verbindend verklaard bij KB van 4
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties februari 2002 (BS van 12 maart 2002)
alsook voor andere vormen van arbeid met nachtprestaties
46 terdecies 18.12.2002 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 09.01.2003 Algemeen verbindend verklaard bij KB van 10
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties februari 2003 (BS van 28 februari 2003)
alsook voor andere vormen van arbeid met nachtprestaties
31.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
46 17.12.2003 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 16.01.2004 Algemeen verbindend verklaard bij KB van 2
quaterdecies de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 2004 (BS van 16 maart 2004)
alsook voor andere vormen van arbeid met nachtprestaties
46 quindecies 21.12.2004 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 17.01.2005 Algemeen verbindend verklaard bij KB van 13
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties april 2005 (BS van 11 mei 2005)
alsook voor andere vormen van arbeid met nachtprestaties
46 sedecies 21.12.2005 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 24.01.2006 Algemeen verbindend verklaard bij KB van 22
de begeleidingsmaatreg2elen voor ploegenarbeid met nachtprestaties maart 2006 (BS van 12 april 2006)
```

### wellbeing-at-work-code-2017 p-e53b2216b60bd7b29b66a89a (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.5-8.De werkgever brengt de [1 preventieadviseur-arbeidsarts]1 onverwijld op de hoogte van de toestand van de werkneemster, zodra hij ervan in kennis is gesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bd4276514c0e53ab906bef52 (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.5-9.De werkneemster op wie ��n van de bepalingen van de artikelen 42 tot 43bis van de arbeidswet van 16 maart 1971 wordt toegepast, wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4.
De werkneemster die met toepassing van artikel 43, � 1, eerste lid, 2� van de arbeidswet van 16 maart 1971 verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1 die in het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9280169f87544978bea6bd0a (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.5-10. Het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid bedoeld in de artikelen 42, � 1, eerste lid, 3� en 43, � 1, tweede lid, 2� van de arbeidswet van 16 maart 1971.
TITEL 6. [1 - Dienstboden en huispersoneel]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
HOOFDSTUK I [1 - Toepassingsgebied en definities]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-93b29b1ac408c019e32cf90d (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.6-1. [1 Deze titel is van toepassing op de werkgevers die dienstboden of huispersoneel tewerkstellen en op de dienstboden en dit huispersoneel.]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-c72c620b-67d4-4732-90b2-9849d7377dd4)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-c72c620b-67d4-4732-90b2-9849d7377dd4)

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

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (context by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-cfefbe4c84cc587e828a584e (cited by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 44. Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten.
De Koning kan de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, toepasselijk verklaren op de zwangere werkneemsters die niet onder die bepalingen vallen.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-65c485e814289e2bfdea58c7 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38bis
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-09db5cdadd125c259465466a (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38ter
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### labour-act-1971 p-dd3a64de64dbd7a7f1c84725 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38quater
HOOFDSTUK IV. - Moederschapsbescherming.
```

### wellbeing-at-work-code-2017 p-09c78419d8500a0d74097c07 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Het resultaat van deze analyses, uitgedrukt als bovengrens van het betrouwbaarheidsinterval, mag niet hoger liggen dan ��n tiende van de grenswaarde.
[2 ...]2
Voor de metingen uitgevoerd volgens de norm NBN ISO 14966:2021 bedraagt de minimum monsternemingsduur vier uur en worden het debiet en de te tellen beeldvelden zodanig gekozen dat de bepaalbaarheidsgrens 200 vezels/m3 bedraagt (bijvoorbeeld een monsternemingsduur van 4 uur aan 8 liter/minuut waarbij 240 beeldvelden worden geteld).
De werkgever bepaalt vooraf welke maatregelen zullen genomen worden wanneer de meting van de concentratie aan asbestvezels in de omgevingslucht hoger is dan ��n tiende van de grenswaarde.
Elke overschrijding van deze concentratie wordt in het werfregister, bedoeld in artikel VI.3-65, genoteerd, samen met de maatregelen die door de werkgever worden genomen. Indien er een overschrijding is van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval wordt de met het toezicht belaste ambtenaar hiervan op de hoogte gesteld evenals van de meetresultaten en de maatregelen die door de werkgever werden genomen.
Een afgevaardigde van het laboratorium bedoeld in artikel VI.3-18, aan wie de metingen worden toevertrouwd, is voortdurend aanwezig tijdens de metingen om toezicht te houden op de monsternemingen.
1.C Gebruik van ademhalingstoestellen, zoals bedoeld in artikel VI.3-63
De ademhalingstoestellen zijn ofwel van het onafhankelijke type, ofwel werken zij met luchttoevoer, ofwel bieden zij een evenwaardige bescherming door een combinatie van overdruk met totale filtering van de lucht.
De werkgever stelt voor de ademhalingstoestellen een sluitende procedure op die garanties biedt voor de individuele en volledige bescherming van elke werknemer, alsook een onderhoudsprocedure die volledige garanties biedt voor een correct functioneren ervan tussen de onderhoudsbeurten. Deze procedures worden schriftelijk vastgesteld en gemotiveerd. Ze worden voor advies aan het Comit� voorgelegd.
1.D Te volgen werkwijze bij verwijdering
1� de stofemissie binnen de werkzone wordt zoveel mogelijk beperkt. Dit betekent inzonderheid dat het materiaal grondig wordt bevochtigd v��r het verwijderd wordt. Bij het bevochtigen wordt de hoeveelheid water zo gedoseerd dat geen water vanuit de werkzone naar buiten dringt en dat er geen plassen in de werkzone blijven staan. Indien om technische redenen of veiligheidsredenen het vochtig verwijderen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2� er wordt gelijke tred gehouden met het losmaken van het materiaal en het verwijderen ervan door opzuigen of verpakken zodat verder geen verontreiniging binnen de werkzone wordt veroorzaakt;
3� het asbestafval wordt verpakt in stofdichte verpakkingen. Deze worden gesloten en door manuele druk voldoende ontlucht om het risico op scheuren te voorkomen. Dit afval wordt verwijderd langs een andere weg dan die welke door de werknemers wordt gebruikt om zich in en uit de hermetische zone te begeven, en met name via een materiaalsluis met watergordijn. De verpakkingen worden vervolgens van een tweede verpakking voorzien. Die dubbele verpakking wordt hermetisch gesloten, ge�tiketteerd volgens de bijlage van het koninklijk besluit van 23 oktober 2001 en volledig stofvrij en zonder beschadiging buiten de materiaalsluis opgevangen.
Alle in de werkzone gebruikt materiaal dat niet gemakkelijk ontstoft kan worden, wordt als afval beschouwd.
2. Inhoud van het werfregister, zoals bedoeld in artikel VI.3-65
Het werfregister bevat de volgende rubrieken:
1. de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
2. een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen, uitgevoerd met de techniek van de hermetisch afgesloten zone;
3. de vaststellingen gemaakt tijdens de rooktest, bedoeld in punt 1.A, 6� van deze bijlage;
4. de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
```

### wellbeing-at-work-code-2017 p-5f1e174b799881b86cb5d4cd (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
5. de verslagen van de metingen, bedoeld in punt 1.A, 11�, derde streep en punt 1.B;
6. het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
7. de overschrijdingen van ��n tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
8. de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
9. de naam van de bezoekers en hun functie;
10. eventuele opmerkingen van de met het toezicht belaste ambtenaren.
3. De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66
De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden. Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken.
Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt.
Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk.
4. Contact met de plaatsen waar de werken worden uitgevoerd
Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk.
Visueel contact wordt gewaarborgd door het installeren van kijkvensters in de hermetische afsluiting of van camera's op de plaatsen waar de werken worden uitgevoerd.]1
----------
(1)<KB 2025-12-19/29, art. 36, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 63, 033; Inwerkingtreding : 21-12-2027>
```

### wellbeing-at-work-code-2017 p-b3272ba0eb4173617d05fd2b (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. NVI.3-5.[1 BIJLAGE VI.3-5
[2 Werkwijze bij monsternemingen in het kader van de inventarisatie]2
Asbestinventarisering kan aanleiding geven tot blootstelling aan asbest : bijgevolg dienen de bepalingen van boek VI, titel 3 van de codex over het welzijn op het werk toegepast te worden bij asbestinventariseringswerkzaamheden.
De inventariseerder heeft de vereiste uitrusting ter beschikking om representatieve monsters te nemen, kruisebesmetting tussen monsters te voorkomen, de omgeving niet contamineren en zichzelf te beschermen :
. Volgelaatsmasker / P3 filter met aanblaasunit (bij onderzoek in containment)
. Halfgelaatsmasker P3 filter (bij destructief onderzoek en monsternames)
. Veiligheidsbril
. Veiligheidsschoenen / veiligheidslaarzen
. Veiligheidshelm
. Wegwerpoverall
. Wegwerphandschoenen en werkhandschoenen
. Oordoppen
. Zuurstofmeter (bij onderzoek in kruipruimten)
. EHBO-trommel
. Camera
. Zaklamp
. Stofzuiger met absoluutfilter
. Afzetband / asbestlint
. Spuitlijm
. Duct-tape
```

### eu-driving-times-regulation-561-2006 p-d4f7fe687f7fd7a1768902ed (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 6
1.
De dagelijkse rijtijd mag niet meer bedragen dan negen uur.
De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week.
2.
De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden.
3.
De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur.
4.
De dagelijkse en wekelijkse rijtijd omvat alle rijtijd binnen het grondgebied van de Gemeenschap of van een derde land.
▼M3
5.
De bestuurder registreert als „andere werkzaamheden” alle tijd besteed volgens de omschrijving in artikel 4, onder e), en alle tijd die hij heeft besteed aan het besturen van een voertuig voor commerciële activiteiten die buiten de werkingssfeer van deze verordening vallen, en registreert alle perioden van „beschikbaarheid” volgens de definitie van artikel 3, onder b), van Richtlijn 2002/15/EG overeenkomstig artikel 34, lid 5, onder b), punt iii), van Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad ( 2 ). Deze registratie gebeurt manueel op een registratieblad of een afdruk of door gebruik van handmatige invoerfaciliteiten op het controleapparaat.
▼B
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-d0b444a8b58744cfaf5e9236 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 5. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt aangevat of beëindigd, worden de uurprestaties tussen :
- 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-16f64acfeac181fe91d899b2 (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 6. Wanneer in drie opeenvolgende ploegen gewerkt wordt krijgt elke ploeg een halfuur dienstonderbreking voor schafttijd, waarvoor het normale loon wordt uitbetaald.
HOOFDSTUK IV Arbeidsprestaties buiten de gebruikelijke daguren
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-bd8fefd959f389790bafc391 (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 7. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.
In dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers), worden de 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald tegen 115 pct. van het loon.
Deze bepaling mag echter niet tot gevolg hebben dat het bedrag vermindert van hetgeen de werkgever tot hiertoe in het kader van de beschikkingen eigen aan de onderneming, toekende.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-832c2afe68c83e26e655d6a9 (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer: 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-890df2290c37e3287b4bec0c (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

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
Loontoeslagen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123049/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-38cfa71974bc4305ea5f7c9f (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK II. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-5ea66ce3215d9e643acb2572 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 2. Onverminderd de dwingende bepalingen van het Algemeen Reglement voor de Arbeidsbescherming, de codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten, die verplichtingen opleggen aan de arbeiders, is de werkgever verantwoordelijk voor de arbeidsveiligheid.
Hierbij wordt hij bijgestaan door de dienst voor bescherming en preventie op het werk en door de vakbondsafvaardiging, indien er één is.
De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties.
Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers steeds getroffen zijn om de uitvoering van het werk mogelijk te maken in omstandigheden die voldoende veiligheid en bescherming waarborgen.
Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :
Toe te kennen loonbijslag pct.
Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer er kroonlijsten ontbreken . . . . . 10
Schilderen van metalen gebinten en pylonen op een minimum van 15 m hoogte . . . . . 10
Werken met continu glijbekisting op minder dan 25 m hoogte . . . . . 10
Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van ten minste 1,70 m . . . . . 10
Werken in galerijen: doorboringswerken tot bij de voltooiing van de voorlopige verlichtings- en ventilatieinstallaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd . . . . . 10
Bedienaars van rots-ripmachines als het werk in moeilijke omstandigheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden) . . . . . 10
Het werk aan de topmachine . . . . . 15
Nieuwe bekledingen van torenspitsen en koepeldaken . . . . . 25
Bouwen en herstellen van torenspitsen . . . . . 25
Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25
Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen (onder "omheining van petroleumraffinaderijen" wordt verstaan de plaats waar gevaar bestaat of waar speciale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warme zone van kerncentrales . . . . . 25
Gezien de installaties van de petroleumraffinaderijen en kerncentrales verschillen van streek tot streek, wordt overeengekomen dat de verschillende interpretatiemogelijkheden, die eventueel kunnen oprijzen tussen de plaatselijke werknemers- en werkgeversorganisaties, samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
Werken uitgevoerd door de "rotskammers" vanaf 15 meter hoogte in de ruimte . . . . . 25
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-c2736d5ff6b6a99c22724714 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de loontoeslagen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-287fb6bafdeb1277cbec244f (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de loontoeslagen.
```

### pc124-wage-supplements-cao-2014-06-12-binding-2015-04-10 p-0891f578a7c9662a160d2b1c (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-05-06&lg_txt=n&numac_search=2015200998 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 6 mei 2015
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

### fps-employment-posting-sheet-pc124-nl p-a11ee47ad3f77fee0bfde8a6 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 5. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het
tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt
aangevat of beëindigd, worden de uurprestaties tussen:
• - 6 en 14 uur betaald tegen 110% van het loon;
• - 14 en 22 uur betaald tegen 110% van het loon;
PC 124 15
Laatste aanpassing: 13/10/2026
• - 22 en 6 uur betaald tegen 125% van het loon.
```

### fps-employment-posting-sheet-pc124-nl p-208170460c05fa8d44e0f60d (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 6. Wanneer in drie opeenvolgende ploegen gewerkt wordt krijgt elke ploeg een halfuur
dienstonderbreking voor schafttijd, waarvoor het normale loon wordt uitbetaald.
2.2.3.2 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-83d125b0bd5dc200f0719a5b (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014. Zij wordt gesloten voor
een onbepaalde tijd
2.2.4 Arbeidsprestaties buiten de gebruikelijke daguren
CAO van 12 juni 2014 (123049) (K.B. 10/04/2015 - B.S. 06/05/2015)
2.2.4.1 Arbeidsprestaties buiten de gebruikelijke daguren
```

### wellbeing-at-work-code-2017 p-5b3efcbca2017300606e02d5 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. VIII.3-10.De werkgever onderwerpt de werknemers die manueel lasten moeten hanteren met risico voor met name rugletsel aan een periodieke gezondheidsbeoordeling.
[1 ...]1
[1 ...]1
----------
(1)<KB 2019-05-14/07, art. 15, 008; Inwerkingtreding : 21-06-2019>
TITEL 4. [1 - Werkzitplaatsen en rustzitplaatsen]1
----------
(1)<KB 2024-03-19/08, art. 3, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-9bdfe54b7477dce46f54f860 (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. VIII.4-1.� 1. De werkgever is ertoe gehouden voor elke activiteit die staande wordt verricht, een risicoanalyse uit te voeren overeenkomstig artikel I.2 6.
Deze risicoanalyse houdt rekening met het feit of de activiteit aanhoudend of doorgaans staande wordt uitgeoefend, evenals met de duur en de intensiteit van de blootstelling aan de statische belasting, teneinde elk risico voor het welzijn van de werknemers te beoordelen.
� 2. Indien uit de resultaten van de risicoanalyse bedoeld in � 1, blijkt dat er een risico voor het welzijn van de werknemers bestaat, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat elke betrokken werknemer over een rustzitplaats beschikt waarop hij bij tussenpozen of na bepaalde tijdruimten kan gaan zitten.
Wanneer de aard van de activiteiten van de betrokken werknemer niet toelaat een rustzitplaats te gebruiken, organiseert de werkgever de activiteiten op dergelijke wijze dat deze werknemer bij tussenpozen of na bepaalde tijdruimten zittend kan werken op een werkzitplaats.
� 3. De rusttijden of de zittende werktijden moeten ten minste een kwartier tijdens de eerste helft van de arbeidsdag en ten minste een kwartier tijdens de tweede helft van de arbeidsdag bereiken.
Deze rusttijden of deze zittende werktijden moeten genomen worden ten vroegste na anderhalf uur en ten laatste na twee en een half uur prestaties.
De [1 preventieadviseur-arbeidsarts]1 kan, rekening houdend met de risico's waaraan de werknemer wordt blootgesteld of rekening houdend met de resultaten van het gezondheidstoezicht, andere rusttijden of zittende werktijden vaststellen, dan deze bepaald in het eerste en tweede lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-42ac1e244335c3fd1f87d323 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. VIII.4-2.Voor de werknemers die activiteiten uitoefenen waarvan de aard verenigbaar is met zittend werk, stelt de werkgever een werkzitplaats ter beschikking.
```

### wellbeing-at-work-code-2017 p-8383acb388c06a98cc3bf53d (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. V.1-9. Wanneer de overmatige warmte van technologische oorsprong wordt veroorzaakt door stralingen en de in artikel V.1-3, � 2, tweede lid bedoelde actiewaarden worden overschreden worden beveiligingsschermen of reflectorische beschermingskledij of beschermingskledij met een ingebouwd koelsysteem gebruikt.
```

### wellbeing-at-work-code-2017 p-05ab469a818f0e652c36fd31 (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. V.1-10.Indien de in artikel V.1-8 en V.1-9 voorgeschreven maatregelen niet kunnen genomen worden of ondoeltreffend blijken, wordt de duur van de blootstelling aan de warmte verlaagd.
Deze verlaging gebeurt door aanwezigheden op de betrokken werkpost af te wisselen met rusttijden ter plaatse of in rustlokalen, die beantwoorden aan de voorschriften bedoeld in artikel III.1-61 en in bijlage III.1-1.
De afwisseling van de aanwezigheidstijd op de werkpost en de rusttijden wordt bepaald overeenkomstig artikel V.1-4, � 1, derde lid.
Bovendien zorgt de werkgever, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de [1 preventieadviseur-arbeidsarts]1, om het vochtverlies ten gevolge van de arbeidsomstandigheden te compenseren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Overmatige warmte van klimatologische oorsprong
```

### wellbeing-at-work-code-2017 p-c505ba24316ffc70930eec4e (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. V.1-11.Wanneer de in artikel V.1-3, � 2, tweede lid bedoelde actiewaarden worden overschreden, neemt de werkgever de volgende maatregelen:
1� indien de overschrijding aanhoudt, installeert de werkgever binnen de 48 uur, na het ogenblik van de vaststelling van de overschrijding, in de werklokalen inrichtingen voor kunstmatige verluchting, overeenkomstig de bepalingen betreffende de luchtverversing van de arbeidsplaatsen;
2� indien, nadat de in punt 1� vermelde termijn verstreken is, de overschrijding voortduurt, voert de werkgever een regime in van beperkte aanwezigheid op de werkpost en van rusttijden zoals voorzien in artikel V.1-10, tweede en derde lid;
3� de werkgever zorgt, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de [1 preventieadviseur-arbeidsarts]1, om het vochtverlies ten gevolge van de arbeidsomstandigheden te compenseren.
Wanneer de overschrijding van de actiewaarden bedoeld in artikel V.1-3, � 2, tweede lid zowel haar oorsprong vindt in technologische factoren als klimatologische factoren past de werkgever de bepalingen toe van de artikelen V.1-8 tot V.1-10.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b7c4a6cb2c1bc9b0c082a598 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. V.1-12. De werknemers worden tegen de zonnestraling beschermd door om het even welke installatie die zich daarvoor leent of door een aanpassing van de arbeidsorganisatie.
De werknemers blootgesteld aan rechtstreekse zonnestraling beschikken over CBM of PBM.
Afdeling 3. - Korte blootstelling aan ernstige overmatige warmte bij interventies
```

### wellbeing-at-work-code-2017 p-9bc0a7bc684cb62744262ee8 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. VI.3-38.� 1. [2 Onder voorbehoud van de toepassing van boek VI, titel 2, wordt bij alle werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, de blootstelling van werknemers aan stof afkomstig van asbest of asbesthoudende materialen op de arbeidsplaats tot een minimum beperkt en wordt zij in ieder geval zo laag gehouden als technisch mogelijk is onder de grenswaarde bedoeld in artikel VI.3-2, 4�.]2
De werkgever neemt hiertoe de volgende maatregelen :
a) v��r aanvang van de werken stelt hij de [1 preventieadviseur-arbeidsarts]1 en de preventieadviseur arbeidsveiligheid hiervan op de hoogte;
b) [2 het aantal werknemers dat aan asbeststof wordt of kan worden blootgesteld, wordt zo klein mogelijk gehouden;]2
c) [2 de werkproc�d�s zijn zo ingericht dat er geen asbeststof vrijkomt of, indien dat onmogelijk is, dat wordt vermeden dat asbeststof vrijkomt in de lucht, door middel van maatregelen zoals:
- de onderdrukking van asbeststof;
- de afzuiging van asbeststof bij de bron;
- het continu laten neerslaan van in de lucht zwevende asbestvezels;]2
d) enkel handwerktuigen en mechanische werktuigen met lage snelheid die enkel grof stof of snijdsels doen ontstaan, mogen gebruikt worden;
e) alle lokalen en uitrustingen die dienen voor de behandeling van asbest of die met asbest of asbesthoudend materiaal in contact komen, kunnen en worden doeltreffend en regelmatig gereinigd en onderhouden;
f) asbest en materialen waaruit asbestvezels vrijkomen of stof dat asbest bevat, worden opgeborgen en vervoerd in daartoe geschikte gesloten verpakkingen die voldoende bestand zijn tegen stoten en scheuren en gekenmerkt overeenkomstig de bepalingen van de bijlage bij het koninklijk besluit van 23 oktober 2001;
[2 g) de werknemers ondergaan een passende ontsmettingsprocedure;
h) bij werkzaamheden in gesloten ruimten wordt adequate bescherming gewaarborgd;]2
� 2. V��r de aanvang van de werken stelt de werkgever de procedures vast om het afval te verwijderen.
Er worden maatregelen genomen om te beletten dat asbestafval zou gemengd worden met ander bouw- en sloopafval.
De afvalstoffen worden zo spoedig mogelijk verzameld, verpakt volgens de bepalingen van � 1, tweede lid, f) en van de arbeidsplaats weggevoerd.
De in deze paragraaf bedoelde afvalstoffen worden vervolgens behandeld overeenkomstig de in het betrokken Gewest geldende bepalingen.
� 3. Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :
a) de plaatsen waar de werken worden uitgevoerd, worden, volgens de bepalingen van artikel VI.2-6, afgebakend en gesignaleerd met borden die het gevaar van asbest aanduiden en de gevolgen die het voor de gezondheid kan hebben;
b) enkel de werknemers die ze voor hun werk of hun functie moeten betreden, hebben toegang tot deze plaatsen;
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
c) er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;
d) de passende werkkledij en beschermkledij die overeenkomstig de bepalingen van boek IX, titel 2 en 3 ter beschikking wordt gesteld van de werknemers, worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten.
Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen.
Indien het bedrijf niet zelf voor de reiniging ervan zorgt, wordt werkkledij en beschermkledij gewassen in daartoe bijzonder uitgeruste, buiten het bedrijf gelegen wasserijen. In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;
e) indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;
f) de PBM worden, overeenkomstig de desbetreffende bepalingen, op een daartoe aangewezen plaats bewaard, voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;
g) wanneer de blootstelling niet met andere middelen kan worden beperkt en de naleving van de grenswaarde het dragen van individuele ademhalingstoestellen vereist, mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt. Voor werkzaamheden waarbij het dragen van individuele ademhalingstoestellen vereist is, worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting. [2 De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]2
De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit� en van de [1 preventieadviseur-arbeidsarts]1 en in samenspraak met de betrokken werknemers.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9cb23d4c0184f4d73c072cf3 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. VI.3-39.De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde.
Bij overschrijding van de grenswaarde wordt het werk onderbroken. De oorzaken van de overschrijding worden opgespoord en er worden zo snel mogelijk passende maatregelen genomen om deze situatie te verhelpen.
De werkgever vraagt het advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit� over deze maatregelen.
In spoedeisende gevallen informeert de werkgever het Comit� over de getroffen maatregelen.
Het is verboden het werk te hervatten zolang er geen passende maatregelen ter bescherming van de betrokken werknemers genomen zijn.
Om de doeltreffendheid van die maatregelen na te gaan, laat de werkgever het asbestgehalte in de lucht onmiddellijk opnieuw meten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK VIII.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
```

### fps-employment-posting-sheet-pc124-nl p-1be5c5de5b6aa527479980bd (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 7. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125% van het loon.
In dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder
loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers),
worden 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald
tegen 115% van het loon.
2.2.4.2 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-612b03c89340358d0ac9ee26 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014. Zij wordt gesloten voor
een onbepaalde tijd.
2.2.5 Overuren en zaterdagwerk
KB 213 betreffende de arbeidsduur in de ondernemingen die onder het PC 124 ressorteren ( K.B. 26/09/1983 –
B.S. 07/10/1983)
gewijzigd door de wet van 28 april 2010 houdende diverse bepalingen (B.S. 10/05/2010)
gewijzigd door de wet van 23 april 2015 tot verbetering van de werkgelegenheid (B.S. 27/04/2015)
gewijzigd door de wet van 12 december 2021 tot wijziging van KB nr.213 (B.S. 10/01/2022)
Art.7§1 is gewijzigd door de wet van 28 april 2010 en door de wet van 12 december 2021
Art.7§2 is gewijzigd door de wet van 23 april 2015
2.2.5.1 Maatregelen tot vermindering van de gedeeltelijke werkloosheid
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### fod-waso-working-time-and-reduction p-42a58ec7bd8e655b993ef0c0 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Vermindering van de arbeidsduur door toekenning van bijkomende inhaalrustdagen
De arbeidsduur kan worden verminderd op een gelijkwaardige manier, door bijkomende inhaalrustdagen toe te kennen zonder dat de dagelijkse en wekelijkse arbeidsduur effectief wordt verminderd.
Voorbeeld 1: door b.v. 12 inhaalrustdagen per jaar toe te kennen, wordt de wekelijkse arbeidsduur verminderd tot een gemiddelde van 38 uur op jaarbasis, terwijl de dagelijkse en wekelijkse prestaties 8 uur en 40 uur blijven bedragen.
Voorbeeld 2: de sectorale conventionele arbeidsduur, vastgelegd op 38 uur effectief per week, kan in de onderneming worden verminderd tot 37 uur gemiddeld op jaarbasis, door toekenning van 6 extra rustdagen per jaar.
Deze vorm van arbeidsduurvermindering heeft geen invloed op de maximumgrenzen die in aanmerking worden genomen voor de toepassing van de Arbeidswet. Zo blijft de wekelijkse arbeidsduurgrens behouden op 40 uur (in voorbeeld 1) en op 38 uur (in voorbeeld 2). Bijgevolg moeten deze maximumgrenzen van respectievelijk 40 en 38 uur worden in aanmerking genomen voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
In geval van vermindering van de arbeidsduur door toekenning van inhaalrustdagen, is het aangeraden om in de overeenkomst niet alleen de wijze van vastlegging van de inhaalrustdagen te regelen, maar eveneens de toekenningsmodaliteiten daarvan wanneer b.v. de werknemers worden aangeworven of ontslagen in de loop van het jaar… .
Deze vorm van arbeidsduurvermindering kan worden gecombineerd met een effectieve vermindering van de arbeidsprestaties (b.v.: men kan de wekelijkse arbeidsduur verminderen van 38 uur naar 37 uur, door de wekelijkse prestaties op 37u.30 te brengen en 3 inhaalrustdagen toe te kennen).
```

### fod-waso-working-time-and-reduction p-5096c8720dbebb96c8c05841 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### fod-waso-working-time-and-reduction p-2d59a4bc3b89a2ae4a972a13 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Invloed op het loon
De wettelijke arbeidsduurvermindering tot 38 uur, of deze nu gerealiseerd werd vóór 1 januari 2003 via een collectieve arbeidsovereenkomst of via het arbeidsreglement, dan wel vanaf deze datum opgedrongen werd ingevolge de subsidiaire regeling, mag geen loonsverlaging tot gevolg hebben.
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-a2bb0f3293ed0cdf698b30d6 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 5. Het koninklijk besluit van 12 augustus 2008 betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf wordt opgeheven.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-6b76761dc4d9830735bae680 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa10f50f0113b0d6d3881354 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 12 juli 2009.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke kansen,
Mevr. J. MILQUET
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```


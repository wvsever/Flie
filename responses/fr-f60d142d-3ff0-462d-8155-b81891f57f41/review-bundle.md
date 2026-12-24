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
  "seconds": 14.8,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.4,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5

- inputSha256: `c8368eeeea24af1d61158d1cc4882af97b84d828e8486335d40600647f884ff9`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (cited), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-099f8d255a46c42b477cfa7e (cited), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (cited), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (context), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (cited), nar-cao-108-temporary-work-coordinated/p-9c4d9f2f7bbaeb911a91c4a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5","kind":"prohibition","title":"PC 124 agency work for manual workers allowed only in three cases","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-b8253394cb8ee94ef9ec5fbd","quote":"Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij tijdelijke vermeerdering van het werkvolume;"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten"},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf."},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e22","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"kan geen prestaties omvatten voor slechts één dag."},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0f47bc3fc09a20bb78d27ca8","quote":"Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van\nstaking of lock-out."}],"actor":{"text":"User undertakings falling under the Joint Committee for construction (PC 124), for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e2","e9","e10"]},"action":{"text":"May use agency work for manual workers only in the three listed cases.","evidenceIds":["e2"]},"conditions":[{"text":"Case 1: replacing a permanent worker who is unfit for work and bound by an employment contract with a PC 124 undertaking.","evidenceIds":["e3"]},{"text":"Case 2: a temporary increase in workload.","evidenceIds":["e4"]},{"text":"Case 3: filling a vacant post with the intention that the user hires the agency worker permanently for the same post after the assignment (inflow).","evidenceIds":["e5"]},{"text":"National agreement no. 108, art. 7, § 4: the national rules allowing agency work to replace a worker whose contract has ended (art. 7) do not apply to agency work for PC 124 undertakings; art. 11 sets special conditions on duration and procedure for PC 124.","evidenceIds":["e6","e7","e8"]},{"text":"Each case has its own further conditions. Case 1: only within 12 months after the incapacity began and for its duration (art. 4; lk-d9eacadf-df53-4e65-b61e-03662c16d2c8). Case 2: consent of the majority of the union delegation or, without one, a notice by the agency to the social fund for agency work (art. 5; lk-2e855129-66b8-459f-a097-dd8b58d67281), at most six months per agency worker in the same undertaking (art. 11), and in undertakings with more than 10 manual workers a cap of 10 percent on day performances (art. 10; lk-c57b1226-2002-431e-b058-16c0da28ef1b). Case 3: prior information and consultation of the union delegation (art. 6; lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d). The conditions for the user and the agency (arts. 7 and 8; lk-a4b22e9a-3809-4d73-8ef9-d658e546e175) apply in every case.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this limit of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it (see the limitations on art. 7, § 4 of no. 108).","evidenceIds":["e9"]},{"text":"Even in the three cases no agency worker may be used: for the work of temporarily unemployed workers (art. 12; lk-9d60611f-e0dc-492d-9e4f-2109e5797208); within six months after a collective dismissal in the undertaking (art. 12; lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce); if the undertaking dismissed that manual worker in the 12 months before the request (art. 13; lk-58f62193-c9f4-47ed-8873-368de4650e07); under a contract for a single day (art. 11; lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e); and during a strike or lock-out at the user (art. 19 of agreement no. 108).","evidenceIds":["e19","e20","e21","e22","e23"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Interaction with national CAO No. 108: see the follow-up of 2026-12-10; with the Temporary Work Act of 24 July 1987 (now archived as temporary-work-act-1987): see lk-c6511ff1-f178-42db-a812-00269de912c9; breach of art. 3 creates an open-ended contract with the user and bars the user from agency work for 12 months (art. 15 of the PC 124 agreement; lk-7617a483-8306-4b02-a0d1-0e82138c4c13).","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; a condition quotes art. 7, § 4 (no agency replacement of a worker whose contract has ended in PC 124) and art. 11 (special PC 124 conditions). This is consistent with the sector's first case, which covers only an unfit permanent worker whose contract continues. Whether the sector's limit to three cases survives art. 23 of the Temporary Work Act (no general sector bans from 9 April 2018) is not settled by these texts; the open-question register notes it as a later law overriding an agreement (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, note under the table). The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."]}
```

## lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce

- inputSha256: `0528a5bf7adcdd9ef7030a0ff7a642fb906bda6d123e9dd3f0a30e711b7e8e37`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, second paragraph: after a collective dismissal the undertaking may not use agency workers for manual-worker functions for six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) in which a collective dismissal took place, for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May not use agency workers for manual-worker functions, not even in the three cases in which art. 3 of the agreement otherwise permits agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5).","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this ban of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it.","evidenceIds":["e2"]}],"timing":[{"text":"Within a period of six months following the collective dismissal.","evidenceIds":["e1"]}],"quantities":[{"text":"Six months.","evidenceIds":["e1"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. Later amendments of the agreement were not verified.","The article does not say from which moment of a collective dismissal the six months run, and does not define collective dismissal. Both are UNKNOWN here.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban after a collective dismissal.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban after a collective dismissal."}]}
```

## lk-9c22cd0e-38b7-4367-9da8-55d17be233e9

- inputSha256: `e0edad0c96218d1aec5a426d8ed1ec241d8c78ec722a85ddc970400e275dc390`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (cited), pc124-basic-safety-cao-binding-2023-02-17/p-8ac3abfd0ba41c0e74324dbd (cited), pc124-basic-safety-cao-binding-2023-02-17/p-be96b5989740ebfad73651cb (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c7980e7aac062f34d613907a (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context), pc124-cao-2022-05-12-basic-safety/p-23ba29215566651968521fb0 (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (cited), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (context), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2024-02-21/p-e93b822744bb31839a0ecbea (context), pc124-basic-safety-cao-binding-2024-02-21/p-c3964d893c86fb56cd8f344a (cited), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (cited), pc124-safety-cao-binding-2026-09-03/p-01bdb63b39dc6afd25f4a582 (context), pc124-safety-cao-binding-2026-09-03/p-fce8c08416647bd6887a55cc (cited), pc124-safety-cao-binding-2026-09-03/p-2b788659ecdcd1bef4cfc351 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context), pc124-basic-safety-cao-binding-2024-02-21/p-6ee794f8fcc2a2ba34ab52df (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (context), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c22cd0e-38b7-4367-9da8-55d17be233e9","kind":"exception","title":"PC 124 basic safety CAO art. 7: training followed in another EU country — VCA or attested content assimilated; otherwise training, on temporary or mobile sites if possible before the work starts, and in any case within one month of starting on site","actor":{"text":"Manual worker of a PC 124 employer who followed basic safety training in another EU member state.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The foreign training is assimilated to the CAO training if it led to a valid VCA certificate (with proof), or, without VCA, if it covered the listed prevention topics (14 items, including risk analysis before work, work at height and emergency procedures) and this is attested by the recognised trainer, the umbrella body or a prevention institute of the EU country where the worker usually works, with proof submitted.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"In every case the employer makes sure, before the worker is put to work on the site, that the worker has received and understood the necessary information on the risks and prevention measures of temporary or mobile sites, and can show this (royal decree of 25 January 2001, art. 50bis § 4). The month for the training does not postpone this duty.","evidenceIds":["e22"]}],"exceptions":[{"text":"If the foreign training is not assimilated under § 1 or § 2 (§ 2 conditions not met, or proof not submitted), a CAO-compliant basic safety training, given under art. 4 or art. 5 depending on the site, must be followed within the month after the start of employment on a construction site; on temporary or mobile sites the statutory rule requires it earlier if possible (see timing). Art. 7 § 3 adds a third trigger, worded in Dutch \"wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen\" and in French \"qu'une des dispenses prévues par l'article 6 de cette convention ne peut être invoquée\", joined to the other two with \"of\"/\"ou\". The wording of this third trigger is ambiguous and the record does not decide it. Reading A: training is due as soon as any one art. 6 equivalence cannot be invoked. Reading B: training is due only when no art. 6 equivalence can be invoked at all. Consequence under reading A: a worker who proves one art. 6 equivalence but cannot invoke another must still follow the training within the month. Consequence under reading B: that worker need not, and training is due only if none of the equivalences can be invoked. The text itself does not say which reading applies; the record gives no preference. See the limitations; Flie sets no behaviour that depends on either reading.","evidenceIds":["e8","e13","e14","e9","e7","e18"]},{"text":"Art. 6, to which § 3 refers, was amended by the CAO of 14 September 2023: the third equivalence is now at least 5 years' experience in the construction sector in the last 10 years (formerly the last 15), and from 15 April 2023 workers who met only the old condition must follow a basic safety training.","evidenceIds":["e15","e16"]},{"text":"Employers established in another EU member state: the statutory training duty of art. 50bis §§ 1 to 3 does not apply to their workers if they can show that comparable basic-safety-training conditions for temporary or mobile sites set in another member state are met (art. 50septies; lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01).","evidenceIds":["e23"]}],"timing":[{"text":"In that case the training must be followed within the month after the start of employment on a construction site (art. 7 § 3). That month is only the outer limit for work on a temporary or mobile site: since 15 April 2023 the contractor must give its worker the basic safety training if possible before the work on the site starts, and in any case within one month after it started (royal decree of 25 January 2001, art. 50bis § 3; lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e7","e18","e19"]},{"text":"For sector entrants art. 8 of the CAO, as amended from 15 April 2023, sets the same order: if possible before the work starts, and in any case within the month (lk-a670ca14-5318-49a0-8a91-bf5046f3ce73). Students employed on Saturdays have their own period of 5 working days (art. 8bis; lk-fafd84eb-d939-435e-84af-d1551e2fb517).","evidenceIds":["e20","e21"]},{"text":"CAO in force 1 April 2022 (binding royal decree of 17 February 2023).","evidenceIds":["e10","e11"]},{"text":"The CAO of 12 May 2022 was later extended by a new chapter IVbis (arts. 11/1 to 11/3) through the CAO of 19 March 2026, in the royal decree of 3 September 2026; it makes a periodic refresher of the training compulsory (lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209).","evidenceIds":["e17"]}],"limitations":["Research package rq-62b060c8e763d287cede15fa0015f2e7 (art. 7 §§ 2-3); art. 7 § 1 (e1) is a context passage outside the package. Only four of the 14 listed topics are quoted; the full list is in the passage. The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026: periodic refresher training), and the CAO of 26 June 2023 on working-time organisation adds an art. 8bis for Saturday students. LR5 improvement 2026-12-10: the 2023 amendment replaces the third art. 6 equivalence (experience) by \"5 years' experience in the construction sector in the last 10 years\" instead of the last 15 (e15), and from 15 April 2023 workers who met only the old 5-in-15 condition must follow a basic safety training (e16); art. 6 as quoted in e14 therefore no longer applies its third indent as originally worded. The amending articles of the 2026 decree only add a new chapter IVbis (arts. 11/1 to 11/3, e17); the 2026 decree was not read for any other change to art. 7, and the 2023 agreement, as annexed to the 2024 decree, amends arts. 4, 6, 8 and 14 of the CAO, not art. 7.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","Relevant to posted workers (Limosa context), but posting rules and the applicable sector conditions for posted workers were not verified here. The wording of art. 7 § 3 itself was not adapted to the royal decree of 7 April 2023; the earlier statutory moment (training before the work if possible) applies next to it on temporary or mobile sites. The royal decree is read in the archived consolidated text of 18 April 2023; later amendments were not verified.","LR5 improvement 2026-12-10: the interpretation of art. 7 § 3 is unresolved. The Dutch text reads \"een van de ... gelijkstellingen niet kan worden ingeroepen\" and the French text \"qu'une des dispenses ... ne peut être invoquée\" (the French uses \"dispenses\", exemptions, where the Dutch uses \"gelijkstellingen\", equivalences). Both versions are equally ambiguous on the point: each can be read as \"any one cannot be invoked\" (reading A) or as \"none can be invoked\" (reading B). The earlier text of this record adopted the literal \"or\" as the logic and is withdrawn as a statement of the law. The company's administrator decides, after consulting its own advisor (D-047877e9); Flie shows both readings, records the company's own value as unvalidated, never claims compliance because of it and never blocks a worker on it. No Flie behaviour is set by this record.","LR5 improvement 2026-12-10: an argued preference for reading B (based on the structure of arts. 6 and 7) was removed from the exception text; the two readings of art. 7 § 3 and the practical consequence of each are now stated side by side without preference, and the French wording is no longer described as identical to the Dutch. The legal content is unchanged: the point stays unresolved.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-54e9b07bb94761a21a63fa0b","quote":"Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"§ 2. Wanneer een basisveiligheidsopleiding in een ander Europese Unie-land niet heeft geleid tot een VCA-certificaat, moet deze opleiding de deelnemers de nodige basiskennis en -vaardigheden bezorgen inzake preventie en bescherming op bouwplaatsen, meer bepaald in verband met :"},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"- het belang van risicoanalyse voor aanvang van werken;"},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"- de noodzakelijke preventiemaatregelen bij het uitvoeren van werkzaamheden op hoogte;"},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"- de noodprocedures op de bouwplaats;"},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"Wanneer deze voorwaarden zijn geattesteerd door de erkende opleider die de opleiding heeft verstrekt of door het overkoepelend orgaan of door een preventie-instituut in het Europese Unie-land waar de werknemer gewoonlijk werkzaam is, en daarvan een bewijs is voorgelegd, wordt deze opleiding gelijkgesteld met een door deze overeenkomst georganiseerde opleiding."},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"moet een basisveiligheidsopleiding die voldoet aan de voorwaarden van deze overeenkomst door de werknemer worden gevolgd binnen de maand die volgt op het begin van de tewerkstelling op een bouwplaats."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"§ 3. Wanneer de in een ander land van de Europese Unie gevolgde basisveiligheidsopleiding niet voldoet aan de door § 2 van dit artikel bepaalde voorwaarden of wanneer het bewijs daarvan niet is voorgelegd of wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen,"},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"Naargelang het geval wordt deze basisveiligheidsopleiding verstrekt volgens de regels van artikel 4"},{"id":"e10","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e12","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e13","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"qu'une des dispenses prévues par l'article 6 de"},{"id":"e14","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :"},{"id":"e15","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"O \"ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of\"."},{"id":"e16","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f9a7648cdb89092beb297a46","quote":"Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen."},{"id":"e17","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-fce8c08416647bd6887a55cc","quote":"Een nieuw hoofdstuk IVbis met de titel \"Verplichte opfrissing van de (basis)veiligheidsopleiding\" wordt toegevoegd aan de bovengenoemde collectieve arbeidsovereenkomst van 12 mei 2022."},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de\nwerkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één\nmaand nadat deze werknemer de werkzaamheden heeft aangevat."},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e20","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c08b3b04c5ff1bf98a1fe0d0","quote":"\"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.\"."},{"id":"e21","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de\nbouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een\ntijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel\ndegelijk hebben ontvangen en begrepen.]1"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt\nvoldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op\ntijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:\n1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun\nwerknemers;"}]}
```

## lk-9d60611f-e0dc-492d-9e4f-2109e5797208

- inputSha256: `89bc49d5c778b9f39ddfeee106e69ca07b56572bb4961b732a8716e03d5edd8a`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d60611f-e0dc-492d-9e4f-2109e5797208","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, first paragraph: during temporary unemployment in the undertaking, no agency workers may be used for manual-worker functions for the work normally done by the temporarily unemployed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) and has temporary unemployment, for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e3","e4"]},"action":{"text":"May not use agency workers for manual-worker functions for the work that is normally done by the workers who are temporarily unemployed, not even in the three cases in which art. 3 of the agreement otherwise permits agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The article applies to temporary unemployment in the undertaking and does not name its cause. It refers to National Labour Council agreement no. 53 of 23 February 1993.","evidenceIds":["e1","e2"]},{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this ban of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreements no. 53 and no. 108 apply to it. Under art. 1, § 2, 1° of that Act an employee whose contract is suspended for lack of work for economic reasons or because of bad weather may not be replaced by temporary work in any function.","evidenceIds":["e3","e9"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. National Labour Council agreement no. 53 was not read for this record. Later amendments of the agreement were not verified.","The article covers any temporary unemployment. That is wider than the exclusion in art. 1, § 2, 1° of the Act of 24 July 1987, which concerns suspension for lack of work for economic reasons or bad weather.","Whether agency workers may do other work in the undertaking during that period is not stated in the article.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. The rules of national agreement no. 53 on agency work during temporary unemployment were not read.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban during temporary unemployment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban during temporary unemployment."}]}
```

## lk-a4b22e9a-3809-4d73-8ef9-d658e546e175

- inputSha256: `6e191fe74b97b683a440a142398ff163d3116048d56c62e72cd5eba0192d5707`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a4b22e9a-3809-4d73-8ef9-d658e546e175","kind":"obligation","title":"PC 124 agency work for manual workers: conditions on user undertakings and recognised construction agencies","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."}],"actor":{"text":"A construction undertaking wishing to use agency workers in manual-worker functions, supplied by a construction temporary work agency. Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e12","e13"]},"action":{"text":"To use agency workers in manual-worker functions, must fall under PC 124, show fulfilment of access-to-profession conditions where applicable, not be subject to a withholding obligation, and use only a recognised construction agency with a separate legal structure; the agency contract must state the agency's recognition number.","evidenceIds":["e1","e2","e3","e4","e5","e6","e12"]},"conditions":[{"text":"Access-to-profession conditions under the royal decree of 29 January 2007, where applicable.","evidenceIds":["e2"]},{"text":"The undertaking may not be subject to a withholding obligation under Art. 30bis, § 4, first paragraph, of the Act of 27 June 1969 and Art. 403, § 1, of the Income Tax Code 1992.","evidenceIds":["e3"]},{"text":"The agency must hold the required regional recognition at the time the contract is concluded, where such recognition is prescribed.","evidenceIds":["e4"]},{"text":"The agency must have a separate legal structure and be recognised by the competent authorities for agency activities in construction.","evidenceIds":["e6"]},{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months. Arts. 7 and 8, which contain these conditions, are among the articles named there.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by these conditions of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it, and any regional recognition rules for agencies apply on their own terms.","evidenceIds":["e12"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Art. 30bis and Art. 403 WIB 92 wording, and current regional agency recognition rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. Arts. 7 and 8 themselves speak of the undertaking and of agency workers without that limit."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8a1565d-56d8-401f-b010-ab69549d513a

- inputSha256: `25fe4c52fda6b7c1b2086652621ae87fb0188299c9810e3846b2961ceb008c6e`
- dependencyDigests: `{}`
- passages: pc124-barema-b-2026-02-01/p-41f9bc2b728af4408dbd4550 (cited), pc124-barema-b-2026-02-01/p-79957891e2a623ed46d076e8 (cited), pc124-barema-b-2026-02-01/p-82bf36008540b385a5f796e3 (cited), pc124-barema-b-2026-02-01/p-9bcba660b8f3d47691ad240b (context), pc124-barema-b-2026-02-01/p-a9b4e5aecc6b478bdba86f78 (context), pc124-barema-b-2026-02-01/p-48f594680d0669478015a577 (cited), pc124-barema-b-2026-02-01/p-ba363d14391a0769709a6175 (context), pc124-barema-b-2026-02-01/p-f3e75c22e84083708091b13a (cited), pc124-barema-b-2026-02-01/p-954638b85775d01466dce50e (context), pc124-barema-b-2026-02-01/p-591cf406484acf078e008459 (context), pc124-barema-b-2026-02-01/p-673198e057bcd65bd5d3cbc9 (cited), pc124-barema-b-2026-02-01/p-6c8d051bd67bc89e2621d178 (context), pc124-barema-b-2026-02-01/p-793f29a23ca0b6beb7460cdb (cited), pc124-barema-b-2026-02-01/p-6574bb8cbbcff977c408477c (context), pc124-barema-b-2026-02-01/p-6edce93f855e1fdfea07fdec (context), pc124-barema-b-2026-02-01/p-a97418fae241b67ae94f16ab (cited), pc124-barema-b-2026-02-01/p-6c80dcf120b61694b61a7f09 (context), pc124-barema-b-2026-02-01/p-bf08a80364551377f3d64ce0 (context), pc124-barema-b-2026-02-01/p-97c45b44e5d9cad22459afb5 (cited), pc124-barema-b-2026-02-01/p-ec913d022a68deec6a3f4a41 (context), pc124-barema-b-2026-02-01/p-b021eeb544e287aacd4e1067 (cited), pc124-barema-b-2026-02-01/p-8916542a499a0ed487181ae2 (context), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8a1565d-56d8-401f-b010-ab69549d513a","kind":"financial","title":"PC 124 scale B from 1 February 2026: daily mobility allowance for passenger, driver alone and driver of personnel; not for cyclists, who receive a bicycle allowance instead","actor":{"text":"PC 124 employer of manual workers, or of young people employed under a contract in a dual learning scheme (art. 1 of the travel CAO), travelling by other means (scale B), for a worker who is a passenger, a driver alone, or a driver transporting personnel, as those categories are defined in art. 5 of the travel CAO of 30 September 2019 (see conditions). Not for a worker who travels by bicycle (see exceptions).","evidenceIds":["e1","e2","e14","e15","e19","e18","e22","e24"]},"action":{"text":"Scale B columns 3-5 give a daily mobility allowance (montant par jour / bedrag per dag) for passenger, driver alone and driver of personnel, by actual total daily distance, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For 1 to 9 km the passenger and driver-alone amounts carry an asterisk; the extracted table contains no footnote explaining it.","evidenceIds":["e3","e13","e4"]},{"text":"\"Driver alone\" applies only to a worker who, at the employer's request, travels alone to the site in a company vehicle and for whom no collective transport is possible (art. 5 § 4 of the travel CAO of 30 September 2019, with the table replaced from 1 September 2023 by the CAO of 26 June 2023: EUR 0.1000 per km up to 59 km).","evidenceIds":["e15","e16","e17"]},{"text":"A driver who carries no staff and does not meet those conditions receives the \"passenger\" amount (art. 5 § 6).","evidenceIds":["e18"]},{"text":"\"Driver of personnel\" applies to a worker who carries staff to and from the workplace outside working hours in a vehicle provided by the employer: EUR 0.1579 per kilometre actually travelled, from the first kilometre (art. 5 § 5).","evidenceIds":["e19","e20"]},{"text":"The mobility allowance is due for all kilometres actually travelled only where the actual total daily distance is at least 10 km (art. 5 § 1).","evidenceIds":["e21"]},{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs.","evidenceIds":["e22"]},{"text":"The \"passenger\" amounts are those of art. 5, § 3: they also apply to workers who travel by their own means other than the train, except cyclists (see exceptions).","evidenceIds":["e23"]},{"text":"Where the employer provides a vehicle for the journeys, the mobility allowance is due over the whole route, including any journey between the home and the pick-up point (art. 2, § 2).","evidenceIds":["e28"]},{"text":"A driver who, on the employer's instruction, carries staff to and/or from the workplace in a vehicle of the employer receives the \"driver of personnel\" amount for the whole ride, also for the part driven alone. Existing expense allowances that are at least equivalent remain in force (art. 5, § 5).","evidenceIds":["e29","e30"]}],"exceptions":[{"text":"A worker who travels by bicycle receives a bicycle allowance instead of this mobility allowance and of the refund of travel costs (art. 6, in the wording in force from 1 September 2023; the replacement of art. 6 from 1 October 2026 by the agreement of 5 February 2026, for which no binding royal decree is archived, keeps this rule). The amounts are in lk-1983b488-67dc-458e-af80-61a4e74a59df.","evidenceIds":["e24","e25","e26","e27"]},{"text":"Travel by train: the daily mobility allowance is EUR 0.0870 per km (art. 5, § 2; scale A, lk-5309b0e4-be5c-462b-ac73-1713538c8623), not an amount of this scale. When a worker uses several means of transport, the part by train is calculated under scale A and the part by other means under scale B, and the two amounts are added (art. 4).","evidenceIds":["e31","e32"]}],"quantities":[{"text":"Examples (passenger / driver alone / driver of personnel, EUR per day): 10 km 0.6190 / 1.0000 / 1.5790; 30 km 1.8570 / 3.0000 / 4.7370; 80 km 5.6000 / 8.6800 / 12.6320; 110 km 7.9640 / 12.2100 / 17.3690; 160 km 13.0880 / 19.3440 / 25.2640; 190 km 15.5420 / 22.9710 / 30.0010; 230 km 19.4120 / 28.4280 / 36.3170; 280 km 24.3040 / 35.3080 / 44.2120; 310 km 26.9080 / 39.0910 / 48.9490.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"Researcher arithmetic on the rows checked, not stated in the source: driver of personnel is EUR 0.1579 per km throughout; passenger and driver-alone per-km rates rise by distance band (e.g. 0.0619 and 0.1000 per km up to at least 30 km; about 0.0868 and 0.1261 per km at 280-310 km).","evidenceIds":["e3","e5","e12"]}],"limitations":["Research package rq-fc08fc50331fdc1912458ccf324efcfe; row 9 and row 10 (e4, e13) are from context passage p-79957891e2a623ed46d076e8. The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output (five columns, see the scale B refund proposition). The meaning of the asterisk on rows 1-9 (passenger and driver alone) is not explained in the archived file; the file has no footnote. Art. 5, § 1, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-64c733c503a868bb4f127292) makes the mobility allowance due for all kilometres only where the actual total daily distance is at least 10 km, so the asterisked amounts for 1-9 km are probably not owed; that the asterisk means this is an inference, not stated in the source; the scale B annexed to the earlier travel CAO of 12 June 2014 (pc124-cao-2014-06-12-travel-costs, passage p-c36141a460258fe6960ebc1a) explains the same asterisk on the passenger amounts for 1-9 km as 'not applicable if the actual total distance per day is less than 10 km'. The driver-of-personnel amounts carry no asterisk, and art. 5, § 5, sets them from the first kilometre; how that relates to § 1 is not stated.","Which allowance a worker receives is governed by art. 5 of the travel CAO (see conditions), not by this table; in art. 5 the amending CAO of 26 June 2023 replaces only the § 4 table, and that of 5 February 2026 changes nothing. The deposited text of the agreement of 5 February 2026 (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); no royal decree making that agreement generally binding is archived. Amounts valid from 1 February 2026 in a secondary-source copy; later indexation not verified. Flie computes no pay. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"indemnité de mobilité / mobiliteitsvergoeding"},{"id":"e2","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel"},{"id":"e3","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"1,0000 7,1500 0,0619* 0,1000* 0,1579"},{"id":"e4","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"10,0000 16,8000 0,6190 1,0000 1,5790"},{"id":"e5","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-82bf36008540b385a5f796e3","quote":"30,0000 28,5000 1,8570 3,0000 4,7370"},{"id":"e6","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-48f594680d0669478015a577","quote":"80,0000 56,0000 5,6000 8,6800 12,6320"},{"id":"e7","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-f3e75c22e84083708091b13a","quote":"110,0000 69,0000 7,9640 12,2100 17,3690"},{"id":"e8","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-673198e057bcd65bd5d3cbc9","quote":"160,0000 94,0000 13,0880 19,3440 25,2640"},{"id":"e9","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-793f29a23ca0b6beb7460cdb","quote":"190,0000 107,0000 15,5420 22,9710 30,0010"},{"id":"e10","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-a97418fae241b67ae94f16ab","quote":"230,0000 126,0000 19,4120 28,4280 36,3170"},{"id":"e11","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-97c45b44e5d9cad22459afb5","quote":"280,0000 151,0000 24,3040 35,3080 44,2120"},{"id":"e12","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-b021eeb544e287aacd4e1067","quote":"310,0000 154,0000 26,9080 39,0910 48,9490"},{"id":"e13","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"9,0000 16,1500 0,5571* 0,9000* 1,4211"},{"id":"e14","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"0 tot/à 59 km 0,1000 EUR"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."},{"id":"e23","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e26","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à\nplaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais\nde mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité"},{"id":"e27","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e28","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e29","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"ontvangt de mobiliteitsvergoeding \"chauffeur\" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt."},{"id":"e30","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e31","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e32","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."}]}
```

## lk-c57b1226-2002-431e-b058-16c0da28ef1b

- inputSha256: `7f88a3468175b22bb74d0085123afcbde088653fc4fa86cc9d0a488e663b2cf7`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c57b1226-2002-431e-b058-16c0da28ef1b","kind":"threshold","title":"PC 124 agency work for manual workers: day-performance cap of 10 percent for undertakings with more than 10 manual workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."}],"actor":{"text":"PC 124 undertakings employing more than 10 manual workers (arbeiders and arbeidsters) at the time of requesting agency workers, for agency work done by manual workers. White-collar workers do not count towards the 10. Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e9","e10"]},"action":{"text":"Day performances by agency workers in manual-worker functions for a temporary increase in workload are capped.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Applies only to agency work for a temporary increase in workload.","evidenceIds":["e1"]},{"text":"The cap comes on top of the other conditions for this case: consent of the majority of the union delegation or, without one, a notice by the agency to the social fund for agency work (art. 5; lk-2e855129-66b8-459f-a097-dd8b58d67281), and at most six months per agency worker in the same undertaking (art. 11). These also apply to undertakings with 10 manual workers or fewer.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this cap of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it.","evidenceIds":["e9"]}],"timing":[{"text":"Reference period: the preceding calendar year.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 10 manual workers at the time of the request.","evidenceIds":["e1","e10"]},{"text":"Maximum 10% of the total workable man-days of the preceding calendar year.","evidenceIds":["e2"]},{"text":"Workable man-days = (number of manual workers x number of months registered in the undertaking) / 12 x 219; every started month counts as a full month.","evidenceIds":["e3","e10"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","How the number of manual workers ('aantal arbeiders') and the months registered are counted (per worker sum vs. headcount) is not further defined in the passage.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9eacadf-df53-4e65-b61e-03662c16d2c8

- inputSha256: `0e2b8c9efc82df50cc6b097ed3aca196c8db13509b310815321b766ce82db394`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-099f8d255a46c42b477cfa7e (cited), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), nar-cao-108-temporary-work-coordinated/p-9b42a833cb8b312d7942f7e3 (context), nar-cao-108-temporary-work-coordinated/p-681903adfa6167632bf3be74 (cited), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-91949b388b8d01fc6568e914 (context), nar-cao-108-temporary-work-coordinated/p-964cc172b2276c6afe8b0083 (cited), nar-cao-108-temporary-work-coordinated/p-f96d0b70f3bd9acd107471b3 (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (context), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (context), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (context), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (cited), nar-cao-108-temporary-work-coordinated/p-9c4d9f2f7bbaeb911a91c4a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9eacadf-df53-4e65-b61e-03662c16d2c8","kind":"obligation","title":"PC 124 agency work to replace an unfit permanent manual worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"Art. 4. Wanneer een vaste arbeider arbeidsongeschikt is, wegens ziekte of ongeval, zwangerschap, een arbeidsongeval of een beroepsziekte, kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"De werkgever dient deze vervanging mee te delen aan de syndicale afvaardiging van de onderneming."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"In dit geval neemt de overeenkomst met de uitzendkracht een einde."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-681903adfa6167632bf3be74","quote":"1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is ge-"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-964cc172b2276c6afe8b0083","quote":"1. De bepalingen van dit hoofdstuk wijzigen geenszins dat voor het motief vervanging van een vaste werknemer"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-964cc172b2276c6afe8b0083","quote":"wiens arbeidsovereenkomst geschorst is, noch een procedure, noch een termijn vereist is."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e12","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"kan geen prestaties omvatten voor slechts één dag."},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0f47bc3fc09a20bb78d27ca8","quote":"Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van\nstaking of lock-out."}],"actor":{"text":"PC 124 employer replacing a permanent manual worker (vaste arbeider) who is unfit for work. Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e13","e14"]},"action":{"text":"Must notify the union delegation of the replacement, and of the permanent manual worker's return; the agency contract then ends.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Incapacity due to illness or accident, pregnancy, an occupational accident or an occupational disease.","evidenceIds":["e1"]},{"text":"National agreement no. 108 (art. 2, § 2, 1°) treats the temporary replacement of a worker whose contract is suspended as replacement of a permanent worker; its commentary to art. 24 says no procedure or time limit is required for that motive. For manual workers the PC 124 agreement is stricter: replacement only within 12 months of the start of the incapacity and with notice to the union delegation. National art. 7 (replacement of a worker whose contract has ended) does not apply to PC 124 (art. 7, § 4).","evidenceIds":["e4","e5","e6","e7","e13"]}],"exceptions":[{"text":"Replacement of a permanent white-collar worker is not covered by the 12-month limit and the notice duty of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it, and the commentary to art. 24 of no. 108 requires no procedure or time limit for this motive.","evidenceIds":["e13","e1","e5","e6"]},{"text":"Even to replace an unfit manual worker no agency worker may be used: for the work of temporarily unemployed workers (art. 12; lk-9d60611f-e0dc-492d-9e4f-2109e5797208); within six months after a collective dismissal in the undertaking (art. 12; lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce); if the undertaking dismissed that manual worker in the 12 months before the request (art. 13; lk-58f62193-c9f4-47ed-8873-368de4650e07); under a contract for a single day (art. 11; lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e); and during a strike or lock-out at the user (art. 19 of agreement no. 108).","evidenceIds":["e15","e16","e17","e18","e19"]}],"timing":[{"text":"Replacement of a manual worker within 12 months after the start of the incapacity, for the duration of the incapacity.","evidenceIds":["e1"]},{"text":"When the permanent manual worker resumes work under the original contract, the agreement with the agency worker ends.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified (the FOD WASO agreement search noted in the source register for pc322-construction-agency-work-cao-2001-12-10 lists no later PC 124 agency-work agreement than 125614/CO/124; that is a register note, not a quoted text).","Research proposition only; the conditions and exceptions stated are not necessarily complete. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; a condition quotes art. 2, § 2, 1°, art. 7, § 4 and the commentary to art. 24, which show the national baseline for replacement and that the PC 124 rule recorded here is stricter. Replacement for suspension for economic reasons or bad weather is excluded by art. 2, § 2, 1° itself. The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Art. 4 does not say what applies where the undertaking has no union delegation. The conditions for the user and the agency (arts. 7 and 8; lk-a4b22e9a-3809-4d73-8ef9-d658e546e175) apply here too."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e8","e9","e10","e11","e12"],"note":"Start date that art. 17 of the PC 124 agreement of 4 December 2014 sets for itself, before the day it was concluded. The royal decree of 26 October 2015 makes it generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015. The quoted parts of national agreement no. 108 are older: its art. 43 ties its start to the amended Temporary Work Act, whose amendments Justel dates 1 September 2013, and the coordinated text shows no 2018 amendment on the parts quoted here. An earlier PC 124 agreement may have held similar rules before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e50847e7-af5c-4a78-a322-36c3079f3d7c

- inputSha256: `e20a9b0c81fbe1621cbd3afe678cc31091af51488b0705d312def71bad6c6a09`
- dependencyDigests: `{}`
- passages: pc124-barema-b-2026-02-01/p-41f9bc2b728af4408dbd4550 (cited), pc124-barema-b-2026-02-01/p-79957891e2a623ed46d076e8 (context), pc124-barema-b-2026-02-01/p-82bf36008540b385a5f796e3 (cited), pc124-barema-b-2026-02-01/p-9bcba660b8f3d47691ad240b (context), pc124-barema-b-2026-02-01/p-a9b4e5aecc6b478bdba86f78 (context), pc124-barema-b-2026-02-01/p-48f594680d0669478015a577 (cited), pc124-barema-b-2026-02-01/p-ba363d14391a0769709a6175 (context), pc124-barema-b-2026-02-01/p-f3e75c22e84083708091b13a (cited), pc124-barema-b-2026-02-01/p-954638b85775d01466dce50e (context), pc124-barema-b-2026-02-01/p-591cf406484acf078e008459 (context), pc124-barema-b-2026-02-01/p-673198e057bcd65bd5d3cbc9 (cited), pc124-barema-b-2026-02-01/p-6c8d051bd67bc89e2621d178 (context), pc124-barema-b-2026-02-01/p-793f29a23ca0b6beb7460cdb (cited), pc124-barema-b-2026-02-01/p-6574bb8cbbcff977c408477c (context), pc124-barema-b-2026-02-01/p-6edce93f855e1fdfea07fdec (context), pc124-barema-b-2026-02-01/p-a97418fae241b67ae94f16ab (cited), pc124-barema-b-2026-02-01/p-6c80dcf120b61694b61a7f09 (context), pc124-barema-b-2026-02-01/p-bf08a80364551377f3d64ce0 (context), pc124-barema-b-2026-02-01/p-97c45b44e5d9cad22459afb5 (cited), pc124-barema-b-2026-02-01/p-ec913d022a68deec6a3f4a41 (context), pc124-barema-b-2026-02-01/p-b021eeb544e287aacd4e1067 (cited), pc124-barema-b-2026-02-01/p-8916542a499a0ed487181ae2 (context), pc124-barema-b-2026-02-01/p-d73a53c72605d38cbb7a640e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e50847e7-af5c-4a78-a322-36c3079f3d7c","kind":"financial","title":"PC 124 travel-cost scale B (own means of transport other than the train) from 1 February 2026: weekly travel-cost refund by actual total daily distance; not for the journey in an employer's vehicle and not for cyclists","actor":{"text":"PC 124 employer of manual workers who travel by their own means other than the train (scale B; art. 4 of the travel CAO of 30 September 2019), subject to the exceptions below.","evidenceIds":["e2","e17"]},"action":{"text":"Scale B column 2 gives the weekly travel-cost refund (terugbetaling reiskosten, bedrag per week) according to the actual total distance travelled per day in km (column 1) by the worker's own means.","evidenceIds":["e3","e4","e17"]},"conditions":[{"text":"When a worker uses several means of transport, the part by train is calculated under scale A and the part by other means under scale B, and the two amounts are added (art. 4).","evidenceIds":["e18"]}],"exceptions":[{"text":"Where the employer provides a vehicle for the journeys, this refund is due only for any journey between the worker's home and the pick-up point agreed at company level, not for the journey in that vehicle; the mobility allowance is due over the whole route (art. 2, § 2; amounts in lk-b8a1565d-56d8-401f-b010-ab69549d513a).","evidenceIds":["e19","e20"]},{"text":"A worker who travels by bicycle receives a bicycle allowance instead of this refund and of the mobility allowance (art. 6, in the wording in force from 1 September 2023; the replacement of art. 6 from 1 October 2026 by the agreement of 5 February 2026, for which no binding royal decree is archived, keeps this rule). The amounts are in lk-1983b488-67dc-458e-af80-61a4e74a59df.","evidenceIds":["e21","e22","e23","e24"]},{"text":"Young people employed under a contract in a dual learning scheme: art. 1, third paragraph, extends only the provisions on the mobility allowance to them, not this refund of travel costs.","evidenceIds":["e25"]}],"timing":[{"text":"Scale valid from 1 February 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Weekly refund examples: 1 km EUR 7.15; 2 km EUR 14.30; 30 km EUR 28.50; 80 km EUR 56.00; 110 km EUR 69.00; 160 km EUR 94.00; 190 km EUR 107.00; 230 km EUR 126.00; 280 km EUR 151.00; 310 km EUR 154.00; the last row, 350 km, is also EUR 154.00.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-fc08fc50331fdc1912458ccf324efcfe (9 passages, all read; evidence e15 is from the context passage p-d73a53c72605d38cbb7a640e, last page). The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); the conditions for entitlement are in that CAO, not in the table; those that limit this refund are stated above, and those of the mobility allowance (driver categories, 10 km rule) are in lk-b8a1565d-56d8-401f-b010-ab69549d513a. The CAO does not say how the weekly amount is reduced for a week in which the worker travels on fewer days, or on days with different distances.","Table geometry checked against pdftotext -layout output: columns are (1) actual total distance per day in km, (2) weekly travel-cost refund, (3) mobility allowance passenger, (4) driver alone, (5) driver of personnel, the last three per day. The column header in column 1 says total actual daily distance (\"totale afstand per dag\"), unlike scale A. The refund reaches EUR 154.00 at 284 km and stays at that amount up to the last row, 350 km (rows 284-350 checked, including context passage p-ec913d022a68deec6a3f4a41, which is not cited).","Amounts valid from 1 February 2026 in a secondary-source copy; later indexation not verified. Flie computes no pay. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Nieuw barema geldig vanaf 1 februari 2026"},{"id":"e2","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen"},{"id":"e3","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag"},{"id":"e4","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/"},{"id":"e5","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"1,0000 7,1500"},{"id":"e6","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"2,0000 14,3000"},{"id":"e7","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-82bf36008540b385a5f796e3","quote":"30,0000 28,5000"},{"id":"e8","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-48f594680d0669478015a577","quote":"80,0000 56,0000"},{"id":"e9","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-f3e75c22e84083708091b13a","quote":"110,0000 69,0000"},{"id":"e10","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-673198e057bcd65bd5d3cbc9","quote":"160,0000 94,0000"},{"id":"e11","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-793f29a23ca0b6beb7460cdb","quote":"190,0000 107,0000"},{"id":"e12","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-a97418fae241b67ae94f16ab","quote":"230,0000 126,0000"},{"id":"e13","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-97c45b44e5d9cad22459afb5","quote":"280,0000 151,0000"},{"id":"e14","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-b021eeb544e287aacd4e1067","quote":"310,0000 154,0000"},{"id":"e15","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-d73a53c72605d38cbb7a640e","quote":"350,00 154,0000"},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt."},{"id":"e21","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e23","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à\nplaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais\nde mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité"},{"id":"e24","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e1","e16"],"note":"The scale itself states that it is valid from 1 February 2026. The archived copy is published by a signatory union, not the deposited document; the PC 124 travel agreement of 30 September 2019 (art. 4) has the scales adapted at each change of the rail fares. Earlier scales applied other amounts before this date."},"applicationUntil":{"status":"UNKNOWN","note":"The scale shows no end date, but a new scale follows each change of the rail fares (art. 4 of the travel agreement of 30 September 2019); whether a later scale exists was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ead865ae-4144-42bb-9548-0e029e1a46fd

- inputSha256: `c350814b195e7e1a5f83f64a4ece3ad2685418cd3fa9db1f5dfff40c3261b196`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-61292c06fad2226bc6f4697f (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-4e098df50599688f92a6bead (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-812fe9f7a409deebd81e398c (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0e36fd19f5dd32cc86834555 (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0d48b25fa138422896be386c (context), rva-infoblad-e29-construction-bad-weather/p-2ffb5255801e443eb5c5b9d8 (context), rva-infoblad-e29-construction-bad-weather/p-abafb40a2209717c34271210 (cited), rva-infoblad-e29-construction-bad-weather/p-4fdcdf90640109a55df1fce4 (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ead865ae-4144-42bb-9548-0e029e1a46fd","kind":"obligation","title":"PC 124 agency worker in a manual-worker function: 16-hour safety certificate; the C 3.2 A paper control card that the agreement of 2014 also names has been replaced by an electronic card since 1 January 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-a207500da48dcebe32b0579d","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e11","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e12","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-812fe9f7a409deebd81e398c","quote":"In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:"},{"id":"e13","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-0e36fd19f5dd32cc86834555","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-abafb40a2209717c34271210","quote":"Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren."},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve\narbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het\nvolgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de\nbasisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven."},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"§ 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot\nhet realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een\nbasisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken."}],"actor":{"text":"The user undertaking (PC 124) employing an agency worker in a manual-worker function. Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e19","e20"]},"action":{"text":"Must ensure that an agency worker who does manual work (arbeider) can show a certificate (safety passport) proving safety training of at least 16 hours; the agreement of 2014 also says that the agency worker holds a C 3.2 A unemployment document issued by fbz-fse Constructiv in the agency's name and completed with the worker's name and address, but that clause dates from the paper control card (see conditions).","evidenceIds":["e1","e3","e19"]},"conditions":[{"text":"C 3.2 A document: since 1 January 2025 a temporarily unemployed worker claiming benefits must meet the control-card duties through an electronic application (royal decree of 9 July 2024), and the rules on the paper card in the ministerial decree of 26 November 1991 were repealed from that date. A transition for paper cards ended on 30 June 2025, or 31 December 2025 at the latest. RVA guidance (not law) says that workers may no longer use the paper card C3.2A and employers may no longer hand it out. The clause of the agreement therefore cannot be met with a newly issued paper card in the ordinary case; see lk-883daa5c-0f92-4225-83fb-106cb0ba43e2 and lk-d5c114f0-b082-438b-b34c-d15747e36503.","evidenceIds":["e3","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"The certificate is not required for agency workers who already hold a certificate issued or recognised by navb-cnac Constructiv at the end of their apprenticeship, who have at least 5 years' construction experience in the last 15 years, or who can prove earlier construction safety training. This is an exemption from the certificate of this agreement only. For work on a temporary or mobile site the royal decree of 25 January 2001 has required a basic safety training since 15 April 2023, and its presumption for experience covers only at least five years on such sites in the last ten years (art. 50bis, § 2), not five in fifteen. A collective agreement may exempt further workers only if they can show that they acquired the knowledge and skills in another way (art. 50quinquies).","evidenceIds":["e2","e15","e16","e17","e18"]},{"text":"Agency workers in white-collar functions are not covered by the certificate and the C 3.2 A clause of the PC 124 agreement (art. 1). The statutory basic safety training of the royal decree of 25 January 2001 is not limited to manual workers: every contractor owes it to its workers who do work to realise the structure on a temporary or mobile site (art. 50bis, § 1; lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e19","e21"]}],"quantities":[{"text":"Safety training of at least 16 hours; experience exemption under this agreement at least 5 years within the last 15 years (statutory presumption for the basic safety training on temporary or mobile sites: at least 5 years within the last 10).","evidenceIds":["e1","e2","e15","e16"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The current Constructiv safety-passport programme was not verified. No amendment of the C 3.2 A clause was found in the archive, and whether Constructiv issues another document to construction agencies in its place was not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The PC 124 agreement of 12 May 2022 on basic safety training treats a worker who meets the conditions of art. 3 of this agreement as trained (art. 6; lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de). Whether five years' experience in the last fifteen, without more, also meets art. 50quinquies of the royal decree of 25 January 2001 is not settled by the texts read. The statutory training duty is recorded in lk-79448326-cb1b-4a88-9693-aeafd60330cd.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 8
```

### nar-cao-108-temporary-work-coordinated p-e0a8e7dc3ebd6aace781b787 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 3. Indien het beroep op uitzendarbeid de bij de vorige paragraaf bedoelde globale termijn van achttien
maanden overschrijdt of de termijnen overschrijdt die krachtens de bij dezelfde paragraaf bedoelde pro-
cedure verkort zijn, moet de procedure bedoeld bij artikel 5, § 2 van deze overeenkomst worden nage-
leefd.
Voor de toepassing van die procedure is de in artikel 5 bedoelde werkgever de gebruiker.
Commentaar
Voor de toepassing van dit artikel dient in herinnering te worden gebracht :
- eensdeels dat, overeenkomstig artikel 21 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de uitzendbureaus
alleen dan uitzendkrachten ter beschikking van gebruikers mogen stellen en deze alleen dan uitzendkrachten
mogen tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 van die wet bedoelde of
toegelaten tijdelijke arbeid;
- anderdeels dat, wanneer een beroep wordt gedaan op uitzendarbeid om te beantwoorden aan een tijdelijke
vermeerdering van werk voor een periode die zes maanden, mogelijk te verlengen met twaalf maanden,
overschrijdt, de procedure van artikel 5, § 2 van deze overeenkomst van toepassing is.
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met twaalf maanden is
ingegeven door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van
zes maanden tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling
uitzendarbeid voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### pc124-agency-work-binding-2015-10-26 p-099f8d255a46c42b477cfa7e (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 4. Wanneer een vaste arbeider arbeidsongeschikt is, wegens ziekte of ongeval, zwangerschap, een arbeidsongeval of een beroepsziekte, kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht.
De werkgever dient deze vervanging mee te delen aan de syndicale afvaardiging van de onderneming.
Wanneer de arbeidsongeschiktheid van de vaste arbeider een einde heeft genomen en de betrokkene het werk hervat op basis van de oorspronkelijke arbeidsovereenkomst, deelt de werkgever dit mede aan de syndicale afvaardiging. In dit geval neemt de overeenkomst met de uitzendkracht een einde.
```

### pc124-agency-work-binding-2015-10-26 p-15bd395b4ba12898092f47ff (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 2. Uitzendarbeid bij een tijdelijke vermeerdering van het werkvolume
```

### pc124-agency-work-binding-2015-10-26 p-8fda164f08f57466303ad630 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 5. Bij tijdelijke vermeerdering van het werkvolume, kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid.
De toestemming van de syndicale afvaardiging heeft betrekking zowel op het aantal betrokken werknemers als op de periode gedurende welke de uitzendarbeid zal worden uitgeoefend, rekening houdend met de bepalingen van artikel 9.
```

### pc124-agency-work-binding-2015-10-26 p-c198da84ead0a28a907b5eee (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
§ 3. Uitzendarbeid bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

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

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### nar-cao-108-temporary-work-coordinated p-0bb63667885595a02d36714a (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 18
De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten
van de Europese Commissie ter uitvoering van werkzaamheden in de administratieve en sociale diensten, alsme-
de in de restaurantsector, onder de volgende voorwaarden :
- de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van
de Europese Commissie; een nieuwe tewerkstelling als uitzendkracht kan slechts gebeuren na een onderbre-
king van ten minste een maand;
- van deze beperking kan worden afgeweken wanneer de uitzendkracht deelneemt aan een vergelijkend exa-
men georganiseerd door de Europese Commissie;
- de beperking bedoeld in het eerste streepje is niet van toepassing wanneer uitzendkrachten in dienst genomen
zijn voor bijzondere arbeidsprestaties waartoe wordt besloten door de communautaire overheden, in het kader
van een arbeidsovereenkomst voor een duidelijk omschreven werk;
- in geval van toelating tot het in het tweede streepje bedoeld vergelijkend examen zal de tewerkstelling van de
uitzendkracht een einde nemen uiterlijk drie maanden nadat de uitslagen zijn meegedeeld.
cao 108/11. 24.07.2018
Afdeling IV - Staking of lock-out
```

### nar-cao-108-temporary-work-coordinated p-0f47bc3fc09a20bb78d27ca8 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 19
Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van
staking of lock-out.
Evenmin mogen uitzendkrachten tewerkgesteld of aan het werk gehouden worden bij weigering of bij gebrek aan
een akkoord, zoals bedoeld bij de artikelen 4, 5, 8, § 2 en 10, § 1 van deze overeenkomst, of bij niet-naleving van de
procedures bedoeld bij artikel 8, §§ 3 en 4 en artikel 10, §§ 2 en 3 van deze overeenkomst.
Afdeling V - Bijzondere bepaling
```

### nar-cao-108-temporary-work-coordinated p-9c4d9f2f7bbaeb911a91c4a6 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 20
Voor de toepassing van de cao-bepalingen met betrekking tot de vakbondsafvaardigingen komen de ter beschikking
van een gebruikende onderneming gestelde uitzendkrachten eveneens in aanmerking voor de berekening van de
personeelssterkte van die onderneming.
Het eerste lid geldt niet voor de uitzendkrachten die vaste werknemers vervangen, als bedoeld bij artikel 1, § 2, 1°
van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van
werknemers ten behoeve van gebruikers.
HOOFDSTUK IV - INFORMATIEVERSTREKKING EN CONTROLE
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-basic-safety-cao-binding-2023-02-17 p-abb01d0f12b8298090ad777c (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :
- ze reeds in het bezit zijn van een geldig VCAcertificaat; of
- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of
- ze in de afgelopen 15 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan; of
- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of
- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-54e9b07bb94761a21a63fa0b (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-8ac3abfd0ba41c0e74324dbd (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Wanneer een basisveiligheidsopleiding in een ander Europese Unie-land niet heeft geleid tot een VCA-certificaat, moet deze opleiding de deelnemers de nodige basiskennis en -vaardigheden bezorgen inzake preventie en bescherming op bouwplaatsen, meer bepaald in verband met :
- de wettelijke principes en hiërarchie van preventiemaatregelen;
- het belang van risicoanalyse voor aanvang van werken;
- de mogelijke preventieve maatregelen bij risico's op de bouwplaats;
- het veiligstellen van de werkplek en desgevallend de installatie;
- de gebods-, verbods- en waarschuwingsborden;
- de aangepaste persoonlijke beschermingsmiddelen voor het uitvoeren van een taak;
- het veilig werken met hefwerktuigen, aanslagmaterieel, vaste en draagbare machines, alsook met handgereedschap;
- de noodzakelijke preventiemaatregelen bij het uitvoeren van werkzaamheden op hoogte;
- de pictogrammen van producten met gevaarlijke eigenschappen;
- de risico's en de preventiemaatregelen bij het werken met producten met gevaarlijke eigenschappen;
- de preventiemaatregelen met betrekking tot risico's van elektrische werfinstallaties;
- de juiste handelswijze in geval van een brand op de bouwplaats;
- de noodprocedures op de bouwplaats;
- het belang van gedrag, orde en netheid op het veilig werken op de bouwplaats.
Wanneer deze voorwaarden zijn geattesteerd door de erkende opleider die de opleiding heeft verstrekt of door het overkoepelend orgaan of door een preventie-instituut in het Europese Unie-land waar de werknemer gewoonlijk werkzaam is, en daarvan een bewijs is voorgelegd, wordt deze opleiding gelijkgesteld met een door deze overeenkomst georganiseerde opleiding.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-be96b5989740ebfad73651cb (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 3. Wanneer de in een ander land van de Europese Unie gevolgde basisveiligheidsopleiding niet voldoet aan de door § 2 van dit artikel bepaalde voorwaarden of wanneer het bewijs daarvan niet is voorgelegd of wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen, moet een basisveiligheidsopleiding die voldoet aan de voorwaarden van deze overeenkomst door de werknemer worden gevolgd binnen de maand die volgt op het begin van de tewerkstelling op een bouwplaats. Naargelang het geval wordt deze basisveiligheidsopleiding verstrekt volgens de regels van artikel 4 (bouwplaatsen waar een veiligheidscoördinator verplicht is) of artikel 5 (andere bouwplaatsen waarvoor een veiligheidscoördinator niet verplicht is) van deze overeenkomst.
HOOFDSTUK III. - Specifieke bepalingen voor sectorintreders
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c7980e7aac062f34d613907a (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 8. Vanaf de bij artikel 13 vastgestelde datum zullen de sectorintreders de basisveiligheidsopleiding moeten hebben gevolgd binnen de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de tewerkstelling op de bouwplaats plaats grijpt in de maanden juli of augustus, moet de basisveiligheidsopleiding ten laatste op 30 september gevolgd zijn.
Deze bepaling doet geen afbreuk aan de regels die staan bij artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124) die integraal van toepassing blijven.
HOOFDSTUK IV. - Basisveiligheidsopleiding beter aangepast aan de sector
```

### pc124-basic-safety-cao-binding-2023-02-17 p-e9ec1e765e8492caca75ca2b (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2023200455
Publicatie van 24 april 2023
2023200455
```

### pc124-basic-safety-cao-binding-2023-02-17 p-16f45454e1bbba0147a397d8 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 FEBRUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2023-02-17 p-073fd42fb36d3093f47ed18f (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-a43633d23f1dcaf078e8eba9 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 11. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is gemachtigd alle aanvullende maatregelen te nemen die niet in deze overeenkomst zijn vastgesteld, of deze nader te omschrijven.
In het bijzonder is het aan dit comité om aan te geven hoe de voltooiing van deze basisveiligheidsopleiding zal moeten worden aangetoond.
HOOFDSTUK V. - Overgangs- en slotbepalingen
```

### pc124-basic-safety-cao-binding-2023-02-17 p-7ef5f5aecb9df77b3b37590c (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 12. Deze overeenkomst wordt gesloten voor onbepaalde duur met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten. Zij treedt in werking op 1 april 2022.
Ze kan worden opgezegd door één der partijen met inachtneming van een opzeggingstermijn van 6 maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-cafe608f19836975f51d89ce (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 13. Om alle personen op wie de bepalingen van deze overeenkomst van toepassing zijn de gelegenheid te geven aan deze nieuwe verplichting te voldoen, geldt een overgangsperiode van 6 maanden vanaf de inwerkingtreding van deze overeenkomst.
Indien het om objectieve en/of praktische organisatorische redenen voor de betrokkenen niet mogelijk is uiterlijk binnen de 6 maanden zoals bedoeld in vorig lid aan de overeenkomst te voldoen, kan deze termijn in overleg met de syndicale afvaardiging met maximaal 6 maanden worden verlengd. Voor bedrijven die niet over een syndicale afvaardiging beschikken, kan deze termijn mits melding aan Constructiv met maximaal 6 maanden worden verlengd. Dit uitstel mag in geen geval langer duren dan tot 31 maart 2023.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-08546f96345aea0ace976af8 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 februari 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 mei 2022
Basisveiligheidsopleidingen (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174204/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e3e7cc14ac054ace4ce94e7 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de bouwsector (PC 124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e5edb304551f208e3752f96 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 2. § 1. Deze overeenkomst heeft tot doel de bijzondere regelgevingsbepalingen vast te stellen betreffende de basisveiligheidsopleidingen voor de arbeiders bedoeld bij artikel 1 van deze overeenkomst.
```

### pc124-cao-2022-05-12-basic-safety p-23ba29215566651968521fb0 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
of door het overkoepelend orgaan of door een par l'organisme coupole ou par un Institut de
preventie-instituut in het EU-land waar de prévention du pays de l'Union européenne dans
werknemer gewoonlijk werkzaam is, en daarvan lequel le travailleur est habituellement occupé et
een bewijs is voorgelegd, wordt deze opleiding que la preuve en est apportée, cette formation est
gelijkgesteld met een door deze overeenkomst assimilée aux formations organisées par cette
georganiseerde opleiding. convention.
```

### pc124-cao-2022-05-12-basic-safety p-b14f8248f188cd10de314836 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 3. Wanneer de in een ander land van de EU § 3. Lorsque la formation à la sécurité de base
gevolgde basisveiligheidsopleiding niet voldoet aan suivie dans un autre pays de l'Union européenne ne
de door § 2 van dit artikel bepaalde voorwaarden of répond pas aux conditions définies au § 2 de cet
wanneer het bewijs daarvan niet is voorgelegd of article ou que la preuve n'en a pas été apportée ou
wanneer een van de door artikel 6 van deze qu'une des dispenses prévues par l'article 6 de
overeenkomst voorziene gelijkstellingen niet kan cette convention ne peut être invoquée, une
worden ingeroepen, moet een basisveiligheids- formation à la sécurité de base répondant aux
opleiding die voldoet aan de voorwaarden van deze conditions prévues dans cette convention doit être
overeenkomst door de werknemer worden gevolgd suivie par le travailleur dans le mois suivant le début
binnen de maand die volgt op het begin van de de l'occupation sur un chantier. Selon le cas, cette
tewerkstelling op een bouwplaats. Naargelang het formation à la sécurité de base sera dispensée
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 4
geval wordt deze basisveiligheidsopleiding verstrekt conformément aux règles fixées à l'article 4
volgens de regels van artikel 4 (bouwplaatsen waar (chantier où un coordinateur de sécurité est
een veiligheidscoördinator verplicht is) of artikel 5 obligatoire) ou à l'article 5 (autres chantiers pour
(andere bouwplaatsen waarvoor een lesquels un coordinateur de sécurité n'est pas
veiligheidscoördinator niet verplicht is) van deze obligatoire) de cette convention.
overeenkomst.
Hoofdstuk 3 - Specifieke bepalingen voor Chapitre 3 - Dispositions spécifiques pour
sectorintreders les entrants dans le secteur
```

### pc124-cao-2022-05-12-basic-safety p-069cab15d631b3b09edfecee (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Artikel 8. Vanaf de bij artikel 13 vastgestelde Article 8. A partir de la date fixée à l'article 13, les
datum zullen de sectorintreders de entrants dans le secteur devront avoir suivi la
basisveiligheidsopleiding moeten hebben gevolgd formation à la sécurité de base dans le mois
binnen de maand die volgt op het begin van hun suivant le début de leur occupation sur un chantier.
tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de Par dérogation à l'alinéa précédent, lorsque le
tewerkstelling op de bouwplaats plaats grijpt in de début de l'occupation sur chantier a lieu pendant
maanden juli of augustus, moet de les mois de juillet ou août, la formation à la sécurité
basisveiligheidsopleiding ten laatste op 30 de base doit avoir été suivie pour le 30 septembre
september gevolgd zijn. au plus tard.
Deze bepaling doet geen afbreuk aan de regels die Cette disposition ne porte pas préjudice aux règles
staan bij artikel 3 van de collectieve prévues par l'article 3 de la convention collective
arbeidsovereenkomst van 4 december 2014 tot de travail du 4 décembre 2014 fixant les conditions
vaststelling van de voorwaarden en modaliteiten et les modalités du travail intérimaire dans la
van uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement 125614/CO/124)
125614/CO/124) die integraal van toepassing qui restent intégralement d'application.
blijven.
Hoofdstuk 4 - Basisveiligheidsopleiding Chapitre 4 - Formation à la sécurité de
beter aangepast aan de sector base mieux adaptée au secteur
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c97fa6069e0c752861bd8cb8 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 5. Voor de overige bouwplaatsen ontwikkelt Constructiv een opleidingsprogramma voor de in artikel 1 bedoelde bedrijven om een bevoegde interne persoon in staat te stellen een basisveiligheidsopleiding te geven die voldoet aan de voorwaarden gesteld bij artikelen 3 en/of 9 van deze overeenkomst.
Om de kwaliteit van deze interne basisveiligheidsopleiding te vrijwaren is de interne preventieadviseur, daar waar mogelijk en van toepassing, één van de mogelijke bevoegde personen om deze opleiding te geven. In elk geval zal de kwaliteit van de basisveiligheidsopleiding door Constructiv worden gevrijwaard.
Deze interne basisveiligheidsopleiding, die wordt verzorgd door een bevoegde interne persoon, met behulp van het opleidingsprogramma zoals bedoeld in het eerste lid, moet een totale duur van ten minste 8 uur hebben.
Een onderneming bedoeld bij artikel 1 die deze basisveiligheidsopleidingen niet intern wil of kan organiseren, richt zich tot een opleidingscentrum erkend door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv.
Afdeling 4. - Vrijstellingen - gelijkstellingen en assimilaties
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e93b822744bb31839a0ecbea (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 3. Artikel 4 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervolledigd :
"Conform artikel 50quater van het koninklijk besluit van 25 januari 2001, moeten de door vorige lid geviseerde opleidingscentra een kwaliteitsborgingssysteem toepassen.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c3964d893c86fb56cd8f344a (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :
O "ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f9a7648cdb89092beb297a46 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c08b3b04c5ff1bf98a1fe0d0 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 5. § 1. Tweede lid van artikel 8 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervangen :
"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.".
```

### pc124-safety-cao-binding-2026-09-03 p-01bdb63b39dc6afd25f4a582 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Deze overeenkomst is gesloten overeenkomstig de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, die de kaderrichtlijn 89/391/EEG van de Raad van 12 juni 1989 betreffende de tenuitvoerlegging van maatregelen ter bevordering van de verbetering van de veiligheid en de gezondheid van de werknemers op het werk, in Belgisch recht omzet.
```

### pc124-safety-cao-binding-2026-09-03 p-fce8c08416647bd6887a55cc (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 3. Een nieuw hoofdstuk IVbis met de titel "Verplichte opfrissing van de (basis)veiligheidsopleiding" wordt toegevoegd aan de bovengenoemde collectieve arbeidsovereenkomst van 12 mei 2022.
```

### pc124-safety-cao-binding-2026-09-03 p-2b788659ecdcd1bef4cfc351 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 4. In dit nieuwe hoofdstuk IVbis worden de artikelen 11/1, 11/2 en 11/3 toegevoegd, die als volgt luiden :
"Art. 11/1. § 1. Vanaf 1 april 2026 zijn de arbeiders bedoeld in artikel 1 van deze collectieve overeenkomst verplicht om, naar analogie met de verplichte hernieuwing van VCA-diploma's, een opfrissing van de (basis)veiligheidsopleiding te volgen.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6ee794f8fcc2a2ba34ab52df (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Eerste lid van artikel 8 vervalt op 15 april 2023.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-d9eacadf-df53-4e65-b61e-03662c16d2c8, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-barema-b-2026-02-01 p-41f9bc2b728af4408dbd4550 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
1,0000 7,1500 0,0619* 0,1000* 0,1579
2,0000 14,3000 0,1238* 0,2000* 0,3158
3,0000 14,3000 0,1857* 0,3000* 0,4737
4,0000 14,3000 0,2476* 0,4000* 0,6316
5,0000 14,3000 0,3095* 0,5000* 0,7895
6,0000 14,3000 0,3714* 0,6000* 0,9474
7,0000 14,9000 0,4333* 0,7000* 1,1053
8,0000 15,5000 0,4952* 0,8000* 1,2632
```

### pc124-barema-b-2026-02-01 p-79957891e2a623ed46d076e8 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
9,0000 16,1500 0,5571* 0,9000* 1,4211
10,0000 16,8000 0,6190 1,0000 1,5790
11,0000 17,3500 0,6809 1,1000 1,7369
12,0000 17,9000 0,7428 1,2000 1,8948
13,0000 18,4500 0,8047 1,3000 2,0527
14,0000 19,0000 0,8666 1,4000 2,2106
15,0000 19,5000 0,9285 1,5000 2,3685
16,0000 20,0000 0,9904 1,6000 2,5264
17,0000 21,1000 1,0523 1,7000 2,6843
18,0000 22,2000 1,1142 1,8000 2,8422
19,0000 22,7500 1,1761 1,9000 3,0001
20,0000 23,3000 1,2380 2,0000 3,1580
21,0000 23,8000 1,2999 2,1000 3,3159
22,0000 24,3000 1,3618 2,2000 3,4738
23,0000 24,9000 1,4237 2,3000 3,6317
24,0000 25,5000 1,4856 2,4000 3,7896
25,0000 26,0000 1,5475 2,5000 3,9475
26,0000 26,5000 1,6094 2,6000 4,1054
27,0000 27,0000 1,6713 2,7000 4,2633
28,0000 27,5000 1,7332 2,8000 4,4212
```

### pc124-barema-b-2026-02-01 p-82bf36008540b385a5f796e3 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
29,0000 28,0000 1,7951 2,9000 4,5791
30,0000 28,5000 1,8570 3,0000 4,7370
31,0000 29,0000 1,9189 3,1000 4,8949
32,0000 29,5000 1,9808 3,2000 5,0528
33,0000 30,2500 2,0427 3,3000 5,2107
34,0000 31,0000 2,1046 3,4000 5,3686
35,0000 32,0000 2,1665 3,5000 5,5265
36,0000 33,0000 2,2284 3,6000 5,6844
37,0000 33,0000 2,2903 3,7000 5,8423
38,0000 33,0000 2,3522 3,8000 6,0002
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
```

### pc124-barema-b-2026-02-01 p-9bcba660b8f3d47691ad240b (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
39,0000 33,5000 2,4141 3,9000 6,1581
40,0000 34,0000 2,4760 4,0000 6,3160
41,0000 34,5000 2,5379 4,1000 6,4739
42,0000 35,0000 2,5998 4,2000 6,6318
43,0000 36,0000 2,6617 4,3000 6,7897
44,0000 37,0000 2,7236 4,4000 6,9476
45,0000 37,7500 2,7855 4,5000 7,1055
46,0000 38,5000 2,8474 4,6000 7,2634
47,0000 39,0000 2,9093 4,7000 7,4213
48,0000 39,5000 2,9712 4,8000 7,5792
49,0000 40,0000 3,0331 4,9000 7,7371
50,0000 40,5000 3,0950 5,0000 7,8950
51,0000 41,0000 3,1569 5,1000 8,0529
52,0000 41,5000 3,2188 5,2000 8,2108
53,0000 42,0000 3,2807 5,3000 8,3687
54,0000 42,5000 3,3426 5,4000 8,5266
55,0000 43,0000 3,4045 5,5000 8,6845
56,0000 43,5000 3,4664 5,6000 8,8424
```

### pc124-barema-b-2026-02-01 p-a9b4e5aecc6b478bdba86f78 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
57,0000 44,5000 3,5283 5,7000 9,0003
58,0000 45,5000 3,5902 5,8000 9,1582
59,0000 45,5000 3,6521 5,9000 9,3161
60,0000 45,5000 4,0560 6,3600 9,4740
61,0000 46,7500 4,1236 6,4660 9,6319
62,0000 48,0000 4,1912 6,5720 9,7898
63,0000 48,0000 4,2588 6,6780 9,9477
64,0000 48,0000 4,3264 6,7840 10,1056
65,0000 48,0000 4,3940 6,8900 10,2635
66,0000 48,0000 4,4616 6,9960 10,4214
67,0000 48,0000 4,5292 7,1020 10,5793
68,0000 48,0000 4,5968 7,2080 10,7372
69,0000 49,5000 4,6644 7,3140 10,8951
70,0000 51,0000 4,7320 7,4200 11,0530
71,0000 51,0000 4,7996 7,5260 11,2109
72,0000 51,0000 4,8672 7,6320 11,3688
73,0000 52,0000 4,9348 7,7380 11,5267
74,0000 53,0000 5,0024 7,8440 11,6846
75,0000 53,0000 5,0700 7,9500 11,8425
76,0000 53,0000 5,1376 8,0560 12,0004
```

### pc124-barema-b-2026-02-01 p-48f594680d0669478015a577 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
77,0000 54,5000 5,2052 8,1620 12,1583
78,0000 56,0000 5,4600 8,4630 12,3162
79,0000 56,0000 5,5300 8,5715 12,4741
80,0000 56,0000 5,6000 8,6800 12,6320
81,0000 57,5000 5,6700 8,7885 12,7899
82,0000 59,0000 5,7400 8,8970 12,9478
83,0000 59,0000 5,8100 9,0055 13,1057
84,0000 59,0000 5,8800 9,1140 13,2636
```

### pc124-barema-b-2026-02-01 p-ba363d14391a0769709a6175 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
85,0000 59,0000 5,9500 9,2225 13,4215
86,0000 59,0000 6,0200 9,3310 13,5794
87,0000 60,0000 6,0900 9,4395 13,7373
88,0000 61,0000 6,1600 9,5480 13,8952
89,0000 61,0000 6,2300 9,6565 14,0531
90,0000 61,0000 6,3000 9,7650 14,2110
91,0000 61,0000 6,3700 9,8735 14,3689
92,0000 61,0000 6,4400 9,9820 14,5268
93,0000 62,0000 6,5100 10,0905 14,6847
94,0000 63,0000 6,5800 10,1990 14,8426
95,0000 63,0000 6,6500 10,3075 15,0005
96,0000 63,0000 6,7200 10,4160 15,1584
97,0000 64,0000 6,7900 10,5245 15,3163
98,0000 65,0000 6,8600 10,6330 15,4742
99,0000 65,0000 6,9300 10,7415 15,6321
100,0000 65,0000 7,0000 10,8500 15,7900
101,0000 65,0000 7,0700 10,9585 15,9479
102,0000 65,0000 7,1400 11,0670 16,1058
103,0000 66,0000 7,2100 11,1755 16,2637
104,0000 67,0000 7,5296 11,5440 16,4216
```

### pc124-barema-b-2026-02-01 p-f3e75c22e84083708091b13a (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
105,0000 68,0000 7,6020 11,6550 16,5795
106,0000 69,0000 7,6744 11,7660 16,7374
107,0000 69,0000 7,7468 11,8770 16,8953
108,0000 69,0000 7,8192 11,9880 17,0532
109,0000 69,0000 7,8916 12,0990 17,2111
110,0000 69,0000 7,9640 12,2100 17,3690
111,0000 69,0000 8,0364 12,3210 17,5269
112,0000 69,0000 8,1088 12,4320 17,6848
113,0000 71,0000 8,1812 12,5430 17,8427
114,0000 73,0000 8,2536 12,6540 18,0006
115,0000 73,0000 8,3260 12,7650 18,1585
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-954638b85775d01466dce50e (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
116,0000 73,0000 8,3984 12,8760 18,3164
117,0000 73,0000 8,4708 12,9870 18,4743
118,0000 73,0000 8,5432 13,0980 18,6322
119,0000 73,0000 8,6156 13,2090 18,7901
120,0000 73,0000 8,6880 13,3200 18,9480
121,0000 74,5000 8,7604 13,4310 19,1059
122,0000 76,0000 8,8328 13,5420 19,2638
123,0000 76,0000 8,9052 13,6530 19,4217
124,0000 76,0000 8,9776 13,7640 19,5796
125,0000 76,0000 9,0500 13,8750 19,7375
126,0000 76,0000 9,1224 13,9860 19,8954
127,0000 76,0000 9,1948 14,0970 20,0533
128,0000 76,0000 9,2672 14,2080 20,2112
129,0000 77,5000 9,3396 14,3190 20,3691
130,0000 79,0000 10,0490 15,1060 20,5270
131,0000 80,5000 10,1263 15,2222 20,6849
132,0000 82,0000 10,2036 15,3384 20,8428
```

### pc124-barema-b-2026-02-01 p-591cf406484acf078e008459 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
133,0000 82,0000 10,2809 15,4546 21,0007
134,0000 82,0000 10,3582 15,5708 21,1586
135,0000 82,0000 10,4355 15,6870 21,3165
136,0000 82,0000 10,5128 15,8032 21,4744
137,0000 82,0000 10,5901 15,9194 21,6323
138,0000 82,0000 10,6674 16,0356 21,7902
139,0000 83,5000 10,7447 16,1518 21,9481
140,0000 85,0000 10,8220 16,2680 22,1060
141,0000 85,0000 10,8993 16,3842 22,2639
142,0000 85,0000 10,9766 16,5004 22,4218
143,0000 85,0000 11,0539 16,6166 22,5797
144,0000 85,0000 11,1312 16,7328 22,7376
145,0000 85,0000 11,2085 16,8490 22,8955
146,0000 85,0000 11,2858 16,9652 23,0534
147,0000 86,5000 11,3631 17,0814 23,2113
148,0000 88,0000 11,4404 17,1976 23,3692
149,0000 88,0000 11,5177 17,3138 23,5271
150,0000 88,0000 11,5950 17,4300 23,6850
151,0000 88,0000 11,6723 17,5462 23,8429
152,0000 88,0000 11,7496 17,6624 24,0008
```

### pc124-barema-b-2026-02-01 p-673198e057bcd65bd5d3cbc9 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
153,0000 88,0000 11,8269 17,7786 24,1587
154,0000 88,0000 11,9042 17,8948 24,3166
155,0000 91,0000 11,9815 18,0110 24,4745
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
156,0000 94,0000 12,7608 18,8604 24,6324
157,0000 94,0000 12,8426 18,9813 24,7903
158,0000 94,0000 12,9244 19,1022 24,9482
159,0000 94,0000 13,0062 19,2231 25,1061
160,0000 94,0000 13,0880 19,3440 25,2640
```

### pc124-barema-b-2026-02-01 p-6c8d051bd67bc89e2621d178 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
161,0000 94,0000 13,1698 19,4649 25,4219
162,0000 94,0000 13,2516 19,5858 25,5798
163,0000 96,0000 13,3334 19,7067 25,7377
164,0000 98,0000 13,4152 19,8276 25,8956
165,0000 98,0000 13,4970 19,9485 26,0535
166,0000 98,0000 13,5788 20,0694 26,2114
167,0000 98,0000 13,6606 20,1903 26,3693
168,0000 98,0000 13,7424 20,3112 26,5272
169,0000 99,5000 13,8242 20,4321 26,6851
170,0000 101,0000 13,9060 20,5530 26,8430
171,0000 101,0000 13,9878 20,6739 27,0009
172,0000 101,0000 14,0696 20,7948 27,1588
173,0000 101,0000 14,1514 20,9157 27,3167
174,0000 101,0000 14,2332 21,0366 27,4746
175,0000 102,5000 14,3150 21,1575 27,6325
176,0000 104,0000 14,3968 21,2784 27,7904
177,0000 104,0000 14,4786 21,3993 27,9483
178,0000 104,0000 14,5604 21,5202 28,1062
179,0000 104,0000 14,6422 21,6411 28,2641
180,0000 104,0000 14,7240 21,7620 28,4220
```

### pc124-barema-b-2026-02-01 p-793f29a23ca0b6beb7460cdb (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
181,0000 104,0000 14,8058 21,8829 28,5799
182,0000 104,0000 14,8876 22,0038 28,7378
183,0000 105,5000 14,9694 22,1247 28,8957
184,0000 107,0000 15,0512 22,2456 29,0536
185,0000 107,0000 15,1330 22,3665 29,2115
186,0000 107,0000 15,2148 22,4874 29,3694
187,0000 107,0000 15,2966 22,6083 29,5273
188,0000 107,0000 15,3784 22,7292 29,6852
189,0000 107,0000 15,4602 22,8501 29,8431
190,0000 107,0000 15,5420 22,9710 30,0010
191,0000 108,5000 15,6238 23,0919 30,1589
192,0000 110,0000 15,7056 23,2128 30,3168
193,0000 110,0000 15,7874 23,3337 30,4747
194,0000 110,0000 15,8692 23,4546 30,6326
195,0000 110,0000 15,9510 23,5755 30,7905
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
```

### pc124-barema-b-2026-02-01 p-6574bb8cbbcff977c408477c (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
196,0000 110,0000 16,0328 23,6964 30,9484
197,0000 110,0000 16,1146 23,8173 31,1063
198,0000 110,0000 16,1964 23,9382 31,2642
199,0000 111,5000 16,2782 24,0591 31,4221
200,0000 113,0000 16,3600 24,1800 31,5800
201,0000 113,0000 16,4418 24,3009 31,7379
202,0000 113,0000 16,5236 24,4218 31,8958
203,0000 113,0000 16,6054 24,5427 32,0537
204,0000 113,0000 16,6872 24,6636 32,2116
205,0000 113,0000 16,7690 24,7845 32,3695
206,0000 113,0000 16,8508 24,9054 32,5274
207,0000 114,5000 16,9326 25,0263 32,6853
208,0000 116,0000 17,5552 25,7088 32,8432
```

### pc124-barema-b-2026-02-01 p-6edce93f855e1fdfea07fdec (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
209,0000 117,5000 17,6396 25,8324 33,0011
210,0000 119,0000 17,7240 25,9560 33,1590
211,0000 119,0000 17,8084 26,0796 33,3169
212,0000 119,0000 17,8928 26,2032 33,4748
213,0000 119,0000 17,9772 26,3268 33,6327
214,0000 119,0000 18,0616 26,4504 33,7906
215,0000 119,0000 18,1460 26,5740 33,9485
216,0000 119,0000 18,2304 26,6976 34,1064
217,0000 121,0000 18,3148 26,8212 34,2643
218,0000 123,0000 18,3992 26,9448 34,4222
219,0000 123,0000 18,4836 27,0684 34,5801
220,0000 123,0000 18,5680 27,1920 34,7380
221,0000 123,0000 18,6524 27,3156 34,8959
222,0000 123,0000 18,7368 27,4392 35,0538
223,0000 124,5000 18,8212 27,5628 35,2117
224,0000 126,0000 18,9056 27,6864 35,3696
225,0000 126,0000 18,9900 27,8100 35,5275
226,0000 126,0000 19,0744 27,9336 35,6854
227,0000 126,0000 19,1588 28,0572 35,8433
228,0000 126,0000 19,2432 28,1808 36,0012
```

### pc124-barema-b-2026-02-01 p-a97418fae241b67ae94f16ab (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
229,0000 126,0000 19,3276 28,3044 36,1591
230,0000 126,0000 19,4120 28,4280 36,3170
231,0000 127,5000 19,4964 28,5516 36,4749
232,0000 129,0000 19,5808 28,6752 36,6328
233,0000 129,0000 19,6652 28,7988 36,7907
234,0000 129,0000 19,7496 28,9224 36,9486
235,0000 129,0000 19,8340 29,0460 37,1065
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
236,0000 129,0000 19,9184 29,1696 37,2644
```

### pc124-barema-b-2026-02-01 p-6c80dcf120b61694b61a7f09 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
237,0000 129,0000 20,0028 29,2932 37,4223
238,0000 129,0000 20,0872 29,4168 37,5802
239,0000 130,5000 20,1716 29,5404 37,7381
240,0000 132,0000 20,2560 29,6640 37,8960
241,0000 132,0000 20,3404 29,7876 38,0539
242,0000 132,0000 20,4248 29,9112 38,2118
243,0000 132,0000 20,5092 30,0348 38,3697
244,0000 132,0000 20,5936 30,1584 38,5276
245,0000 133,5000 20,6780 30,2820 38,6855
246,0000 135,0000 20,7624 30,4056 38,8434
247,0000 135,0000 20,8468 30,5292 39,0013
248,0000 135,0000 20,9312 30,6528 39,1592
249,0000 135,0000 21,0156 30,7764 39,3171
250,0000 135,0000 21,1000 30,9000 39,4750
251,0000 135,0000 21,1844 31,0236 39,6329
252,0000 135,0000 21,2688 31,1472 39,7908
253,0000 136,5000 21,3532 31,2708 39,9487
254,0000 138,0000 21,4376 31,3944 40,1066
255,0000 138,0000 21,5220 31,5180 40,2645
256,0000 138,0000 21,6064 31,6416 40,4224
```

### pc124-barema-b-2026-02-01 p-bf08a80364551377f3d64ce0 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
257,0000 138,0000 21,6908 31,7652 40,5803
258,0000 138,0000 21,7752 31,8888 40,7382
259,0000 139,5000 21,8596 32,0124 40,8961
260,0000 141,0000 22,5680 32,7860 41,0540
261,0000 143,0000 22,6548 32,9121 41,2119
262,0000 145,0000 22,7416 33,0382 41,3698
263,0000 145,0000 22,8284 33,1643 41,5277
264,0000 145,0000 22,9152 33,2904 41,6856
265,0000 145,0000 23,0020 33,4165 41,8435
266,0000 145,0000 23,0888 33,5426 42,0014
267,0000 145,0000 23,1756 33,6687 42,1593
268,0000 145,0000 23,2624 33,7948 42,3172
269,0000 146,5000 23,3492 33,9209 42,4751
270,0000 148,0000 23,4360 34,0470 42,6330
271,0000 148,0000 23,5228 34,1731 42,7909
272,0000 148,0000 23,6096 34,2992 42,9488
273,0000 148,0000 23,6964 34,4253 43,1067
274,0000 148,0000 23,7832 34,5514 43,2646
275,0000 149,5000 23,8700 34,6775 43,4225
CONSTRUCTION/BOUW - PC/CP 124
```

### pc124-barema-b-2026-02-01 p-97c45b44e5d9cad22459afb5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
276,0000 151,0000 23,9568 34,8036 43,5804
277,0000 151,0000 24,0436 34,9297 43,7383
278,0000 151,0000 24,1304 35,0558 43,8962
279,0000 151,0000 24,2172 35,1819 44,0541
280,0000 151,0000 24,3040 35,3080 44,2120
281,0000 151,0000 24,3908 35,4341 44,3699
282,0000 151,0000 24,4776 35,5602 44,5278
283,0000 152,5000 24,5644 35,6863 44,6857
284,0000 154,0000 24,6512 35,8124 44,8436
```

### pc124-barema-b-2026-02-01 p-ec913d022a68deec6a3f4a41 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
285,0000 154,0000 24,7380 35,9385 45,0015
286,0000 154,0000 24,8248 36,0646 45,1594
287,0000 154,0000 24,9116 36,1907 45,3173
288,0000 154,0000 24,9984 36,3168 45,4752
289,0000 154,0000 25,0852 36,4429 45,6331
290,0000 154,0000 25,1720 36,5690 45,7910
291,0000 154,0000 25,2588 36,6951 45,9489
292,0000 154,0000 25,3456 36,8212 46,1068
293,0000 154,0000 25,4324 36,9473 46,2647
294,0000 154,0000 25,5192 37,0734 46,4226
295,0000 154,0000 25,6060 37,1995 46,5805
296,0000 154,0000 25,6928 37,3256 46,7384
297,0000 154,0000 25,7796 37,4517 46,8963
298,0000 154,0000 25,8664 37,5778 47,0542
299,0000 154,0000 25,9532 37,7039 47,2121
300,0000 154,0000 26,0400 37,8300 47,3700
301,0000 154,0000 26,1268 37,9561 47,5279
302,0000 154,0000 26,2136 38,0822 47,6858
303,0000 154,0000 26,3004 38,2083 47,8437
304,0000 154,0000 26,3872 38,3344 48,0016
```

### pc124-barema-b-2026-02-01 p-b021eeb544e287aacd4e1067 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
305,0000 154,0000 26,4740 38,4605 48,1595
306,0000 154,0000 26,5608 38,5866 48,3174
307,0000 154,0000 26,6476 38,7127 48,4753
308,0000 154,0000 26,7344 38,8388 48,6332
309,0000 154,0000 26,8212 38,9649 48,7911
310,0000 154,0000 26,9080 39,0910 48,9490
311,0000 154,0000 26,9948 39,2171 49,1069
312,0000 154,0000 27,0816 39,3432 49,2648
313,0000 154,0000 27,1684 39,4693 49,4227
314,0000 154,0000 27,2552 39,5954 49,5806
315,0000 154,0000 27,3420 39,7215 49,7385
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-8916542a499a0ed487181ae2 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
316,0000 154,0000 27,4288 39,8476 49,8964
317,0000 154,0000 27,5156 39,9737 50,0543
318,0000 154,0000 27,6024 40,0998 50,2122
319,0000 154,0000 27,6892 40,2259 50,3701
320,0000 154,0000 27,7760 40,3520 50,5280
321,0000 154,0000 27,8628 40,4781 50,6859
322,0000 154,0000 27,9496 40,6042 50,8438
323,0000 154,0000 28,0364 40,7303 51,0017
324,0000 154,0000 28,1232 40,8564 51,1596
325,0000 154,0000 28,2100 40,9825 51,3175
326,0000 154,0000 28,2968 41,1086 51,4754
327,0000 154,0000 28,3836 41,2347 51,6333
328,0000 154,0000 28,4704 41,3608 51,7912
329,0000 154,0000 28,5572 41,4869 51,9491
330,0000 154,0000 28,6440 41,6130 52,1070
331,0000 154,0000 28,7308 41,7391 52,2649
332,0000 154,0000 28,8176 41,8652 52,4228
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-b89727b6d49ff2e7e3191202 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van een terugbetaling van de reiskosten en de mobiliteitsvergoeding.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder "opstapplaat"s wordt verstaan : de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### nar-cao-108-temporary-work-coordinated p-9b42a833cb8b312d7942f7e3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 1. Tijdelijke arbeid in de zin van deze overeenkomst is de activiteit die op grond van een arbeidsovereen-
komst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te be-
antwoorden aan een tijdelijke vermeerdering van werk of te zorgen voor de uitvoering van een uitzonder-
lijk werk.
```

### nar-cao-108-temporary-work-coordinated p-681903adfa6167632bf3be74 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 2. Onder vervanging van een vaste werknemer wordt verstaan:
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is ge-
schorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandig-
heden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd:
- door ontslag met een opzeggingstermijn;
- door ontslag om dringende reden;
3° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan
door ontslag met een opzeggingstermijn of door ontslag om dringende reden.
cao 108/2. 24.07.2018
Afdeling II - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-91949b388b8d01fc6568e914 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
§ 3. Verder kan de Commissie van goede diensten, ingesteld door de op 8 juli 1993 in het Paritair comité voor
de uitzendarbeid gesloten collectieve arbeidsovereenkomst tot oprichting en organisatie van een Commis-
sie van goede diensten voor de uitzendkrachten, aan het uitzendbureau aanvullende informatie vragen
binnen de grenzen van haar bevoegdheden zoals deze zijn vastgesteld door de genoemde collectieve ar-
beidsovereenkomst. Die informatie zal worden bezorgd binnen een maand na ontvangst van het verzoek,
met het oog op het onderzoek naar de naleving van deze overeenkomst.
HOOFDSTUK V - INSTROOM
Afdeling I - Definitie van "instroom"
```

### nar-cao-108-temporary-work-coordinated p-964cc172b2276c6afe8b0083 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### nar-cao-108-temporary-work-coordinated p-f96d0b70f3bd9acd107471b3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987 p-808c90888fb96b2b1e5b75f3 (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### temporary-work-act-1987 p-c29996c6903bb427b9276670 (cited by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### temporary-work-act-1987 p-bb07aad8446456c000b6324d (context by lk-d9eacadf-df53-4e65-b61e-03662c16d2c8)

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

### pc124-barema-b-2026-02-01 p-d73a53c72605d38cbb7a640e (cited by lk-e50847e7-af5c-4a78-a322-36c3079f3d7c)

```text
333,0000 154,0000 28,9044 41,9913 52,5807
334,0000 154,0000 28,9912 42,1174 52,7386
335,0000 154,0000 29,0780 42,2435 52,8965
336,0000 154,0000 29,1648 42,3696 53,0544
337,0000 154,0000 29,2516 42,4957 53,2123
338,0000 154,0000 29,3384 42,6218 53,3702
339,0000 154,0000 29,4252 42,7479 53,5281
340,0000 154,0000 29,5120 42,8740 53,6860
341,0000 154,0000 29,5988 43,0001 53,8439
342,0000 154,0000 29,6856 43,1262 54,0018
343,0000 154,0000 29,7724 43,2523 54,1597
344,0000 154,0000 29,8592 43,3784 54,3176
345,0000 154,0000 29,9460 43,5045 54,4755
346,0000 154,0000 30,0328 43,6306 54,6334
347,0000 154,0000 30,1196 43,7567 54,7913
348,0000 154,0000 30,2064 43,8828 54,9492
349,0000 154,0000 30,2932 44,0089 55,1071
350,00 154,0000 30,3800 44,1350 55,2650
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-61292c06fad2226bc6f4697f (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Artikel 1. In artikel 71 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, gewijzigd bij de koninklijk besluiten van 3 mei 1999, 6 februari 2003, 5 maart 2006, 31 mei 2009, 1 juli 2014 en 12 juli 2016, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.";
2° in het derde lid, dat het vierde lid wordt, wordt tussen de woorden "vermelde" en "verplichtingen" het woord "toepasselijke" ingevoegd;
3° het vijfde lid wordt opgeheven;
4° in het zesde lid worden de woorden "derde en vierde" telkens vervangen door de woorden "vierde en vijfde".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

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

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-4e098df50599688f92a6bead (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Tekst
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-812fe9f7a409deebd81e398c (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Artikel 1. In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:
1° artikel 83, gewijzigd bij het ministerieel besluit van 4 januari 2005;
2° artikel 84, gewijzigd bij de ministeriële besluiten van 6 februari 2003 en van 4 januari 2005;
3° artikel 85, gewijzigd bij het ministerieel besluit van 4 januari 2005;
4° artikel 86;
5° artikel 86bis, ingevoegd bij het ministerieel besluit van 3 mei 1999 en gewijzigd bij het ministerieel besluit van 12 juli 2016.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0e36fd19f5dd32cc86834555 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2025.
In afwijking van het eerste lid, blijven de artikelen 83 tot 86bis van voormeld ministerieel besluit van 26 november 1991, zoals van toepassing voor de inwerkingtreding van onderhavig besluit, van toepassing indien, in toepassing van de artikelen 6 of 7, § § 2 of 3, van het koninklijk besluit van 9 juli 2024 tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen, artikel 137 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing voor de inwerkingtreding van voormeld koninklijk besluit 9 juli 2024, van toepassing blijft.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0d48b25fa138422896be386c (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Handtekening
Brussel, 9 juli 2024.
De Minister van Werk,
P-Y. DERMAGNE
```

### rva-infoblad-e29-construction-bad-weather p-2ffb5255801e443eb5c5b9d8 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Onjuiste mededeling
Als u zich vergist hebt en onterecht een mededeling van de eerste effectieve werkloosheidsdag hebt verstuurd, dan moet u de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren.
Stelt u de werknemers later in de maand effectief tijdelijk werkloos, dan moet u een nieuwe mededeling van de eerste effectieve werkloosheidsdag aan de RVA versturen.
```

### rva-infoblad-e29-construction-bad-weather p-abafb40a2209717c34271210 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Controlekaart tijdelijke werkloosheid
Principe
Sinds 01.01.2025 zijn werknemers verplicht de controlekaart tijdelijke werkloosheid (eC3.2) elektronisch in te vullen.
Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren.
Ook wanneer er geen sprake is van tijdelijke werkloosheid, moeten de werknemers maandelijks de elektronische controlekaart eC3.2 invullen volgens de instructies in de legende.
Ze moeten onder andere, voor ze beginnen te werken, aangeven welke arbeidsprestaties ze leveren voor zichzelf of voor een derde. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven.
Op het einde van de maand moeten de werknemers de controlekaart eC3.2 indienen bij hun uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV) en de verzending ervan bevestigen.
Lees voor meer informatie over de elektronische controlekaart tijdelijke werkloosheid eC3.2 het infoblad T71 ('De elektronische controlekaart eC3.2').
```

### rva-infoblad-e29-construction-bad-weather p-4fdcdf90640109a55df1fce4 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
ASR 2 (aangifte vaststellen recht tijdelijke werkloosheid)
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (cited by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context by lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```


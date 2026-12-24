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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-17591583-30b3-45b8-9824-bdbf0c74d172

- inputSha256: `f4342be5946d09dc65d5ef31d6997f92b762b0391b674aaf2af5a7eea3509ca4`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (context), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e93b822744bb31839a0ecbea (context), pc124-basic-safety-cao-binding-2024-02-21/p-c3964d893c86fb56cd8f344a (cited), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (context), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17591583-30b3-45b8-9824-bdbf0c74d172","kind":"obligation","title":"Agency-work CAO of 4 December 2014, art. 3 (PC 124, binding): the user ensures an agency worker in a manual-worker function can show an attest of a safety training of at least 16 hours, unless the worker has an end-of-apprenticeship attest, 5 years' construction experience in the last 15 years (for the statutory basic safety training on temporary or mobile sites the presumption needs 5 in the last 10), or proof of an earlier construction safety training","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar"},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Belgisch Staatsblad\nInhoudstafel van 24 november 2015"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is\nvervuld:"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve\narbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het\nvolgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de\nbasisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven."},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e22","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e23","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"\"ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of\"."},{"id":"e24","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f9a7648cdb89092beb297a46","quote":"§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen."},{"id":"e25","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e26","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023"},{"id":"e27","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot\nhet realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een\nbasisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken."}],"actor":{"text":"User undertaking in the construction sector (PC 124) that uses an agency worker for work done by manual workers (arbeiders and arbeidsters).","evidenceIds":["e3","e4","e18","e19"]},"action":{"text":"The user sees to it that the agency worker in a manual-worker function can show an attest (veiligheidspas) of a safety training of at least 16 hours; the programme is set and the attest issued by Constructiv.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"The CAO applies to employers of the undertakings under joint committee 124 and the manual workers they employ (arbeiders and arbeidsters; art. 1).","evidenceIds":["e18","e19"]},{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months. Art. 3, which contains this duty, is one of the articles named there.","evidenceIds":["e20","e21","e22"]}],"exceptions":[{"text":"The attest is not required for agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship.","evidenceIds":["e6"]},{"text":"The attest is not required for agency workers with at least 5 years' experience in the construction sector in the last 15 years. This is an exemption from the attest of this agreement only. For work on a temporary or mobile site the royal decree of 25 January 2001 has required a basic safety training since 15 April 2023, and its presumption for experience covers only at least five years on such sites in the last ten years (art. 50bis, § 2), not five in fifteen. A collective agreement may exempt further workers only if they can show that they acquired the knowledge and skills in another way (art. 50quinquies). The sector rule for the manual workers of PC 124 employers follows this: the PC 124 agreement of 14 September 2023 (in force 15 April 2023, made generally binding by the royal decree of 21 February 2024) reduced its period to five years in the last ten, and requires workers who meet only the old five in fifteen to follow a basic safety training from 15 April 2023 (art. 4).","evidenceIds":["e7","e14","e15","e16","e17","e23","e24","e25","e26"]},{"text":"The attest is not required for agency workers who can prove an earlier construction safety training (\"veiligheidsopleiding bouw\").","evidenceIds":["e8"]},{"text":"Agency work in white-collar functions is not covered by this duty of the PC 124 agreement (art. 1). The statutory basic safety training of art. 50bis of the royal decree of 25 January 2001 applies to every worker who carries out work to realise the structure on a temporary or mobile site (lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e18","e27"]}],"timing":[{"text":"The CAO took effect on 1 October 2014 for an indefinite period and was made generally binding by the royal decree of 26 October 2015.","evidenceIds":["e10","e9"]}],"limitations":["Binding source: art. 3 of the CAO of 4 December 2014 (registered 125614/CO/124), annexed to the royal decree of 26 October 2015 (Gazette of 24 November 2015); the FAQ of 2 June 2026 (guidance) points to the same CAO. Whether later PC 124 agreements amended art. 3 was not checked. The royal decree makes the CAO generally binding from 24 November 2014 at the earliest: it reaches back at most one year before its publication (art. 32 of the Act of 5 December 1968).","The PC 124 agreement of 12 May 2022 on basic safety training treats a worker who meets the conditions of art. 3 of this agreement as trained (art. 6; lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de). The agreement of 14 September 2023 replaced only the separate experience rule of that art. 6 (now five years in the last ten) and left this reference to art. 3 standing, so its text still seems to accept an agency worker with five years in fifteen. That does not set aside the royal decree of 25 January 2001: such a worker is not covered by the presumption of art. 50bis, § 2, and is exempt under art. 50quinquies only if the worker can show that the knowledge and skills were acquired in another way. The statutory training duty is recorded in lk-79448326-cb1b-4a88-9693-aeafd60330cd.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e4","e6"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11","e12","e13"],"note":"Start date that art. 17 of the CAO sets for itself. The royal decree of 26 October 2015 makes the CAO generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d

- inputSha256: `b950baebf0c5d3595086db2d1b7bdeceecabb55c2a9654bc0cd86e8fec660c68`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (context), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (cited), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (cited), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-2064c8990f5f888ef1f485aa (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e1bce366edea9824e1ae2bd4 (context), pc124-cao-2009-05-14-part-time-compulsory-education-pay/p-cf9c0910472b7c63962a01a3 (context), pc124-cao-2009-05-14-part-time-compulsory-education-pay/p-1ca7cbf361873acda07795a8 (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay/p-c4611eb99ff4ddd8378cf1d2 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-8eab2e664b6b56aec7798a34 (context), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-7a49de0b1dddad44fb83095d (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-aa0c34b9c52d03e3019b71be (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-a87b3bd30f86edebb8543d79 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-529eb1e5026491ad1fa4269b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 12): only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale, within the categories and minimum wages that the agreement itself fixes for certain workers, binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"employer shall also determine the corresponding wages on the basis of the scale of the control"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-f7c24ccf32523a0794b6c081","quote":"Article 12. Il appartient au seul employeur d'appré-"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0fc211e347dba439be36ab2a","quote":"Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bedraagt hun loon minimaal dat van categorie II. Binnen een periode"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"categorie II A (zelfde werkgever). Naar het oordeel van de werkgever"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"individuele beroepsopleiding"},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"van 18 ton en meer worden gelijkgesteld met arbeiders van de"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"worden beloond aan het niveau dat tegenover hun kwalificatie staat :"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-58984f4370748d1aac169c9d","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-"},{"id":"e29","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Het loon van de arbeiders wordt als volgt vastgesteld :"},{"id":"e30","sourceId":"pc124-cao-2009-05-14-part-time-compulsory-education-pay","passageId":"p-1ca7cbf361873acda07795a8","quote":"arbeiders onderworpen aan de deeltijdse leerplicht"},{"id":"e31","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e32","sourceId":"pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28","passageId":"p-7a49de0b1dddad44fb83095d","quote":"overgenomen collectieve arbeidsovereenkomst van 14 mei 2009"},{"id":"e33","sourceId":"pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28","passageId":"p-aa0c34b9c52d03e3019b71be","quote":"Gegeven te Brussel, 28 april 2010."},{"id":"e34","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-51baf6717d5dbd4c165b16f4","quote":"Gegeven te Brussel, 21 februari 2014."}],"actor":{"text":"Employer of PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"Only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale of the agreement. This assessment stays within the category rules of the same agreement: for some workers it fixes the category or a minimum wage whatever the employer's assessment (see the exceptions).","evidenceIds":["e1","e2","e3","e4","e15","e16","e22","e23"]},"exceptions":[{"text":"Starters (arts. 4 to 6): a starter without a construction diploma after full-time education, or after industrial apprenticeship or alternating construction training, is evaluated after 9 months at the latest and, if the evaluation is positive, gets at least the category I A wage (lk-cb7e2891-6887-4608-8c4d-09d70f2db3af). A starter with such a diploma, and a worker recruited after an individual vocational training (IBO, FPIe, PFI, IBU), gets at least the category II wage after 6 months and moves to category II A within at most 24 months with the same employer (lk-8c17c6ec-6ecd-452f-be3b-7c299b071967). Asbestos workers move up under a fixed scheme (lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25).","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"Functions with a fixed category or wage: drivers of commercial vehicles under 18 tonnes payload, and the art. 6 workers of marble and stone-cutting firms, are category II A (art. 7); drivers of vehicles of 18 tonnes payload or more, and other lorry drivers with at least 3 years' experience, are category III, unless art. 9 or 11 puts them in category IV (art. 8; lk-ef249b10-115b-424c-9502-a48d47669865). Operators of the machines listed in art. 9, where these develop at least 50 HP, must get the category IV wage once they have two years' practice (one year after a recognised course; lk-d8834d9f-1065-4251-bc28-88b037e5f2a0), and art. 9 also places listed trades, such as furnace masons, in category IV. Tasks in ready-mixed concrete are paid at the level listed in art. 11 (lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44).","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]},{"text":"Foremen and team leaders: a foreman who proves the professional ability and does the job gets at least 20% above the category IV wage (art. 13; lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0). A team leader gets at least 10% above the wage of his own qualification, or of the highest-qualified member of the team (art. 14; lk-510c865b-c1e9-480f-b076-0cf8d9f5900f).","evidenceIds":["e26","e27"]},{"text":"Other agreements fix the wage for particular groups: dredging firms pay by listed function (agreement 116029/CO/124 of 13 June 2013, art. 4, generally binding by the royal decree of 21 February 2014), and for workers still subject to part-time compulsory schooling the minimum wage is a percentage of the category I wage by age, from 54% at 15 to 100% at 18 (agreement 93292/CO/124 of 14 May 2009, art. 2, generally binding by the royal decree of 28 April 2010).","evidenceIds":["e28","e29","e30","e31","e32","e33","e34"]}],"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e5","e6"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex, art. 12 included. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014 (this reader's application of art. 32).","evidenceIds":["e7","e8","e9","e10","e11","e4","e12","e13"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. No amendment of the agreement after agreement 172483/CO/124 of 20 January 2022 was found in the archive. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","The record states that the employer alone assesses and sets the wage; it does not state how disputes about the assessment are handled (not addressed in the cited passages).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 12 competence rule (only the employer assesses professionalism and sets the wage)."}]}
```

## lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb

- inputSha256: `30e4178aa2bf9439f0aae7db524017879a0d3a21b802857e9b20af122159a74d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (cited), employment-contracts-act-1978/p-f1be18e32f2bae2305d5db04 (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (context), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (cited), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-3ded8916a024bcddd03c9fd6 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-0b878b415bae24256ef2479b (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-dd6d9f4f925924ef38ada47a (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-866bc7abacc2acd323f1d8af (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-41f78b25fbc12f2017e5e2d7 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-539e1c2df114f347df85d533 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1eb2a3c6dc9aa0f6ae1c7595 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-06db199d5746754c256112d9 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1c22162b047433d3c85d1c9f (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-009f716ae960c5abc928a8c5 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-cee405e355afe2724b130933 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-756ad077f3e3ea466692ed3e (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-a270bfe29fb49d05465928cd (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-fe3f18ff4737f949c64ade3a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-34f784e3a90d957b73674d61 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0501b979864c994a65b40cda (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb","kind":"obligation","title":"During notice the worker may be absent with pay to seek a new job: one day a week in the last 26 weeks, half a day before; outplacement hours count towards it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"in verhouding tot de duur van zijn arbeidsprestaties."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2f9d561492d4dde211c469bc","quote":"<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e7","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :"},{"id":"e8","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;"},{"id":"e9","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"een outplacementbegeleiding van 60 uren."},{"id":"e10","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"waarop het ontslag is gegeven en die geniet van een opzegtermijn of"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"een compenserende opzegvergoeding van minder dan 30 weken, heeft"},{"id":"e12","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen-"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"de categorie I en IA."},{"id":"e15","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging-"},{"id":"e16","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"stermijn worden vanaf het begin van de begeleiding de afwezigheids-"},{"id":"e17","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin-"},{"id":"e18","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"derd met de uren van begeleiding ten belope van, naargelang het geval,"},{"id":"e19","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"een halve arbeidsdag of een arbeidsdag per week."},{"id":"e20","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-06db199d5746754c256112d9","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-1c22162b047433d3c85d1c9f","quote":"Gegeven te Brussel, 1 september 2024."},{"id":"e22","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-cee405e355afe2724b130933","quote":"BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677"},{"id":"e23","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"die wordt besteed aan deze outplacementbegeleiding wordt aangere-"},{"id":"e24","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"kend op de tijd gedurende dewelke de arbeider met behoud van loon"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b6ca515416c651065e621c86","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-34f784e3a90d957b73674d61","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b9fb6dfb444d47445cce1e82","quote":"27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"}],"actor":{"text":"Employee serving a notice period.","evidenceIds":["e1"]},"action":{"text":"May be absent with pay to seek a new job within the limits; outplacement hours count towards that absence as stated in the exceptions.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Part-time workers pro rata.","evidenceIds":["e3"]}],"exceptions":[{"text":"Outplacement, notice of at least 30 weeks given by the employer: the 60 hours of guidance are not extra paid absence. The time spent on them is charged against the paid absence of art. 41 (art. 11/6, § 1, 1°, of the Act of 5 September 2001).","evidenceIds":["e7","e8","e9"]},{"text":"PC 124 manual workers with sectoral outplacement through Constructiv: the same charging applies with notice of at least 30 weeks (art. 17 of the PC 124 agreement of 14 September 2023, 183902/CO/124). It also applies with shorter notice, for the workers whom that agreement gives guidance (from age 45, or from age 40 in wage categories I and IA, among others): from the start of the guidance the art. 41 absence is reduced by the guidance hours, by up to half a working day or one working day a week as the case may be (art. 15). The agreement was made generally binding by the royal decree of 1 September 2024 (Belgian Official Gazette of 9 October 2024); the agreement of 5 February 2026, made generally binding by the royal decree of 27 August 2026, sets its end at 31 December 2026.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Last 26 weeks: once or twice a week, max one working day a week; before that, half a day a week; with outplacement guidance under chapter V of the Act of 5 September 2001, max one working day a week for the whole notice, and the time spent on the guidance is charged against that absence as stated in the exceptions.","evidenceIds":["e2","e4","e5","e8","e17","e18","e19"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Absence type for time records and payroll mapping; not a computed rule.","No executable rule; empty collections do not imply absence.","The quotations e4 and e5 support the half day before the last 26 weeks and the outplacement rule of art. 41, § 3.","For notice of less than 30 weeks outside the sectoral outplacement of PC 124, the worker's position during the guidance is set by an agreement of the National Labour Council (art. 14 of the Act of 5 September 2001; agreement no. 82), which is not archived; whether guidance hours are charged against the absence there must be checked in that agreement. No PC 124 rule after 31 December 2026 was found in the archive."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4a87503f-a2c6-45c5-a806-049693287cd9

- inputSha256: `6543a3af0ebc0c55f98eddf3325e7db01d09b49ca286b30ddf96aefd78fe00ca`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-f77167a08001748b66b18ced (context), employment-contracts-act-1978/p-b909ef42984111f801179c22 (cited), employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (cited), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (context), recovery-act-social-provisions-1985-01-22/p-0fe3ba60e6cbc4876c8a6f6e (context), recovery-act-social-provisions-1985-01-22/p-f1701802dda98679fa9057fc (cited), recovery-act-social-provisions-1985-01-22/p-b8633aa31e3e023be1bc9995 (context), recovery-act-social-provisions-1985-01-22/p-8b164ac12a9690a8ed7594b5 (context), recovery-act-social-provisions-1985-01-22/p-77f81d941c475ddb4d0ba3ca (cited), recovery-act-social-provisions-1985-01-22/p-500012a630d3cbc70883dfad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4a87503f-a2c6-45c5-a806-049693287cd9","kind":"obligation","title":"Replacement contract for a suspended worker: written reason, identity and conditions by start; maximum two years, also counting a chain with fixed-term contracts, but longer when the replaced worker is on career break, carer's leave or time credit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-39e2e9df92a433190e7978c6","quote":"vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-39e2e9df92a433190e7978c6","quote":"arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en "},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-39e2e9df92a433190e7978c6","quote":"Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-39e2e9df92a433190e7978c6","quote":"(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-39e2e9df92a433190e7978c6","quote":"<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e17","sourceId":"recovery-act-social-provisions-1985-01-22","passageId":"p-f1701802dda98679fa9057fc","quote":"de toepassing van de artikelen 100, 100ter, 102, 102ter en van onderafdeling 3bis"},{"id":"e18","sourceId":"recovery-act-social-provisions-1985-01-22","passageId":"p-f1701802dda98679fa9057fc","quote":"vervangen door een werknemer aangeworven met een vervangingsovereenkomst, bepaald bij artikel 11ter van de wet van 3 juli 1978, voor zover in geval van toepassing van artikel 102 de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e19","sourceId":"recovery-act-social-provisions-1985-01-22","passageId":"p-f1701802dda98679fa9057fc","quote":"In afwijking op dit artikel 11ter kan, in geval van toepassing van het eerste lid, de duur van de vervangingsovereenkomst twee jaar overschrijden"},{"id":"e20","sourceId":"recovery-act-social-provisions-1985-01-22","passageId":"p-77f81d941c475ddb4d0ba3ca","quote":"Onderafdeling 3bis Toepassing van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad tot invoering van een stelsel van tijdskrediet"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-39e2e9df92a433190e7978c6","quote":"en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen"}],"actor":{"text":"Employer hiring a replacement for a worker whose contract is suspended (§ 1); the same regime also applies to replacing a person under a statutory public-law regime who does not or only part-time exercises the office (§ 2) and, from 15 February 2018, to replacing an incapacitated worker doing adapted or other work under art. 31/1 for the hours that worker does not work (§ 3). It may also be used to replace a worker with reduced hours or full suspension under the career-break, carer's-leave or time-credit rules (art. 104 of the Recovery Act of 22 January 1985; see the exceptions).","evidenceIds":["e1","e7","e8","e9","e17","e18"]},"action":{"text":"May hire on terms derogating from the Act as to duration and notice, provided the reason, the identity of the replaced worker and the conditions are written per worker.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"Not available where the suspension is due to economic lack of work, bad weather, strike or lock-out.","evidenceIds":["e2"]},{"text":"The replacement contract may last longer than two years when the replaced worker is on career break, carer's leave or time credit, with full suspension or reduced hours: arts. 100, 100ter, 102 and 102ter and subsection 3bis of the Recovery Act of 22 January 1985. For reduced hours under art. 102 this holds only if the change of working conditions was not agreed for an indefinite time (art. 104 of that Act). Art. 11quater leaves this rule intact. The other conditions of art. 11ter, such as the writing, still apply.","evidenceIds":["e17","e18","e19","e20","e21"]}],"timing":[{"text":"Written at the latest at entry into service; without a writing, open-ended conditions apply.","evidenceIds":["e3","e5","e10"]}],"quantities":[{"text":"Maximum two years, also in total for successive replacement contracts without interruption attributable to the worker; otherwise open-ended conditions apply. Exception: longer when the replaced worker is on career break, carer's leave or time credit (art. 104 of the Recovery Act of 22 January 1985; see the exceptions).","evidenceIds":["e4","e5","e6","e19"]},{"text":"Art. 11quater (in force 8 May 2023): an uninterrupted chain (no interruption attributable to the worker) combining one or more fixed-term or specific-work contracts with one or more replacement contracts may not exceed two years in total, otherwise open-ended conditions apply; once, a replacement contract following successive fixed-term or specific-work contracts justified under art. 10 is left out of that count, provided the whole chain does not exceed three years. This applies without prejudice to art. 104 of the Recovery Act of 22 January 1985 (see the exceptions).","evidenceIds":["e11","e12","e13","e14","e21","e19"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For construction: a bad-weather suspension cannot be covered by a replacement contract under this article.","No executable rule; empty collections do not imply absence.","The quotation e6 supports the two-year total for successive replacement contracts.","LR5 improvement 2026-12-11: added the art. 11quater cap (passage p-39e2e9df92a433190e7978c6) on chains mixing fixed-term or specific-work contracts and replacement contracts, with its one-time three-year exception, and the title now mentions it. No separate art. 11quater record exists, so no relationship edge was added; the art. 10 and 10bis rules it leaves intact are not covered here. Quote e12 stops before the legacy-encoded word for 'one'.","LR5 improvement 2026-12-11: the actor now names the § 2 (public-law post holder) and § 3 (worker in adapted work under art. 31/1, from 15 February 2018) cases, and the timing states that a missing writing also leads to open-ended conditions.","Art. 104 names no maximum duration for the longer contract. It does not name arts. 100bis and 102bis (palliative care) or art. 105 (leave set by royal decree, such as parental leave); whether replacement during those leaves may exceed two years is not settled here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-05-08","evidenceIds":["e15","e16"],"note":"Start of art. 11quater, the latest start among the quoted articles; art. 11ter is older. The federal employment service (FOD WASO, page on successive fixed-term and replacement contracts, read on 24 December 2026) says that the limit of art. 11quater applies to contracts concluded from 8 May 2023, and that earlier contracts in the same chain count. The Act of 20 March 2023 itself is not archived, so this first-application rule is not verified in the law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4

- inputSha256: `648572acb761ba2594fd35dbe25fd579044684b6631b2cad75ee2f6388b1eb7b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (context), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (cited), employment-contracts-act-1978/p-d0935fc0b74e442f23361c29 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-b6d862c453a7b753697767f4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-dc0f8a05ba6409b5934353ca (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ba46353b7e9cf2eb1867ea4b (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-5a6a002f60a546d68b7a3f2f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-19854c31224edc96bc52e0d4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35607ed97a34681c92f80867 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-3ed65203b8ed124748fa80a9 (context), welfare-act-1996/p-d69d4f9dff0449e2d535919f (context), welfare-act-1996/p-b5b30a3430e48f925edb56d3 (cited), welfare-act-1996/p-caf16be21a8675f3b111cbbd (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-cf42d347efb6c8188580618f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ec31323c8b493b9fd0e22edc (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-427e7797bc5dd34934f067cb (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ceb4a66a16b93fa75ede4fb9 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-10cde32372a6a084adce8bd4 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-531c1ef1ee8f4850f6b263bd (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-a19ebfe23ec45f46cb65af4c (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35aba692f88ac19e553d518a (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-559f8f4d42669008ff2823fa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), judicial-code-part-3-competence-1967/p-2c22664e9163c1cf46185141 (context), judicial-code-part-3-competence-1967/p-0dad1acd886805f39558a1df (cited), judicial-code-part-3-competence-1967/p-35777dbca29824d673aca680 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-d531b7ae57d54a75b5699b67 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-0b909aeca98d96e0ced10ccd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4","kind":"deadline","title":"Dismissal for urgent reason within three working days of knowledge, reasons notified within three working days by registered letter, bailiff or handing over a writing; protected worker representatives only under a special procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid ge�erbiedigd heeft."},{"id":"e7","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"In dat geval genieten de effectieve en plaatsvervangende leden van"},{"id":"e8","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"de syndicale afvaardiging dezelfde bescherming als de personeelsafge-"},{"id":"e9","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"vakbondsafgevaardigden slechts worden ontslagen om een dringende"},{"id":"e10","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"reden die vooraf door het arbeidsgerecht aangenomen werd of om"},{"id":"e11","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"economische of technische redenen die vooraf door het bevoegd"},{"id":"e12","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"paritair orgaan werden erkend."},{"id":"e13","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"§ 6. Voor de regelmatig aangewezen kandidaten begint de in de"},{"id":"e14","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"vanaf de postdatum vermeld op het aangetekend schrijven waarvan"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991"},{"id":"e16","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ec31323c8b493b9fd0e22edc","quote":"1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e17","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-10cde32372a6a084adce8bd4","quote":"overgenomen collectieve arbeidsovereenkomst van 19 november 2015,"},{"id":"e18","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-531c1ef1ee8f4850f6b263bd","quote":"Gegeven te Brussel, 6 november 2016."},{"id":"e19","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35aba692f88ac19e553d518a","quote":"BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"judicial-code-part-3-competence-1967","passageId":"p-0dad1acd886805f39558a1df","quote":"de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;"},{"id":"e23","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-5a6a002f60a546d68b7a3f2f","quote":"Wanneer in de onderneming een comité voor preventie en bescher-"},{"id":"e24","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"Bij ontslag om dringende redenen wordt de syndicale afvaardiging"},{"id":"e25","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"alsmede de vakorganisatie die de betrokken afgevaardigde heeft"},{"id":"e26","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"voorgedragen daarvan onmiddellijk in kennis gesteld."}],"actor":{"text":"Either party ending the contract without notice for urgent reason (an employer may not use this procedure directly against protected worker representatives, see the exceptions).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Subject to the exceptions below, must dismiss within three working days of knowing the facts and notify the reason within three working days after dismissal, on pain of nullity by registered letter, bailiff's writ or handing over a writing; bears the burden of proof.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"PC 124 union delegates in an undertaking without a committee for prevention and protection at work: the employer may not dismiss a full or substitute delegate of the manual workers directly under art. 35. The delegate may be dismissed only for an urgent reason that the labour court has accepted beforehand, or for economic or technical reasons that the competent joint body has recognised beforehand (art. 27 of the PC 124 agreement of 19 November 2015, 131215/CO/124; Welfare Act of 4 August 1996, art. 52). For a regularly nominated candidate the protection already starts on the postmark date of the registered nomination letter (art. 11, § 6). The agreement was made generally binding by the royal decree of 6 November 2016 (Belgian Official Gazette of 12 December 2016) and has general binding force from its start on 1 January 2016, for an indefinite period.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Staff representatives on the works council or the committee for prevention and protection at work, and candidates for those bodies, fall under the special dismissal rules of the Act of 19 March 1991, with proceedings before the labour court. That Act is not archived; its procedure and time limits must be read before any dismissal of such a worker, also for urgent reason.","evidenceIds":["e22"]},{"text":"PC 124 union delegates in an undertaking with a committee for prevention and protection at work: art. 35 applies as to the time limits, but the union delegation and the union that nominated the delegate must be informed immediately of a dismissal for urgent reason (art. 28, § 3, of the same agreement). A delegate who is also a member of, or candidate for, the works council or the committee falls under the previous exception.","evidenceIds":["e23","e24","e25","e26"]}],"timing":[{"text":"Three working days for both steps; the special procedures for protected worker representatives are not covered by this.","evidenceIds":["e2","e3","e9","e10"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: attendance or GPS-free time records may be evidence but Flie must not suggest urgent-reason dismissals.","No executable rule; empty collections do not imply absence.","The quotation e6 supports the burden of proof, including proof that both three-day terms were respected.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns dismissal for urgent reason.","The statement that a delegate who also sits on, or stood for, the works council or the committee follows the Act of 19 March 1991 rests on the title of that Act and on references to it, not on its own text. In the archive no later agreement on the PC 124 union delegation than that of 19 November 2015 was found."]}
```

## lk-a5bb68c1-4028-4e89-96b0-b049cb98868c

- inputSha256: `050b7e4408813ca8229e52e28b85e9129a5241bf0a65604a1b32840d85bc65a1`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), employment-contracts-act-1978/p-3c34db15efbda775644131ac (cited), employment-contracts-act-1978/p-cfbcf3cb7046b79a69839825 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-408aba2b2bdc7d3e78f698aa (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (context), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (cited), employment-contracts-act-1978/p-f219dc6de6b8fd8e22efb4ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5bb68c1-4028-4e89-96b0-b049cb98868c","kind":"obligation","title":"Employer duties: provide work as agreed and, where needed and unless otherwise agreed, tools and materials (PC 124: some tools always); safe conditions with a first-aid kit; pay wages as agreed; decent board and lodging if promised (PC 124: also when daily return home is impossible); time for religious and civic duties; welcome","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"inzonderheid, zo de omstandigheden dit vereisen en behoudens strijdige bepaling, door de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer behoorlijk te huisvesten en gezond en voldoende voedsel te verstrekken, ingeval hij de verbintenis heeft aangegaan om hem kost en inwoning te verschaffen;"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"als een goed huisvader te zorgen voor het arbeidsgereedschap dat aan de werknemer toebehoort alsmede voor de persoonlijke voorwerpen welke door deze laatste in bewaring moeten worden gegeven;"},{"id":"e11","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo"},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"huis kan terugkeren, moet de werkgever hem naar behoren kost en"},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"voor kost en huisvesting per werkdag, van de verplichting voorzien bij"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en"},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun"},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"metselaars, die op de bouwplaats in het bezit zijn van het gereedschap,"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"wordt afhankelijk gesteld van het bezitten van alle in de lijst"},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"werkers, die met eigen gereedschap werken."},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen"},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"en koude ter beschikking te stellen van de arbeiders die aan dergelijk"},{"id":"e22","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e24","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e26","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-c86ff20ac22c38d41a6b4147","quote":"De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Must have the employee work as agreed, in particular by providing the help, tools and materials needed for the work where circumstances require it and unless otherwise agreed (in PC 124 some tools must always be supplied, see the exceptions); ensure safe and healthy conditions with first aid and a first-aid kit permanently available; pay wages as agreed; provide decent lodging and healthy, sufficient food where the employer has undertaken to give board and lodging and, in PC 124, also without such an undertaking when daily return home is impossible, unless allowances are paid instead (see the exceptions); give the necessary time for religious duties and for civic duties that follow from the law; give care and attention to the welcome of workers, young workers in particular; care for the worker's own tools and for personal belongings that the worker must deposit, and never refuse to return them.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e9","e10","e15","e16","e11","e12","e13","e14"]},"exceptions":[{"text":"PC 124, board and lodging: an undertaking is not needed. When a manual worker works so far from home that returning home daily is impossible, the employer must provide proper board and lodging, or pay a board allowance and a lodging allowance per working day instead (arts. 4 and 5 of the PC 124 agreement of 12 June 2014, 123026/CO/124; see lk-0bf95f62-8143-420e-9109-e76652bd6e80 and, for the indexed amounts, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd).","evidenceIds":["e11","e12","e13","e14"]},{"text":"PC 124, tools: a structural-work (ruwbouw) undertaking must supply its earthworkers and steel fixers with all the tools they need for their work, and the text leaves no room for another arrangement (art. 3 B of the same agreement; see lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162). In the trades listed in art. 3 A (such as masons, carpenters, plasterers, floor layers and plumbers) workers who have all the listed tools of their own, and stone sawyers and sculptors who work with their own tools, are owed a tool-wear allowance per hour actually worked (see lk-361a8202-b12d-45c0-b4c0-1ef23f679c93).","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"PC 124, protective clothing: the employer must supply clothing that protects against rain and cold to manual workers exposed to such weather (art. 2 of the same agreement); the words \"unless otherwise agreed\" of art. 20, 1°, do not apply to this duty.","evidenceIds":["e20","e21"]},{"text":"Live-in students: an employer must give a student who lives in and is unfit for work decent lodging and suitable care for as long as necessary (art. 128 of the Act; see lk-7dd85793-660e-4851-9871-ee411ac730cc).","evidenceIds":["e29"]}],"timing":[{"text":"The PC 124 agreement of 12 June 2014 (123026/CO/124) applies from 1 July 2014 for an indefinite period. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015); under art. 32 of the Act of 5 December 1968 the decree takes effect from the entry into force of the agreement but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The words 'unless otherwise agreed' stand only in art. 20, 1° (help, tools and materials). The duties on safety, protective equipment and first aid in the well-being legislation are separate and were not read here.","No executable rule; empty collections do not imply absence.","Amendments of agreement 123026/CO/124 after 2019 were not searched for beyond the archive; the only amendment found there (agreement of 30 September 2019, 155211/CO/124) concerns driver training costs."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73

- inputSha256: `336d197701076223f10af7c9aa101d554fcc5049e5f7c505948ba0de9a92f129`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-843c0aaa7c8cd9222253362a (context), employment-contracts-act-1978/p-2b08e756e6df44a641e37579 (cited), employment-contracts-act-1978/p-444497f8c536a59fe5c208af (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), flexi-job-act-2015-11-16/p-769088125754519f89086873 (cited), flexi-job-act-2015-11-16/p-eb26e03cd475b85bf7f22b56 (cited), flexi-job-act-2015-11-16/p-484f8869d57f52545d8fc443 (cited), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (cited), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (context), flexi-job-act-2015-11-16/p-7a078f2e8fc904fcd4368fb3 (context), flexi-job-act-2015-11-16/p-303ced4ca7b4752238fddeef (cited), fod-waso-flexi-job-contract/p-fc929c8e20320e1c90ae2658 (context), fod-waso-flexi-job-contract/p-86dc2c61b0175bf32a27557a (cited), fod-waso-flexi-job-contract/p-744127048429e5d3882dfe63 (context), flexi-job-act-2015-11-16/p-aceca4e3bcc3b0310979d3a3 (context), flexi-job-act-2015-11-16/p-c1e140d997c865da3fc9c4f9 (cited), flexi-job-act-2015-11-16/p-c900990aa62751af051ab281 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), pc124-cao-2026-10-15-flexi-jobs/p-6f96d149865dec9f0607a729 (context), pc124-cao-2026-10-15-flexi-jobs/p-7298866a6eadbe7abb337dc1 (cited), pc124-cao-2026-10-15-flexi-jobs/p-fd31282f00801ccb013ac038 (cited), pc124-cao-2026-10-15-flexi-jobs/p-3b75581616381826aee85d26 (context), pc124-cao-2026-10-15-flexi-jobs/p-8b0f6ed37977fcfbed76c1f2 (cited), pc124-cao-2026-10-15-flexi-jobs/p-d4e3db47c08c1d863046aa36 (cited), pc124-cao-2026-10-15-flexi-jobs/p-9e5fd1d257cf07c94ef1355c (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), temporary-work-act-1987/p-5e6dd55c3438e9e5ac0e2235 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (cited), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (context), temporary-work-act-1987/p-0bd06f56040565c07efd725f (context), temporary-work-act-1987/p-e04a92885deedab6ceea2b3f (cited), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), employment-contracts-act-1978/p-68b0e3a6a809e35a3f9f86e6 (context), employment-contracts-act-1978/p-2f037d3b3e6ba41e0e443398 (cited), employment-contracts-act-1978/p-5ad197333388febbdcc13622 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (context), employment-contracts-act-1978/p-b909ef42984111f801179c22 (cited), employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73","kind":"obligation","title":"Fixed-term or specific-work contracts must be in writing per worker by the start of employment, otherwise open-ended conditions apply (subject to exceptions, such as flexi-job contracts, which may be oral)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorie�n van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-eb26e03cd475b85bf7f22b56","quote":"Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk."},{"id":"e7","sourceId":"flexi-job-act-2015-11-16","passageId":"p-484f8869d57f52545d8fc443","quote":"wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft."},{"id":"e8","sourceId":"flexi-job-act-2015-11-16","passageId":"p-38a6af6c8693b61a41b3aedb","quote":"Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten."},{"id":"e9","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"De werknemer en de werkgever sluiten voorafgaandelijk aan de aanvang van de eerste tewerkstelling een raamovereenkomst die ten minste de volgende vermeldingen bevat :"},{"id":"e10","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"Bij ontstentenis van een raamovereenkomst die voldoet aan de bepalingen van het eerste lid, kan de arbeidsovereenkomst die in dat kader wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst."},{"id":"e11","sourceId":"flexi-job-act-2015-11-16","passageId":"p-769088125754519f89086873","quote":"Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst"},{"id":"e12","sourceId":"fod-waso-flexi-job-contract","passageId":"p-86dc2c61b0175bf32a27557a","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld en bepaalde vermeldingen bevatten:"},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-c1e140d997c865da3fc9c4f9","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e14","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-7298866a6eadbe7abb337dc1","quote":"artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un\ntijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés"},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-fd31282f00801ccb013ac038","quote":"gehouden is een basisveiligheidsopleiding te"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-8b0f6ed37977fcfbed76c1f2","quote":"artikel 3, 1e lid mogen gepensioneerden onder"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-d4e3db47c08c1d863046aa36","quote":"voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité"},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.\nHet vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht"},{"id":"e25","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst"},{"id":"e26","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven"},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-2f037d3b3e6ba41e0e443398","quote":"moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."}],"actor":{"text":"Employer concluding a fixed-term or clearly defined work contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing for each worker individually, subject to the exceptions below.","evidenceIds":["e1"]},"conditions":[{"text":"Without such writing, and subject to the exceptions below, the contract is subject to the same conditions as an open-ended contract.","evidenceIds":["e2"]}],"exceptions":[{"text":"No writing is required in the sectors and for the categories of workers for which this form of employment contract is permitted under a collective agreement declared generally binding by the King; the agreement itself need not mention an exemption from writing.","evidenceIds":["e3","e5"]},{"text":"Flexi-job contracts (Act of 16 November 2015, arts. 6 to 10): they are always concluded for a fixed term or clearly defined work, but may be concluded in writing or orally, provided that a framework agreement with the mandatory particulars was concluded before the first employment (in writing according to the federal employment service, guidance; for an agency worker the particulars stand in the agency contract). Without it the contract is not a flexi-job contract and the general rule applies. In joint committee 124 flexi-jobs are open in principle since 1 July 2026. The sector agreement of 15 October 2026 (202768/CO/124, from 1 July 2026 to 30 June 2027, replacing that of 16 July 2026) excludes them for work on temporary or mobile construction sites to realise the structure for which the employer must provide basic safety training, except for pensioners who meet the basic safety training conditions (arts. 3, 4 and 8). No royal decree on that exclusion or making the agreement generally binding is archived; without one it binds the signatory organisations and their member employers (Act of 5 December 1968, art. 19).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Contracts for temporary work and agency work (Act of 24 July 1987, arts. 4 and 8): these must also be in writing by the start, failing which only the rules on open-ended contracts apply, but the worker may then end the contract within seven days of starting without notice or compensation. For agency work this sanction does not apply where the agency sent an electronic draft for signature before the start and the worker did not sign it in time, but started work at the user at the time stated in the draft and the agency declared the employment to social security at the latest at that moment (see lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Student contracts and replacement contracts have their own writing rules. For a student the open-ended conditions bind the employer only, and they also apply where the writing lacks the start and end dates or the work schedule (arts. 123 and 126; see lk-ff95a101-97b7-423b-ac4e-0a917e9acce0 and lk-de593022-dac8-4286-97ca-44c8d7b64efb). A replacement contract must also state the reason and the identity of the replaced worker (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e27","e28","e29"]}],"timing":[{"text":"At the latest when the worker enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","No generally binding PC 124 agreement that permits this form of contract for particular categories of workers, and so removes the writing requirement, was found in the archive. Agreement 85650/CO/124 of 13 September 2007 on fixed-term and replacement contracts governs only seniority and the trial period (see lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d

- inputSha256: `a174d59d3d70d7090a79af7cf80fec148a396ca69225b6e79eb28f8ea3727f57`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-01e2236eda6aa43a6844a5cb (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (cited), employment-contracts-act-1978/p-b909ef42984111f801179c22 (context), flexi-job-act-2015-11-16/p-769088125754519f89086873 (cited), flexi-job-act-2015-11-16/p-eb26e03cd475b85bf7f22b56 (cited), flexi-job-act-2015-11-16/p-484f8869d57f52545d8fc443 (cited), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (cited), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (context), flexi-job-act-2015-11-16/p-7a078f2e8fc904fcd4368fb3 (context), flexi-job-act-2015-11-16/p-303ced4ca7b4752238fddeef (cited), fod-waso-flexi-job-contract/p-fc929c8e20320e1c90ae2658 (context), fod-waso-flexi-job-contract/p-86dc2c61b0175bf32a27557a (cited), fod-waso-flexi-job-contract/p-744127048429e5d3882dfe63 (cited), flexi-job-act-2015-11-16/p-aceca4e3bcc3b0310979d3a3 (context), flexi-job-act-2015-11-16/p-c1e140d997c865da3fc9c4f9 (cited), flexi-job-act-2015-11-16/p-c900990aa62751af051ab281 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), pc124-cao-2026-10-15-flexi-jobs/p-6f96d149865dec9f0607a729 (context), pc124-cao-2026-10-15-flexi-jobs/p-7298866a6eadbe7abb337dc1 (cited), pc124-cao-2026-10-15-flexi-jobs/p-fd31282f00801ccb013ac038 (cited), pc124-cao-2026-10-15-flexi-jobs/p-3b75581616381826aee85d26 (context), pc124-cao-2026-10-15-flexi-jobs/p-8b0f6ed37977fcfbed76c1f2 (cited), pc124-cao-2026-10-15-flexi-jobs/p-d4e3db47c08c1d863046aa36 (cited), pc124-cao-2026-10-15-flexi-jobs/p-9e5fd1d257cf07c94ef1355c (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), fod-waso-flexi-job-contract/p-1d76f262cc08fadc971732e4 (context), labour-act-2026-05-18/p-c1973d30ccdf5090c9c3b93a (context), labour-act-2026-05-18/p-d8ee8cb71926dcacf922c9ab (cited), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d","kind":"obligation","title":"Part-time contract in writing by the start, with regime and schedule (or, for a variable schedule, the regime and the fact that the schedule is variable); weekly hours at least one tenth of full time (from 1 June 2026); subject to exceptions, such as flexi-job contracts, which may be oral","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"moet echter gemiddeld worden gerespecteerd over een periode van maximum"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968."},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-eb26e03cd475b85bf7f22b56","quote":"Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk."},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-484f8869d57f52545d8fc443","quote":"wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft."},{"id":"e14","sourceId":"flexi-job-act-2015-11-16","passageId":"p-38a6af6c8693b61a41b3aedb","quote":"Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten."},{"id":"e15","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"De werknemer en de werkgever sluiten voorafgaandelijk aan de aanvang van de eerste tewerkstelling een raamovereenkomst die ten minste de volgende vermeldingen bevat :"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"Bij ontstentenis van een raamovereenkomst die voldoet aan de bepalingen van het eerste lid, kan de arbeidsovereenkomst die in dat kader wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst."},{"id":"e17","sourceId":"flexi-job-act-2015-11-16","passageId":"p-769088125754519f89086873","quote":"Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst"},{"id":"e18","sourceId":"fod-waso-flexi-job-contract","passageId":"p-86dc2c61b0175bf32a27557a","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld en bepaalde vermeldingen bevatten:"},{"id":"e19","sourceId":"flexi-job-act-2015-11-16","passageId":"p-c1e140d997c865da3fc9c4f9","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e20","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e21","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-7298866a6eadbe7abb337dc1","quote":"artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un\ntijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés"},{"id":"e22","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-fd31282f00801ccb013ac038","quote":"gehouden is een basisveiligheidsopleiding te"},{"id":"e23","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-8b0f6ed37977fcfbed76c1f2","quote":"artikel 3, 1e lid mogen gepensioneerden onder"},{"id":"e24","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-d4e3db47c08c1d863046aa36","quote":"voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité"},{"id":"e25","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e26","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e28","sourceId":"fod-waso-flexi-job-contract","passageId":"p-744127048429e5d3882dfe63","quote":"Zo kan de flexi-jobarbeidsovereenkomst niet enkel schriftelijk gesloten worden maar ook mondeling."},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken"},{"id":"e30","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan."},{"id":"e32","sourceId":"labour-act-2026-05-18","passageId":"p-d8ee8cb71926dcacf922c9ab","quote":"het koninklijk besluit van 21 december 1992 betreffende de afwijkingen van de minimale wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemers"}],"actor":{"text":"Employer concluding a part-time employment contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing per worker (subject to the exceptions below), stating the agreed part-time regime and schedule. The schedule may be variable: it is then set under the rules in the work rules, and the contract must show this and state the agreed part-time regime, but need not state the schedule itself.","evidenceIds":["e1","e2","e3","e8"]},"conditions":[{"text":"With a variable schedule, the agreed weekly hours must be respected on average over at most a quarter; a collective agreement under the Act of 5 December 1968 or, in its absence, the work rules may extend this period to at most one year. For workers and employers outside that Act the King may extend it.","evidenceIds":["e7","e9","e10","e11"]}],"exceptions":[{"text":"Without a compliant writing, the worker may choose the most favourable part-time regime and schedule applied in the undertaking.","evidenceIds":["e4"]},{"text":"Flexi-job contracts, which may be part-time (Act of 16 November 2015, arts. 6 to 11): they are governed by the Act of 3 July 1978 except for their own special rules, one of which is that they may be concluded in writing or orally, provided that a framework agreement with the mandatory particulars was concluded before the first employment (in writing according to the federal employment service, guidance; for an agency worker the particulars stand in the agency contract). Without it the contract is not a flexi-job contract and the general rule applies. The Act does not name art. 11bis; that an oral flexi-job contract needs no part-time writing is a reading of arts. 9 and 10, and the Act does not say how it affects the choice of the most favourable schedule. It contains no rule that sets aside the one-tenth minimum. In joint committee 124 flexi-jobs are open in principle since 1 July 2026. The sector agreement of 15 October 2026 (202768/CO/124, from 1 July 2026 to 30 June 2027, replacing that of 16 July 2026) excludes them for work on temporary or mobile construction sites to realise the structure for which the employer must provide basic safety training, except for pensioners who meet the basic safety training conditions (arts. 3, 4 and 8). No royal decree on that exclusion or making the agreement generally binding is archived; without one it binds the signatory organisations and their member employers (Act of 5 December 1968, art. 19).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},{"text":"One-tenth minimum: the King (for sectors, undertakings, workers or work where the limit cannot be applied) or a collective agreement may allow lower weekly hours; an agreement concluded outside the competent joint committee needs that committee's approval. The royal decree of 21 December 1992 contains such derogations; it is not archived, so its cases are not stated here.","evidenceIds":["e29","e30","e31","e32"]}],"timing":[{"text":"At the latest when performance starts. The one-tenth minimum (replacing the earlier fraction) applies from 1 June 2026 per footnote 3.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Weekly hours at least one tenth of the weekly hours of full-time workers of the same category, unless a derogation applies (see exceptions); pay due at least on the minimum limits if fewer hours are agreed.","evidenceIds":["e5","e6","e29","e30"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The 'tiende' text in the archive is the 2026 amendment; the earlier fraction is not shown. For Flie: schedules of part-time workers matter for time recording and the separate 'deviation register' rules (not in this source).","No executable rule; empty collections do not imply absence.","Starter jobs: art. 38 of the royal decree of 16 May 2003 inserted a rule allowing part-time work of at least half-time under a starter job contract combined with training (startbaanovereenkomst) to be set on a yearly basis, by derogation from art. 11bis, third paragraph. Whether that rule is still in force was not verified."]}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `e85702bf8cbd93dd8ce411d57f3f8d3f43c761c455e8a4466b01bc7435bea5ac`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (cited), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), unified-status-act-2013-12-26/p-47f88950b4c8709eaa6e7471 (context), unified-status-act-2013-12-26/p-3f64f6b79eb92a3933d93278 (cited), unified-status-act-2013-12-26/p-17be64f789f9aa7b9e503d9c (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-5460b4850f86f3cada92aa4b (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-6f9764cc80371f7c767812fc (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-0206dbd04986d6b0f2093e0f (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e96b99a6a9c5f01cb2632fb3 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e0b889600dfee82182a9b3c7 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-25050c81814fcd11fbd2fb7b (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e7e33f61a660db31b622df1e (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-213e2bf76e10fa93ffd2f6e3 (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-1e12845a83616471d792d1b4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations; subject to exceptions, including for lorry drivers' code 95 training in joint committee 124","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-94cb15ee6fa1a523e8d43bef","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e13","sourceId":"unified-status-act-2013-12-26","passageId":"p-3f64f6b79eb92a3933d93278","quote":"In artikel 22bis, § 6, eerste lid, van dezelfde wet"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het scholingsbeding wordt geacht onbestaande te zijn :\n- wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de modaliteiten inzake toepassing van het scholingsbeding."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e20","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten"},{"id":"e21","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra-"},{"id":"e22","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"gen worden door de werkgever."},{"id":"e23","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e24","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"1 september 2019."},{"id":"e25","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-25050c81814fcd11fbd2fb7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-213e2bf76e10fa93ffd2f6e3","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e29","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e30","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e31","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e32","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"algemeen verbindend verklaard door de Koning kunnen bepaalde"}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits and subject to the exceptions below.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"The clause is deemed not to exist, so nothing can be claimed (art. 22bis, § 4), where annual pay does not exceed the indexed threshold; where the training is not a specific training giving new professional skills that can also be used outside the undertaking; where the training follows from a legal or regulatory provision for exercising the occupation for which the employee was hired; or where the training reaches neither 80 hours nor a value of twice the average minimum monthly income (reaching one of the two is enough). The first and third cases do not apply to training for an occupation or function on the regional lists of shortage occupations or hard-to-fill functions (§ 8).","evidenceIds":["e14","e15"]},{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10"]},{"text":"Joint committee 124, drivers: the training, travel, examination and administrative costs of the training and further training for the professional competence of drivers (code 95) must be borne by the employer (agreement 123026/CO/124 of 12 June 2014, art. 7bis, inserted by agreement 155211/CO/124 of 30 September 2019; generally binding by the royal decree of 6 March 2020, Gazette of 13 May 2020, from 1 September 2019). Unlike art. 7 of that agreement on the tachograph card, art. 7bis provides for no repayment when the worker leaves. Read in this way these costs cannot be claimed back under a training clause, even where driver is on a regional list of shortage occupations; art. 7bis does not itself mention art. 22bis. The exclusion of training that the employer must provide free of charge under a statutory rule or a collective agreement (art. 22bis, § 9; Act of 7 October 2022, art. 21) can lead to the same result.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29"]},{"text":"Joint committee 124, certificate of acquired competences or VCA attestation: art. 59 of agreement 181689/CO/124 of 26 June 2023 (until 31 December 2026) makes the worker repay the whole cost on leaving voluntarily or being dismissed for serious cause within one year. Whether that repayment is limited by art. 22bis is unresolved (see lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07).","evidenceIds":["e30","e31"]},{"text":"A generally binding joint-committee agreement may exclude categories of workers or training from the training clause altogether (art. 22bis, § 1, second paragraph).","evidenceIds":["e32"]}],"timing":[{"text":"Clause term at most three years.","evidenceIds":["e1"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The clause exists only where annual pay exceeds the § 4 threshold (EUR 16,100 base amount, indexed each 1 January; for shortage occupations, see the exceptions): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9","e16","e17","e18","e19"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Threshold of § 4: the FOD WASO page does not say which amount belongs to which article; that EUR 44,447 is the indexed amount of EUR 16,100 follows from the size of the amounts and from the single indexation rule of art. 131. Reported by secondary sources, not verified in the archive: payroll service providers (websites checked on 24 December 2026) state EUR 45,692 from 1 January 2027, citing the Belgian Official Gazette of 30 November 2026.","No executable rule; empty collections do not imply absence.","Last case of § 4: the text reads 'geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen'. It is read here as 'neither ... nor'. The FOD WASO page on the training clause (website checked on 24 December 2026, not archived) reads it in the same way and gives EUR 4,467.22 as twice the average minimum monthly income from 1 July 2026. The form and contents of the clause (§§ 2 and 3) are stated in lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11","e12","e13"],"note":"Start of the full wording quoted in this record; the latest change is the exclusion of mandatory training (Act of 7 October 2022, art. 22). The rule that the clause has no effect in the first six months applies only to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 13 and 112). An earlier wording applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d669b23c-e04d-46f2-95a1-aca2c01fd825

- inputSha256: `fdfa18fc716b5e8c9703766a387ab9346bf1a077090ec5cc34393e0e410182c9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-f219dc6de6b8fd8e22efb4ef (cited), employment-contracts-act-1978/p-17175eab05756527b42e3ac6 (cited), employment-contracts-act-1978/p-f7caadc6745767241fb03ec2 (context), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-aac0d29a697e9e01706c77e5 (context), employment-contracts-act-1978/p-68b0e3a6a809e35a3f9f86e6 (cited), employment-contracts-act-1978/p-2f037d3b3e6ba41e0e443398 (context), employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d669b23c-e04d-46f2-95a1-aca2c01fd825","kind":"deadline","title":"Student contract notice periods: employer three days and student one day, or seven and three days for engagements over one month (not for students excluded from the student contract, such as, according to official guidance, those employed for more than 12 months without interruption by the same employer)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"zonder opzegging noch vergoeding"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"zonder naleving van een opzeggingstermijn en zonder vergoeding"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Inwerkingtreding : onbepaald"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-f219dc6de6b8fd8e22efb4ef","quote":"kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-68b0e3a6a809e35a3f9f86e6","quote":"hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-68b0e3a6a809e35a3f9f86e6","quote":"Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comit"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"}],"actor":{"text":"Employer or student terminating a student contract by notice.","evidenceIds":["e1"]},"action":{"text":"Observes the statutory notice period, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Articles 37, 37/1 and 37/4, first and second paragraphs, apply to these notice periods: art. 37 governs the notification of notice (stating start and duration, written form and means of notification, on pain of nullity), art. 37/1 starts the notice on the Monday after the week in which it was notified, and art. 37/4, first and second paragraphs, define seniority for calculating notice.","evidenceIds":["e3"]}],"exceptions":[{"text":"Trial period (art. 127): the first three working days are a trial period during which either party may end the contract without notice or compensation; successive trial periods in the same function under successive student contracts are prohibited (see lk-e53ded3a-6476-4e41-b038-181dc63802c4).","evidenceIds":["e4","e5"]},{"text":"Missing or incomplete writing (art. 126, second and third paragraphs): where there is no writing under art. 123, or the writing lacks the start and end dates of performance, the work schedule or the reference to the applicable schedule in the work rules, the employer is bound by the same conditions as for an open-ended employment contract, so these short notice periods do not apply to the employer; this does not apply where the employer proves that the missing schedule or reference caused the student no harm (see lk-de593022-dac8-4286-97ca-44c8d7b64efb).","evidenceIds":["e6","e7"]},{"text":"Student's termination without notice (art. 126, first paragraph): where there is no writing under arts. 123 and 124, or the required data were not communicated to the social-security collection institution, the student may end the contract at any time without notice and without compensation. The wording carries an amendment footnote with entry into force 'onbepaald'; which version is in force is UNKNOWN.","evidenceIds":["e8","e9"]},{"text":"Incapacity over seven days (art. 129): in case of incapacity for work through illness or accident lasting longer than seven days, the employer may end the contract by paying compensation equal to the wage for the notice period or its remaining part.","evidenceIds":["e10"]},{"text":"Excluded students (art. 122): the King may exclude categories of students from these rules. According to the website of the federal employment service (guidance, checked on 24 December 2026, not archived), the student contract is not open to students who have been bound to the same employer by an employment contract for more than 12 months without interruption, students in evening school or education with a limited curriculum (except in special cases) and students doing unpaid work as an internship in their curriculum. The royal decree of 14 July 1995 on these exclusions is not archived, so its exact conditions are not verified. An excluded student who has an employment contract falls under the ordinary rules: for an open-ended contract the notice periods of art. 37/2 apply (for example eight weeks for the employer from twelve months of seniority; see lk-1a8ff38e-abec-443a-af85-2af7d5816c8f) and not 3 or 7 days.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Engagement of at most one month: employer 3 days, student 1 day; over one month: employer 7 days, student 3 days; not for excluded students (see exceptions).","evidenceIds":["e1","e2","e11"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 130 read with arts. 37, 37/1, 37/4, 120-129 of the archived text.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: exceptions from arts. 126, 127 and 129 added and the condition corrected (art. 37/4, first and second paragraphs, defines seniority; form and start of notice are in arts. 37 and 37/1). The earlier limitation that arts. 37-37/4 were not read is replaced.","LR5 improvement 2026-12-11: termination for urgent reason (art. 35) is not restated here; its application to student contracts follows from art. 121 (the contract is a worker, employee or other employment contract governed by the Act) and is an inference, not a quoted rule of this record.","LR5 improvement 2026-12-11: non-triggering scenario: an employer that ends a student contract within the first three working days does so without notice under art. 127; an employer whose student contract lacks the writing required by art. 123 cannot rely on the 3- or 7-day period."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
arbeidsovereenkomst voor uitzendarbeid.
Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf
een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de
basisveiligheidsopleiding beschreven in de regelgeving over tijdelijke of mobiele bouwplaatsen heeft
gevolgd.
Pagina 4 van 10
Versie 2/6/2026
Wanneer een aannemer die valt onder het ressort van het paritair comité voor het bouwbedrijf een
beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur
gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014
tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het Bouwbedrijf,
algemeen verbindend verklaard bij koninklijk besluit van 26 oktober 2015 (B.S. 24 november 2015).
INHOUD, VORM, ORGANISATIE EN OGENBLIK VAN DE OPLEIDING
Wanneer moet de opleiding gevolgd worden? En hoe kan men deze termijn respecteren voor
stagiairs en personen met contracten van korte duur, zoals jobstudenten?
De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats
en uiterlijk binnen een maand na het begin van die tewerkstelling. Indien de leerling-stagiair of
jobstudent tijdens zijn schoolse opleiding een opleiding genoten heeft die aantoonbaar voldoet aan
de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of
jobstudent vrijgesteld van het volgen van de basisveiligheidsopleiding. Uiteraard moet hij wel nog
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e93b822744bb31839a0ecbea (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 3. Artikel 4 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervolledigd :
"Conform artikel 50quater van het koninklijk besluit van 25 januari 2001, moeten de door vorige lid geviseerde opleidingscentra een kwaliteitsborgingssysteem toepassen.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c3964d893c86fb56cd8f344a (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :
O "ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f9a7648cdb89092beb297a46 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c08b3b04c5ff1bf98a1fe0d0 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 5. § 1. Tweede lid van artikel 8 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervangen :
"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-03-06&lg_txt=N&numac_search=2024200697 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 6 maart 2024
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

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2024.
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
Collectieve arbeidsovereenkomst van 14 september 2023
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer 183496/CO/124)
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
shift; overbrenging;
- vibro-finisseuses avec correcteur pour routes en béton; - trilafwerkmachines met effenaar voor betonwegen;
- vibro-finisseuses pour revêtements hydrocarbonés, avec et sans - trilafwerkmachines voor koolwatersofverhardingen, met of zonder
tapis d’alimentation, avec et sans trémie; toevoerband, met of zonder laadtrechter;
- vibro-finisseuses pour routes en béton de ciment. - trilafwerkmachines voor cementbetonwegen.
Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :
- ouvriers polyvalents; - polyvalente arbeiders;
- fumistes; - ovenmetsers;
- les conducteurs de grue sur pneus dont les pneus sont indispen- - de bestuurders van kranen op luchtbanden waarvan de lucht-
sables pour l’exécution de travaux sur chantier; banden noodzakelijk zijn voor de uitvoering van de werken op de
bouwplaats;
- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-
sur chantier; lingen uitvoeren op de bouwplaats;
- les mécaniciens capables d’entretenir et de réparer les véhicules, les - de mecaniciens die voertuigen kunnen onderhouden en herstellen,
soudeurs, les électriciens occupés dans les ateliers de réparation et de lassers, de elektriciens die tewerkgesteld zijn in de reparatie- en
d’entretien des entreprises ainsi que les électriciens-installateurs occu- onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-
pés par les entreprises du gros œuvre, qui participent à l’installation des installateurs die tewerkgesteld worden door de ruwbouwondernemin-
chantiers et à leur entretien, pour autant qu’ils répondent aux gen die meewerken aan de inrichting en het onderhoud van bouw-
conditions prescrites aux articles 9 et 10; plaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde
voorwaarden;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor
répartition pour enduisage; bestrijking;
23732 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
b) dans les entreprises s’occupant de la couverture des constructions, b) in de dakbedekkingsondernemingen kan het aantal arbeiders van
le nombre d’ouvriers de la catégorie IV peut excéder la proportion d’un de categorie IV de verhouding van één op drie tewerkgestelde
ouvrier par tranche de trois ouvriers occupés, quelle que soit la arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze
qualification professionnelle de ceux-ci; laatsten;
c) dans les entreprises s’occupant d’installations sanitaires, d’instal- c) in de ondernemingen voor het plaatsen van sanitaire installaties,
lations de chauffage au gaz, de plomberie et de zinguerie, le nombre gasverwarmingsinstallaties, de ondernemingen van lood- en zink-
d’ouvriers de la catégorie IV peut excéder la proportion d’un ouvrier bewerking, kan het aantal arbeiders van de categorie IV de verhouding
par tranche de quatre ouvriers occupés, quelle que soit la qualification van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de
professionnelle de ceux-ci; beroepsbekwaamheid van deze laatsten;
d) dans les entreprises de carrelage : tous les ouvriers dénommés d) in de tegelzettersondernemingen, al de zogenaamde ″tegelplaatsers-
″carreleurs-poseurs de faïence″; plaatsers van gleiswerk″;
e) dans les entreprises s’occupant d’installations de chauffage central, e) in de ondernemingen voor het plaatsen van centrale verwarmingsin-
ventilation et tuyauterie industrielles : tous les monteurs-soudeurs; stallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) dans les entreprises s’occupant de plafonnage, cimentage, rejoin- f) in de ondernemingen voor stukadoors-, cement- en voegwerk en in
toyage et dans celles occupant des ornemanistes et staffeurs : les die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde
ouvriers qualifiés dénommés ″plafonneurs-traceurs de moulures″ et arbeiders ″stukadoorsafschrijvers van lijstwerk″ en ″similistukadoors″
″plafonneurs de simili″. genaamd.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-2064c8990f5f888ef1f485aa (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. Sans préjudice de la compétence des autres commissions Art. 2. Onverminderd de bevoegdheid van de andere paritaire
paritaires, les conditions de travail stipulées dans la présente conven- comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve
tion collective de travail s’appliquent également à la main-d’œuvre arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van
occupée dans les sections des entreprises visées à l’article 1er pour gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken
l’exécution de travaux qui ne relèvent pas de l’industrie de la uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in
construction, mais qui servent essentiellement à la réalisation de l’objet wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van
principal de l’activité de ces entreprises. die ondernemingen.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-1ec3a6c108d4c166b9866019 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd "collectieve overeenkomst", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt. Dit hoofdstuk regelt eveneens de arbeidsvoorwaarden van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van de arbeiders die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-c7221b6ba3eed084566aa24e (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :
Scheepstypes :
- Hopperzuigers :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Bij een tewerkstelling in een ploegensysteem waarbij de functies van kapitein of HWTK uitgeoefend worden door werknemers met een arbeidersstatuut, hebben deze werknemers gedurende deze periode recht op het uurloon van eerste stuurman + 10 pct. (voor de functie van kapitein) of eerste WTK + 10 pct. (voor de functie van HWTK).
- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e1bce366edea9824e1ae2bd4 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutterzuigers van minder dan 1 500 PK en baggermolens van minder dan 600 liter emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Zelfvarende bakken en sleepboten :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Bakkenzuigers :
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay p-cf9c0910472b7c63962a01a3 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Deze CAO is van toepassing op de werk- Article 1 e r . La présente convention collective de
gevers van de ondernemingen die ressorteren on- travail s'applique aux employeurs des entreprises
der het Paritair Comité voor het Bouwbedrijf en op ressortissant à la Commission Paritaire de la Cons-
de arbeiders die zij tewerkstellen. truction et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les ouvriè-
beidsters tewerkgesteld krachtens een arbeidsover- res occupés en vertu d'un contrat de travail d'ou-
eenkomst voor werklieden, bedoeld in artikel 2 van vrier, visé à l'article 2 de la loi du 3 juillet 1978 rela-
de wet van 3 juli 1978 betreffende de arbeidsover- tive aux contrats de travail.
eenkomsten.
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay p-1ca7cbf361873acda07795a8 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 2. Gelet op de opleidingsperiode van Article 2. Vu que les jeunes ouvriers ont besoin
toepassing op jonge arbeiders en het d'une période de formation, et en vue de faciliter
vergemakkelijken van de integratie van jongeren op l'intégration des jeunes sur le marché du travail, le
de arbeidsmarkt wordt het minimumloon van de salaire minimum des ouvriers soumis à l'obligation
arbeiders onderworpen aan de deeltijdse leerplicht scolaire partielle est fixé comme suit:
als volgt vastgelegd:
Leeftijd % loon arbeider Age % du salaire de
van de catégorie I l'ouvrier de la catégorie I
15jaar 54% 15 ans 54%
15 jaaren 6 maanden 59% 15 ans et 6 mois 59%
16jaar 64% 16 ans 64%
16 jaar en 6 maanden 74% 16 ans et 6 mois 74%
17 jaar 84% 17 ans 84%
17 jaar en 6 maanden 94% 17 ans et 6 mois 94%
18 jaar 100% 18 ans 100%
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay p-c4611eb99ff4ddd8378cf1d2 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 3. Deze collectieve arbeidsovereenkomst Article 3. La présente convention collective de
treedt in werking op 1 januari 2009. travail entre en vigueur le 1 e r janvier 2009.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée, étant
dien verstande dat ze te allen tijde kan worden aan- entendu qu'elle peut, en tout temps, être mise en
gepast aan bepalingen van andere in het Paritair concordance avec les dispositions d'autres conven-
Comité voor het Bouwbedrijf gesloten collectieve tions collectives de travail conclues au sein de la
arbeidsovereenkomsten. Commission Paritaire de la Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par l'une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois, signifié par lettre
maanden. De opzegging wordt betekend bij aange- recommandée au Président de la Commission
tekend schrijven, gericht aan de Voorzitter van het Paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Barema arbeiders in deeltijdse leerplicht - CAO - 14/05/2009 - CCT - Barème ouvriers à l'obligation scolaire partielle - 1
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-3c723680a539f7f1bf3f34d1 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-2109e81955699d9c951b60e1 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-51baf6717d5dbd4c165b16f4 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 juni 2013
Vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-8eab2e664b6b56aec7798a34 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE 37531
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-7a49de0b1dddad44fb83095d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 mei 2009, geslo- du 14 mai 2009, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende de beloning paritaire de la construction, relative à la rémunération des ouvriers
van arbeiders onderworpen aan deeltijdse leerplicht. soumis à l’obligation scolaire partielle.
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-aa0c34b9c52d03e3019b71be (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 28 april 2010. Donné à Bruxelles, le 28 avril 2010.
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
Collectieve arbeidsovereenkomst van 14 mei 2009 Convention collective de travail du 14 mai 2009
Beloning van arbeiders onderworpen aan deeltijdse leerplicht Rémunération des ouvriers soumis à l’obligation scolaire partielle
(Overeenkomst geregistreerd op 3 augustus 2009 (Convention enregistrée le 3 août 2009
onder het nummer 93292/CO/124) sous le numéro 93292/CO/124)
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-a87b3bd30f86edebb8543d79 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail s’applique
de werkgevers van de ondernemingen die ressorteren onder het aux employeurs des entreprises ressortissant à la Commission paritaire
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij de la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder « arbeiders » verstaat men : de arbeiders en arbeidsters On entend par « ouvriers » : les ouvriers et les ouvrières occupés en
tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de 3 juillet 1978 relative aux contrats de travail.
arbeidsovereenkomsten.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-529eb1e5026491ad1fa4269b (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen, behorend tot het Paritair Comité voor het bouwbedrijf, waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
HOOFDSTUK I. - Minimumleeftijd
```

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 40.[1 � 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst be�indigt zonder dringende reden v��r het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
� 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan v��r het verstrijken van de termijn zonder dringende reden be�indigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, � 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, v��r het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, be�indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
� 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
� 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
� 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-2f9d561492d4dde211c469bc (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 41.[1 � 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
� 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn.
� 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
� 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f1be18e32f2bae2305d5db04 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 42. De kwijting voor saldo van rekening door de werknemer afgegeven op het ogenblik dat de overeenkomst een einde neemt, betekent voor de werknemer niet dat hij van zijn rechten afziet.
HOOFDSTUK V. _ Bijzondere bepalingen betreffende de minderjarige werknemers.
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-3ded8916a024bcddd03c9fd6 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
om een einde te stellen aan de arbeidsovereenkomst (afdelingen 1 en 3 force majeure médicale pour mettre fin au contrat de travail (sections
van hoofdstuk V van de voormelde wet van 5 september 2001). 1ère et 3 du chapitre V de la loi du 5 septembre 2001) précitée.
HOOFDSTUK II. — Recht op outplacement CHAPITRE II. — Droit au reclassement professionnel
voor sommige oudere werknemers pour certains travailleurs âgés
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-0b878b415bae24256ef2479b (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 3. De arbeider wiens werkgever de arbeidsovereenkomst heeft Art. 3. L’ouvrier dont l’employeur a mis fin au contrat de travail et
beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment qui a atteint l’âge de 45 ans au moment où le congé est donné et qui
waarop het ontslag is gegeven en die geniet van een opzegtermijn of bénéficie d’un préavis inférieur ou d’une indemnité compensatoire de
een compenserende opzegvergoeding van minder dan 30 weken, heeft préavis inférieure à 30 semaines, a droit à une procédure de reclasse-
recht op outplacement-begeleiding zoals bepaald door deze collectieve ment professionnel telle qu’elle est fixée par cette convention collective
arbeidsovereenkomst, zonder afbreuk te doen aan de bepalingen van de travail, sans préjudice des dispositions de la convention collective de
collectieve arbeidsovereenkomst nr. 82bis van 17 juli 2007 en van travail no 82bis du 17 juillet 2007 et de la section 2 du chapitre V de la
afdeling 2 van hoofdstuk V van de wet van 5 september 2001 tot de loi du 5 septembre 2001 visant à améliorer le taux d’emploi des
verbetering van de werkgelegenheidsgraad van de werknemers. travailleurs.
Heeft eveneens recht op een outplacementbegeleiding zoals bepaald A également droit à une procédure de reclassement professionnel
in deze collectieve arbeidsovereenkomst, de arbeider die de leeftijd van telle que fixée par cette convention collective de travail, l’ouvrier qui a
40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen- atteint l’âge de 40 ans, qui bénéficie d’un préavis inférieur ou d’une
serende opzegvergoeding van minder dan 30 weken, en die behoort tot indemnité compensatoire de préavis inférieure à 30 semaines, et qui
de categorie I en IA. Deze maatregel wil voorkomen dat de arbeider appartient à la catégorie salariale I et IA. Cette mesure vise à éviter que
voortijdig de arbeidsmarkt verlaat. l’ouvrier quitte prématurément le marché du travail.
Commentaar bij artikel 3, lid 2 Commentaire sur l’article 3, alinéa 2
De sociale partners in de bouwsector vinden het passend en Les partenaires sociaux du secteur de la construction sont d’avis qu’il
noodzakelijk om de bedoelde 40-plussers van een outplacement te laten est approprié et nécessaire d’offrir le reclassement professionnel aux
genieten. Hierdoor wordt ervoor gezorgd dat ze de arbeidsmarkt niet ouvriers concernés âgés de 40 ans ou plus. De cette manière, il est
voortijdig verlaten, dit door de extra ondersteuning in verband met de assuré qu’ils ne quittent pas prématurément le marché du travail, grâce
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-dd6d9f4f925924ef38ada47a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
re-integratie in de bouwarbeidsmarkt, die bovendien sterk gekenmerkt au soutien supplémentaire dans la réintégration dans le marché du
wordt door de knelpuntberoepen. travail construction, qui est en plus caractérisé par des fonctions
critiques.
Een lagere leeftijd dan deze vervat in de collectieve arbeidsovereen- Un âge plus bas que dans la convention collective de travail no 82bis
komst nr. 82bis is gerechtvaardigd omdat de loopbaan in de bouwsector est justifié car la carrière professionnelle est plus courte dans le secteur
korter is. De leeftijd van 40 jaar is gekozen als de gemiddelde leeftijd de la construction. L’âge de 40 ans a été choisi comme un âge moyen à
vanaf wanneer de bedoelde arbeiders moeilijkheden ondervinden om partir duquel les ouvriers concernés éprouvent des difficultés à
een nieuwe job te vinden. Deze situatie doet zich in de regel niet voor retrouver un nouvel emploi. Cette situation ne se présente en général
bij arbeiders onder de 40 jaar. pas pour les ouvriers de moins de 40 ans.
Het recht op outplacement wordt uitgebreid tot arbeiders jonger dan Le droit au reclassement professionnel est étendu à des ouvriers de
45 jaar, die genieten van een opzegtermijn of een compenserende moins de 45 ans, qui bénéficient d’un préavis inférieur ou d’une
opzegvergoeding van minder dan 30 weken, op voorwaarde dat indemnité compensatoire de préavis inférieure à 30 semaines, à la
dergelijke begeleiding (1) het voorwerp uitmaakt van een akkoord op condition (1) qu’un tel accompagnement fasse l’objet d’un accord
ondernemingsvlak in geval van herstructurering of (2) bij bedrijven conclu au niveau de l’entreprise dans le cas d’une restructuration, ou
erkend in moeilijkheden of (3) bij sluiting of faling van de onderne- (2) qu’il s’agisse d’une entreprise reconnue comme étant en difficultés
ming. ou (3) en cas de fermeture ou de faillite de l’entreprise.
Voor de herplaatsing van de arbeiders die werden ontslagen ten Pour le reclassement professionnel d’ouvriers licenciés suite à une
gevolge van een faillissement zal Constructiv een beroep doen op de faillite, Constructiv fera appel aux moyens publics mis à disposition
publieke middelen die daarvoor ter beschikking worden gesteld pour ce type de situation (par exemple le ″Sociaal Interventiefonds″ du
(bijvoorbeeld Sociaal Interventiefonds van de VDAB, de Waalse VDAB, les ″cellules de reconversion″ wallonnes,...).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-866bc7abacc2acd323f1d8af (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 14. Wanneer de arbeider, die Constructiv verwittigd heeft dat Art. 14. Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un
hij een betrekking bij een nieuwe werkgever heeft, deze betrekking emploi auprès d’un nouvel employeur, perd cet emploi dans les trois
verliest binnen drie maanden na de indiensttreding, wordt op zijn mois suivant son entrée en service, la procédure de reclassement
verzoek de outplacementbegeleiding hervat en opnieuw aangevangen professionnel reprend à sa demande. Elle débute alors à la phase
in de fase waarin het outplacementprogramma werd onderbroken en pendant laquelle le programme de reclassement avait été interrompu et
voor de nog overblijvende uren. De arbeider dient zijn verzoek hiertoe pour les heures restantes. L’ouvrier doit adresser à cet effet sa demande
schriftelijk in bij Constructiv binnen een termijn van één maand na het par écrit à Constructiv dans un délai d’un mois suivant la perte de ce
verlies van de nieuwe dienstbetrekking. nouvel emploi.
De arbeider die ontslagen werd en een nieuwe betrekking heeft L’ouvrier qui a été licencié et qui a trouvé un nouvel emploi sans faire
gevonden zonder een beroep te hebben gedaan op het sectorale appel à la procédure sectorielle de reclassement professionnel, conserve
outplacement, behoudt het recht op een volledige outplacementbege- néanmoins le droit au programme complet d’aide au reclassement dans
leiding wanneer hij bij de nieuwe werkgever binnen het jaar ontslagen le cas où il serait licencié dans l’année par son nouvel employeur.
wordt.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-41f78b25fbc12f2017e5e2d7 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging- Art. 15. Lorsque l’aide au reclassement s’effectue pendant la presta-
stermijn worden vanaf het begin van de begeleiding de afwezigheids- tion du préavis, les jours d’absence, pris conformément à l’article 41 de
dagen, bepaald door artikel 41 van de wet van 3 juli 1978 betreffende de la loi du 3 juillet 1978 relative aux contrats de travail, prévus pour
arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin- rechercher un nouvel emploi, sont diminués, dès le début de l’aide au
derd met de uren van begeleiding ten belope van, naargelang het geval, reclassement, du nombre d’heures consacrées à l’aide au reclassement,
een halve arbeidsdag of een arbeidsdag per week. ce à concurrence, selon le cas, d’une demi-journée de travail ou d’une
journée de travail par semaine.
HOOFDSTUK V. — Specifieke bepalingen over het sectoraal outplacement in CHAPITRE V. — Dispositions spécifiques pour le reclassement professionnel
toepassing van de algemene regeling van outplacement sectoriel en application du régime général de reclassement professionnel
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-539e1c2df114f347df85d533 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 16. Voor de arbeiders die in toepassing van afdeling 1 van Art. 16. Pour les ouvriers qui, en application de la section 1ère du
hoofdstuk V van de voormelde wet van 5 september 2001 recht hebben chapitre V de la loi du 5 septembre 2001 précitée, ont droit à une aide
op een outplacementbegeleiding en waarvan de uitvoering door de au reclassement professionnel et dont la mise en œuvre a été confiée par
werkgever wordt toevertrouwd aan Constructiv, organiseert deze l’employeur à Constructiv, ce dernier organise une aide au reclassement
laatste een outplacementbegeleiding. Tijdens de uitvoering van deze professionnel. Lors de l’exécution de cette mission, Constructiv prendra
opdracht houdt Constructiv rekening met de kwaliteitscriteria die en compte les critères de qualité fixés par ou en vertu de l’article 11/4,
bepaald zijn door of krachtens artikel 11/4, § 2 van bovenvermelde wet § 2 de la loi du 5 septembre 2001 précitée.
van 5 september 2001.
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118681
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1eb2a3c6dc9aa0f6ae1c7595 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-06db199d5746754c256112d9 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation d’un
organisatie van een sectoraal outplacement. reclassement professionnel sectoriel.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1c22162b047433d3c85d1c9f (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 1 september 2024. Donné à Bruxelles, le 1er septembre 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 september 2023 Convention collective de travail du 14 septembre 2023
Organisatie van een sectoraal outplacement (Overeenkomst geregis- Organisation d’un reclassement professionnel sectoriel (Convention
treerd op 20 november 2023 onder het nummer 183902/CO/124) enregistrée le 20 novembre 2023 sous le numéro 183902/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-009f716ae960c5abc928a8c5 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers en arbeiders van de ondernemingen die tot de employeurs et ouvriers des entreprises relevant de la compétence de la
bevoegdheid behoren van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
118678 BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE
In deze collectieve arbeidsovereenkomst verstaat men onder : Dans cette convention collective de travail, on entend par :
- ″arbeiders″ : de arbeiders en arbeidsters; - ″ouvriers″ : les ouvriers et les ouvrières;
- ″Constructiv″ : het fonds voor bestaanszekerheid opgericht voor de - ″Constructiv″ : le fonds de sécurité d’existence institué pour le
sector van het bouwbedrijf (PC 124). secteur de la construction (CP 124).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-cee405e355afe2724b130933 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-756ad077f3e3ea466692ed3e (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 4. De aanvullende premie wordt betaald door de werkgever die Art. 4. La prime supplémentaire est payée par l’employeur qui peut
deze kan terugvorderen bij het sociaal fonds, inclusief de verschuldigde la récupérer auprès du fonds social, y compris la cotisation due par
werkgeversbijdrage. l’employeur.
De aanvragen tot terugbetaling kunnen ingediend worden tijdens de Les demandes de remboursement peuvent être introduites au cours
3 kalenderjaren die volgen op het kalenderjaar waarin de premies des 3 années calendriers suivant l’année calendrier au cours de laquelle
werden uitbetaald. les primes ont été payées.
Na afloop van deze periode vervalt het recht op terugbetaling. À l’issue de cette période le droit au remboursement s’éteint.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-a270bfe29fb49d05465928cd (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 17. Indien de arbeidsovereenkomst door de werkgever wordt Art. 17. Lorsque le contrat de travail est résilié par l’employeur
beëindigd met een opzegtermijn van minstens 30 weken, zijn de moyennant un préavis d’au moins 30 semaines, les dispositions
volgende bepalingen van toepassing : suivantes sont d’application :
- De outplacementbegeleiding heeft een duurtijd van 60 uren. De tijd - L’aide au reclassement professionnel a une durée de 60 heures. Le
die wordt besteed aan deze outplacementbegeleiding wordt aangere- temps qui est consacré à cette aide au reclassement professionnel est
kend op de tijd gedurende dewelke de arbeider met behoud van loon imputé sur la durée pendant laquelle le travailleur peut s’absenter du
van het werk mag wegblijven om een nieuwe dienstbetrekking te travail, avec maintien du salaire, afin de chercher un nouvel emploi en
zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978. vertu de l’article 41 de la loi du 3 juillet 1978 précitée.
- Binnen de 4 weken na de aanvang van de opzeggingstermijn doet - Dans un délai de 4 semaines après le début du délai de préavis,
de werkgever een outplacementaanbod door schriftelijk de concrete l’employeur fait par écrit une offre de reclassement reprenant les
gegevens mede te delen over de outplacementbegeleiding bij Constructiv. données concrètes relatives à l’accompagnement proposé par Cons-
tructiv.
- De arbeider beschikt over een termijn van 4 weken, te rekenen vanaf - A compter du moment où l’offre lui a été faite par l’employeur,
het tijdstip van het aanbod door de werkgever, om al dan niet zijn l’ouvrier dispose d’un délai de 4 semaines pour donner ou non son
schriftelijke instemming met dit aanbod te geven. De outplacementbe- consentement par écrit à cette offre. Le programme d’aide au reclasse-
geleiding mag slechts aangevat worden nadat de betrokken arbeider ment ne peut débuter qu’après que l’ouvrier concerné ait donné son
zijn instemming heeft gegeven. accord.
- In geval van instemming stelt de werkgever Constructiv in kennis - En cas d’accord, l’employeur transmet toutes les informations utiles
van alle nuttige gegevens over de ontslagen arbeider. Desgevallend concernant l’ouvrier licencié à Constructiv. Le cas échéant, l’employeur
meldt de werkgever de concrete en nuttige gegevens van de ontslagen transmet les informations concrètes et utiles concernant l’ouvrier
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-fe3f18ff4737f949c64ade3a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
arbeider aan de plaatselijke werkgeversorganisatie, vertegenwoordigd licencié à l’organisation patronale locale, représentée au sein de la
in het Paritair Comité voor het bouwbedrijf, welke op haar beurt Commission paritaire de la construction, qui à son tour les fait parvenir
Constructiv in kennis stelt. à Constructiv.
- Wanneer de arbeider, die Constructiv verwittigd heeft dat hij een - Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un emploi
betrekking bij een nieuwe werkgever heeft, deze betrekking verliest auprès d’un nouvel employeur perd cet emploi dans les trois mois
binnen drie maanden na de indiensttreding, wordt op zijn verzoek de suivant son entrée en service, l’aide au reclassement professionnel
outplacementbegeleiding aangevat of hervat. De arbeider dient zijn débute ou reprend à sa demande. L’ouvrier doit adresser à cet effet sa
verzoek hiertoe schriftelijk in bij Constructiv binnen een termijn van demande par écrit à Constructiv dans un délai d’un mois suivant la
één maand na het verlies van de nieuwe dienstbetrekking. In geval van perte de ce nouvel emploi. En cas de reprise, celle-ci débute à la phase
hervatting, vangt het outplacementprogramma aan voor de nog pendant laquelle le programme de reclassement professionnel avait été
overblijvende uren. De begeleiding neemt in elk geval een einde bij het interrompu et pour les heures encore restantes. L’aide au reclassement
verstrijken van de periode van twaalf maanden nadat zij werd prend en tout cas fin à l’expiration de la période de douze mois après
aangevat. qu’elle a débuté.
- De arbeider die, tijdens de opzeggingstermijn, aan de arbeidsover- - L’ouvrier qui, pendant le délai de préavis, met fin au contrat de
eenkomst een einde maakt met een verkorte opzeggingstermijn travail moyennant un préavis réduit lorsqu’il a trouvé un autre emploi,
wanneer hij een andere betrekking heeft gevonden, behoudt het recht conserve le droit de bénéficier d’une aide au reclassement professionnel
op een outplacementbegeleiding tot drie maanden nadat de arbeids- jusqu’à trois mois après que le contrat de travail chez son employeur
overeenkomst bij zijn vorige werkgever een einde heeft genomen. De précédent a pris fin. L’ouvrier doit adresser par écrit sa demande à cet
arbeider dient zijn verzoek hiertoe schriftelijk in bij Constructiv binnen effet à Constructiv dans un délai d’un mois suivant la perte de ce
een termijn van één maand na het verlies van de nieuwe dienstbetrek- nouvel emploi. Si l’aide au reclassement avait déjà débuté, la reprise
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-17033e0032462715d4293e1c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124), zoals gewijzigd en verlengd bij de collectieve arbeidsovereenkomsten van 26 juni 2023, van 3 juli 2025 en 11 december 2025 (registratienummers : 181721/CO/124, 194542/CO/124 en 197114/CO/124), wordt artikel 8 vervangen door de volgende bepaling :
"Art. 8. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 november 2022 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende de organisatie van het sectoraal outplacement
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b6ca515416c651065e621c86 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 24 vervangen door de volgende bepalingen :
"Art. 24. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026.
In afwijking op het vorige lid hebben de specifieke bepalingen over het sectoraal outplacement in toepassing van de bijzondere regeling wanneer de werkgever zich beroept op medische overmacht om een einde te stellen aan de arbeidsovereenkomst, alsook de terugbetaling van de kosten in het kader van deze regeling, een einde genomen op 31 maart 2024, gelet op de inwerkingtreding op 1 april 2024 van artikel 165 van de programmawet van 26 december 2022 (opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers).
Het paritair comité zal jaarlijks een evaluatie maken over de resultaten van de outplacementbegeleiding. Hiertoe zal Constructiv de nodige gegevens ter beschikking stellen.".
HOOFDSTUK IV. - Geldigheidsduur
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0ebf6cebaec868fc0a59dfe9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 10. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 27 augustus 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b9fb6dfb444d47445cce1e82 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-34f784e3a90d957b73674d61 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0501b979864c994a65b40cda (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 27 augustus 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198497/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c7eab7fa81c14d1aa65787b9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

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
Inhoudstafel van 21 september 2026
Numac : 2026201855
2026201855
```

### employment-contracts-act-1978 p-f77167a08001748b66b18ced (cited by lk-4a87503f-a2c6-45c5-a806-049693287cd9, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, � 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum ��n trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum ��n jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorie�n of de ondernemingstakken of voor de categorie�n van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978 p-b909ef42984111f801179c22 (cited by lk-4a87503f-a2c6-45c5-a806-049693287cd9, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11ter.(� 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(� 2. De bepalingen van � 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 � 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-39e2e9df92a433190e7978c6 (cited by lk-4a87503f-a2c6-45c5-a806-049693287cd9, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van ��n of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en ��n of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (context by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### recovery-act-social-provisions-1985-01-22 p-0fe3ba60e6cbc4876c8a6f6e (context by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
Onderafdeling 4 Gemeenschapppelijke bepalingen (... - ...)
```

### recovery-act-social-provisions-1985-01-22 p-f1701802dda98679fa9057fc (cited by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
Artikel 104. ( 01/10/2019 - ... )
[De werkgever kan de werknemer die geniet van (verv. KB nr. 424 van 1 augustus 1986, art. 8, I: 1 september 1986)][de toepassing van de artikelen 100, 100ter, 102, 102ter en van onderafdeling 3bis (verv. W. 17 mei 2019, art. 26, I: 1 oktober 2019)] [vervangen door een werknemer aangeworven met een vervangingsovereenkomst, bepaald bij artikel 11ter van de wet van 3 juli 1978, voor zover in geval van toepassing van artikel 102 de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.
In afwijking op dit artikel 11ter kan, in geval van toepassing van het eerste lid, de duur van de vervangingsovereenkomst twee jaar overschrijden (verv. KB nr. 424 van 1 augustus 1986, art. 8, I: 1 september 1986)].
```

### recovery-act-social-provisions-1985-01-22 p-b8633aa31e3e023be1bc9995 (context by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
Artikel 104bis. ( 10/11/2022 - ... )
[§1. De werkgevers die in toepassing van de artikelen 100 en 102 overgaan tot de vervanging van de werknemer door een volledig uitkeringsgerechtigde werkloze die uitkeringen geniet voor alle dagen van de week, kunnen voor de vervangers die zij in dienst nemen gedeeltelijk vrijgesteld worden van de werkgeversbijdragen voor sociale zekerheid bedoeld in artikel 38, §§ 3, 1° tot 7°, en 9°, en 3bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers of in artikel 2, §§ 3, 1° tot 5°, en 7°, en 3bis van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en er mee gelijkgestelden, in artikel 56, 1° en 2° van de wetten betreffende de schadeloosstelling voor beroepsziekten, gecoördineerd op 3 juni 1970, en in artikel 59, 1°, van de arbeidsongevallenwet van 10 april 1971.
De vrijstelling bedoeld in het eerste lid wordt, voor zover de vervanger deeltijds wordt tewerkgesteld, vastgesteld op 50 % gedurende het kwartaal van de indienstneming en de 4 daarop volgende kwartalen en op 25 % gedurende het 5e tot en met het 8e kwartaal volgend op dat van de aanwerving als de werkgever bij de Rijksdienst voor sociale zekerheid aangesloten is. Ze is vastgesteld op 50 % gedurende de maand van de indienstneming en de 14 daarop volgende maanden en op 25 % gedurende de 15e tot en met de 26e maand volgend op deze van de aanwerving als de werkgever bij het Nationaal Pensioenfonds voor mijnwerkers aangesloten is.
In afwijking van het tweede lid wordt, voor zover de vervanger in dienst wordt genomen na 31 december 1996 en deeltijds wordt tewerkgesteld in een onderneming met minder dan 50 werknemers, de vrijstelling bedoeld in het eerste lid vastgesteld op 75 % gedurende het kwartaal van de indienstneming en de 4 daarop volgende kwartalen en op 50 % gedurende het 5e tot en met het 8e kwartaal volgend op dat van de aanwerving als de werkgever bij de Rijksdienst voor sociale zekerheid aangesloten is. Ze is vastgesteld op 75 % gedurende de maand van de indienstneming en de 14 daarop volgende maanden en op 50 % gedurende de 15e tot en met de 26e maand volgend op deze van de aanwerving als de werkgever bij het Nationaal Pensioenfonds voor mijnwerkers aangesloten is. De periode die in acht genomen moet worden voor het bepalen van het aantal werknemers tewerkgesteld in de onderneming, word door de Koning bepaald (verv. W. 22 februari 1998, art.181, I: 1 april 1998)]. [Dit lid heeft uitwerking met ingang van 1 januari 1997 en houdt op van kracht te zijn op 1 januari 2001 (ing. W. 25 januari 1999, art. 41, I: 16 februari 1999)].
[De vrijstelling bedoeld in het eerste lid, wordt, voor zover de vervanger voltijds wordt tewerkgesteld, vastgesteld op 25 % gedurende het kwartaal van de indienstneming en de 4 daarop volgende kwartalen als de werkgever bij de Rijksdienst voor sociale zekerheid aangesloten is. Ze is vastgesteld op 25 % gedurende de maand van de indienstneming en de 14 daarop volgende maanden als de werkgever bij het National Pensioenfonds voor mijnwerkers aangesloten is (verv. W. 22 februari 1998, art.181, I: 1 april 1998)].
```

### recovery-act-social-provisions-1985-01-22 p-8b164ac12a9690a8ed7594b5 (context by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
Artikel 103. ( 01/10/2019 - ... )
[De termijn van de opzegging ter kennis gebracht aan de werknemer die zijn arbeidsprestaties overeenkomstig artikel 102 (verv. KB nr. 424 van 1 augustus 1986, art. 7, I: 1 september 1986)][en 102bis (ing. W. 22 december 1995, art. 15, I: 9 januari 1996)][en 102ter (ing. W. 17 mei 2019, art. 25, I: 1 oktober 2019)][heeft verminderd (verv. KB nr. 424 van 1 augustus 1986, art. 7, I: 1 september 1986)][... (opgeh. W. 20 juli 1991, art. 106, I: 11 augustus 1991)][, zal ingeval van eenzijdige beëindiging van de arbeidsovereenkomst door de werkgever, worden berekend alsof de werknemer zijn arbeidsprestaties niet had verminderd. Met de duur van deze opzegggingstermijn moet eveneens rekening worden gehouden bij het vaststellen van de vergoeding, bedoeld bij artikel 39 van de wet van 3 juli 1978 (verv. KB nr. 424 van 1 augustus 1986, art. 7, I: 1 september 1986)].
```

### recovery-act-social-provisions-1985-01-22 p-77f81d941c475ddb4d0ba3ca (cited by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
[Onderafdeling 3bis Toepassing van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en halvering van de arbeidsprestaties tot een halftijdse betrekking (ing. W. 10 augustus 2001, art. 16, I: 1 januari 2002)] (01/01/2002 - ...)
```

### recovery-act-social-provisions-1985-01-22 p-500012a630d3cbc70883dfad (context by lk-4a87503f-a2c6-45c5-a806-049693287cd9)

```text
Artikel 103bis. ( 01/01/2002 - ... )
[Deze onderafdeling is van toepassing op de werkgevers en de werknemers bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking (ing. W. 10 augustus 2001, art. 16, I: 1 januari 2002)].
```

### employment-contracts-act-1978 p-b7f0f1e0981122290032a7cc (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 � 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
� 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts be�indigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1� de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden ge�ist, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts, hetzij,
3� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts.
Indien uit de vaststelling van de preventieadviseur-arbeidsarts, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg. De meest gerede partij kan de procedure bedoeld in deze paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
� 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- � 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
� 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te be�indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.
[... 144 more characters]
```

### employment-contracts-act-1978 p-13374d765bda058856fcebb7 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of v��r het verstrijken van de termijn be�indigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of v��r het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of v��r het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid ge�erbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978 p-d0935fc0b74e442f23361c29 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-b6d862c453a7b753697767f4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 26. Tijdens de duur van zijn mandaat geniet de effectieve en Art. 26. Pendant la durée de son mandat, le délégué syndical effectif
plaatsvervangende syndicale afgevaardigde de bescherming tegen et suppléant bénéficie de la protection contre le licenciement prévue par
ontslag bepaald in artikel 27 of 28. Zijn tewerkstelling op een les articles 27 ou 28. Son affectation à un poste ou un lieu de travail
welbepaalde post of werkpunt wordt geregeld door overleg tussen het déterminé fait l’objet d’un contact entre le chef d’entreprise et la
ondernemingshoofd en de syndicale afvaardiging. délégation syndicale.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-dc0f8a05ba6409b5934353ca (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 27. Procedure wanneer geen comité voor preventie en bescher- Art. 27. Procédure lorsqu’aucun comité pour la prévention et la
ming op het werk wordt opgericht in de onderneming protection au travail n’a été institué dans l’entreprise
Overeenkomstig artikel 52 van de wet van 4 augustus 1996 betref- Conformément à l’article 52 de la loi du 4 août 1996 relative au
fende het welzijn van de werknemers bij de uitvoering van hun werk, bien-être des travailleurs lors de l’exécution de leur travail, la
is de syndicale afvaardiging ermee belast de opdrachten van het comité délégation syndicale est chargée de l’exercice des missions du comité
voor preventie en bescherming op het werk uit te oefenen wanneer in pour la prévention et la protection au travail lorsqu’aucun comité n’est
de onderneming geen comité is opgericht. institué dans l’entreprise.
In dat geval genieten de effectieve en plaatsvervangende leden van Dans cette situation, les membres effectifs et suppléants de la
de syndicale afvaardiging dezelfde bescherming als de personeelsafge- délégation syndicale bénéficient de la même protection contre le
vaardigden in de comités voor preventie en bescherming op het werk, licenciement que les délégués du personnel des comités pour la
zoals die wordt bepaald in de wet van 19 maart 1991 houdende prévention et la protection au travail, telle que prévue par la loi du
bijzondere ontslagregeling voor de personeelsafgevaardigden in de 19 mars 1991 portant un régime de licenciement particulier pour les
ondernemingsraden en in de comités voor veiligheid, gezondheid en délégués du personnel aux conseils d’entreprise et aux comités de
verfraaiing van de werkplaatsen en haar uitvoeringsbesluiten. sécurité, d’hygiène et d’embellissement des lieux de travail et de ses
arrêtés d’exécution.
Deze bescherming vangt aan op het tijdstip bedoeld in artikel 11, § 6 Cette protection débute au moment visé à l’article 11, § 6 et prend fin,
en loopt af overeenkomstig artikel 5, § 8 terzelfdertijd als het mandaat conformément à l’article 5, § 8, en même temps que le mandat du
van de vakbondsafgevaardigde, onverminderd de andersluidende délégué syndical, sous réserve des dispositions contraires de la
bepalingen in deze overeenkomst die tot gevolg hebben dat de présente convention qui ont pour effet de prolonger la protection
bescherming wordt verlengd na afloop van het mandaat. au-delà de l’échéance du mandat.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ba46353b7e9cf2eb1867ea4b (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Tijdens de hierboven bedoelde beschermingsperiode kunnen de Pendant la période de protection visée ci-avant, les délégués
vakbondsafgevaardigden slechts worden ontslagen om een dringende syndicaux ne peuvent être licenciés que pour un motif grave préala-
reden die vooraf door het arbeidsgerecht aangenomen werd of om blement reconnu par la juridiction du travail ou pour des raisons
economische of technische redenen die vooraf door het bevoegd d’ordre économique ou technique préalablement reconnues par l’organe
paritair orgaan werden erkend. paritaire compétent.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-5a6a002f60a546d68b7a3f2f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 28. § 1. Procedure wanneer een comité voor preventie en Art. 28. § 1er. Procédure lorsqu’un comité pour la prévention et la
bescherming op het werk is opgericht protection au travail est institué
Wanneer in de onderneming een comité voor preventie en bescher- Lorsqu’un comité pour la prévention et la protection au travail est
ming op het werk is opgericht, genieten de effectieve en plaatsvervan- institué dans l’entreprise, les membres effectifs et suppléants de la
gende leden van de syndicale afvaardiging de volgende bescherming délégation syndicale bénéficient de la protection contre le licenciement
tegen ontslag. suivante.
De werkgever die voorneemt een syndicale afgevaardigde te ont- L’employeur qui envisage de licencier un délégué syndical, pour
slaan om gelijk welke reden met uitzondering van dringende redenen, quel que motif que ce soit sauf pour motifs graves, en informe
verwittigt voorafgaandelijk de syndicale afvaardiging en de vakorga- préalablement la délégation syndicale ainsi que l’organisation syndi-
nisatie die de afgevaardigde als kandidaat heeft voorgedragen. Deze cale qui a présenté la candidature de ce délégué. Cette information se
verwittiging geschiedt per aangetekend schrijven dat uitwerking heeft fait par lettre recommandée sortant ses effets le troisième jour ouvrable
op de derde werkdag volgend op de datum van de verzending. suivant la date de son expédition.
De betrokken vakorganisatie beschikt over een termijn van zeven L’organisation syndicale intéressée dispose d’un délai de sept jours
werkdagen om mee te delen dat zij de geldigheid van de voorgenomen ouvrables pour notifier son refus d’admettre la validité du licenciement
afdanking weigert te aanvaarden. Deze mededeling geschiedt per envisagé. Cette notification se fait par lettre recommandée; la période
aangetekend schrijven. De periode van zeven werkdagen neemt een de sept jours ouvrables débute le jour où la lettre envoyée par
aanvang op de dag waarop het door de werkgever verzonden schrijven l’employeur sort ses effets.
uitwerking heeft.
Het uitblijven van reactie van de vakorganisatie moet beschouwd L’absence de réaction de l’organisation syndicale est à considérer
worden als een aanvaarding van de geldigheid van de voorgenomen comme une acceptation de la validité du licenciement envisagé.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-19854c31224edc96bc52e0d4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 5. De kandidaturen welke worden ingediend zonder de in dit § 5. Les présentations faites sans observer la procédure prévue par le
artikel voorgeschreven regels in acht te nemen, zijn ongeldig en geven présent article ne sont pas valables et ne procurent pas la protection
geen aanleiding tot de in de artikelen 26 tot en met 28 bepaalde contre le licenciement définie aux articles 26 à 28.
bescherming tegen ontslag.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35607ed97a34681c92f80867 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 6. Voor de regelmatig aangewezen kandidaten begint de in de § 6. Pour les candidats régulièrement désignés, la protection contre le
artikelen 26 tot en met 28 bepaalde bescherming tegen ontslag te lopen licenciement prévue par les articles 26 à 28 sort ses effets à partir de la
vanaf de postdatum vermeld op het aangetekend schrijven waarvan date postale de la lettre recommandée dont mention au § 1er, 2e alinéa.
sprake in § 1, 2de lid.
Wat de betwiste kandidaturen betreft, blijft de bescherming tegen Pour les candidatures faisant l’objet d’une contestation, la protection
ontslag van kracht gedurende de hele verzoeningsprocedure, zoals contre le licenciement est maintenue pendant toute la durée de la
bepaald in § 7. procédure de conciliation telle que décrite au § 7.
Deze bescherming tegen ontslag eindigt vanaf het ogenblik dat de La protection contre le licenciement cesse à partir du moment où la
verzoeningsprocedure leidt tot het intrekken van de betwiste kandida- procédure de conciliation aboutit au retrait de la candidature en litige.
tuur.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-3ed65203b8ed124748fa80a9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 7. Zo de moeilijkheden waarvan sprake in de voorafgaande § 7. Si les difficultés auxquelles il est fait état dans les paragraphes
paragrafen, niet op het gewestelijk vlak kunnen worden opgelost précédents ne peuvent être résolues sur le plan régional dans le mois
binnen de daarvoor bepaalde maand, wordt de kwestie ter kennis prévu à cet effet, le problème est porté à la connaissance du président
gebracht van de voorzitter van het paritair comité op initiatief van de de la commission paritaire à l’initiative de la partie la plus diligente.
meest gerede partij.
De voorzitter treft alle nuttig geachte maatregelen, inclusief de Le président prend toutes mesures jugées utiles, y compris la
eventuele samenroeping van een beperkt paritair comité, waarvan de convocation éventuelle d’une commission paritaire restreinte dont la
samenstelling telkens aan de partijen wordt overgelaten, zodat binnen composition est chaque fois laissée aux soins des parties, de façon à ce
de volgende maand uitspraak kan worden gedaan. qu’il soit statué dans le mois qui suit.
```

### welfare-act-1996 p-d69d4f9dff0449e2d535919f (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 51bis.[1 De berekening van het gemiddeld aantal gewoonlijk tewerkgestelde werknemers, bedoeld in de artikelen 49, 50 en 51, wordt uitgevoerd op basis van een door de Koning vastgestelde referentieperiode; in geval van overgang van onderneming krachtens overeenkomst, in de zin van afdeling 6 van dit hoofdstuk of in geval van overdracht onder gerechtelijk gezag, in de zin van afdeling 7 van dit hoofdstuk, tijdens deze referentieperiode, wordt er enkel rekening gehouden met het deel van de referentieperiode na de overgang krachtens overeenkomst of na de overdracht onder gerechtelijk gezag.]1
----------
(1)<W 2013-05-27/15, art. 53, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-b5b30a3430e48f925edb56d3 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 52. Wanneer in de onderneming geen Comité is opgericht, is de vakbondsafvaardiging ermee belast de opdrachten van de Comités uit te oefenen.
In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden. Deze bescherming vangt aan op de datum van het begin van hun opdracht en eindigt op de datum waarop de bij de volgende verkiezingen verkozen kandidaten worden aangesteld als lid van het Comité.
(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.) <L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>
```

### welfare-act-1996 p-caf16be21a8675f3b111cbbd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 53. In de ondernemingen waar noch een Comité, noch een vakbondsafvaardiging bestaat, nemen de werknemers zelf rechtstreeks deel aan de behandeling van vraagstukken die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, op welke wijze deze deelneming gebeurt.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-cf42d347efb6c8188580618f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 3. Dringende redenen § 3. Motif grave
Bij ontslag om dringende redenen wordt de syndicale afvaardiging En cas de licenciement pour motifs graves, la délégation syndicale
alsmede de vakorganisatie die de betrokken afgevaardigde heeft ainsi que l’organisation syndicale qui a présenté l’intéressé, en sont
voorgedragen daarvan onmiddellijk in kennis gesteld. informées immédiatement.
Dezelfde vergoeding als bepaald in § 2 moet worden uitbetaald La même indemnité que celle qui est prévue au § 2 doit être payée
wanneer de overeenkomst wordt beëindigd wegens zware fout van de lorsque le contrat prend fin en raison d’une faute grave de l’employeur,
werkgever die voor de afgevaardigde een reden is tot onmiddellijk qui constitue pour le délégué un motif de résiliation immédiate du
beëindigen van de overeenkomst waarvan de geldigheid door de contrat, dont la validité est reconnue par le tribunal du travail.
arbeidsgerechten word erkend.
Dit is eveneens het geval wanneer de werkgever de afgevaardigde Il en est également ainsi lorsque l’employeur a licencié le délégué
wegens dringende redenen heeft ontslagen en de bevoegde rechtbank pour motifs graves et que le tribunal compétent déclare le licenciement
het ontslag ongegrond verklaart. non fondé.
HOOFDSTUK XV. — Slotbepaling CHAPITRE XV. — Disposition finale
er
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ec31323c8b493b9fd0e22edc (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 29. § 1. Deze collectieve arbeidsovereenkomst vervangt deze Art. 29. § 1 . La présente convention collective de travail remplace
van 10 september 2015 (registratienummer : 129440/CO/124), gesloten celle du 10 septembre 2015 (numéro d’enregistrement : 129440/CO/124),
in het Paritair Comité voor het bouwbedrijf, betreffende het statuut van conclue au sein de la Commission paritaire de la construction, portant
de syndicale afvaardigingen. le statut des délégations syndicales.
Deze collectieve arbeidsovereenkomst treedt in werking op La présente convention collective de travail entre en vigueur le
1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd. 1er janvier 2016. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen mits een opzegging Elle peut être dénoncée par une des parties, moyennant un préavis de
van zes maanden betekend bij een ter post aangetekende brief gericht six mois. La dénonciation est signifiée par lettre recommandée à la
aan de voorzitter van het Paritair Comité voor het bouwbedrijf. poste, adressée au président de la Commission paritaire de la
construction.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-427e7797bc5dd34934f067cb (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. De mandaten van de syndicale afgevaardigden die werden § 2. Les mandats des délégués syndicaux qui avaient été désignés
aangewezen tijdens de geldigheidsduur van de collectieve arbeidsover- pendant la durée de validité de la convention collective de travail du
eenkomst van 29 januari 2004 (registratienummer 71692/CO/124) 29 janvier 2004 (numéro d’enregistrement 71692/CO/124) sont consi-
worden beschouwd als zijnde stilzwijgend hernieuwd voor de termij- dérés comme étant tacitement renouvelés pour les délais fixés par la
nen die zijn vastgesteld door deze collectieve arbeidsovereenkomst als présente convention collective de travail pour autant que l’employeur
de werkgever zich niet heeft verzet tegen deze hernieuwing binnen de ne se soit pas opposé à ce renouvellement dans le délai fixé par
termijn vastgesteld door artikel 5, § 7 van deze collectieve arbeidsover- l’article 5, § 7 de la présente convention collective de travail.
eenkomst.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 novembre 2016.
6 november 2016.
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2016/204630] [2016/204630]
6 NOVEMBER 2016. — Koninklijk besluit waarbij algemeen verbin- 6 NOVEMBRE 2016. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 15 octobre 2015, conclue au sein de la
15 oktober 2015, gesloten in het Paritair Subcomité voor het Sous-commission paritaire pour la maintenance technique, l’assis-
technisch onderhoud, bijstand en opleiding in de luchtvaartsector, tance et la formation dans le secteur de l’aviation, relative à
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ceb4a66a16b93fa75ede4fb9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-10cde32372a6a084adce8bd4 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 19 november 2015, du 19 novembre 2015, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het Commission paritaire de la construction, relative au statut des déléga-
statuut van de syndicale afvaardigingen. tions syndicales.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-531c1ef1ee8f4850f6b263bd (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 november 2016. Donné à Bruxelles, le 6 novembre 2016.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 19 november 2015 Convention collective de travail du 19 novembre 2015
Statuut van de syndicale afvaardigingen Statut des délégations syndicales
(Overeenkomst geregistreerd op 1 februari 2016 (Convention enregistrée le 1er février 2016
onder het nummer 131215/CO/124) sous le numéro 131215/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-a19ebfe23ec45f46cb65af4c (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
81912 BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE
HOOFDSTUK II. — Algemene bepalingen CHAPITRE II. — Dispositions générales
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35aba692f88ac19e553d518a (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-559f8f4d42669008ff2823fa (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 6. De werkgeversbijdrage wordt vanaf het eerste trimester Art. 6. La cotisation des employeurs est fixée, à partir du premier
van 2016 als volgt vastgesteld : trimestre 2016, de la façon suivante :
Basisbijdrage : 0,10 pct. Cotisation de base : 0,10 p.c.
```

### judicial-code-part-3-competence-1967 p-2c22664e9163c1cf46185141 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2013-12-26/36, art. 13, 220; Inwerkingtreding : 31-05-2014>
(3)<W 2014-05-15/06, art. 6, 226; Inwerkingtreding : 31-05-2014>
(4)<W 2014-03-26/33, art. 6, 230; Inwerkingtreding : 01-07-2014>
(5)<W 2013-07-30/23, art. 131, 233; Inwerkingtreding : 01-09-2014>
(6)<W 2018-04-15/14, art. 12, 291; Inwerkingtreding : 01-11-2018>
(7)<W 2018-04-27/18, art. 51,§1, 292; Inwerkingtreding : 01-11-2018>
(8)<W 2022-03-20/05, art. 22,1°, 316; Inwerkingtreding : 01-06-2022>
```

### judicial-code-part-3-competence-1967 p-0dad1acd886805f39558a1df (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 587bis.<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden;
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen;
[2 4°bis de vorderingen krachtens artikel 32decies, § § 2 en 3 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]2
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
Art. 587bis_VLAAMS_GEWEST.
<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen.
([1 5°]1 over de vorderingen tot staking en hij legt de maatregelen van openbaarmaking van zijn beslissing op die hij nodig acht, krachtens artikel 30 van het decreet van 10 juli 2008 houdende een kader voor het Vlaamse gelijkekansen- en gelijkebehandelingsbeleid.)<DVR 2008-07-10/56, art. 47, 162; Inwerkingtreding : 03-10-2008>
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(1)<DVR 2011-06-10/05, art. 5, 190; Inwerkingtreding : 14-07-2011>
```

### judicial-code-part-3-competence-1967 p-35777dbca29824d673aca680 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-d531b7ae57d54a75b5699b67 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
afdanking.
Indien de vakorganisatie weigert de geldigheid van de voorgenomen Si l’organisation syndicale refuse d’admettre la validité du licencie-
afdanking te aanvaarden, heeft de meest gerede partij de mogelijkheid ment envisagé, la partie la plus diligente a la faculté de soumettre le cas
het geval voor te leggen aan het Paritair Comité voor het bouwbedrijf. à l’appréciation de la Commission paritaire de la construction; l’exécu-
De maatregel tot afdanking mag niet worden uitgevoerd gedurende tion de la mesure de licenciement ne peut intervenir pendant soixante
zestig dagen vanaf de aanvraag om tussenkomst. jours à partir de la demande d’intervention.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-0b909aeca98d96e0ced10ccd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. Sanctie § 2. Sanction
Indien de werkgever een syndicale afgevaardigde onrechtmatig Si l’employeur licencie un délégué syndical de manière abusive, le
ontslaat, heeft de ontslagen afgevaardigde recht op een vaste vergoe- délégué licencié a droit à une indemnité forfaitaire. Cette indemnité
ding. Deze vergoeding is gelijk aan : équivaut à :
- twee jaar loon wanneer de afgevaardigde minder dan 10 jaar in de - deux ans de rémunération lorsque le délégué compte moins de
onderneming werkzaam is; 10 ans de service dans l’entreprise;
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81923
- drie jaar loon wanneer de afgevaardigde van 10 tot minder dan - trois ans de rémunération lorsque le délégué compte de 10 à moins
20 jaar in de onderneming werkzaam is; de 20 ans de service dans l’entreprise;
- vier jaar loon wanneer de afgevaardigde 20 jaar of langer in de - quatre ans de rémunération lorsque le délégué compte 20 années
onderneming werkzaam is. de service ou plus dans l’entreprise.
De vergoeding die verschuldigd is aan de afgevaardigde in de Toutefois, l’indemnité due aux délégués dans les entreprises occu-
onderneming met 30 tot 49 arbeiders wordt evenwel éénvormig pant de 30 à 49 ouvriers est uniformément fixée à deux ans de
bepaald op twee jaar loon. rémunération.
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### employment-contracts-act-1978 p-3c34db15efbda775644131ac (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20. De werkgever is verplicht :
1� de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen, inzonderheid, zo de omstandigheden dit vereisen en behoudens strijdige bepaling, door de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2� als een goed huisvader te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden met betrekking tot de veiligheid en de gezondheid van de werknemer en dat hem bij een ongeval de eerste hulpmiddelen verstrekt kunnen worden. Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;
3� het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;
4� de werknemer behoorlijk te huisvesten en gezond en voldoende voedsel te verstrekken, ingeval hij de verbintenis heeft aangegaan om hem kost en inwoning te verschaffen;
5� de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;
6� de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;
7� als een goed huisvader te zorgen voor het arbeidsgereedschap dat aan de werknemer toebehoort alsmede voor de persoonlijke voorwerpen welke door deze laatste in bewaring moeten worden gegeven; in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven.
```

### employment-contracts-act-1978 p-cfbcf3cb7046b79a69839825 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20bis.
<Opgeheven bij W 2022-10-07/09, art. 18, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
bre 1963 (Moniteur belge du 21 septembre 1963). verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad
van 21 september 1963).
Le paiement de l’indemnité pour usure d’outils est subordonné à la De betaling van de vergoeding wegens slijtage aan gereedschap
possession de la totalité des outils indiqués dans la liste. wordt afhankelijk gesteld van het bezitten van alle in de lijst
opgenomen werktuigen.
L’absence occasionnelle de certains outils non nécessaires à l’exécu- Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodza-
tion du travail du jour, ne peut être un motif de non-paiement de kelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag
l’indemnité. geen reden betekenen om de vergoeding niet te betalen.
Les indemnités doivent être payées deux fois par an, soit respective- De vergoedingen moeten tweemaal per jaar worden uitgekeerd, dit
ment au 15 avril et au 15 octobre (lorsque l’ouvrier cesse d’appartenir wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de
à l’entreprise, il faut lui payer la somme due en même temps que le arbeider niet meer tot het bedrijf behoort, dient men hem het
décompte final de salaire). verschuldigde bedrag uit te betalen tegelijk met de eindloon-
afrekening).
B. Fourniture d’outils B. Verlening van gereedschap
Les entreprises de gros œuvre sont tenues de fournir la totalité des De ruwbouwondernemingen zijn verplicht aan de grondwerkers en
outils dont les ouvriers terrassiers et ferrailleurs ont besoin pour ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun
effectuer leur travail. werk nodig hebben.
CHAPITRE IV. — Logement et nourriture HOOFDSTUK IV. — Kost en huisvesting
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 5. L’employeur peut se soustraire à l’obligation prévue à Art. 5. De werkgever kan zich door uitkering van een vergoeding
l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de voor kost en huisvesting per werkdag, van de verplichting voorzien bij
logement et d’une indemnité de nourriture. artikel 4 kwijten.
Le montant des indemnités valables à partir du 1er juillet 2014 s’élève De vergoedingen geldig vanaf 1 juli 2014 bedragen :
à:
- indemnité de logement : 12,47 EUR; - huisvestingsvergoeding : 12,47 EUR;
- indemnité de nourriture : 26,11 EUR. - kostvergoeding : 26,11 EUR.
Ces montants sont adaptés chaque trimestre à l’évolution de l’indice Deze bedragen worden bij het begin van elk kwartaal aangepast aan
des prix à la consommation. Les nouveaux montants des indemnités de evolutie van het indexcijfer der consumptieprijzen. De nieuwe
sont égaux aux montants de base, multipliés par le nouvel indice et bedragen van de vergoedingen zijn gelijk aan de basisbedragen
divisés par l’indice de départ. vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het
aanvangsindexcijfer.
Pour l’application de l’alinéa 3, il faut entendre par : Voor de toepassing van het 3de lid wordt verstaan onder :
- ″montants de base″ : les montants en vigueur au 1 juillet 2014;
er
- ″basisbedragen″ : de bedragen geldig op 1 juli 2014;
- ″le nouvel indice″ : la moyenne des indices des prix à la - ″het nieuwe indexcijfer″ : het gemiddelde van de indexcijfers van de
consommation des 2 premiers mois du trimestre qui précède le consumptieprijzen voor de eerste 2 maanden van het kwartaal
trimestre au cours duquel l’adaptation a lieu; voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- ″l’indice de départ″ : 100,355. - ″het aanvangsindexcijfer″ : 100,355.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-408aba2b2bdc7d3e78f698aa (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
effectif est due aux ouvriers charpentiers et charpentiers-coffreurs 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
occupés dans les entreprises de gros oeuvre, en possession sur le timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen,
chantier des outils figurant sur la liste qui les concerne. die op de bouwplaats in het bezit zijn van het gereedschap, vermeld in
de lijst die op hen betrekking heeft.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23727
6o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 6o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers maçons en possession sur le chantier des 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
outils figurant sur la liste qui les concerne. metselaars, die op de bouwplaats in het bezit zijn van het gereedschap,
vermeld in de lijst die op hen betrekking heeft.
7o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 7o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers scieurs de pierre blanche, tailleurs de pierre 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
blanche, sculpteurs du bâtiment et sculpteurs ornemanistes qui utili- witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornament-
sent leurs propres outils pour exécuter leur travail. werkers, die met eigen gereedschap werken.
8o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 8o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers carreleurs en possession des outils figurant 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
sur la liste qui les concerne. bevloerders, die in het bezit zijn van het gereedschap, vermeld in de
lijst die op hen betrekking heeft.
Les listes d’outils dont question ci-avant sont celles reprises à De gereedschapslijsten waarvan hierboven sprake zijn die welke het
l’article 3 de la décision du 27 juin 1963 de la Commission paritaire de voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van
la construction, rendue obligatoire par l’arrêté royal du 5 septem- het Paritair Comité voor het bouwbedrijf, algemeen verbindend
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-87eb9dd7bed8e7ac61130178 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 3. A. Indemnité pour usure d’outils Art. 3. A. Vergoeding voor slijtage aan gereedschap
1o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 1o Een vergoeding voor slijtage aan gereedschap ten belope van
effectif est due aux ouvriers marbriers et tailleurs de pierre en 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
possession des outils figurant respectivement sur les listes qui les marmerbewerkers en steenhouwers, die in het bezit zijn van het
concernent. gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 2o Een vergoeding voor slijtage aan gereedschap ten belope van
effectif est due aux ouvriers menuisiers, charpentiers et escaliéteurs, 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
occupés dans les entreprises de menuiserie, en possession des outils schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijn-
figurant respectivement sur les listes qui les concernent. werkerij, en in het bezit van het gereedschap, vermeld in de lijsten die
op hen betrekking hebben.
3o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 3o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers plombiers-zingueurs en possession des 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
outils, en bon état, figurant sur la liste qui les concerne. loodgieters-zinkbewerkers, die in het bezit zijn van het in goede staat
verkerende gereedschap, vermeld in de lijst die op hen betrekking
heeft.
4o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 4o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers plafonneurs en possession des outils 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
figurant sur la liste qui les concerne. stukadoors, die in het bezit zijn van het gereedschap, vermeld in de lijst
die op hen betrekking heeft.
5o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 5o Een vergoeding wegens slijtage aan gereedschap ten belope van
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-2070dd04b192864bc462a631 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 2. Les employeurs sont tenus de fournir des vêtements de Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen
protection contre la pluie et le froid aux ouvriers soumis à de en koude ter beschikking te stellen van de arbeiders die aan dergelijk
semblables intempéries. Les vêtements doivent offrir la protection telle weer zijn blootgesteld. De kledij moet de bescherming geven zoals
que déterminée dans le RGPT, le codex sur le bien-être au travail et la bepaald in het ARAB, de codex over het welzijn op het werk en de
loi du 4 août 1996 sur le bien-être et ses arrêtés d’exécution welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
CHAPITRE III. — Outils HOOFDSTUK III. — Gereedschap
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2013 et cesse de produire ses effets le 31 décembre 2014. 1 januari 2013 en houdt op van kracht te zijn op 31 december 2014.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201112] [2015/201112]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014 conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à diverses condi- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tions de travail (1) diverse arbeidsvoorwaarden (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 6. En application des articles 4bis, 4ter et 4quater de la convention Art. 6. Met toepassing van de artikelen 4bis, 4ter en 4quater van
collective de travail n° 17, telle que modifiée par la convention collectieve arbeidsovereenkomst nr. 17, zoals gewijzigd door collectieve
collective de travail n° 17tricies du 19 décembre 2006, le droit au arbeidsovereenkomst nr. 17tricies van 19 december 2006, wordt het
complément d’entreprise accordé aux travailleurs licenciés dans le recht op de bedrijfstoeslag toegekend aan de werknemers die ontslagen
cadre de la présente convention collective de travail est maintenu à werden in het kader van deze collectieve arbeidsovereenkomst behou-
charge du dernier employeur, lorsque ces travailleurs reprennent le den ten laste van de vorige werkgever, wanneer deze werknemers het
travail comme salarié auprès d’un employeur autre que celui qui les a werk als loontrekkende hervatten bij een andere werkgever dan die
licenciés et n’appartenant pas à la même unité technique d’exploitation welke hen ontslagen heeft en die niet behoort tot dezelfde technische
que l’employeur qui les a licenciés. bedrijfseenheid als de werkgever die hen ontslagen heeft.
Le droit au complément d’entreprise accordé aux travailleurs licen- Het recht op de bedrijfstoeslag toegekend aan de werknemers die
ciés dans le cadre de la présente convention collective de travail est ontslagen zijn in het kader van deze collectieve arbeidsovereenkomst
également maintenu à charge du dernier employeur, en cas d’exercice wordt eveneens behouden ten laste van de vorige werkgever in geval
d’une activité indépendante à titre principal à condition que cette van uitoefening van een zelfstandige hoofdactiviteit, op voorwaarde
activité ne soit pas exercée pour le compte de l’employeur qui les a dat deze activiteit niet uitgeoefend wordt voor rekening van de
licenciés ou pour le compte d’un employeur appartenant à la même werkgever die hen ontslagen heeft of voor rekening van een werkgever
unité technique d’exploitation que l’employeur qui les a licenciés. die behoort tot dezelfde technische bedrijfseenheid als de werkgever
die hen ontslagen heeft.
Les travailleurs visés dans le présent article conservent le droit au De werknemers bedoeld in dit artikel behouden het recht op de
complément d’entreprise une fois qu’il a été mis fin à leur occupation bedrijfstoeslag zodra een einde werd gemaakt aan hun tewerkstelling
dans les liens d’un contrat de travail ou à l’exercice d’une activité in het kader van een arbeidsovereenkomst of van de uitoefening van
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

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
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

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

### employment-contracts-act-1978 p-c275dc6a28bdc368696469ea (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-c86ff20ac22c38d41a6b4147 (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978 p-f219dc6de6b8fd8e22efb4ef (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978 p-843c0aaa7c8cd9222253362a (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8. Wanneer werknemers, aangeworven onder de in de artikelen 2, 3, 4 en 5 gestelde voorwaarden, verplicht zijn, met het oog op de uitvoering van de overeengekomen arbeid, groepen of ploegen van werknemers te organiseren of te leiden, wordt van rechtswege vermoed dat zij handelen als gevolmachtigde van de werkgever in hun betrekkingen met de werknemers die de groepen of ploegen vormen.
Het tegenbewijs is niet toegelaten.
```

### employment-contracts-act-1978 p-2b08e756e6df44a641e37579 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 9. De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt.
Is er geen geschrift waaruit blijkt dat de arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is gesloten, dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd.
De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorie�n van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard.
```

### employment-contracts-act-1978 p-444497f8c536a59fe5c208af (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 10. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd hebben afgesloten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, worden zij verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan, behalve wanneer de werkgever het bewijs levert dat deze overeenkomsten gerechtvaardigd waren wegens de aard van het werk of wegens andere wettige redenen.
(De Koning kan de gevallen bepalen waarin de werkgever dit bewijs niet mag leveren.
De bepalingen van dit artikel zijn ook van toepassing op de overeenkomsten voor een duidelijk omschreven werk.) <W 1989-12-22/31, art. 188, 019; Inwerkingtreding : 09-01-1990>
```

### flexi-job-act-2015-11-16 p-769088125754519f89086873 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 7.Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst als bedoeld [1 in artikel 7, 2°, van de wet]1 van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Bij ontstentenis van de in artikel 6 opgesomde vermeldingen in de betrokken overeenkomst, kunnen de arbeidsovereenkomsten die in dat kader worden gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
----------
(1)<W 2018-12-21/49, art. 44, 008; Inwerkingtreding : 27-01-2019>
Onderafdeling 2. - De arbeidsovereenkomst
```

### flexi-job-act-2015-11-16 p-eb26e03cd475b85bf7f22b56 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk.
```

### flexi-job-act-2015-11-16 p-484f8869d57f52545d8fc443 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 9. De flexi-jobarbeidsovereenkomst wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft.
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-7a078f2e8fc904fcd4368fb3 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
----------
(1)<W 2017-12-25/01, art. 37, 005; Inwerkingtreding : 01-01-2018>
Onderafdeling 1. - De raamovereenkomst.
```

### flexi-job-act-2015-11-16 p-303ced4ca7b4752238fddeef (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 6.De werknemer en de werkgever sluiten voorafgaandelijk aan de aanvang van de eerste tewerkstelling een raamovereenkomst die ten minste de volgende vermeldingen bevat :
a) de identiteit van de partijen;
b) de wijze waarop en de voorafgaande termijn waarbinnen de flexi-jobarbeidsovereenkomst door de werkgever aan de werknemer moet worden voorgesteld;
c) een beknopte beschrijving van de uit te oefenen functie(s);
d)[1 het basisloon als bedoeld in artikel 3, 2° met inachtneming van het minimum zoals bepaald bij artikel 5;]1
e) de tekst van artikel 4, § 1.
Bij ontstentenis van een raamovereenkomst die voldoet aan de bepalingen van het eerste lid, kan de arbeidsovereenkomst die in dat kader wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
----------
(1)<W 2015-12-26/03, art. 3, 002; Inwerkingtreding : 01-12-2015>
```

### fod-waso-flexi-job-contract p-fc929c8e20320e1c90ae2658 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Welke afwijkende bepalingen zijn van toepassing in het arbeidsrecht?
In het kader van een flexi-job moeten twee overeenkomsten gesloten worden: een voorafgaandelijke raamovereenkomst en een flexi-jobarbeidsovereenkomst. Na het sluiten van de raamovereenkomst wordt een flexi-jobarbeidsovereenkomst gesloten voor elke tewerkstelling van de werknemer.
```

### fod-waso-flexi-job-contract p-86dc2c61b0175bf32a27557a (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Raamovereenkomst
Een raamovereenkomst moet gesloten worden tussen de werkgever en de werknemer voor de aanvang van de eerste tewerkstelling.
Deze overeenkomst moet schriftelijk worden vastgesteld en bepaalde vermeldingen bevatten:
de identiteit van de partijen;
de wijze waarop en de termijn waarbinnen de flexi-jobovereenkomst door de werkgever aan de werknemer moet worden voorgesteld;
een beknopte beschrijving van de uit te oefenen functie(s);
het basisloon;
de tekst van artikel 4, § 1, van de voormelde wet 16 november 2015, namelijk het artikel gewijd aan de voorwaarde van een tewerkstelling van 4/5 gedurende het referentiekwartaal, tenzij de flexi-jobwerknemer gepensioneerd is.
Wanneer de werknemer een uitzendkracht is, moet deze raamovereenkomst niet worden opgemaakt. In dat geval worden de hierboven opgesomde vermeldingen opgenomen in de arbeidsovereenkomst voor uitzendarbeid.
Bij ontstentenis van een raamovereenkomst die voldoet aan voormelde bepalingen, kan de arbeidsovereenkomst die wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
```

### fod-waso-flexi-job-contract p-744127048429e5d3882dfe63 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Flexi-jobarbeidsovereenkomst
Een flexi-jobarbeidsovereenkomst wordt tussen de werkgever en de flexi-jobwerknemer gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk.
Deze arbeidsovereenkomst valt onder de toepassing van het algemeen arbeidsrecht, behalve voor wat betreft de hieronder toegelichte wettelijke afwijkingen.
Zo kan de flexi-jobarbeidsovereenkomst niet enkel schriftelijk gesloten worden maar ook mondeling.
Daarnaast gelden bepaalde uitzonderingen wanneer de flexi-jobwerknemer met een variabel deeltijds werkrooster werkt. In dit geval:
is het toezicht op de afwijkingen op het normale werkrooster van de deeltijdse werknemers niet van toepassing (art. 160 tot 169 van de programmawet van 22 december 1989);
is het verbod arbeid te doen of te laten verrichten buiten de arbeidstijd zoals bedoeld in artikel 38bis van de arbeidswet van 16 maart 1971, niet van toepassing.
De raamovereenkomst en de flexi-jobarbeidsovereenkomst moeten worden bijgehouden door de werkgever op de plaats van de tewerkstelling van de flexi-jobwerknemer.
```

### flexi-job-act-2015-11-16 p-aceca4e3bcc3b0310979d3a3 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Nieuw beleid [1 ...]1
----------
(1)<W 2017-12-25/01, art. 32, 005; Inwerkingtreding : 01-01-2018>
Afdeling 1. - Toepassingsgebied en definities
```

### flexi-job-act-2015-11-16 p-c1e140d997c865da3fc9c4f9 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2.[1 § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bi
[... 4466 characters after]
```

### flexi-job-act-2015-11-16 p-c900990aa62751af051ab281 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 3.Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten wordt verstaan onder:
1° flexi-job: de tewerkstelling in het kader van een raamovereenkomst als bedoeld in artikel 6 of een overeenkomst als bedoeld in artikel 7;
2° [1 flexiloon : het basisloon, zijnde een nettoloon ter vergoeding van een prestatie geleverd in het kader van een flexi-job als bedoeld in de bepaling onder 1°, aangevuld met alle vergoedingen, premies en voordelen van welke aard ook die door de werkgever toegekend worden ter vergoeding van diezelfde prestatie, en waarop overeenkomstig artikel 14, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 23, tweede lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en hun uitvoeringsbepalingen, sociale bijdragen verschuldigd zijn.]1
3° flexi-jobwerknemer: een werknemer tewerkgesteld met een flexi-jobarbeidsovereenkomst in het kader van een raamovereenkomst als bedoeld in artikel 6 of een overeenkomst als bedoeld in artikel 7;
4° flexi-jobarbeidsovereenkomst: de arbeidsovereenkomst, onderworpen aan de regels van afdeling 3, en die wordt gesloten tussen een werkgever en een werknemer die voldoet aan de voorwaarden bepaald bij artikel 4.
Wordt gelijkgesteld met een flexi-jobarbeidsovereenkomst, de overeenkomst gesloten, onder dezelfde voorwaarden, tussen een uitzendkantoor en een uitzendkracht, op voorwaarde dat de activiteit van de gebruiker ressorteert [2 onder een van de paritaire comités bedoeld in artikel 2, eerste lid, of onder het Waarborg- en Sociaal Fonds als bedoeld in artikel 2, tweede lid]2;
5° [3 overuur in de horecasector: ieder overuur bedoeld in artikel 25bis van de arbeidswet van 16 maart 1971 gepresteerd bij de werkgever of, in geval van uitzendarbeid, bij de gebruiker van wie de activiteit ressorteert onder het Paritair Comité voor het hotelbedrijf (PC 302), die in elke plaats van uitbating gebruik maakt van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit heeft aangegeven bij de belastingadministratie en ieder overuur bedoeld in artikel 26bis, § 2bis, van de arbeidswet van 16 maart 1971 gepresteerd bij een werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het Paritair Comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, voor een totaal van 360 uren die met toepassing van deze of een van deze artikelen worden gepresteerd en voor zover er sprake is van een voltijdse tewerkstelling;]3
6° flexivakantiegeld: het vakantiegeld verschuldigd voor een prestatie geleverd in het kader van een flexi-job als bedoeld in de bepaling onder 1°.
[2 7° : gepensioneerde : de persoon die een pensioen geniet, als bedoeld in artikel 68, § 1, eerste lid, a) [4 ...]4, van de wet van 30 maart 1994 houdende sociale bepalingen, met uitzondering van de overgangsuitkering.]2
----------
(1)<W 2015-12-26/03, art. 90, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2017-12-25/01, art. 34, 005; Inwerkingtreding : 01-01-2018>
(3)<W 2018-01-15/02, art. 48, 007; Inwerkingtreding : 15-02-2018>
(4)<W 2023-12-22/06, art. 157, 014; Inwerkingtreding : 01-01-2023>
Afdeling 2. - Voorwaarden [1 voor de uitoefening van een flexi-job]1
----------
(1)<W 2017-12-25/01, art. 35, 005; Inwerkingtreding : 01-01-2018>
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### pc124-cao-2026-10-15-flexi-jobs p-6f96d149865dec9f0607a729 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 3. Een flexi-job tewerkstelling als Article 3. L'occupation dans le cadre d'un flexi-
arbeider door een onderneming bedoeld in job en tant qu'ouvrier par une entreprise visée à
```

### pc124-cao-2026-10-15-flexi-jobs p-7298866a6eadbe7abb337dc1 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un
tijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés
werkzaamheden met betrekking tot het à la réalisation de l'ouvrage, tels que visés à
realiseren van het bouwwerk, zoals bedoeld in l'article 50bis de l'arrêté royal du 25 janvier 2001
```

### pc124-cao-2026-10-15-flexi-jobs p-fd31282f00801ccb013ac038 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 50bis van het koninklijk besluit van 25 concernant les chantiers temporaires ou
januari 2001 betreffende de tijdelijke of mobiele mobiles, et pour lesquels l'employeur est tenu
bouwplaatsen, en waarvoor de werkgever de fournir une formation de base en sécurité.
gehouden is een basisveiligheidsopleiding te
verstrekken.
De uitsluiting bedoeld in het vorig lid impliceert L'exclusion visée à l'alinéa précédent implique
dat voor alle andere activiteiten de que, pour toutes les autres activités, les
ondernemingen bedoeld in artikel 1 flexi-job entreprises visées à l'article 1er peuvent
overeenkomsten kunnen afsluiten in conclure des contrats flexi-job conformément à
overeenstemming met de voormelde wet van 16 la loi précitée du 16 novembre 2015.
november 2015.
```

### pc124-cao-2026-10-15-flexi-jobs p-3b75581616381826aee85d26 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 4. In afwijking op de uitsluiting bepaald in Article 4. Par dérogation à l'exclusion prévue à
```

### pc124-cao-2026-10-15-flexi-jobs p-8b0f6ed37977fcfbed76c1f2 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 3, 1e lid mogen gepensioneerden onder l'article 3, alinéa 1er, les pensionnés peuvent,
bepaalde voorwaarden wel met een flexi-job sous certaines conditions, être engagés sous
overeenkomst worden aangeworven door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 voor de in l'article 1er pour les travaux visés à l'article 3,
```

### pc124-cao-2026-10-15-flexi-jobs p-d4e3db47c08c1d863046aa36 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 3, 1 e lid bedoelde werkzaamheden: alinéa 1er:
Om een flexi-job overeenkomst te kunnen Pour pouvoir conclure un contrat flexi-job pour
aangaan voor de in artikel 3, 1e lid bedoelde les travaux visés à l'article 3, alinéa 1er, le
werkzaamheden moet de gepensioneerde pensionné doit satisfaire aux conditions
voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité
basisveiligheidsopleiding zoals bepaald in prévues à l'article 50bis de l'arrêté royal du 25
```

### pc124-cao-2026-10-15-flexi-jobs p-9e5fd1d257cf07c94ef1355c (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 50bis van het koninklijk besluit van 25 janvier 2001 concernant les chantiers
januari 2001 betreffende de tijdelijke of mobiele temporaires ou mobiles.
bouwplaatsen.
Onder gepensioneerden worden zowel diegene Par pensionnés, il y a lieu d'entendre tant les
die het wettelijk pensioen als diegene die een personnes bénéficiant de la pension légale que
vervroegd pensioen genieten bedoeld. celles bénéficiant d'une pension anticipée.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 2
Verantwoording van de uitsluitingscriteria en het Justification des critères d'exclusion et de la
onderscheid distinction
De ondertekenende partijen wensen de Les parties signataires souhaitent motiver
gedeeltelijke uitsluiting en het onderscheid dat l'exclusion partielle et la distinction opérée à cet
daarbij gemaakt wordt als volgt te motiveren: égard comme suit :
De ondertekenende partijen wensen flexi-jobs Les parties signataires souhaitent exclure en
voor het uitvoeren van werkzaamheden op premier lieu les flexi-jobs pour effectuer des
tijdelijke of mobiele bouwplaatsen in de eerste travaux sur des chantiers temporaires ou
plaats uit te sluiten om redenen die te maken mobiles pour des raisons liées à la sécurité et au
hebben met de veiligheid en het welzijn van de bien-être des travailleurs. Travailler en sécurité
werknemers. Veilig werken op bouwplaatsen en sur les chantiers et éviter les accidents du travail
het vermijden van arbeidsongevallen is de constitue la priorité absolue des parties
absolute topprioriteit voor de ondertekenende signataires. Le caractère temporaire et
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### temporary-work-act-1987 p-5e6dd55c3438e9e5ac0e2235 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(� 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(� 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indie
[... 3975 characters after]
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987 p-e04a92885deedab6ceea2b3f (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8.[1 � 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2�, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
� 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
� 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1� [2 ...]2
2� het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3� de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2�;
4� het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
� 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17� en 18�, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978 p-68b0e3a6a809e35a3f9f86e6 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comit�s en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comit�s, op voorstel van de Nationale Arbeidsraad, sommige categorie�n studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978 p-2f037d3b3e6ba41e0e443398 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978 p-5ad197333388febbdcc13622 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1� de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2� de datum van het begin en het einde van de uitvoering van de overeenkomst;
3� de plaats van de uitvoering van de overeenkomst;
(4� een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5�) de arbeidsduur per dag en per week;
(6�) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7�) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8�) het tijdstip waarop het loon wordt uitbetaald;
(9�) [2 ...]2
(10�) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11�) het bevoegde paritair comit�.
(12� de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13� de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14� de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15� in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16� in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comit� [1 voor preventie en bescherming op het werk]1;
17� in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18� het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19� het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
```

### employment-contracts-act-1978 p-07d92cd5d30ad2ceba99e8f4 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comit� kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978 p-de9dc74577365114457ab1a0 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978 p-01e2236eda6aa43a6844a5cb (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11. <W 1985-07-17/41, art. 2, 010> Zo na het verstrijken van de termijn de partijen voortgaan met de uitvoering van de overeenkomst, dan gelden voor deze overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
```

### fod-waso-flexi-job-contract p-1d76f262cc08fadc971732e4 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Op welke verloning heeft de flexi-jobwerknemer recht?
De werknemer heeft recht op een flexiloon en een flexivakantiegeld (ten belope van 7,67% van het flexiloon) dat samen met het flexiloon wordt uitbetaald.
Het flexiloon bestaat uit een basisloon (uurloon) ter vergoeding van de prestatie geleverd in het kader van de flexi-job, aangevuld met alle vergoedingen, premies en voordelen van welke aard ook die door de werkgever toegekend worden ter vergoeding van diezelfde prestatie en waarop overeenkomstig de regelgeving inzake sociale zekerheid normale sociale bijdragen verschuldigd zijn.
Flexi-jobwerknemers hebben, behoudens andersluidende bepalingen, op dezelfde wijze als andere werknemers recht op vergoedingen, premies en voordelen, ten minste voor zover zij voldoen aan de voorwaarden gesteld door de rechtsbron die deze vergoedingen, premies en voordelen toekent.
Het flexiloon is onderworpen aan de volgende loongrenzen.
```

### labour-act-2026-05-18 p-c1973d30ccdf5090c9c3b93a (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 7. In artikel 7octies van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij de wet van 22 december 2003 en vervangen bij de wet van 22 december 2008, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt de zin "Er kan worden afgeweken van de verplichting om een arbeidsovereenkomst voor deeltijdse arbeid te sluiten met een wekelijkse arbeidsduur van ten minste een derde van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemer zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten." opgeheven;
2° in het derde lid worden de woorden "zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten" opgeheven.
```

### labour-act-2026-05-18 p-d8ee8cb71926dcacf922c9ab (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 8. In artikel 1, eerste lid van het koninklijk besluit van 21 december 1992 betreffende de afwijkingen van de minimale wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemers vastgesteld bij artikel 11bis van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij het koninklijk besluit van 23 september 2022, worden in de inleidende zin de woorden "op een derde van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers" opgeheven.
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-47f88950b4c8709eaa6e7471 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 12. In dezelfde wet wordt een artikel 37/11 ingevoegd, luidende :
"Art. 37/11. In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.".
Afdeling 2. - Wijzigingsbepalingen
```

### unified-status-act-2013-12-26 p-3f64f6b79eb92a3933d93278 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 13. In artikel 22bis, § 6, eerste lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2006, worden de woorden "tijdens de proefperiode" vervangen door de woorden "gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst".
```

### unified-status-act-2013-12-26 p-17be64f789f9aa7b9e503d9c (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 14. In artikel 39, § 1, van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "59, 82, 83, 84 en 115" vervangen door de woorden "37/2, 37/5, 37/6 en 37/11";
2° na het tweede lid worden de volgende twee leden ingevoegd :
"Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.".
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-5460b4850f86f3cada92aa4b (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 3. In de voormelde collectieve arbeidsovereenkomst van Art. 3. Dans la convention collective de travail précitée du 12 juin 2014
12 juni 2014 betreffende diverse arbeidsvoorwaarden wordt na hoofd- relative aux conditions de travail diverses, un nouveau chapitre Vbis est
stuk V (Kosten verbonden aan medische schifting en tachograaf) een inséré après le chapitre V (Frais liés à la sélection médicale et au
nieuw hoofdstuk Vbis ingevoerd dat als volgt luidt : tachygraphe), qui est rédigé comme suit :
″HOOFDSTUK Vbis. — Kosten verbonden aan de opleidingen vakbekwaam- ″CHAPITRE Vbis. — Coûts liés aux formations aptitude professionnelle
heid chauffeurs (code 95) des chauffeurs (code 95)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-6f9764cc80371f7c767812fc (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-0206dbd04986d6b0f2093e0f (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e96b99a6a9c5f01cb2632fb3 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e0b889600dfee82182a9b3c7 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-25050c81814fcd11fbd2fb7b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à la modification de la
wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 convention collective de travail du 12 juin 2014 relative aux conditions
betreffende diverse arbeidsvoorwaarden. de travail diverses.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e7e33f61a660db31b622df1e (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-213e2bf76e10fa93ffd2f6e3 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
33848 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
HOOFDSTUK IV. — Diverse bepalingen CHAPITRE IV. — Dispositions diverses
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-1e12845a83616471d792d1b4 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. De bijzondere aanvullende vorstvergoeding wordt aan de Art. 4. L’indemnité-gel complémentaire spéciale est payée aux ayants
gerechtigden respectievelijk in de loop van de maanden juni 2020 droit respectivement pendant le mois de juin 2020 et de juin 2021 par
en juni 2021 uitbetaald door Constructiv, op basis van de inlichtingen Constructiv, sur la base des renseignements fournis par les organismes
verstrekt door de bij artikel 8 van de statuten van Constructiv beoogde de paiement, visés à l’article 8 des statuts de Constructiv.
uitbetalingsinstellingen.
De vergoeding wordt slechts uitbetaald wanneer ze minimum L’indemnité n’est payée que lorsqu’elle s’élève à minimum 15 EUR.
15 EUR bedraagt. In voorkomend geval wordt ze samen met de Le cas échéant, elle est payée ensemble avec l’indemnité pour l’exercice
vergoeding voor het volgende dienstjaar uitbetaald indien het totaal suivant lorsque le montant total des indemnités s’élève à minimum
van de vergoedingen minimum 15 EUR bedraagt. 15 EUR.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 6. Les frais liés à la sélection et à la surveillance médicale des Art. 6. De kosten die verbonden zijn aan de geneeskundige schifting
conducteurs de véhicules à moteur, tel qu’instauré par l’arrêté royal en het geneeskundig toezicht op de bestuurders van motorvoertuigen,
du 23 mars 1998 (Moniteur belge du 30 avril 1998), sont pris en charge ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch
par l’employeur. Le coût administratif est remboursé par le travailleur Staatsblad van 30 april 1998), worden gedragen door de werkgever. De
s’il quitte volontairement l’entreprise ou est licencié pour motif grave administratieve kost wordt terugbetaald door de werknemer, indien hij
dans l’année d’obtention du permis. de onderneming vrijwillig verlaat of ontslagen wordt omwille van
dringende reden binnen het jaar van het bekomen van het bewijs.
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### employment-contracts-act-1978 p-17175eab05756527b42e3ac6 (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te be�indigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f7caadc6745767241fb03ec2 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, � 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978 p-aac0d29a697e9e01706c77e5 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-c31e1b75796fc2a909e390ed (cited by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
Art. 37/2.[1 � 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anci�nniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anci�nniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anci�nniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen.]4]2
Vanaf vijf jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci�nniteit.
Vanaf twintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anci�nniteit.
Vanaf eenentwintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met ��n week per begonnen jaar anci�nniteit.
[3 � 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci�nniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
� 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anci�nniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anci�nniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anci�nniteit tellen;
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (context by lk-d669b23c-e04d-46f2-95a1-aca2c01fd825)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```


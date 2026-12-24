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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 }
]
```

## lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f

- inputSha256: `4293ba977f5c01b7e296fae47ed171a21cdc92289d6515c2f5d23f7a5aa2aa45`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (context), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-cao-2016-06-09-eco-cheques/p-64686182cd6716db9ddb2a78 (context), pc200-cao-2016-06-09-eco-cheques/p-0507730ed4c77ccfa2a5e094 (cited), pc200-cao-2016-06-09-eco-cheques/p-3854d7ea672d350a6910895c (context), pc200-cao-2016-06-09-eco-cheques/p-a1f767dc75af3c58496caa06 (cited), pc200-cao-2016-06-09-eco-cheques/p-845a8fb1a69341c036f22bff (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-b83f6befd6cd97856f167943 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-75c6aa91a65011fea1d540a9 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-edf7e2253d245d8c2bc7b3ad (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f","kind":"exception","title":"PC 200 eco-cheques (agreement of 9 June 2016, 134425/CO/200): a company may convert them into an equivalent benefit from the following year if it does so by 31 October of the year the eco-cheques were paid (new companies by 31 May of their first payment year), by written agreement with the union delegation or, without one, by prior information to the employees; the converted benefit may not cost more than the sector scheme; otherwise the sector fallback applies; an amending agreement 198967 from 1 June 2026 is listed in a deposit notice but not archived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"§1 De voordelen uit dit akkoord kunnen tot"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"uiterlijk_31 oktober van het jaar waarin"},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"in een gelijkwaardig voordeel met ingang van het"},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"31 mei van het jaar waarin ze de eerste uitbetaling"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"dit via een schriftelijk akkoord met de syndicale"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"syndicale vertegenwoordiging gebeurt dit via een"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"voorafgaandelijke informatie door de werkgever"},{"id":"e15","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"Bij gebrek hieraan uiterlijk op deze datum is de"},{"id":"e16","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"suppletieve sectorale regeling van toepassing"},{"id":"e17","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"§2 De totale patronale kost van de omgezette"},{"id":"e18","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"voordelen mag in geen geval hoger zijn dan de"},{"id":"e19","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"sectorale suppletieve stelsel, alle lasten"},{"id":"e20","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"In dat kader kan van de schijven van het sectoraal"},{"id":"e21","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-845a8fb1a69341c036f22bff","quote":"hebben op de omzetting van de ecocheques."},{"id":"e22","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e23","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e24","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e25","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e26","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar."},{"id":"e27","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e28","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e29","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e30","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers within the competence of PC 200, with the union delegation of the white-collar employees where there is one.","evidenceIds":["e3","e4","e5","e12"]},"action":{"text":"The benefits of the agreement may be converted into an equivalent benefit, taking effect from the year after the year in which eco-cheques were paid; the company-level consultation may only cover this conversion.","evidenceIds":["e8","e9","e10","e21"]},"conditions":[{"text":"In companies with a union delegation for white-collar staff the conversion requires a written agreement with that delegation; in companies without one, prior information by the employer to the white-collar employees.","evidenceIds":["e12","e13","e14"]},{"text":"The total employer cost of the converted benefits may in no case exceed the total employer cost of the sector fallback scheme's bands, all employer charges included; within that limit the bands may be departed from.","evidenceIds":["e17","e18","e19","e20"]}],"exceptions":[{"text":"If no conversion is arranged by the deadline, the supplementary sector scheme (the eco-cheques of lk-2e2aca63-c412-4f4c-877f-2a95b418d83a) applies.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Deadline: 31 October of the year in which the eco-cheques were paid, for effect from the following year; for new companies, 31 May of the year in which they would make their first payment. Agreement in force 1 July 2016 for an indefinite period (registered 3 August 2016, 134425/CO/200).","evidenceIds":["e9","e10","e11","e6","e7","e1","e2"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e22","e23","e24","e25","e26","e30","e31","e32","e33"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the conversion regime recorded here (deadlines of 31 October and 31 May, consultation route, cost ceiling) changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e27","e28","e29","e1"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","'Gelijkwaardig voordeel' (equivalent benefit) is not defined beyond the employer-cost ceiling; whether a given benefit is exempt from social security or tax depends on its own rules, not on this agreement. The Dutch text has an underscore in 'uiterlijk_31 oktober' from the deposited copy.","Art. 7 of the agreement binds the unions represented in PC 200 not to make further demands on these matters at sector or company level while it is in force (social peace clause; not quoted).","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (labelled PC 126 although 134425 is the PC 200 agreement); see the timing entry and the unresolved DEPENDS_ON reference, as in lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628. The conversion rules are confirmed only up to 31 May 2026; whether the 31 October 2026 deadline, the consultation route or the cost ceiling still apply to a conversion decided after that date depends on 198967, whose content was not inferred."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e27","e28","e29"],"note":"Whether the conversion rules recorded here (31 October / 31 May deadlines, consultation route, cost ceiling) still apply from 1 June 2026 depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}]}
```

## lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14

- inputSha256: `31143925e9ef5e5297afd750a46c745d2764bc9458b700647d588a5352a5c7fc`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (context), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14","kind":"reference","title":"PC 200 eco-cheque agreement of 9 June 2016 (134425/CO/200): in force 1 July 2016 for an indefinite period, terminable on three months' notice; it repeals the eco-cheque part of the purchasing-power agreement of 16 July 2009 of the former auxiliary national committee for white-collar workers (PC 218, 95416), taken over in PC 200 by the agreement of 1 April 2015 (126638); amended by agreement 198967 of 11 March 2026 from 1 June 2026 according to a Gazette deposit notice (text not archived)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Neerlegging-Dépôt: 23/06/2016"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"De sluiting van onderhavige cao heeft tot"},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"de coördinatie van deze overgedragen"},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"Deze collectieve arbeidsovereenkomst heft de"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"collectieve arbeidsovereenkomst op van 16 juli"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"koopkracht luik ecocheques (geregistreerd"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"1.04.2015"},{"id":"e15","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e16","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e17","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e18","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e19","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Gezien om te worden gevoegd bij het koninklijk besluit van 31 januari 2017."},{"id":"e20","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"gesloten in het Aanvullend Nationaal Paritair Comit"},{"id":"e21","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e22","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e23","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e24","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"kan door één van de partijen opgezegd worden mits een opzegging van 3 maanden, gericht bij aangetekende brief aan de voorzitter van het Aanvullend Paritair Comité voor de bedienden en aan de ondertekenende organisaties."}],"actor":{"text":"The auxiliary joint committee for white-collar workers (PC 200), its employers and white-collar employees.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Consolidates the eco-cheque rules transferred from PC 218 and repeals the PC 218 agreement of 16 July 2009 on purchasing power, eco-cheque part (95416), as taken over by the PC 200 agreement of 1 April 2015 on continuity (126638).","evidenceIds":["e9","e10","e11","e12","e13","e14"]},"timing":[{"text":"Deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200; in force 1 July 2016, concluded for an indefinite period and terminable by either party on three months' notice by registered letter to the chairman of PC 200 and the signatory organisations.","evidenceIds":["e8","e2","e1","e6","e7","e28"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e15","e16","e17","e18","e19","e20","e24","e25","e26","e27"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the 2016 regime (amounts, bands, payment, reference period, conversion) changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e21","e22","e23","e1"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","Content recorded in lk-2e2aca63-c412-4f4c-877f-2a95b418d83a (entitlement and amounts), lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628 (reference period, payment in June, pro rata, information) and lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f (conversion into an equivalent benefit). The 2009 PC 218 agreement and the 2015 continuity agreement are not archived.","Suggested download (not done here): the amending agreement of 11 March 2026 (198967/CO/1260000, valid from 1 June 2026) and any royal decree making it generally binding, and any other later PC 200 agreement on eco-cheques listed by FOD WASO's agreement search for joint committee 200; the binding decree of 31 January 2017 is now archived.","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (labelled PC 126 although 134425 is the PC 200 agreement); see the timing entry and the unresolved DEPENDS_ON reference, as in lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628. The 2016 agreement's start, indefinite term, notice and repeal of 95416 are unchanged by this; its content from 1 June 2026 is unknown and was not inferred."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e21","e22","e23"],"note":"The status of the 2016 agreement as the applicable version from 1 June 2026 depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}]}
```

## lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4

- inputSha256: `5a0b582a4282e1a397f494aa8b3020abac4845b687140aaa98e64a3f7fb25d2e`
- dependencyDigests: `{}`
- passages: pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-8f3919dd0a8e22e4fa039d3a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-ab0b838a214a797928c31556 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-47bbd3a7c17c287176b6a4df (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-1f8a014c2760647168a0b9fe (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a24bb84b648cc0942eee5680 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-3647d7327c7525892c4163f3 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-063297d32076a83f64240b35 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-edca98aa201a71aacd95fb29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-294b97c21be2e9dfba9738c7 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-56c6a4dc6f2e490119210b0b (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cec5043b1dace2500185e9de (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-77d789586b49dca879abe93e (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-212644ae86c257db1a758f26 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-d39e9c653779cc2fff0a7bfd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-047a6285a04879ef815737bd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-e53c27ad57d4a82fd7794064 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-555d7bad06ba0b993abbab95 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b23f22a64757d705221c3f0e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-b2f3aba0e4c280fbb706c47a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-db508fe915b8d15a1d889412 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-358107861f2df3b01858c6e7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-e889901ee4ad9db77bd74f92 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a669585a5e9f571a842fd73e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-4b8adb3a81eb57f3d1810f29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-0bef9524b6c170a8af0c5ea1 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-62ab2042dfe3d3da7bd415ef (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cf5f51c4ce5d4262bd1f9d27 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-a8c4bb1607adeaea6efb0285 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-a38172373ca3ebed19c52cd7 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9337d89e3d93aa061183faf0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4","kind":"amendment","title":"PC 200 construction white-collar sector pension: the CAO of 8 October 2026 (202739) enters into force on 1 January 2027 for an indefinite period and replaces 192922 (art. 12 § 1); the global employer contribution stays 2.23% and rises to 3.264% of the reference salary only from 1 January 2030; no binding royal decree in the archive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"§1 Deze collectieve arbeidsovereenkomst treedt"},{"id":"e2","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e3","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"voor onbepaalde duur, met dien verstande dat"},{"id":"e4","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e5","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"de globale patronale bijdrage pas met ingang van"},{"id":"e6","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"1 januari 2030 zal worden opgetrokken van"},{"id":"e7","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"2,23% naar 3,264% van het referteloon."},{"id":"e8","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e9","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"maart 2025 betreffende het sectoraal aanvullend"},{"id":"e10","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e11","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-ab0b838a214a797928c31556","quote":"2,23 % van het referteloon."},{"id":"e12","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"§3 Met ingang van 1 januari 2030 wordt de"},{"id":"e13","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"3,264% van het referteloon."},{"id":"e14","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"gelijk aan 3,099% van het referteloon;"},{"id":"e15","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-063297d32076a83f64240b35","quote":"bezoldigingscode 14, en vanaf 1 januari 2026"},{"id":"e16","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"met DmfA bezoldigingscode 15, zoals dit"},{"id":"e17","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e18","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e19","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"percentages overeenkomstig te verhogen."},{"id":"e20","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"op voorwaarde dat:"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"bevoegdheid van PC 124;"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Ondernemingsactiviteit Bouw; en"},{"id":"e24","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Technische Bedrijfseenheid waarin deze"},{"id":"e25","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"worden uitgesloten uit het toepassingsgebied van"},{"id":"e26","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"2023 in de betrokken Technische Bedrijfseenheid"},{"id":"e27","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"op ondernemingsniveau die minstens"},{"id":"e28","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"zij aantonen dat zij op dat moment voor al hun"},{"id":"e29","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e30","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"Werkgevers te allen tijde gelijkwaardig zijn aan"},{"id":"e31","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"Bouw te vallen, moest ten laatste op 15"},{"id":"e32","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"september 2025 per aangetekend schrijven de"},{"id":"e33","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"15 september 2025 geen (geldig) verzoek tot"},{"id":"e34","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"2026 niet langer uitgesloten uit het"},{"id":"e35","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-db508fe915b8d15a1d889412","quote":"De betrokken Werkgevers vallen vanaf 1 januari"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e37","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"Bouw te vallen, moet ten laatste op 14"},{"id":"e38","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"september 2029 per aangetekend schrijven de"},{"id":"e39","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"14 september 2029 geen (geldig) verzoek tot"},{"id":"e40","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"2030 niet langer uitgesloten uit het"},{"id":"e41","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"uiterlijk 6 maanden na de oprichting of juridische"},{"id":"e42","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"niet meer minstens gelijkwaardig is aan het SAP"},{"id":"e43","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"het eerste kwartaal volgend op het kwartaal dat"},{"id":"e44","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"0,125% van het referteloon;"},{"id":"e45","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"beheerskosten, gelijk aan 0,040% van"}],"actor":{"text":"Employers and white-collar employees in construction business activity within the PC 200 sector pension scheme (SAP Bedienden Ondernemingsactiviteit Bouw).","evidenceIds":["e4"]},"action":{"text":"The agreement of 8 October 2026 replaces, from 1 January 2027, the sector pension agreement of 13 March 2025 (192922/CO/200), which had itself replaced the agreement of 8 December 2022 (177842/CO/200) as amended on 14 September 2023 (182603/CO/200).","evidenceIds":["e1","e2","e8","e9","e10"]},"conditions":[{"text":"Scope (art. 2 § 1): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124.","evidenceIds":["e21","e22","e23","e24"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e25","e26","e27","e28","e29","e30"]},{"text":"An earlier exclusion did not continue by itself in 2026 (annex 2, art. 4 § 1, which restates the rule already in annex 2 of 192922): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date are no longer excluded and have fallen under the sector scheme since 1 January 2026.","evidenceIds":["e31","e32","e33","e34","e35","e36"]},{"text":"To stay outside the scheme from 1 January 2030, the employer must send a new declaration and actuarial certificate by registered letter by 14 September 2029 at the latest; excluded employers without a valid request by that date fall under the sector scheme from 1 January 2030 (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Employers founded or first falling within the scheme on or after 1 January 2023 must send the documents within 6 months of the founding or change (annex 2, art. 4 § 3). An employer whose company scheme is no longer equivalent, or who does not supply the requested certificates and declarations in time, falls under the sector scheme from the first quarter after the quarter in which this happens (annex 2, art. 6 § 1).","evidenceIds":["e41","e42","e43"]}],"timing":[{"text":"In force 1 January 2027 for an indefinite period; the scheme itself applies since 1 January 2023.","evidenceIds":["e2","e3"]},{"text":"The global employer contribution is raised from 2.23% to 3.264% of the reference salary only from 1 January 2030.","evidenceIds":["e5","e6","e7","e12"]}],"quantities":[{"text":"Global employer contribution: 2.23% of the reference salary from 1 January 2026 (art. 11 § 2); 3.264% from 1 January 2030 (art. 11 § 3), of which 3.099% for the pension commitment including the 8.86% special RSZ contribution, 0.125% for the solidarity commitment and 0.040% for management costs.","evidenceIds":["e7","e11","e12","e13","e14","e44","e45"]},{"text":"Reference salary (art. 11 § 1): the gross wage subject to social security contributions declared under DmfA remuneration codes 1, 3 and 4, code 14 from 1 January 2024 and code 15 from 1 January 2026, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368 ('maal 1,0368'). Under §§ 2 and 3 the multiplication by the factor 1.0368 is applied by raising the listed percentages accordingly, so each percentage applied to the declared gross wage is that percentage times 1.0368 (the agreement does not state the raised percentages).","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"limitations":["Source: deposited PC 200 agreement of 8 October 2026 (202739/CO/200, pc200-cao-2026-10-08-construction-white-collar-pension), registry status FUTURE_EFFECTIVE; a collective agreement, not legislation. Art. 13 asks for a royal decree declaring it generally binding; no such decree is in the archive, and FOD WASO's agreement search, read 8 December 2026 (not archived), showed none, so the agreement is not shown to be generally binding.","Not stated in this record: the equivalence test for company schemes (annex 2, art. 3, with different minimum contributions from 1 January 2026 and from 1 January 2030), the pension rules (annex 1) and a full comparison of this agreement with 192922.","The 2026 rule is recorded in lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89 (192922 as amended by 195635), which this agreement replaces from 1 January 2027 (art. 12 § 1, e8-e10). The relationship is stated here in text only: schema 1.1.0 has no typed relationships.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. Flie computes no pension and must not treat the 2030 rate as applying before 1 January 2030.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the factor 1.0368 to the reference salary (art. 11 § 1, 'maal 1,0368', p-8f3919dd0a8e22e4fa039d3a) and its application by raising the percentages (§§ 2 and 3), the cumulative scope conditions of art. 2 § 1 (p-56c6a4dc6f2e490119210b0b) and the art. 10 § 1 exclusion of employers with an equivalent company scheme (p-212644ae86c257db1a758f26, p-d39e9c653779cc2fff0a7bfd)."]}
```

## lk-2e2aca63-c412-4f4c-877f-2a95b418d83a

- inputSha256: `114ef7008eb62101f858e7d04dbd40f7424c834e21d39f710b59f628952ff69b`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (context), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-cao-2016-06-09-eco-cheques/p-fbd94f6f2dc338b837f2e146 (cited), pc200-cao-2016-06-09-eco-cheques/p-f1d6dc9cc09e54f2bacac9b0 (context), pc200-cao-2016-06-09-eco-cheques/p-e263e55a2519bdad64f3be83 (cited), pc200-cao-2016-06-09-eco-cheques/p-dea0e6a6d4941626e1be0638 (context), pc200-cao-2016-06-09-eco-cheques/p-022e99ed5217fc9688fa2c07 (cited), pc200-cao-2016-06-09-eco-cheques/p-6b08698e057cea7fe9878f28 (cited), pc200-cao-2016-06-09-eco-cheques/p-281206f842be34051628e8b1 (cited), pc200-cao-2016-06-09-eco-cheques/p-3e4e7fdc6b2df345499ae8ef (cited), pc200-cao-2016-06-09-eco-cheques/p-5d1bd2ac50f3fc48ad24eaa5 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c9e46ade0d107e8abacc4158 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-3925d694dc62d42db447b1f8 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-bb8cda3e69b10ece17808184 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-7ea36083d719d412f6eac336 (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), pc200-cao-2016-06-09-eco-cheques/p-64686182cd6716db9ddb2a78 (context), pc200-cao-2016-06-09-eco-cheques/p-0507730ed4c77ccfa2a5e094 (cited), pc200-cao-2016-06-09-eco-cheques/p-3854d7ea672d350a6910895c (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-b83f6befd6cd97856f167943 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-75c6aa91a65011fea1d540a9 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-edf7e2253d245d8c2bc7b3ad (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e2aca63-c412-4f4c-877f-2a95b418d83a","kind":"financial","title":"PC 200 (auxiliary joint committee for white-collar workers, including construction office staff): agreement of 9 June 2016 (134425/CO/200, in force 1 July 2016) grants every white-collar employee eco-cheques once a year, unless the company converted them in time into an equivalent benefit: EUR 250 for full-time work over a complete reference period, part-time EUR 250 (at least 4/5), EUR 200 (at least 3/5), EUR 150 (at least 1/2) or EUR 100 (less than 1/2); cheques of at most EUR 10, valid 24 months; an amending agreement 198967 from 1 June 2026 is listed in a deposit notice but not archived (amounts confirmed only up to 31 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"arbeidsovereenkomst nr. 98 betreffende de"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"op 20 februari 2009 en zoals later gewijzigd."},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-fbd94f6f2dc338b837f2e146","quote":"wordt onder ecocheque verstaan, het voordeel bij"},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-e263e55a2519bdad64f3be83","quote":"alleen de producten of diensten van ecologische"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-e263e55a2519bdad64f3be83","quote":"deze lijst. Hun geldigheid is beperkt tot 24"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-e263e55a2519bdad64f3be83","quote":"maanden, vanaf de datum van hun"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-022e99ed5217fc9688fa2c07","quote":"ecocheque bedraagt € 10 per ecocheque."},{"id":"e15","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-6b08698e057cea7fe9878f28","quote":"§1 Aan elke voltijds tewerkgestelde bediende met"},{"id":"e16","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-6b08698e057cea7fe9878f28","quote":"een volledige referteperiode worden ecocheques"},{"id":"e17","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-6b08698e057cea7fe9878f28","quote":"een keer per jaar toegekend ter waarde van 250"},{"id":"e18","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-281206f842be34051628e8b1","quote":"§2 Aan de deeltijdse bedienden zullen de"},{"id":"e19","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-281206f842be34051628e8b1","quote":"ecocheques worden betaald volgens de volgende"},{"id":"e20","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-281206f842be34051628e8b1","quote":"Vanaf4/5 € 250"},{"id":"e21","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-281206f842be34051628e8b1","quote":"Vanaf3/5 € 200"},{"id":"e22","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-281206f842be34051628e8b1","quote":"Vanafl/2 € 150"},{"id":"e23","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3e4e7fdc6b2df345499ae8ef","quote":"Minder dan € 100"},{"id":"e24","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3e4e7fdc6b2df345499ae8ef","quote":"1/2 van een"},{"id":"e25","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e26","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e27","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e28","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e29","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-3925d694dc62d42db447b1f8","quote":"Aan elke voltijds tewerkgestelde bediende met een volledige referteperiode worden ecocheques"},{"id":"e30","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-bb8cda3e69b10ece17808184","quote":"Vanaf 1/2 van een voltijdse betrekking 150 EUR"},{"id":"e31","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-bb8cda3e69b10ece17808184","quote":"Minder dan 1/2 van een voltijdse betrekking 100 EUR"},{"id":"e32","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e33","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e34","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e35","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"§1 De voordelen uit dit akkoord kunnen tot"},{"id":"e36","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"uiterlijk_31 oktober van het jaar waarin"},{"id":"e37","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"in een gelijkwaardig voordeel met ingang van het"},{"id":"e38","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"Bij gebrek hieraan uiterlijk op deze datum is de"},{"id":"e39","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"suppletieve sectorale regeling van toepassing"},{"id":"e40","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar."},{"id":"e41","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e42","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e43","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers within the competence of PC 200 and the male and female white-collar employees (bedienden) they employ.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Grant eco-cheques once a year to every white-collar employee: a full-time employee with a complete reference period receives eco-cheques worth EUR 250; part-time employees are paid by bands of weekly working time.","evidenceIds":["e15","e16","e17","e18","e19"]},"conditions":[{"text":"The agreement executes national CAO no. 98 of 20 February 2009 as amended; an eco-cheque is the benefit for buying ecological products and services on the list annexed to CAO no. 98, and only products and services expressly on that list may be bought (from 1 June 2026 the 98/12 list, lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad).","evidenceIds":["e8","e9","e10","e11"]},{"text":"The full amounts are due only for a complete reference period; for an incomplete one the pro rata rule applies (lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628).","evidenceIds":["e16"]}],"exceptions":[{"text":"The sector eco-cheques are the suppletive regime (art. 5, § 1): a company may convert them into an equivalent benefit taking effect from the following year, at the latest by 31 October of the year in which eco-cheques were paid (a new company by 31 May of the year of its first payment); only where nothing is arranged by that date does the sector scheme, and so this entitlement, apply. The conversion route and its cost ceiling are recorded in lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f.","evidenceIds":["e35","e36","e37","e38","e39","e40"]}],"timing":[{"text":"Agreement registered on 3 August 2016 under 134425/CO/200; in force 1 July 2016 for an indefinite period.","evidenceIds":["e1","e2","e6","e7"]},{"text":"Each eco-cheque is valid for 24 months from the date it is made available to the employee.","evidenceIds":["e12","e13"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e41","e42","e43","e44"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the amounts, part-time bands, face value and validity recorded here changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e32","e33","e34","e1"]}],"quantities":[{"text":"Full-time, complete reference period: EUR 250 a year.","evidenceIds":["e17"]},{"text":"Part-time, by weekly working time as a fraction of a full-time job: from 4/5 EUR 250; from 3/5 EUR 200; from 1/2 EUR 150; less than 1/2 EUR 100 (the extraction reads 'Vanafl/2' for 'vanaf 1/2').","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Maximum face value EUR 10 per eco-cheque.","evidenceIds":["e14"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","The agreement contains no exclusion of particular groups (for example students or flexi-job workers); the only exclusions in effect are companies that validly converted the eco-cheques into an equivalent benefit (lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f). The amounts sit within the limits of art. 19quater of the RSZ royal decree (EUR 10 a cheque, EUR 250 a year; lk-d3b40283-fe16-4362-945e-4a141fbf269f).","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (labelled PC 126 although 134425 is the PC 200 agreement); see the timing entry and the unresolved DEPENDS_ON reference, as in lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628; the amounts, bands, face value and validity are confirmed only up to 31 May 2026, so whether the June 2026 and later payments follow them is unknown (content of 198967 not inferred). The grant is not unconditional: the conversion of art. 5, § 1, is an exception to it (lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f)."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e32","e33","e34"],"note":"Whether the amounts, bands, face value and validity recorded here still apply from 1 June 2026 (and so to the June 2026 payment) depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}]}
```

## lk-4c0758e1-a6d5-407f-b86e-24cff272902b

- inputSha256: `f9697550d8c100d5fcf812a46d83a92d6a277a7e630656a629d61b46b809924e`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (cited), pc124-cao-2019-09-30-travel/p-d7fa09f1af2612c418597140 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-1fe001d779309b2ab134adfd (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (cited), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), mobility-allowance-ceiling-royal-decree-2024-05-18/p-3cfbc45a1e08d586aceed233 (context), mobility-allowance-ceiling-royal-decree-2024-05-18/p-f9026296f8b076aa2f7d0156 (cited), mobility-allowance-ceiling-royal-decree-2024-05-18/p-58b764b375e2e19f25a5dbee (context), rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (context), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c0758e1-a6d5-407f-b86e-24cff272902b","kind":"financial","title":"PC 124 travel CAO 2019 art. 12 § 4 (historical): EUR 0.1579 driver allowance deferred until the RSZ mobility-allowance ceiling reached EUR 0.1579 (1 May 2020); EUR 0.1316 from 1 December 2019 to 30 April 2020","actor":{"text":"PC 124 employer paying the corrected mobility allowance to worker-drivers.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL transitional rule: art. 5 § 5 (EUR 0.1579 per km) takes effect only when the royal decree raising the mobility-allowance limit in the royal decree of 28 November 1969 (RSZ) to at least EUR 0.1579 enters into force; until then the previous rules continue: EUR 0.1316 per km from the first km, two drivers above 2 hours, and the driver allowance for the whole trip. The royal decree of 26 March 2020 raised that limit from EUR 0.1316 to EUR 0.1579 from 1 May 2020, so the previous rules applied from 1 December 2019 to 30 April 2020 and art. 5 § 5 applies from 1 May 2020.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e12"]},"timing":[{"text":"The agreement entered into force on 1 December 2019 (art. 12 § 1). The royal decree of 26 March 2020 (art. 1) replaced '0,1316 euro' by '0,1579 euro' in art. 19 § 2, 4°, second paragraph, c) of the royal decree of 28 November 1969; published in the Belgian Official Gazette on 6 April 2020, it entered into force on 1 May 2020 (art. 2). The transitional rules therefore applied from 1 December 2019 to 30 April 2020.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The ceiling was later raised from EUR 0.1579 to EUR 0.1929 per km by the royal decree of 18 May 2024, in force 1 July 2024, as shown in the archived consolidated royal decree of 28 November 1969 (art. 19); this does not change the sector amount of art. 5 § 5.","evidenceIds":["e15","e16","e17"]},{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so this rule is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"Transitional amount EUR 0.1316 per km actually travelled (1 December 2019 to 30 April 2020); from 1 May 2020 the art. 5 § 5 amount of EUR 0.1579.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","The deferral was met by the archived royal decree of 26 March 2020 (in force 1 May 2020), confirmed by the archived consolidated royal decree of 28 November 1969 and by the royal decree of 18 May 2024, which replaces '0,1579 euro' as last amended by the decree of 26 March 2020. The rule is historical; the 2023 and 2026 amending agreements do not amend art. 5 § 5 or art. 12.","Two-column layout: the § 4 Dutch and French texts are interleaved line by line in the extraction.","LR5 improvement 2026-12-11: the limitation that left the switch date unknown replaced; the transitional EUR 0.1316 regime bounded to 1 December 2019 to 30 April 2020 on the archived royal decree of 26 March 2020 (in force 1 May 2020), with the later EUR 0.1929 ceiling from 1 July 2024; title, action, timing and quantity updated. Consistent with lk-37729e04.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"bepaald in het KB van 28 november 1969 tot"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"tot € 0,1579, blijven de volgende bepalingen van"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"indemnité s'élève à 0,1316 Euro par"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"0,1316 per werkelijk afgelegde kilometer"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"2. Indien de reistijd per rit de 2 uur"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"mobiliteitsvergoeding chauffeur voor de l'ensemble du trajet, y compris le trajet qu'il"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019"},{"id":"e10","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e11","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Publicatie: 6 april 2020"},{"id":"e12","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e13","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-25408edea8ff105577f955e5","quote":"Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-8363fba96cb38cd32bd592c3","quote":"(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>"},{"id":"e15","sourceId":"mobility-allowance-ceiling-royal-decree-2024-05-18","passageId":"p-f9026296f8b076aa2f7d0156","quote":"laatstelijk gewijzigd bij het koninklijk besluit van 26 maart 2020, worden de woorden \"0,1579 euro\" vervangen door de woorden \"0,1929 euro\"."},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"c) het bedrag van de vergoeding mag de som van [30 0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."}]}
```

## lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778

- inputSha256: `567112743239bebcc5ee2cd8eeea90bff0951901d5e3f8962f30ded3dde13fe7`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (cited), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778","kind":"financial","title":"PC 124 travel CAO 2019 art. 5 §§ 5-6: corrected mobility allowance for workers driving colleagues outside working hours (EUR 0.1579 from 1 May 2020); two drivers above 2 hours","actor":{"text":"PC 124 worker who drives staff to and from the workplace outside working hours in a vehicle provided by the employer.","evidenceIds":["e1","e2"]},"action":{"text":"Is entitled, as a flat-rate compensation, to a corrected mobility allowance per kilometre actually travelled from the first kilometre, for the whole trip including the part driven alone; existing at least equivalent allowances remain. Separately, § 5 requires two drivers when the travel time per trip exceeds 2 hours; this is a staffing requirement, not a prerequisite of the allowance.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"A driver who carries no staff and does not meet the § 4 conditions (lone company-vehicle travel at the employer's request without possible collective transport) receives the passenger allowance of § 3.","evidenceIds":["e7","e8"]}],"timing":[{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019. Art. 5 § 5 itself, with the amount of EUR 0.1579, only took effect on 1 May 2020 (art. 12 § 4); until then the transitional rules of art. 12 § 4 applied (lk-4c0758e1).","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21","e10"]}],"quantities":[{"text":"EUR 0.1579 per km in the 2019 text. Under art. 12 § 4 it took effect when the RSZ ceiling was raised to EUR 0.1579 by the royal decree of 26 March 2020, in force 1 May 2020; from 1 December 2019 to 30 April 2020 EUR 0.1316 applied (art. 12 § 4; lk-4c0758e1).","evidenceIds":["e3","e9","e10","e22"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","The deferred effect of art. 12 § 4 ended on 1 May 2020 (see quantities). The amending agreements of 26 June 2023 and 5 February 2026 do not amend art. 5 §§ 5-6 (they replace the § 4 table, art. 6 and art. 10, first paragraph, and complete art. 1). A signatory union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) still shows EUR 0.1579 per km for the driver of staff; indexation by any other text was not checked.","LR5 improvement 2026-12-11: the two-driver rule moved from conditions to the action as a separate staffing requirement of § 5; the deferred start settled at 1 May 2020 (royal decree of 26 March 2020) and the stale limitation replaced.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"zijn blijven van kracht. d'application."},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4a910bceff0f4254eb4fbd28","quote":"§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4a910bceff0f4254eb4fbd28","quote":"passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3."},{"id":"e9","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e10","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e11","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding"},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e11","e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f

- inputSha256: `bf7c41813b311be438638119be2d517d7fe4f296133c0253de22a9cda00ed372`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-800d66ec6630d5f01c97a0a1 (cited), programme-act-2022-12-26/p-5e3d089523667a473a77568f (cited), programme-act-2022-12-26/p-36a8443e6251bdc6c9a52069 (cited), programme-act-2022-12-26/p-f3cbc17791b078651095c489 (cited), programme-act-2022-12-26/p-9ba36c733b0f14bc12229e21 (cited), programme-act-2022-12-26/p-b16239fa7e5b7dacb5f8046a (context), programme-act-2022-12-26/p-df98e0635a0002978e29035e (context), programme-act-2022-12-26/p-f456e99a9c83b409c09799f6 (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f","kind":"reference","title":"Purposes, controllers, retention and transparency for presence registration data on cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°","actor":{"text":"The National Social Security Office (RSZ) and the FPS Employment, Labour and Social Dialogue as controllers of the presence registration data.","evidenceIds":["e11"]},"action":{"text":"Process the data to improve the safety of natural persons, combat undeclared work and social fraud and reduce contractors' and subcontractors' administrative burden on reporting working hours; they may further process them for their other statutory enforcement and collection tasks; the King may regulate how they inform data subjects.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e7","e8","e9","e10"]},{"text":"Natural persons can consult and correct their own data, and contractors those of their own employees on the workplace where they themselves work, under conditions set by royal decree.","evidenceIds":["e4","e12"]}],"timing":[{"text":"Personal data are kept no longer than necessary, at most one year after the limitation of all claims within the controllers' competence and, where relevant, full payment of related amounts.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","These provisions govern the government database, not an employer's or Flie's own retention; they do not set a retention period for a company's internal time records.","Note 2026-12-08: two retention rules for the same RSZ cleaning database are archived without a cross-reference between them: cleaning-attendance-royal-decree-2024 art. 8 (passage p-95932d6cf94cbe1ff6d35a8d) 'minstens 3 jaar en hoogstens 11 jaar in geval van fraude', and programme-act-2022-12-26 art. 28 (passage p-36a8443e6251bdc6c9a52069) 'een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen' within the controllers' competence. How they combine is not settled by the archived texts. Both concern the government database only."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-5e3d089523667a473a77568f","quote":"heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de administratieve lasten voor aannemers en onderaannemers in verband met de bekendmaking van de arbeidsuren te verlichten."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-5e3d089523667a473a77568f","quote":"de in toepassing van deze wet verwerkte gegevens verder verwerken om hun andere wettelijke bevoegdheden uit te oefenen"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-9ba36c733b0f14bc12229e21","quote":"zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-f3cbc17791b078651095c489","quote":"elke aannemer voor zijn eigen werknemers die optreden op de arbeidsplaats waar hij zelf tewerkgesteld is om onderhouds- en/of reinigingsactiviteiten uit te oefenen."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-36a8443e6251bdc6c9a52069","quote":"met een maximale bewaartermijn die ��n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-800d66ec6630d5f01c97a0a1","quote":"De Rijksdienst voor Sociale Zekerheid en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg zijn de verwerkingsverantwoordelijken bedoeld in artikel 4, 7)"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-f3cbc17791b078651095c489","quote":"elke natuurlijke persoon, voor zijn eigen gegevens;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26, Art. 27, Art. 32, Art. 31, Art. 28. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05

- inputSha256: `3b9a8b30e6208cb3a042b33839fac6056e469e6a56bc8cc2bee72e645595b757`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-0b9219f38e369a079b7d443f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7fcfddc7158fbbb91009d65b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), pc124-stamps-cao-binding-2014-04-28/p-c2ff1f919cfa03878d81dd12 (context), pc124-stamps-cao-binding-2014-04-28/p-43d5c786f145b7d240f499d4 (cited), pc124-stamps-cao-binding-2014-04-28/p-86b0d51516299fee0733f35e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05","kind":"deadline","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 15; expired): pay before the end of the pay day; on dismissal wages settled at the end of the notice or within four days; the worker must also be given the stamped bad-weather and loyalty cards within the periods of the agreement concerned","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"moet hem eveneens zijn \"weerverletkaart\" en zijn \"getrouwheidskaart\" voorzien van de nodige zegels, overhandigd worden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-0b9219f38e369a079b7d443f","quote":"Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124)."},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :"},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren."}],"actor":{"text":"PC 124 employer of blue-collar workers under the 2009-2010 agreement.","evidenceIds":["e1"]},"action":{"text":"Normally pays wages before the end of the working day on which pay is due under the work rules; on dismissal, settles the wages due at the end of the notice period or at the latest within four days after it. Art. 15 adds, without naming who does so, that the worker must also be given the bad-weather and loyalty cards with the necessary stamps.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The dismissal settlement applies without prejudice to the Act of 12 April 1965 on the protection of wages.","evidenceIds":["e4"]}],"timing":[{"text":"Final wages at the end of the notice period or within four days after it; the stamp cards within the periods set by the agreement concerned, which art. 15 does not name.","evidenceIds":["e2","e3"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"Stamps agreement: the agreement of 12 September 2013 on loyalty and bad-weather stamps, in force from 1 September 2013, replaced the agreement of 13 September 2007 (87528/CO/124). Under the 2013 agreement (art. 13) the collection body, not the employer, draws up the document with the stamps and sends it to the worker; these provisions apply to every issue of stamps from 1 September 2013, also for earlier reference years (art. 26), so they do not show how the cards were given in 2009-2010.","evidenceIds":["e14","e15","e16","e17"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-0b9219f38e369a079b7d443f (art. 15, last paragraphs).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-c6ec76a3. The periods for handing over the stamp cards, and who had to do so, are left to the agreement concerned. The stamps agreement that the 2013 agreement replaced, that of 13 September 2007 (87528/CO/124), is not archived, so whether the employer or the collection body gave the cards to the worker in 2009-2010, and by what date, is unknown; no duty of the employer to hand them over is stated here. From 1 September 2013 the collection body sends a document with the stamps to the worker (stamps agreement of 12 September 2013, archived as pc124-stamps-cao-binding-2014-04-28, art. 13; see lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1).","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the binding-status timing entry (e7, e8, e9, e10, e11, e12, e13) and qualified 'made generally binding' in the source limitation, in the same wording as lk-2a2135ab. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-2a2135ab and lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32

- inputSha256: `8731d9258f0644e962d6accdb97fa1484c90b37c5894ec46c7aa87623d7d2daa`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-0d2f65d91e5ca0c669ef5122 (context), pc124-cao-2005-12-22-working-time/p-50003317ddbf674965c9323d (cited), pc124-cao-2005-12-22-working-time/p-c48c7e928a9dda4ad258b6cb (context), pc124-cao-2005-12-22-working-time/p-14791ddea49229c8a78465ae (context), pc124-cao-2005-12-22-working-time/p-1f79b9ef684a895991786326 (cited), pc124-cao-2005-12-22-working-time/p-0267d4f6bffa953ca58ff160 (cited), pc124-cao-2005-12-22-working-time/p-e8b398d1d3b6873df952c511 (cited), pc124-cao-2005-12-22-working-time/p-7f1539fb58d4fa60da3219b3 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32","kind":"obligation","title":"PC 124 working-time CAO 2005 arts. 31-33: 10-hour-day regime — 40-hour average kept by shorter schedules and/or one paid rest day per 8 extra hours on a normal working day","actor":{"text":"Employer applying the PC 124 sector 10-hours-a-day regime.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps the 40-hour weekly average by schedules shorter than 40 hours and/or full paid rest days; where rest days are used, one rest day per 8 extra hours, granted as soon as bad-weather days or a period of lack of work occur that would otherwise have justified temporary unemployment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The rest day must coincide with a day on which the worker would normally have worked.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Full rest days at other times only if the 65-hour internal limit (art. 26bis Labour Act) is reached or the qualifying days are insufficient before the end of the 12-month period (art. 32 § 3, context).","evidenceIds":["e12"]}],"timing":[{"text":"Within the 12-month period of art. 48; CAO in force 1 January 2006.","evidenceIds":["e6","e13"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"One rest day per 8 extra hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 31 and 32 § 3 are context passages. Art. 34 keeps the 130-hour internal limit of the CAO of 29 September 2005 (not read); that CAO was repealed from 1 January 2014 by art. 14, § 3, of the archived CAO of 12 June 2014, which sets its own art. 26bis limits, so the reference in art. 34 is outdated. The 65 hours is the wording of this 2005 agreement: the current text of art. 26bis of the Labour Act in the saved copy (source labour-act-1971) sets the internal limit of § 1bis at 143 hours since 1 February 2017 and keeps 65 hours only in § 3 for the cases of arts. 25 and 26 § 2, so which limit applies to this regime today was not checked."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"• door het invoeren van uurregelingen met een"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"• en/of door de toekenning van betaalde volledi-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"§ 2. Wanneer de in artikel 8 vastgestelde wekelijk-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"rustdagen, gebeurt de compensatie naar rato van"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één rustdag per acht gepresteerde bijkomende"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"den, bedoeld in artikel 48, zodra:"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één of meerdere dagen slecht weer voor-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"zich een période van gebrek aan werk"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"Artikel 33. De bij artikel 32, §2 bedoelde inhaalrust"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"moet samenvallen met een dag waarop de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"arbeider normaal zou hebben gewerkt indien deze"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0267d4f6bffa953ca58ff160","quote":"• de interne limiet van 65 uren, bedoeld in artikel"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"relationships":[{"type":"MERGED_FROM","target":"lk-b56a2de0-16ba-4801-89d3-55f963a84f4c","evidenceIds":["e1","e2","e3","e4","e5"],"note":"The duplicate stated that the 40-hour week of art. 8 is kept by shorter schedules and/or full paid rest days (arts. 31 to 33) from the FPS Employment posting sheets (guidance); this record states it from the deposited agreement, with the rest-day rules and the 12-month period. The 10 hours a week and 2 hours a day regime of the duplicate is in lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 31, Art. 8, Art. 33, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8

- inputSha256: `53e7e9727e2565c4f422154c84bde044e0a12403b50d1a697a639203d704984a`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (cited), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (cited), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8","kind":"obligation","title":"Act of 8 December 2013, art. 31ter as inserted: presence of every person on a covered site is registered by the electronic registration system or an equivalent automatic method, with integrity guarantees; data list as applicable from 1 April 2014 to 31 December 2026","actor":{"text":"No duty holder is named: art. 31ter, § 1 is passive (the presence of each natural person listed in art. 31bis, § 1 on a covered site 'wordt ... geregistreerd'), and the integrity guarantee is a property of the system. Who must organise and perform the registration is set in arts. 31quater to 31sexies (lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-6c92090c-6c28-48df-b379-c858c73b7630).","evidenceIds":["e1","e6"]},"action":{"text":"Presence is registered through the electronic presence registration system (database, registration device, registration means) or through another automatic registration method offering equivalent guarantees. In the text applicable until 31 December 2026 the data are the person's identification data, the site address or location, the capacity in which the person works, the employer's identification for a worker or, for a self-employed person, the identification of the person on whose order the work is done, and the time of registration. The data are social personal data and must not be changeable unnoticed after transmission.","evidenceIds":["e1","e2","e4","e5","e6","e8","e9"]},"conditions":[{"text":"An alternative method requires equivalent guarantees and proof that persons presenting on site are actually registered; the King sets the minimum equivalent guarantees and the system's detailed rules (characteristics, maintenance, data, transmission timing, means, data not to be registered).","evidenceIds":["e2","e3","e7"]},{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e18","e19","e26"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e21","e22","e23","e24","e25"]}],"timing":[{"text":"The data list as stated (5° principal's identification for a self-employed person, 6° time of registration) applies until 31 December 2026. From 1 January 2027 (Programme Act of 30 May 2026, art. 124, chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8) 5° becomes the enterprise number of the self-employed person's or helper's own undertaking or of the undertaking helped, 6° the time of each arrival and each departure, and a new 7° adds the identification number of the declaration of works; this 2027 list is stated in lk-57eb9e5f-8aba-4471-a767-051a1448963e. The system, the equivalent method, the social-data status and the integrity guarantee stay in the consolidated text.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e20"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (art. 31ter by the Act of 21 December 2018, art. 53, the Act of 26 December 2022 with Justel file number 2022-12-26/33, art. 6, and the Programme Act of 30 May 2026, art. 124); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Cross-check 2026-12-08: welfare-act-1996 art. 31ter (passages p-fee3bfac3d569f2235fc79c7, p-0a8f45901d2b6dd94223209b, Justel text updated to 1 June 2026) keeps the system and the equivalent method, now refers to Regulation (EU) 2016/679, and from 1 January 2027 records each arrival and departure and the declaration-of-works number (Programme Act of 30 May 2026, art. 124; commencement in royal-decree-2026-09-16 art. 8, passage p-234af3c95525b1b18e73b4d0). The archived law does not name CIaO. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-adb995d376d6050a86c68b41 and p-e269421b5f32aa4a895c40c4) names the government online service 'Check in and out at work' (checkinandout.fgov.be) for construction registration from 1 April 2027, and nar-advice-2465-attendance-registration (passage p-0cd5d89b427aa9ac3351b9ae) calls the current check-IN online service 'Checkinatwork'. The archived law still names neither service.","LR5 improvement 2026-12-10: the data list is that of 1 April 2014 to 31 December 2026; the three 2027 changes, including 5° (own enterprise number, helpers included), are stated in lk-57eb9e5f-8aba-4471-a767-051a1448963e. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd."},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"het tijdstip van de registratie."},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-2d48060660ea96eb7bf9df23","quote":"bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden"},{"id":"e8","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard"},{"id":"e9","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;"},{"id":"e10","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e15","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt."},{"id":"e21","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e22","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e23","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e24","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e25","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e26","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e10"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 8 that inserts art. 31ter, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"],"note":"Exclusive, for the data list 5° and 6° as stated; the rest of art. 31ter continues in the consolidated text. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6

- inputSha256: `544bdf055355e2472d3e141e879362280416cbb28c1a40adef37ffd60f1a63f0`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (cited), labour-act-1971/p-9489352f5707f2246a382bf7 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6","kind":"threshold","title":"Labour Act art. 19 text: working time may not exceed 8 hours a day or 40 hours a week (weekly limit reported by FOD WASO guidance as reduced to 38 hours since 1 January 2003 by the Act of 10 August 2001, not archived); working time is time at the employer's disposal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e7","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"1° de vervoerondernemingen;\n2° de werknemers tewerkgesteld aan vervoerwerken;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers and employees within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e15"]},"action":{"text":"Working time may not exceed eight hours a day or 40 hours a week; working time means the time during which personnel are at the employer's disposal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In mines, quarries and pits, working time includes the time normally needed to go down to the place of work and to come back up.","evidenceIds":["e10"]}],"exceptions":[{"text":"At the request of the competent joint committee the King may define time at the employer's disposal for transport undertakings, transport workers and workers doing mainly intermittent work; other provisions of the Act (arts. 20 et seq.) allow the limits to be exceeded.","evidenceIds":["e3","e8","e4"]},{"text":"For workers of seagoing shipping and inland waterway transport undertakings the King may, on the proposal of the competent joint committee, set how the first paragraph (the daily and weekly limits) applies.","evidenceIds":["e9"]},{"text":"Construction (employers under the construction joint committee and the manual workers they employ, art. 1 of royal decree no. 213 of 26 September 1983): art. 7, § 1 lets the art. 19 limits be exceeded by up to 180 hours a calendar year in the summer period or a period of intense activity, at most 1 h 30 a day. The first 130 hours need the prior agreement of the majority of the union delegation (without a delegation, the chair of the joint committee is informed); the other 50 hours follow the procedure of art. 7, § 2, fourth to sixth paragraphs (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e).","evidenceIds":["e6","e11","e12","e13","e14"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 19 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3; see lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba).","evidenceIds":["e15","e23","e5"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e24","e25","e26"]}],"quantities":[{"text":"8 hours per day; 40 hours per week as written in art. 19. FOD WASO guidance (not law) reports a maximum weekly working time of 38 hours since 1 January 2003, either as an average over a reference period with compensating rest days or as an effective weekly limit; not verified against the Act of 10 August 2001.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The definition of working time (at the employer's disposal) is relevant to whether travel and waiting time are working time; sector rules on travel time are not cited here. Lower limits may follow from collective agreements (art. 28).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; apart from art. 7, § 1 of royal decree no. 213 those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: the weekly limit is qualified. FOD WASO guidance (INSTRUCTION, not law) states that since 1 January 2003 the maximum weekly working time is 38 hours under the Act of 10 August 2001, either as an average over a reference period through compensating rest days or as an effective weekly limit, and that companies without a 38-hour arrangement on 1 January 2003 were brought to 38 hours effective by law. Art. 19 still reads 40 hours in the archived consolidation. The 2001 Act is not archived and was not read, so the 38-hour figure is unverified here; do not use 40 hours as a weekly limit without it. For PC 124 the 38-hour week on an annual basis through rest days is recorded in lk-68bff9be-2200-4e42-b2a7-06fc1e98d246.","LR5 improvement 2026-12-11: art. 7, § 1 of royal decree no. 213 (archived) is recorded here only as an exception to art. 19; its pay and catch-up rest rules and the remaining paragraphs of art. 7 are recorded in their own records and not restated here. Negative scenario: a commercial representative (art. 3, § 3, 3°) is outside the art. 19 limits.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Act of 10 August 2001 on reconciling employment and quality of life (reduction of the maximum weekly working time to 38 hours from 1 January 2003)","evidenceIds":["e7"],"note":"Not archived; reported only by FOD WASO guidance. Archive the Act and record its reduction before using 40 hours as a weekly limit."}]}
```

## lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628

- inputSha256: `9f1b7ea05ded066db75adaa8f4de1ab384f60a89c8d08870362382299de2608e`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (cited), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-cao-2016-06-09-eco-cheques/p-3e4e7fdc6b2df345499ae8ef (context), pc200-cao-2016-06-09-eco-cheques/p-5d1bd2ac50f3fc48ad24eaa5 (cited), pc200-cao-2016-06-09-eco-cheques/p-9a363df5dfce767d5242671f (cited), pc200-cao-2016-06-09-eco-cheques/p-64686182cd6716db9ddb2a78 (cited), pc200-cao-2016-06-09-eco-cheques/p-0507730ed4c77ccfa2a5e094 (cited), pc200-cao-2016-06-09-eco-cheques/p-845a8fb1a69341c036f22bff (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-bb8cda3e69b10ece17808184 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-7ea36083d719d412f6eac336 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-d1891d6dd4350b7414084933 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-b83f6befd6cd97856f167943 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-75c6aa91a65011fea1d540a9 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-edf7e2253d245d8c2bc7b3ad (context), pc200-cao-2016-06-09-eco-cheques/p-3854d7ea672d350a6910895c (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-f791bce7fb324729afd8a34a (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-8e15751fef073fc5c2c63917 (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628","kind":"deadline","title":"PC 200 eco-cheques (agreement of 9 June 2016, 134425/CO/200): unless the company converted them in time into an equivalent benefit, paid once a year in June for the reference period June of the previous year to May; an incomplete reference period or a switch between full-time and part-time gives a pro rata amount based on actual work and periods assimilated under CAO 98; on leaving, the employer tells the employee how much is still owed; separately (art. 6), the employer informs employees of the CAO 98 eco-cheque list at the first hand-over and each time it changes; an amending agreement 198967 from 1 June 2026 is listed in a deposit notice but not archived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-5d1bd2ac50f3fc48ad24eaa5","quote":"§3 De betaling van deze ecocheques vindt plaats"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-5d1bd2ac50f3fc48ad24eaa5","quote":"één keer per jaar op het volgende tijdstip:"},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-5d1bd2ac50f3fc48ad24eaa5","quote":"elk kalenderjaar in de loop van de maandjuni."},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"§4 De bovenvermelde bedragen zijn verschuldigd"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"referteperiode. De referteperiode is de periode"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"van 12 maanden die loopt vanaf de maand juni"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"van het voorgaande kalenderjaar tot en met de"},{"id":"e15","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"maand mei van het betrokken kalenderjaar."},{"id":"e16","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"pro rata van de werkelijke prestaties en daarmee"},{"id":"e17","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"volgens de cao nr.98 gelijkstelde periodes"},{"id":"e18","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"De prorata regeling geldt eveneens bij overgang"},{"id":"e19","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"van statuut voltijds naar deeltijds en omgekeerd."},{"id":"e20","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-64686182cd6716db9ddb2a78","quote":"§5 Bij uitdiensttreding van de werknemer"},{"id":"e21","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-64686182cd6716db9ddb2a78","quote":"informeert de werkgever de werknemer over het"},{"id":"e22","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-64686182cd6716db9ddb2a78","quote":"nog verschuldigde bedrag aan ecocheques"},{"id":"e23","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-34d9ba5fd49171cf5ff623a9","quote":"informeert de werkgever hen met alle dienstige"},{"id":"e24","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-34d9ba5fd49171cf5ff623a9","quote":"ook telkenmale dat ze door de Nationaal"},{"id":"e25","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e26","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e27","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e28","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e29","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-7ea36083d719d412f6eac336","quote":"elk kalenderjaar in de loop van de maand juni."},{"id":"e30","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-d1891d6dd4350b7414084933","quote":"De referteperiode is de periode van 12 maanden die loopt vanaf de maand juni van het voorgaande kalenderjaar tot en met de maand mei van het betrokken kalenderjaar."},{"id":"e31","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"De voordelen uit dit akkoord kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar."},{"id":"e32","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"Voor nieuwe ondernemingen moet dit gebeurd zijn uiterlijk op 31 mei van het jaar waarin ze de eerste uitbetaling zouden moeten doen."},{"id":"e33","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"In ondernemingen met een syndicale vertegenwoordiging van de bedienden, gebeurt dit via een schriftelijk akkoord met de syndicale vertegenwoordiging. In ondernemingen zonder syndicale vertegenwoordiging gebeurt dit via een voorafgaandelijke informatie door de werkgever aan de bedienden."},{"id":"e34","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"Bij gebrek hieraan uiterlijk op deze datum is de suppletieve sectorale regeling van toepassing."},{"id":"e35","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"suppletieve sectorale regeling van toepassing"},{"id":"e36","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-f791bce7fb324729afd8a34a","quote":"Het bedrijfsoverleg kan enkel betrekking hebben op de omzetting van de ecocheques."},{"id":"e37","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e38","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e39","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e40","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e42","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e43","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers within the competence of PC 200, for their white-collar employees.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Pay the eco-cheques once a year, in the course of June of each calendar year, for the 12-month reference period running from June of the previous calendar year to May of the calendar year concerned.","evidenceIds":["e8","e9","e10","e12","e13","e14","e15"]},"conditions":[{"text":"The full amounts are due only to employees with a complete reference period; employees with an incomplete reference period receive the band amount pro rata of the work actually performed and the periods assimilated under CAO no. 98 (the agreement cites its art. 6, § 3).","evidenceIds":["e11","e16","e17"]},{"text":"The pro rata rule also applies when an employee switches from full-time to part-time or the other way round.","evidenceIds":["e18","e19"]},{"text":"When an employee leaves, the employer informs the employee of the amount of eco-cheques still owed.","evidenceIds":["e20","e21","e22"]},{"text":"Separate information duty (art. 6), not a condition of the June payment or of the pro rata rule: when eco-cheques are first handed over, and each time the National Labour Council changes the list, the employer informs the employees concerned of the list annexed to CAO no. 98 by all appropriate means.","evidenceIds":["e23","e24"]}],"exceptions":[{"text":"The June payment is the suppletive sector regime (art. 5, § 1): a company may convert the eco-cheques into an equivalent benefit taking effect from the following year, at the latest by 31 October of the year in which eco-cheques were paid (a new company at the latest by 31 May of the year in which it would have to make its first payment), by written agreement with the union delegation of the white-collar employees or, in a company without one, by prior information from the employer to the employees. Only where nothing is arranged by that date does the sector regime, and so this June payment, apply. Company-level consultation may only concern this conversion (art. 5, § 3). The conversion and its cost ceiling (art. 5, § 2) are recorded in lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f.","evidenceIds":["e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"Payment date: once a year, in June. Reference period: June of year N-1 to May of year N. In force from 1 July 2016 for an indefinite period (registered 3 August 2016, 134425/CO/200).","evidenceIds":["e10","e13","e14","e15","e6","e7","e1","e2"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e25","e26","e27","e28","e29","e30","e40","e41","e42","e43"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the 2016 regime recorded here (June payment, June-May reference period, pro rata rules, conversion) changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e37","e38","e39","e1"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","The agreement does not itself say how the pro rata is computed (days, hours or months) beyond 'actual work and periods assimilated under CAO 98'; national CAO no. 98, art. 6, sets the floor for part-year workers, changes of category and suspension (lk-80e0eba0-01d0-41d6-871e-47eb74b488ea), and its arts. 5 and 5bis the information duties (lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61). The cited 'artikel 6, § 3' of CAO 98 is the assimilation rule as amended by 98bis. Whether the sector reference period (June-May) overrides the calendar-year wording of CAO 98, art. 6, was not examined.","Late or missing grant of due eco-cheques is a level-2 offence under art. 166/1 of the Social Penal Code (lk-c8bd5893-1177-4075-94ac-944be24cb219).","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the fourth condition (art. 6) is a separate employer information duty with its own trigger, not a condition of the payment rule; it is now marked as such and named in the title. It was not split into its own record: it has no other dependants and stays bound to the same evidence (e23, e24).","LR5 improvement 2026-12-11: the June payment is not unconditional: art. 5, § 1, of the agreement (quoted from the annex of the binding royal decree of 31 January 2017 and the deposited text) makes the sector regime suppletive where the company converts the eco-cheques into an equivalent benefit by 31 October (new companies 31 May); added as an exception with § 3, cross-referencing lk-138d7efb. The Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026, labelled PC 126 although 134425 is a PC 200 agreement; this is recorded as a timing entry and an unresolved reference (schema 1.2.0), and the regime from 1 June 2026 is unknown because 198967 is not archived; its content was not inferred. The art. 6 information duty stays marked as a separate duty in this record and was not split."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e37","e38","e39"],"note":"Whether this record still states the regime from 1 June 2026 depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}]}
```

## lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d

- inputSha256: `c98cfef0cda4beabaa598cf823c8e329b0ee257667d88bc17c9519abb9cf0fff`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (cited), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 7 § 2: at least 24 hours' notice of a change of work schedule, stated in the work rules","actor":{"text":"Employer of a PC 124 undertaking changing the work schedules applied in the undertaking to full-time manual workers (CAO art. 5); part-time workers are outside this CAO rule.","evidenceIds":["e8","e7","e10"]},"action":{"text":"Must include the notice period for a change of work schedule in the work rules (arbeidsreglement); the notice period is at least 24 hours in advance.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Schedule changes otherwise follow the Work Rules Act of 8 April 1965, subject to the CAO's specific provisions (art. 7 § 1, context).","evidenceIds":["e7"]}],"exceptions":[{"text":"Exceptional situations (uitzonderlijke situaties), not defined in the passage.","evidenceIds":["e4"]}],"timing":[{"text":"Notice at least 24 hours before the change; CAO in force 1 January 2006.","evidenceIds":["e5","e6","e9"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"24 hours.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 7 § 1 (e7) is a context passage. For a worker screen this supports, at most, an office-side warning when a published schedule is changed less than 24 hours ahead; the company decides what is exceptional.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e10) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"§ 2 De termijn voor de bekendmaking in geval van"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"wijziging van uurregeling moet ook in het arbeids-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"reglement van de onderneming worden opgeno-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"men. Behoudens uitzonderlijke situaties bedraagt"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"de termijn voor de bekendmaking ten minste 24"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"uren vooraf."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"gelingen van de onderneming doorgevoerd over-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 1, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dc3e7770-1da7-412e-a45c-64d34b970251

- inputSha256: `7bf2f455d6ff03912ba2c62e46de6e650461e65d494538e6daab1fd06f67eb11`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-12-04-constructiv-information/p-11acb159fefcaa078e9b978a (context), pc124-cao-2014-12-04-constructiv-information/p-d06bdd954ff94ba353c9ddfd (cited), pc124-cao-2014-12-04-constructiv-information/p-ddb5190661feb992fb852c09 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-7ba75ebf40ea0441b04147cf (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-ff217e74da140f6296ab797e (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-6ea4fdf2b9c82d291cf79b68 (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-7ccebcd5dbe423674f3b8282 (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-11165624951941b44d645cb9 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-d0713ea55d7d908069395d93 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-6ce0389b7c74ff4fc1a575dd (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-33ba2d775932c651921f40af (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-12-04-constructiv-information/p-719828eedf318678850d2b10 (context), pc124-cao-2014-12-04-constructiv-information/p-f9f9c844d5f6047bc41250f9 (cited), pc124-cao-2014-12-04-constructiv-information/p-49e3783bc0fd7a36fd0bd49f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc3e7770-1da7-412e-a45c-64d34b970251","kind":"obligation","title":"PC 124 CAO 4 December 2014 art. 4 § 2: where a non-PC 124 company declares the works, the first PC 124 company on site receives and posts the copy","actor":{"text":"The PC 124 company named in a declaration of works filed by a company outside PC 124 and deemed to be the first PC 124 company to carry out activities on the site.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Receives a copy of the declaration and must make it available on the site at a place easily accessible to staff and other interested persons.","evidenceIds":["e3","e5","e6"]},"conditions":[{"text":"The works are works carried out by PC 124 companies that must be declared to the RSZ under art. 30bis § 7 of the Act of 27 June 1969 (art. 2), and the declaration has to be made by a company outside PC 124.","evidenceIds":["e16","e17","e1","e2","e3"]}],"timing":[{"text":"From the start until the end of the works.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (125599/CO/124) was made generally binding by the royal decree of 2 July 2015 (Belgian Official Gazette of 24 July 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 24 July 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 24 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-d85896140a2c2e50b840b8ce9c7cb252 (batch P1-039).","Source is the deposited PC 124 collective agreement of 4 December 2014 (125599/CO/124); a collective agreement, not legislation. It was made generally binding by the royal decree of 2 July 2015 (Belgian Official Gazette of 24 July 2015), archived as pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 (see timing). Art. 5: in force 1 January 2014 (retroactive to before signature), indefinite duration, replaces the CAO of 13 October 2011; later changes not checked.","Who sends the copy (RSZ, Constructiv or the declaring company) and how 'deemed first company' is determined are not stated in the passage; unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"§ 2. Indien de in artikel 2 bedoelde werken aan de § 2. Si les travaux visés à l'article 2 doivent être"},{"id":"e2","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"RSZ moeten aangegeven worden door een déclarés à I'ONSS par une entreprise qui n'est pas"},{"id":"e3","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"onderneming niet bedoeld in artikel 1, ontvangt de visée à l'article 1, l'entreprise qui est reprise dans"},{"id":"e4","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"en die geacht wordt als eerste onderneming première entreprise visée à l'article 1 à effectuer"},{"id":"e5","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"onderneming die deze kopie ontvangt moet ze op la mettre à disposition à un endroit facilement"},{"id":"e6","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"aanvang tot het einde van de werken."},{"id":"e7","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle"},{"id":"e8","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ba75ebf40ea0441b04147cf","quote":"47434 MONITEUR BELGE — 24.07.2015 — BELGISCH STAATSBLAD"},{"id":"e9","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ba75ebf40ea0441b04147cf","quote":"2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-6ea4fdf2b9c82d291cf79b68","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 4 décembre 2014, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 4 december 2014,"},{"id":"e11","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ccebcd5dbe423674f3b8282","quote":"sous le numéro 125599/CO/124) onder het nummer 125599/CO/124)"},{"id":"e12","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-6ce0389b7c74ff4fc1a575dd","quote":"Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking\nle 1er janvier 2014. Elle remplace la convention collective de travail op 1 januari 2014. Zij vervangt de collectieve arbeidsovereenkomst"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"uitvoeren en die aan de Rijksdienst voor de"},{"id":"e17","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"worden in toepassing van artikel 30bis, §7 van de"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e

- inputSha256: `8b8a340dfc5abeb99a6eafbbf2ec8726d23eb9814398e1faccd04d098a71ceb1`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (context), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (cited), pc124-cao-2019-09-30-travel/p-c88d93ec392b712f2f892b8f (context), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (cited), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e","kind":"financial","title":"PC 124 travel CAO 2019 art. 10 (original text, 1 January 2019 to 31 August 2023): paid 'mobility day' for workers with a yearly mobility allowance on at least 43,000 km","actor":{"text":"PC 124 blue-collar worker who receives a mobility allowance over a calendar year (January-December) for a total distance at or above the threshold.","evidenceIds":["e1","e2"]},"action":{"text":"Is entitled to one 'mobility day' taken by mutual agreement with the employer; the employer pays the normal wage calculated as for public holidays (royal decree of 18 April 1974).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The wage is owed only if the day is actually taken; nothing is owed if the worker does not take it or could not take it because of suspension or termination of the contract.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The day is taken at the latest on 31 March of the year after the year it relates to.","evidenceIds":["e5"]},{"text":"Art. 10 applies from 1 January 2019 (art. 12 § 3).","evidenceIds":["e8"]},{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; art. 10 has effect from 1 January 2019 (art. 12 § 3), more than a year before 7 October 2020, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 7 October 2019. Before that date it bound the signatory organisations and the employers that are members of them (art. 19 of that Act).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"General binding force of the change to 30,000 km: the royal decree of 1 September 2024 binding the agreement of 26 June 2023 (181686/CO/124) was published on 7 January 2025, so under the same art. 32 the new threshold is generally binding only from 7 January 2024. From 1 September 2023 to 6 January 2024 it bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound to it in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e21","e22","e23","e24","e17","e18","e20","e25","e26"]}],"quantities":[{"text":"Threshold 43,000 km per calendar year in the 2019 text, until the agreement of 26 June 2023 replaced it by 30,000 km from 1 September 2023 (for the date from which that change is generally binding, see timing).","evidenceIds":["e2","e9","e10"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","Later thresholds (30,000 km from 1 September 2023, 28,500 km from 1 January 2026) and the unchanged second paragraph are covered by proposition lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4; this proposition covers the original 2019 text only. How the 43,000 km threshold applies to calendar year 2023 is not stated; unverified. The start of general binding force on 7 October 2019 takes the date of effect that art. 12 § 3 gives to art. 10 as the date meant in art. 32 of the Act of 5 December 1968; counted from the general entry into force of the agreement (art. 12 § 1), it would be 1 December 2019. No archived source settles this.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever betaalt voor de \"mobiliteitsdag\" het L'employeur paie le salaire normal pour le « jour"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-6e8c6c669f9a0f79208290ac","quote":"artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"september 2023. 1er septembre 2023."},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}]}
```

## lk-dce3d43b-2196-4423-9978-b7db8309f0fb

- inputSha256: `edb5582e693a47482536acba870069bcb2d8262b9c16914d2f67a65c2a595ca7`
- dependencyDigests: `{}`
- passages: programme-act-2025-07-18/p-ac2e5e63234db8287739051c (context), programme-act-2025-07-18/p-0d003ee94f4f6f0ed99a152e (cited), programme-act-2025-07-18/p-56981f4faa6bf8bea1de7147 (context), programme-act-2025-07-18/p-3d67c113b833c52aaa9f906d (context), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (cited), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (cited), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), overtime-annex-iii-royal-decree-2025-08-18/p-402a5cf764b4010ad2bb6520 (context), overtime-annex-iii-royal-decree-2025-08-18/p-4da825fe1e39780057ba1c11 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-1371d241384e69e7f99c6e6a (context), overtime-annex-iii-royal-decree-2025-08-18/p-2303f7ae247ef50a738430c4 (context), overtime-annex-iii-royal-decree-2025-08-18/p-668fec4074fd33185ff93162 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-46ae91778c1f0d43b9a1cf44 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-e8c16bfe77501d07fd9d988e (context), overtime-annex-iii-royal-decree-2025-08-18/p-5a0f78537c8ef18cce341fa8 (context), overtime-annex-iii-royal-decree-2025-08-18/p-04f4eae0bc2ba70c50e1eb45 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-594274be144c094d750e107e (context), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (context), circular-2025-c-53-overtime/p-5ca3ab2c55771c7ce4a503a5 (context), circular-2025-c-53-overtime/p-8c40651a50904483d3e73b2c (cited), circular-2025-c-53-overtime/p-a780695f01af65c62d75ac6e (context), circular-2025-c-53-overtime/p-8f821f972d56b74652b9a67d (context), circular-2025-c-53-overtime/p-55114c1cb6ff51c5c01afaee (cited), circular-2025-c-53-overtime/p-5e0b9585eccf76116d2ac8ce (context), jobsdeal-act-2019-03-23/p-26242d071d76b898b7a76723 (context), jobsdeal-act-2019-03-23/p-8cd3794a56b5bb88120d330f (cited), jobsdeal-act-2019-03-23/p-ac076f2346391004b686c29e (cited), jobsdeal-act-2019-03-23/p-4226b8ca2a4b8dce28f61eb4 (cited), jobsdeal-act-2019-03-23/p-151e744bdf16bb23774dcd2f (context), social-agreement-act-2021-12-12/p-0b2ba3b985205b4e593fb1a4 (context), social-agreement-act-2021-12-12/p-68a1bc1ff81acf5fdabf13a9 (cited), social-agreement-act-2021-12-12/p-d8ec13402d2675427262e47e (cited), social-agreement-act-2021-12-12/p-4605cce88ad3ee651a3ec062 (cited), social-agreement-act-2021-12-12/p-15e98588c3fcef1e9b8f0fda (context), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (context), income-tax-code-art-275-1-historical/p-4123cde08d7215830c475750 (cited), income-tax-code-art-275-1-historical/p-f7ae995bf492f86a549345b4 (context), income-tax-code-art-154bis-historical/p-000a604e23270292a42cb06b (context), income-tax-code-art-154bis-historical/p-904ed118342857aa267dceea (cited), income-tax-code-art-154bis-historical/p-fa294d72b998338a7615efe1 (context), programme-act-2025-07-18-erratum/p-ebdd0f57c087da89d68ea248 (context), programme-act-2025-07-18-erratum/p-9dbd73a27df85a282cb21323 (cited), programme-act-2025-07-18-erratum/p-56d106487f7920492bebe7c1 (context), itc-annex-iii-student-work-royal-decree-2025-05-17/p-8ed522637b13bbb45c0b0b98 (context), itc-annex-iii-student-work-royal-decree-2025-05-17/p-1046f6332a67d11f29f342b2 (cited), itc-annex-iii-student-work-royal-decree-2025-05-17/p-a3c74718c28817c1c6a86d7a (context), income-tax-ratifying-act-2025-12-11/p-d234d78c6211c3874b8f8148 (context), income-tax-ratifying-act-2025-12-11/p-0668fdb8f0f54bfd25dffa8e (cited), income-tax-ratifying-act-2025-12-11/p-67620345ae8a910abb8dfc79 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7a3b7acaa02c7313788ace5a (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f5ff9910d58a05012d1ac260 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-113e5a3ed9cc0ab230fba418 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dce3d43b-2196-4423-9978-b7db8309f0fb","kind":"amendment","title":"Programme Act of 18 July 2025 arts. 65, 66 and 69 and royal decree of 18 August 2025: temporary all-sector 180-hour overtime ceiling extended to all of 2025 (art. 154bis: assessment year 2026; art. 2751: remuneration paid up to 31 December 2025; annex III no. 45.2), effect 1 July 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2025-07-18","passageId":"p-0d003ee94f4f6f0ed99a152e","quote":"Publicatie: 29 juli 2025"},{"id":"e2","sourceId":"programme-act-2025-07-18","passageId":"p-8f51c4d254188891ed8d1d75","quote":"HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK"},{"id":"e3","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e4","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"de woorden \"2024 en 2025\" worden vervangen door de woorden \"2024, 2025 en 2026\""},{"id":"e5","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025"},{"id":"e6","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e7","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"de woorden \"31 december 2024\" worden vervangen door de woorden \"31 december 2025\""},{"id":"e8","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd"},{"id":"e9","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e10","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-4da825fe1e39780057ba1c11","quote":"Publicatie: 22 augustus 2025"},{"id":"e11","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-668fec4074fd33185ff93162","quote":"worden de woorden \"tot en met 30 juni 2025\" vervangen door de woorden \"tot en met 31 december 2025\""},{"id":"e12","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-668fec4074fd33185ff93162","quote":"vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025"},{"id":"e13","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-46ae91778c1f0d43b9a1cf44","quote":"Dit besluit heeft uitwerking met ingang van 1 juli 2025."},{"id":"e14","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-04f4eae0bc2ba70c50e1eb45","quote":"het basiscontingent van 130 uren voor alle sectoren werd verhoogd tot 180 uren tot en met 30 juni 2025"},{"id":"e15","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-04f4eae0bc2ba70c50e1eb45","quote":"dat de programmawet van 18 juli 2025 voorziet in de verlenging van deze regeling tot 31 december 2025"},{"id":"e16","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het zevende lid wordt opgeheven"},{"id":"e17","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"en derde lid (opgeheven)"},{"id":"e19","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend"},{"id":"e20","sourceId":"circular-2025-c-53-overtime","passageId":"p-55114c1cb6ff51c5c01afaee","quote":"Er is nu beslist om die tijdelijke verhoging van het aantal fiscaal voordelige overuren te verlengen tot 31.12.2025"},{"id":"e21","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-8cd3794a56b5bb88120d330f","quote":"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020 en 2021."},{"id":"e22","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-ac076f2346391004b686c29e","quote":"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 worden betaald of toegekend."},{"id":"e23","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-4226b8ca2a4b8dce28f61eb4","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2019."},{"id":"e24","sourceId":"social-agreement-act-2021-12-12","passageId":"p-68a1bc1ff81acf5fdabf13a9","quote":"de woorden \"voor de aanslagjaren 2020 en 2021\" vervangen door de woorden \"voor de aanslagjaren 2020, 2021 en 2023\""},{"id":"e25","sourceId":"social-agreement-act-2021-12-12","passageId":"p-d8ec13402d2675427262e47e","quote":"en vanaf 1 januari 2022 tot en met 31 december 2022"},{"id":"e26","sourceId":"social-agreement-act-2021-12-12","passageId":"p-d8ec13402d2675427262e47e","quote":"voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd"},{"id":"e27","sourceId":"social-agreement-act-2021-12-12","passageId":"p-4605cce88ad3ee651a3ec062","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2021."},{"id":"e28","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-4123cde08d7215830c475750","quote":"(art. 7 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)"},{"id":"e29","sourceId":"income-tax-code-art-154bis-historical","passageId":"p-904ed118342857aa267dceea","quote":"(art. 6 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)"},{"id":"e30","sourceId":"programme-act-2025-07-18-erratum","passageId":"p-9dbd73a27df85a282cb21323","quote":"in artikel 66 dient te worden gelezen"},{"id":"e31","sourceId":"itc-annex-iii-student-work-royal-decree-2025-05-17","passageId":"p-1046f6332a67d11f29f342b2","quote":"In nummer 71. van de toepassingsregels van de bijlage III van het KB/WIB 92"},{"id":"e32","sourceId":"itc-annex-iii-student-work-royal-decree-2025-05-17","passageId":"p-1046f6332a67d11f29f342b2","quote":"worden de woorden \"gedurende 475 aangegeven uren\" vervangen door de woorden \"gedurende 650 aangegeven uren\""},{"id":"e33","sourceId":"income-tax-ratifying-act-2025-12-11","passageId":"p-0668fdb8f0f54bfd25dffa8e","quote":"het koninklijk besluit van 17 mei 2025 tot wijziging van de bijlage III van het KB/WIB 92 op het stuk van studentenarbeid"},{"id":"e34","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"vervangen door de woorden \"voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025\";"},{"id":"e35","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"in de tweede zin worden de woorden \"voor het aanslagjaar 2024\" vervangen door de woorden \"voor het aanslagjaar 2026\";"},{"id":"e36","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"in de eerste zin worden de woorden \"tot en met 31 december 2022\" vervangen door de woorden \"tot en met 31 december 2024\";"},{"id":"e37","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"vervangen door de woorden \"voor de bezoldigingen die in 2025 worden betaald of toegekend\";"},{"id":"e38","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-7642943eba86c5fd46c4ad46","quote":"Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e39","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e40","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f86e806e252acbe87f81c5ab","quote":"de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend."},{"id":"e41","sourceId":"programme-act-2025-07-18","passageId":"p-afcde47aa5ecb7c400c805c6","quote":"de woorden \"30 juni 2025\" vervangen door de woorden \"31 december 2025\"."}],"actor":{"text":"The federal legislature and the King (Minister of Finance); the rules concern employees with overtime giving right to an overtime premium (art. 154bis WIB 92), employers withholding payroll tax on that overtime (art. 2751 WIB 92) and payroll withholding under annex III KB/WIB 92.","evidenceIds":["e2","e3","e6","e11"]},"action":{"text":"Chapter 9 of the Programme Act of 18 July 2025 ('extension of the existing overtime rules') extends the temporary raise of the overtime ceiling from 130 to 180 hours for all sectors: art. 65 replaces '2024 en 2025' with '2024, 2025 en 2026' in art. 154bis, third paragraph, and repeals the clause that limited assessment year 2026 to hours performed from 1 January to 30 June 2025; art. 66 replaces '31 december 2024' with '31 december 2025' in art. 2751, seventh paragraph, and repeals the clause that limited remuneration paid or granted in 2025 to hours performed from 1 January to 30 June 2025. The royal decree of 18 August 2025 replaces 'tot en met 30 juni 2025' with 'tot en met 31 december 2025' in annex III no. 45.2, third paragraph, KB/WIB 92.","evidenceIds":["e2","e4","e5","e7","e8","e11"]},"conditions":[{"text":"Both amended paragraphs were inserted by the Act of 23 March 2019 and amended by the Acts of 12 December 2021 and 31 July 2023, as the Programme Act recites; annex III was replaced by the royal decree of 12 December 2024 and amended by the royal decree of 17 May 2025.","evidenceIds":["e3","e6","e12"]},{"text":"The employer-side paragraph (art. 2751) is keyed to remuneration paid or granted in a period; the employee-side paragraph (art. 154bis) to assessment years. Guidance (circular 2025/C/53, coordinated text, not law) reproduces the resulting art. 2751 wording: 180 hours for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025.","evidenceIds":["e4","e7","e8","e19","e20"]},{"text":"Recitals of the royal decree of 18 August 2025 (legislation, explanatory): the 130-hour base had been raised to 180 hours for all sectors up to 30 June 2025 under the interprofessional agreement, and the Programme Act of 18 July 2025 extends this to 31 December 2025.","evidenceIds":["e14","e15"]},{"text":"Earlier steps (legislation): art. 6 of the Act of 23 March 2019 inserted the employee paragraph of art. 154bis (180 hours for assessment years 2020 and 2021) and art. 7 the employer paragraph of art. 2751 (remuneration paid or granted from 1 January 2019 to 31 December 2020), with effect from 1 January 2019 (art. 8). Arts. 18 and 19 of the Act of 12 December 2021 (effect 1 July 2021, art. 20) added assessment year 2023 and remuneration paid or granted in 2022, the 2021 split, and for remuneration paid or granted in 2023 a condition that the 130 and 50 hours be performed from 1 January to 30 June 2023. The Act of 31 July 2023 implementing the 2023-2024 interprofessional framework (Gazette 5 September 2023, numac 2023044881) set the 180 hours for assessment years 2020, 2021, 2023, 2024 and 2025 (art. 6) and remuneration paid or granted up to 31 December 2024 (art. 7), and moved the condition on hours performed to assessment year 2026 and remuneration paid or granted in 2025, for hours performed from 1 January to 30 June 2025; it entered into force on 1 July 2023 for remuneration paid or granted from that date (art. 8).","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28","e29","e34","e35","e36","e37","e38"]}],"exceptions":[{"text":"Not for exempt 'relance' hours: the employee reduction of art. 154bis and the employer exemption of art. 2751 do not apply to overtime that qualifies for the income tax exemption of art. 9 § 1 of the Act of 31 July 2023 (art. 9 § 3 of that Act). For 2025 that exemption covers the pay for 120 voluntary overtime hours performed under art. 2 of that Act from 1 January to 31 December 2025 (end date moved from 30 June 2025 by art. 68 of the Programme Act of 18 July 2025) and paid or granted by 31 December 2027 at the latest.","evidenceIds":["e39","e40","e41"]}],"timing":[{"text":"Programme Act published 29 July 2025; chapter 9 has effect from 1 July 2025 (art. 69). Royal decree published 22 August 2025, with effect from 1 July 2025 (art. 2).","evidenceIds":["e1","e9","e10","e13"]},{"text":"End of the temporary paragraphs (legislation): the Act of 15 July 2026 art. 48 repeals the seventh paragraph of art. 2751, and the income-2026 version of art. 154bis shows the third paragraph repealed; under art. 49 those changes take effect on 1 January 2026 and apply to overtime performed from that date, when 180 hours becomes the general ceiling.","evidenceIds":["e16","e17","e18"]},{"text":"The erratum to the Programme Act (Gazette, legislation) corrects only the typography of the article number in art. 66 ('2751'); it does not change the overtime rule.","evidenceIds":["e30"]},{"text":"The royal decree of 17 May 2025 that the decree of 18 August 2025 cites as amending annex III concerns only no. 71 (student work: 475 declared hours become 650); it was ratified by art. 2, 3° of the Act of 11 December 2025. It does not touch no. 45.2 on overtime.","evidenceIds":["e31","e32","e33"]}],"quantities":[{"text":"130 hours raised to 180 hours for all sectors: for the employee reduction up to assessment year 2026 (income 2025); for the employer exemption for remuneration paid or granted up to 31 December 2025.","evidenceIds":["e4","e7","e14"]}],"limitations":["Sources: Justel texts of the Programme Act of 18 July 2025 (programme-act-2025-07-18, LEGISLATION, text updated to 4 August 2026) and the royal decree of 18 August 2025 (overtime-annex-iii-royal-decree-2025-08-18, LEGISLATION); Act of 15 July 2026 (personal-income-tax-reform-act-2026-07-15) and the FisconetPlus income-2026 version of art. 154bis (legislation; FisconetPlus is an administrative consolidation, the Official Gazette text governs); circular 2025/C/53 is guidance (INSTRUCTION). The amending articles show only the replaced words, not the full paragraphs.","Verified 2026-12-10: the Acts of 23 March 2019 (jobsdeal-act-2019-03-23), 12 December 2021 (social-agreement-act-2021-12-12) and 31 July 2023 (interprofessional-agreement-2023-2024-act-2023-07-31, numac 2023044881, as published) and the royal decree of 17 May 2025 (itc-annex-iii-student-work-royal-decree-2025-05-17, ratified by income-tax-ratifying-act-2025-12-11) are archived and read. The archived `various-fiscal-provisions-act-2023-07-31` is a different Act of 31 July 2023 (numac 2023044178) that amends neither art. 154bis nor art. 2751. The royal decree of 12 December 2024 publishes annex III only as an image, but the annex is archived as text from FisconetPlus (itc-royal-decree-annex-iii-income-2025 and itc-royal-decree-annex-iii-income-2026).","Open: remuneration paid in 2026 for overtime performed in 2025. The employer paragraph ends with remuneration paid or granted up to 31 December 2025 and the 2026 rules apply to overtime performed from 1 January 2026, so such remuneration appears to fall outside both the temporary paragraph and the 2026 text; no archived text says which ceiling or declaration code applies. See the art. 2751 (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7), art. 154bis (lk-afe1853b-9049-4d80-aa73-173dbe78ea04) and codes (lk-7801bf03-6473-42f5-a903-064dd8a2c1dd) propositions.","Notable for Flie: for remuneration paid or granted in 2025 the 180-hour ceiling did not depend on construction-site presence registration for any sector (it still did for the 280-hour road/rail ceiling), so for construction the registration mainly decided which code carried hours 131-180. Flie could at most supply overtime hour totals per worker by month performed and month paid; it must not decide ceilings or codes. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: annex III KB/WIB 92 is archived as text as `itc-royal-decree-annex-iii-income-2025` (income paid or granted from 1 January 2025) and `itc-royal-decree-annex-iii-income-2026` (from 1 January 2026), both FisconetPlus, and no. 45.2 was read. In the 2025 version the third paragraph (applicable from 1 July 2025 under the royal decree of 18 August 2025) raises 130 to 180 hours for all workers 'voor zover dat die bijkomende uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 31 december 2025': the date refers to when the hours were performed, not paid. This confirms the replacement of 'tot en met 30 juni 2025' by 'tot en met 31 december 2025' stated in the action. This withholding rule is keyed to hours performed and starts its period on 1 January 2023, while the art. 2751 paragraph is keyed to remuneration paid or granted. The 2026 version of no. 45.2 (effect 1 January 2026, royal decree of 24 July 2026) has 180 hours as the base with no date condition. The annex header also shows that the royal decree of 17 May 2025 concerns no. 71, not overtime, and was ratified by the Act of 11 December 2025 (both texts are archived, see the timing claims). The pre-2026 art. 2751 is now archived as `income-tax-code-art-275-1-historical` (FisconetPlus) and was read: its version applicable from 1 July 2025 states 180 hours for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025, with the 2021 split, as the circular reproduces.","Follow-up 2026-12-10: overtime performed in 2025 and paid in 2026 stays open; one fact narrows it: annex IIIbis in the version of the royal decree of 22 July 2026 applies to all remuneration paid or granted from 1 January 2026 and has no code for the 2025 immovable-works or temporary hours (see lk-7801bf03-6473-42f5-a903-064dd8a2c1dd).","LR5 improvement 2026-12-11: the same chapter 9 of the Programme Act of 18 July 2025 also extends the 'relance' hours, with effect from 1 July 2025 (art. 69): arts. 67 and 68 (p-a8497067759df0dfcd9fa88f, p-afcde47aa5ecb7c400c805c6) replace '30 juni 2025' by '31 december 2025' in art. 2, §§ 1 to 3, and art. 9, § 1, first paragraph, 3°, of the Act of 31 July 2023 (interprofessional-agreement-2023-2024-act-2023-07-31). Art. 2 raises the 100 hours of Labour Act art. 25bis, § 1, first paragraph, to 220 hours in all sectors for set periods, without the art. 29 § 1 overtime premium for these additional hours; art. 9 exempts pay for 120 such hours per period from income tax. Arts. 53 to 55 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10, p-9538f5ae2620ff4d1798990a, p-ce8b9af85c8cd411f28dd9ee, p-6b41d99aff1ab9f8a49869ef) add the period from 1 January to 31 March 2026. This record states the relance rules only as far as they limit arts. 154bis and 2751."]}
```

## lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a

- inputSha256: `c5fc13c1d4f7c950095e8bd5e69e4b9d523c6792e285c37c4b22a28faca69d1d`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-fa46cbee50d2ae885929526b (context), pc124-cao-2023-06-26-training-employment/p-cf39f09ed427c49b601cdcd2 (cited), pc124-cao-2023-06-26-training-employment/p-dde4b794acaa9f932734d747 (context), pc124-cao-2023-06-26-training-employment/p-c56e65ae6cf9d2cbfbdb2c0a (cited), pc124-cao-2023-06-26-training-employment/p-a30926d0d57a846bf15aa443 (context), pc124-cao-2023-06-26-training-employment/p-6b7e2af6ff3ae44ea396e65a (context), pc124-cao-2023-06-26-training-employment/p-d7d4bc7190bf0c91070f635d (cited), pc124-cao-2023-06-26-training-employment/p-0f3eed337f04bd3aa4ff9d02 (context), pc124-cao-2023-06-26-training-employment/p-89fee623eeb0e1e808d5d714 (context), pc124-cao-2023-06-26-training-employment/p-283e85980cab99394e63c678 (cited), pc124-cao-2023-06-26-training-employment/p-111b0a2835a309c10601b91a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-risk-groups/p-0d443e34da35e0c67f7cf9ee (context), pc124-cao-2023-06-26-risk-groups/p-80a14d2850dd43e079fe9cd8 (cited), pc124-cao-2023-06-26-risk-groups/p-e4646ed262f868bd208eb6a9 (cited), pc124-cao-2023-06-26-risk-groups/p-822cbb11aab28b48b6016b78 (context), pc124-cao-2025-09-25-risk-groups-extension/p-76b22febeb043c218a2e1546 (context), pc124-cao-2025-09-25-risk-groups-extension/p-24b23a8c81657e7e781024c6 (cited), constructiv-bib-growth-jobs-page/p-348d93cc279a971b078d3810 (context), constructiv-bib-growth-jobs-page/p-d52b6dec0c4696a11a3c567a (cited), constructiv-bib-growth-jobs-page/p-acc77c030c96fadb81cc4ef0 (context), pc124-risk-groups-project-2022-2023-interim-report/p-50e13060f2a3238e254e3f4d (cited), pc124-risk-groups-project-2022-2023-interim-report/p-7895989651c844a32b896aa7 (cited), pc124-risk-groups-project-2022-2023-interim-report/p-54cf18bd56f48578d23a0006 (context), pc124-risk-groups-cao-binding-2024-01-25/p-65c1d07edcbe73d640c3d66d (context), pc124-risk-groups-cao-binding-2024-01-25/p-8c7805e72dcf562ed0f384d3 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-510004ed0c6a21c0c2078ca1 (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-716b5626e4992c22b9b423c7 (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-b214824d56bee09f12edd1bc (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-1a2f984b91859ddad67bdafb (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-d53eb93eaaca4b4d8f34df91 (cited), diverse-provisions-act-2006-12-27-i/p-16b4a3361fcc2a71681672f8 (context), diverse-provisions-act-2006-12-27-i/p-caa7f428c03d0b47c716371a (cited), diverse-provisions-act-2006-12-27-i/p-6631ec8f40c1d033e4fe3c75 (context), diverse-provisions-act-2006-12-27-i/p-a3d68839f36f579d443862a2 (cited), diverse-provisions-act-2006-12-27-i/p-4a474c81f35e3a57cc450f0d (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-5e96fa22b6ab8798c2662104 (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-8ce2cba87c5ff006130c095f (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-68804330f526c7afae3fcf4d (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-498ad707767bf5c378b9f4f3 (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-b5ee6f54185391632d41e809 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a","kind":"financial","title":"PC 124 training CAO 2023 arts. 11, 12 § 2 and 13 § 3: EUR 700 encouragement premium from Constructiv to a young person hired on a construction growth-path contract (BIB) after recognised alternating training","actor":{"text":"Young person who successfully completed an alternating training of at least one year organised by the communities or regions and recognised by Constructiv's management committee (art. 2 § 3), including the 2- and 3-year trainings of arts. 12-13.","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Receives from Constructiv an encouragement premium when hired by a PC 124 company under a construction growth-path contract (BIB/ETC) as defined in chapter 5 of the PC 124 CAO of 26 June 2023 on risk groups.","evidenceIds":["e1","e3","e5","e6"]},"conditions":[{"text":"Growth-path job as defined in chapter 5 of the risk-groups CAO (art. 12): a scheme of temporary guidance for young workers hired by a PC 124 employer on a full-time employment contract of indefinite duration; the scheme applies for 18 months from the start of performance of the contract.","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Young worker under that scheme (risk-groups CAO art. 13): no longer subject to any compulsory schooling, 'niet ouder ... dan 26 jaar bij het sluiten' of the employment contract (not older than 26 years when it is concluded), and not previously employed as a worker in a PC 124 undertaking for more than 12 months. That is all the agreement's text says on age; it does not say whether 'not older than 26' ends at the 26th or at the 27th birthday. Guidance, not law: Constructiv's page addresses young people 'van minder dan 27 jaar' and the sector's interim report 2022-2023 to the FPS Employment (a report, not law) describes the young person as 'jonger dan 27 ... wanneer de arbeidsovereenkomst afgesloten wordt', reading the condition as met up to the day before the 27th birthday; that reading rests on administrative practice, and a strict reading (until the 26th birthday) is not excluded by the wording.","evidenceIds":["e14","e15","e16","e17","e18","e21","e22"]}],"timing":[{"text":"Paid at the earliest at the end of the first quarter following the hiring under a BIB.","evidenceIds":["e4"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]},{"text":"The risk-groups CAO that defines the growth-path job runs, as last extended by the agreement of 25 September 2025, from 1 January 2023 to 31 December 2026.","evidenceIds":["e19","e20"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e43","e44","e45","e46","e47","e48","e49","e50"]}],"quantities":[{"text":"EUR 700, paid within Constructiv's available budget.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The premium is paid by Constructiv to the young person, not by the employer; payroll impact for the employer is none on the text. The meaning of 'successfully completed' and payment modalities are set by the management committee (art. 15).","The construction growth-path contract (BIB/ETC) is defined in chapter 5 (arts. 12-29) of the PC 124 agreement of 26 June 2023 on risk groups (181718/CO/124), now archived (source pc124-cao-2023-06-26-risk-groups); the conditions above give only arts. 12-13. Not covered here: the qualified-worker guide (arts. 14-17), the wage category I or IA (art. 19), the complementary theoretical training including at least 8 hours of basic safety training (arts. 20-25), the appraisal interview (art. 26), the employer premium of art. 27 (on the texts only for contracts concluded between 1 January 2023 and 31 December 2024; Constructiv's page, checked 8 December 2026, still offers it without a date limit and no published source establishes that it is paid for contracts concluded in 2025 or 2026, so confirm with Constructiv; Constructiv's annual report 2025 (read in full, 43 pages; growth-job page archived as source constructiv-annual-report-2025-growth-jobs; a report, not law) counts 1,424 growth jobs started in 2025 and mentions financial support, 'bv. premies', in general terms, but nowhere gives a premium amount, a number of premiums paid or contract dates, so it does not show that the art. 27 premium was paid for a contract concluded in 2025; see proposition lk-56491fea-1aad-4d88-b659-589244004378) and the further EUR 700 that Constructiv grants the young person after one year in the scheme (art. 28; see proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473). The age condition is quoted from an OCR'd PDF with a damaged list layout; the clean Gazette text annexed to the royal decree of 25 January 2024 (source pc124-risk-groups-cao-binding-2024-01-25, art. 13) confirms it: 'mag niet ouder zijn dan 26 jaar bij het sluiten van de arbeidsovereenkomst'. Constructiv's web page on growth jobs (source constructiv-bib-growth-jobs-page; guidance, not law) says 'minder dan 27 jaar', and the sector's interim report 2022-2023 to the FPS Employment (source pc124-risk-groups-project-2022-2023-interim-report; a report, not law) says 'jonger dan 27' when the contract is concluded: the sector reads 'not older than 26' in completed years, up to the day before the 27th birthday. That is an interpretation resting on administrative practice; no statute, ruling or official note settling the phrase was found, and a strict reading (until the 26th birthday) is not excluded by the wording. The same report limits the subsidised supplementary project to young people under 26 at the start, a limit on that project's funding, not a condition of this premium (see applicability); the under-26 line is that of art. 33 § 3 of the agreement and of the royal decree of 19 February 2013 it cites, and art. 1 of the royal decree of 26 November 2013 applies it to the projects (see the limitation on the under-26 target group). Art. 34 first paragraph of that agreement was replaced by the agreement of 3 July 2025 (to 31 December 2025) and by the agreement of 25 September 2025 (195667/CO/124, source pc124-cao-2025-09-25-risk-groups-extension, in force 1 January 2026 to 31 December 2026: to 31 December 2026), so the BIB scheme and the training CAO both run to 31 December 2026; what applies from 1 January 2027 is unknown. The risk-groups CAO is a sectoral collective agreement, not legislation; it was made generally binding by royal decree of 25 January 2024 (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25) and its extension 195667/CO/124 by royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23), both now archived with the agreement annexed. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 (in force 1 January 2023, Gazette 13 February 2024) is generally binding from 13 February 2023, not from 1 January 2023, and its extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The extension in between, 194542/CO/124 (in force 1 January 2025; royal decree of 11 January 2026, Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), is on the same rule generally binding from 23 January 2025, not from 1 January 2025. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023; 23 or 24 January 2025). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived).","Under-26 target group, sources: the royal decree of 19 February 2013 implementing art. 189, fourth paragraph (source research-risk-groups-royal-decree-2013-02-19-art-189-4) is quoted from the Justel consolidation updated to 6 May 2014; whether it was amended later was not checked, and the Justel HTML is extracted with damaged characters for 'é', '°' and '§', which the quotes avoid. Art. 1, 3°, h (jobseekers under 26) and art. 2bis were inserted by the royal decree of 19 April 2014. The companion decree of the same date implementing art. 189, second paragraph (source research-risk-groups-royal-decree-2013-02-19-art-189-2) only lists the employers excluded from the effort (public sector, sheltered workshops, rehabilitation centres) and says nothing about the target group. Arts. 189 and 191 § 3 are quoted from the Act of 27 December 2006 containing various provisions (I) (source diverse-provisions-act-2006-12-27-i, numac 2006021363, Justel consolidation updated to 20 March 2023), not from source programme-act-2006-12-27, the Programme Act (I) of the same date, whose art. 189 concerns fundamental research. Art. 189, fourth paragraph, was inserted by the Act of 30 December 2009 (in force 1 January 2011) and completed by the Act of 26 December 2013 (in force 1 January 2014); art. 191 § 3, third paragraph, in its current wording ('die de Koning aanwijst onder deze') was inserted by the Act of 26 December 2013 with effect from 1 November 2013. The royal decree of 26 November 2013 implementing art. 191 § 3 (source risk-groups-royal-decree-2013-11-26-art-191-3, numac 2013206367, Gazette 3 December 2013, in force 1 November 2013) is quoted from the Justel consolidation updated to 7 May 2026. It sets the under-26 limit for the projects itself: art. 1, in its original wording, and, as inserted or replaced by later amending decrees, art. 2, 1° (from 31 August 2015) and art. 5 (from 1 October 2019). The 19 February 2013 decree defines the risk groups; the 26 November 2013 decree narrows the projects to the under-26s among them. In its opinion 54.369/1 the Council of State found the under-26 restriction incompatible with art. 191 § 3, third paragraph, as then worded (projects 'zich richten tot de risicogroepen zoals bepaald door de Koning op grond van artikel 189, vierde lid'); the minister's report to the King kept it, relying on the King's power to select the projects, and the paragraph was then reworded with effect from 1 November 2013 so that the projects serve the risk groups the King designates among those of art. 189, fourth paragraph. Whether that settles the Council of State's objection was not researched further, and no court ruling on the decree was looked for. The decree gives no moment at which the age is assessed; 'aan het begin van hun MMT of BIB' is the sector's own formulation. The yearly funding amount, the selection of the PC 124 project and the project file are not archived. The Justel HTML of both texts is extracted with damaged characters for 'é', 'ë', '°' and '§', which the quotes avoid.","Research proposition based on the saved texts, not validated; not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-11: the reading of the age condition by Constructiv and the sector's report was merged into the art. 13 condition and labelled guidance, not law (art. 13, 2° states only 'niet ouder ... dan 26 jaar bij het sluiten'); the under-26 limit of the FPS-subsidised risk-groups project was moved out of conditions into applicability (limits, evidence e23 to e42 unchanged) because it does not limit eligibility for this premium; schema 1.2.0 for that field."],"jurisdiction":"BE","applicability":{"status":"PARTIAL","jurisdiction":"BE","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42"],"limits":"Not a condition of this premium: the under-26 limit of the supplementary risk-groups project subsidised through the FPS Employment, aimed only at young people under 26 at the start of their growth job or master-mentor track, concerns the funding of that sector project. On the texts it does not limit access to the growth job or to this premium, whose age condition is art. 13, 2° of the risk-groups agreement ('niet ouder ... dan 26 jaar bij het sluiten'), so it does not exclude a young person aged 26 whom art. 13 admits. Its legal basis: art. 189 of the Act of 27 December 2006 containing various provisions (I) destines the risk-groups effort for persons in the risk groups and has the King determine the risk groups for which employers bound by a risk-groups agreement must reserve at least 0.05 % of the wage mass (fourth paragraph); art. 191 § 3 lets the King finance risk-group projects submitted by joint committees from part of the contribution, for the risk groups the King designates among those of art. 189, fourth paragraph. The royal decree of 26 November 2013 implementing art. 191 § 3 sets the under-26 limit itself: art. 1 allows projects only for persons 'die nog geen 26 jaar oud zijn en tot de risicogroepen behoren' as defined by the royal decree of 19 February 2013; art. 2, 1° requires the committee's agreement to reserve at least 0.05 % of the wage mass for those under-26s; art. 2, 3°/1 requires the project to lead to work for young people through growth jobs ('ingroeibanen'). The limit is at the 26th birthday ('nog geen 26 jaar oud'), the wording of the decree of 19 February 2013, which has at least half of the 0.05 % effort spent on one or more of two groups (art. 2): young people under 26 in training (alternating learning, individual vocational training in an undertaking, full-time education other than programmes leading to a bachelor's or master's degree, or an entry traineeship; art. 1, 5°), and persons under 26 among the non-working (including those working for less than a year who were non-working when hired) or the persons with reduced work capacity (art. 1, 3° and 4°); art. 33 § 3 of 181718/CO/124 cites that art. 2 and destines the agreement's risk-groups effort of its chapters II and III to young people under 26 in training. Neither decree says at what moment the age is assessed; 'at the start' is the sector's formulation."},"regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"met een minimale duur van ten minste één jaar par les communautés et les régions qui a été"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 26 juin 2023"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-cf39f09ed427c49b601cdcd2","quote":"de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c56e65ae6cf9d2cbfbdb2c0a","quote":"11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d7d4bc7190bf0c91070f635d","quote":"11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-283e85980cab99394e63c678","quote":"Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"Artikel 12. De regeling van de ingroeibanen bouw"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"is een regeling van tijdelijke begeleiding van de bij"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"door deze werkgevers met een voltijdse"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"arbeidsovereenkomst voor onbepaalde duur in"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"toepassing voor een periode van 18 maanden die"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"is aan geen enkele leerplicht onderworpen,"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-80a14d2850dd43e079fe9cd8","quote":"mag niet ouder zijn dan 26 jaar bij het sluiten"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-e4646ed262f868bd208eb6a9","quote":"mag niet als arbeider tewerkgesteld"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-e4646ed262f868bd208eb6a9","quote":"geweest in een onderneming bedoeld in artikel 1"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-e4646ed262f868bd208eb6a9","quote":"van meer dan 12 maanden."},{"id":"e19","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"werking op 1 januari 2023 en verstrijkt op 31"},{"id":"e20","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"december 2026.\""},{"id":"e21","sourceId":"constructiv-bib-growth-jobs-page","passageId":"p-d52b6dec0c4696a11a3c567a","quote":"De BIB richt zich op jongeren van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector."},{"id":"e22","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-7895989651c844a32b896aa7","quote":"- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;"},{"id":"e23","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-50e13060f2a3238e254e3f4d","quote":"Specifieker is deze actie enkel gericht op jongeren van minder dan 26 jaar aan het begin van hun MMT of BIB."},{"id":"e24","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-8c7805e72dcf562ed0f384d3","quote":"zijn bestemd voor jongeren die nog geen 26 zijn en die een opleiding volgen"},{"id":"e25","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-b214824d56bee09f12edd1bc","quote":"bedoelde inspanning moet minstens de helft besteed worden aan initiatieven ten voordele van"},{"id":"e26","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-b214824d56bee09f12edd1bc","quote":"bedoelde personen die nog geen 26 jaar oud zijn."},{"id":"e27","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"de jongeren die nog geen 26 jaar oud zijn en opgeleid worden, hetzij in een stelsel van alternerend leren, hetzij in het kader van een individuele beroepsopleiding in een onderneming"},{"id":"e28","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"De in het eerste lid bedoelde inspanning is bestemd voor de personen die behoren tot de risicogroepen."},{"id":"e29","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"bepaalt de Koning de risicogroepen voor dewelke de werkgevers, die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190,"},{"id":"e30","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"een inspanning van ten minste 0,05 % van de loonmassa zoals voorzien in het eerste lid moeten voorbehouden."},{"id":"e31","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"bepalen dat projecten gericht op risicogroepen en die worden ingediend door de paritaire comit"},{"id":"e32","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1."},{"id":"e33","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"De projecten bedoeld in het eerste lid zijn bestemd voor de risicogroepen die de Koning aanwijst onder deze bedoeld in artikel 189, vierde lid."},{"id":"e34","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-8ce2cba87c5ff006130c095f","quote":"Artikel 1. Onder de voorwaarden bepaald in artikel 191,"},{"id":"e35","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-8ce2cba87c5ff006130c095f","quote":"nieuwe projecten uitwerken ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, vierde lid, van de wet van 27 december 2006 houdende diverse bepalingen"},{"id":"e36","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-68804330f526c7afae3fcf4d","quote":"In deze collectieve arbeidsovereenkomst moet een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid van dezelfde wet van 27 december 2006 voorbehouden worden aan personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren"},{"id":"e37","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-68804330f526c7afae3fcf4d","quote":"moet rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen. Voor toepassing van deze bepaling wordt onder ingroeibanen verstaan de combinatie op de werkplek van een praktijkopleiding met een werkervaring."},{"id":"e38","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"hetzij een voltijdse onderwijsopleiding, met uitzondering van opleidingen die leiden tot de graad van bachelor of master"},{"id":"e39","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"hetzij in het kader van een instapstage"},{"id":"e40","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-d53eb93eaaca4b4d8f34df91","quote":"de niet-werkenden en de personen die sinds minder dan een jaar werken en niet-werkend waren op het ogenblik van hun indiensttreding"},{"id":"e41","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-d53eb93eaaca4b4d8f34df91","quote":"de personen met een verminderde arbeidsgeschiktheid"},{"id":"e42","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-8c7805e72dcf562ed0f384d3","quote":"Overeenkomstig artikel 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct."},{"id":"e43","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e44","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e45","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e46","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e47","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e48","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e49","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e50","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356

- inputSha256: `c6d369b9b2ebf3c777ec294dc7d8abc844d3be8e26d3c414a3fd0dda401fc2ba`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 36: workers in the flexible-week or 10-hour regime must have an open-ended or clearly-defined-work contract","actor":{"text":"Employer applying the sector flexible week (chapter 4, section 2) or the 10-hours-a-day regime (chapter 5).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Workers concerned by these regimes must be employed under a contract of indefinite duration or a contract for clearly defined work.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e7"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Read literally, fixed-term contract workers may not be included in these regimes; consequences of breach are not stated. Art. 37 (guaranteed wage on incapacity equal to one fifth of the weekly wage) is a context passage not covered.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and confirms this (see timing)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"Artikel 36. De arbeiders die betrokken zijn bij de"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"toepassing van een in hoofdstuk 4, afdeling 2, of"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"hoofdstuk 5 bedoelde arbeidsregeling, moeten"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"worden tewerkgesteld met een arbeidsovereen-"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor onbepaalde tijd of een arbeidsovereen-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 36, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc89900f-73c2-4a9a-aa86-b35699005c90

- inputSha256: `404afd978b5ea7d5192b685f7a855ca6e22977ef95ecf943ad798ad74a7b53ac`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-6c7148898fa1096b613572df (cited), programme-act-2022-12-26/p-800d66ec6630d5f01c97a0a1 (cited), programme-act-2022-12-26/p-5e3d089523667a473a77568f (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc89900f-73c2-4a9a-aa86-b35699005c90","kind":"obligation","title":"Data elements that the presence registration for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2° must show","actor":{"text":"The electronic registration system and any equivalent automatic registration method under article 24.","evidenceIds":["e1"]},"action":{"text":"Show: identification of the natural person; address or geographic description of the workplace; the capacity in which the person is present; employer identification for employees; for self-employed persons, identification of the person on whose behalf work is done; and the time of arrival, departure and rest breaks.","evidenceIds":["e1","e8","e2","e9","e10","e3"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e12","e13","e14","e15"]},{"text":"The data are social data of a personal nature within the meaning of the Crossroads Bank for Social Security Act and are transmitted to a database kept by the National Social Security Office (RSZ/ONSS).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The King may determine which data need not be registered when already electronically available to the government.","evidenceIds":["e6"]}],"timing":[{"text":"Detailed rules for transmission, in particular the time of transmission, are left to royal decree.","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Transmission timing and the exact field list are set by implementing royal decree. Cross-check 2026-12-08: cleaning-attendance-royal-decree-2024 art. 6 (passage p-a4a229587f45bd0443c55ec9) requires transmission and a positive receipt when the person enters the workplace, and arts. 9 and 10 (passages p-55e01744a8f9f2e5db68f3ca, p-d766a665bd65894d18c75b62) list the communicated keys and derived data. No official payload or schema can be derived from these texts.","The classification of the data as social personal data and their transmission to an RSZ database, listed under the conditions, are legal characterisations and a consequence of registration, not prerequisites of the duty to show the data. The duty-bearer for registering is not named in this article: the system and method 'geven ... weer' the data."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"zijn sociale gegevens van persoonlijke aard"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-800d66ec6630d5f01c97a0a1","quote":"De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de Rijksdienst voor Sociale Zekerheid."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-6c7148898fa1096b613572df","quote":"wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 25, Art. 26. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc200-cao-2016-06-09-eco-cheques p-620c5320028427d2d4bfcca8 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Neerlegging-Dépôt: 23/06/2016
Regist.-Enregistr.: 03/08/2016
W: 134425/CO/200
COLLECTIEVEARBEIDSOVEREENKOMST VAN 9 CONVENTION COLLECTIVE DE TRAVAIL DU 9 JUIN
JUNI 2016 GESLOTEN IN HET AANVULLEND 2016 CONCLUE AU SEIN DE LA COMMISSION
PARITAIR COMITE VOOR DE BEDIENDEN PARITAIRE AUXILIAIRE POUR EMPLOYES
BETREFFENDEDE CONCERNANT LESECOCHEQUES
ECOCHEQUES
Preambule Préambule
De cao's gesloten op het niveau van het Les CCT conclues au niveau de la CP 218,
PC 218, zoals toepasselijk en in werking telles qu'applicables et en vigueur à la veille
aan de vooravond van de de l'entrée en vigueur de l'arrêté portant
inwerkingtreding van het besluit nomination des membres de la CP 200, ont
houdende de benoeming van de leden été transférées à la CP 200 par la CCT du
van het PC 200, werden bij cao van 1.04.2015 (numéro d'enregistrement
1.04.2015 (registratienr. 126638) 126638).
overgedragen naar het PC 200. Ces CCT sont donc intégralement
Deze cao's werden bijgevolg integraal van d'application au niveau de la CP 200 et elles
toepassing op het niveau van het PC 200 lient les employeurs et les travailleurs qui
en binden de werkgevers en werknemers relèvent de celle-ci.
```

### pc200-cao-2016-06-09-eco-cheques p-3b1cdb2f7947869cd0807250 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
die ressorteren onder het PC 200. La conclusion de la présente CCT a pour
De sluiting van onderhavige cao heeft tot objectif, dans le cadre de la continuité,
doelom in het kader van de continuïteit d'optimaliser la coordination des CCT
de coördinatie van deze overgedragen transférées.
cao's te optimaliseren.
Hoofdstuk I: Toepassingsgebied Chapitre I : Champ d'application
Artikell Article 1
Deze collectieve arbeidsovereenkomst is van La présente convention collective de travail
toepassing op de werkgevers en op de bedienden s'applique aux employeurs et employés des
die onder de bevoegdheid van het Aanvullend entreprises relevant de la compétence de la
Paritair Comité voor de Bedienden behoren. Commission Paritaire Auxiliaire pour Employés.
Onder "bedienden" wordt verstaan, de mannelijke On entend par "employés", les employés et les
en vrouwelijke bedienden. employées.
Hoofdstuk II: Definitie Chapitre 2: Définition
Artikel2 Article 2
Deze collectieve arbeidsovereenkomst wordt Cette convention collective de travail est conclue
gesloten in uitvoering van de collectieve en exécution de la convention collective de travail
arbeidsovereenkomst nr. 98 betreffende de n° 98 concernant les éco-chèques, conclue au
ecocheques, gesloten in de Nationale Arbeidsraad Conseil National du Travaille 20 février 2009 et
op 20 februari 2009 en zoals later gewijzigd. telle que modifiée ultérieurement.
```

### pc200-cao-2016-06-09-eco-cheques p-61dff09d5458e92c04c4cc40 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Artikel3 Article 3
```

### pc200-cao-2016-06-09-eco-cheques p-34d9ba5fd49171cf5ff623a9 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Article 6
Artikel6 Lors de la première remise d'éco-chèques aux
Als de ecocheques voor het eerst aan de travailleurs concernés, l'employeur les informe du
betrokken werknemers worden afgegeven, contenu de la liste de la convention collective de
informeert de werkgever hen met alle dienstige travail n° 98 par tous moyens utiles, ainsi que
middelen over de inhoud van de in de collectieve chaque fois qu'elle est modifiée par le Conseil
arbeidsovereenkomst nr. 98 genoemde lijst en national du travail.
ook telkenmale dat ze door de Nationaal
arbeidsraad wordt gewijzigd.
Hoofdstuk V: Slotbepalingen Chapitre V : Dispositions finales
Artikel7
De in het APCB vertegenwoordigde Article 7
vakorganisaties verbinden zich ertoe om Les organisations syndicales représentées à la
tijdens de geldigheidsduur van deze CPAE s' engagent à ne pas introduire pendant
overeenkomst, geen bijkomende eisen te la durée de validité de la présente convention,
stellen op het niveau van het paritair comité en des revendications supplémentaires au niveau
van de ondernemingen in verband met de de la commission paritaire et des entreprises
materies die in deze overeenkomst zijn vervat. concernant les matières reprises dans la
présente convention.
Artikel S
```

### pc200-cao-2016-06-09-eco-cheques p-13de81aa5b4d40712c2bb84e (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Onderhavige collectieve arbeidsovereenkomst
treedt in werking op 1 juli 2016. Zij werd Article S
gesloten voor onbepaalde duur en kan door La présente convention collective de travail
één van de partijen opgezegd worden mits een entre en vigueur le 1 juillet 2016. Elle est
opzegging van 3 maanden, gericht bij conclue pour une durée indéterminée et peut
aangetekende brief aan de Voorzitter van het être dénoncée par une des parties, moyennant
Aanvullend Paritair Comité voor de Bedienden un préavis de trois mois notifié par lettre
en aan de ondertekenende organisaties. recommandée à la poste adressée au président
Deze collectieve arbeidsovereenkomst heft de de la commission paritaire auxiliaire pour
collectieve arbeidsovereenkomst op van 16 juli employés et aux organisations signataires.
2009 gesloten in het Aanvullend Nationaal La présente convention abroge la CCT du 16
Paritair Comité voor Bedienden betreffende de juillet 2009 conclue au sein de la Commission
koopkracht luik ecocheques (geregistreerd Paritaire Nationale Auxiliaire pour Employés
onder het nr 95416), zoals integraal concernant le pouvoir d'achat volet
overgenomen door de cao van 1.04.2015 écocheques, (enregistrée sous le n° 95416),
gesloten in de schoot van het PC 200 m.b.t. de telle que reprise intégralement par la CCT du
continuïteit van de collectieve 1.04.2015, conclue au sein de la CP 200,
arbeidsovereenkomsten en akkoorden gesloten relative à la continuité des conventions
op het niveau van het paritair comité m.218 collectives de travail et des accords conclus au
(geregistreerd onder het nr. 126638), en zoals niveau de commission paritaire 218
```

### pc200-cao-2016-06-09-eco-cheques p-d7d6f8ff3ad211ec3796e0c1 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
opgenomen in de inventaris in bijlage van deze (enregistrée sous le n° 126638), et telle qu'elle
laatste cao. figure à l'inventaire en annexe à cette dernière
CCT.
```

### pc200-cao-2016-06-09-eco-cheques p-64686182cd6716db9ddb2a78 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§5 Bij uitdiensttreding van de werknemer §5 En cas de départ du travailleur, l'employeur
informeert de werkgever de werknemer over het informe le travailleur du montant qui lui est
nog verschuldigde bedrag aan ecocheques encore dû en écochèques.
Hoofdstuk IV: Omzetting in de ondernemingen Chapitre IV: Conversion en entreprises
Artikel5 ARTICLE5
```

### pc200-cao-2016-06-09-eco-cheques p-0507730ed4c77ccfa2a5e094 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§1 De voordelen uit dit akkoord kunnen tot §1 Les avantages issus de cet accord peuvent être
uiterlijk_31 oktober van het jaar waarin transposés au plus tard le 31 octobre de l'année
ecocheques werden uitbetaald omgezet worden au cours de laquelle les écocheques ont été payés
in een gelijkwaardig voordeel met ingang van het en un avantage équivalent à partir de l'année
daaropvolgende jaar. Voor nieuwe suivante Pour les nouvelles entreprises cette
ondernemingen moet dit gebeurd zijn uiterlijk op conversion devra avoir lieu au plus tard le 31 mai
31 mei van het jaar waarin ze de eerste uitbetaling de l'année où elles devraient procéder à leur
zouden moeten doen. premier paiement.
In ondernemingen met een syndicale Dans les entreprises avec une représentation
vertegenwoordiging van de bedienden, gebeurt syndicale des employés, cela se fait via un accord
dit via een schriftelijk akkoord met de syndicale écrit avec la représentation syndicale. Dans des
vertegenwoordiging. In ondernemingen zonder entreprises sans représentation syndicale ceci se
syndicale vertegenwoordiging gebeurt dit via een fait via une information préalable fournie par
voorafgaandelijke informatie door de werkgever l'employeur aux employés.
aan de bedienden. Si aucune disposition n'est prise au plus tard à
cette date, le régime sectoriel supplétif est
Bij gebrek hieraan uiterlijk op deze datum is de d'application.
suppletieve sectorale regeling van toepassing
```

### pc200-cao-2016-06-09-eco-cheques p-3854d7ea672d350a6910895c (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§2 Le coût patronal total de ces avantages
```

### pc200-cao-2016-06-09-eco-cheques p-a1f767dc75af3c58496caa06 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f)

```text
§2 De totale patronale kost van de omgezette convertis ne peut en aucun cas être supérieur au
voordelen mag in geen geval hoger zijn dan de coût patronal total de l'application des paliers
totale patronale kost van de toepassing van de prévue dans le système sectoriel supplétif, toutes
nettoverhoging in schijven zoals voorzien in het charges comprises pour les employeurs. Dans ce
sectorale suppletieve stelsel, alle lasten cadre, il peut être dérogé aux paliers du système
inbegrepen voor de werkgevers. sectoriel supplétif.
In dat kader kan van de schijven van het sectoraal
suppletief systeem worden afgeweken. §3 La concertation en entreprise ne peut porter
que sur la conversion des eco-chèques.
```

### pc200-cao-2016-06-09-eco-cheques p-845a8fb1a69341c036f22bff (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§3 Het bedrijfsoverleg kan enkel betrekking
hebben op de omzetting van de ecocheques.
Hoofdstuk V: Informatieverstrekking aan de Chapitre V: Information des travailleurs
werknemers
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-38e4b3d77ffa13404436014e (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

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
Inhoudstafel van 14 februari 2017
Numac : 2017010207
2017010207
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-e303ca8e2325e6cc0ff0de9d (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-4eafb370bbe0e66c997103d1 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende de ecocheques.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-fafe3a6540baf7a7f0100cfd (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 31 januari 2017.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 9 juni 2016
Ecocheques
(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)
Preambule
De collectieve arbeidsovereenkomsten gesloten op het niveau van het Aanvullend Nationaal Paritair Comité voor de bedienden, zoals toepasselijk en in werking aan de vooravond van de inwerkingtreding van het besluit houdende de benoeming van de leden van het Aanvullend Paritair Comité voor de bedienden, werden bij collectieve arbeidsovereenkomst van 1 april 2015 (registratienummer 126638) overgedragen naar het Aanvullend Paritair Comité voor de bedienden.
Deze collectieve arbeidsovereenkomsten werden bijgevolg integraal van toepassing op het niveau van het Aanvullend Paritair Comité voor de bedienden en binden de werkgevers en werknemers die ressorteren onder het Aanvullend Paritair Comité voor de bedienden.
De sluiting van onderhavige collectieve arbeidsovereenkomst heeft tot doel om in het kader van de continuïteit de coördinatie van deze overgedragen collectieve arbeidsovereenkomsten te optimaliseren.
HOOFDSTUK I. - Toepassingsgebied
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-80a4c54b3a3cb88a0e8dc9f6 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en op de bedienden die onder de bevoegdheid van het Aanvullend Paritair Comité voor de bedienden behoren.
Onder "bedienden" wordt verstaan : de mannelijke en vrouwelijke bedienden.
HOOFDSTUK II. - Definitie
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-b83f6befd6cd97856f167943 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 5. Bij uitdiensttreding van de werknemer informeert de werkgever de werknemer over het nog verschuldigde bedrag aan ecocheques.
HOOFDSTUK IV. - Omzetting in de ondernemingen
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-75c6aa91a65011fea1d540a9 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 5. § 1. De voordelen uit dit akkoord kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar. Voor nieuwe ondernemingen moet dit gebeurd zijn uiterlijk op 31 mei van het jaar waarin ze de eerste uitbetaling zouden moeten doen.
In ondernemingen met een syndicale vertegenwoordiging van de bedienden, gebeurt dit via een schriftelijk akkoord met de syndicale vertegenwoordiging. In ondernemingen zonder syndicale vertegenwoordiging gebeurt dit via een voorafgaandelijke informatie door de werkgever aan de bedienden.
Bij gebrek hieraan uiterlijk op deze datum is de suppletieve sectorale regeling van toepassing.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-edf7e2253d245d8c2bc7b3ad (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 2. De totale patronale kost van de omgezette voordelen mag in geen geval hoger zijn dan de totale patronale kost van de toepassing van de nettoverhoging in schijven zoals voorzien in het sectorale suppletieve stelsel, alle lasten inbegrepen voor de werkgevers.
In dat kader kan van de schijven van het sectoraal suppletief systeem worden afgeweken.
```

### cao-deposit-notice-2026-04-23 p-9826725a4a6b2df2609045f3 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
NATIONALE ARBEIDSRAAD
Collectieve arbeidsovereenkomst gesloten op 24/03/2026, neergelegd op 30/03/2026 en geregistreerd op 31/03/2026.
- toepassingsgebied :
- werknemers van 18 jaar of ouder die normale voltijdse arbeidsprestaties verrichten krachtens een arbeidsovereenkomst
- niet van toepassing op :
- werknemers van 18, 19 en 20 jaar die tewerkgesteld zijn op grond van een overeenkomst voor tewerkstelling van studenten
- onderwerp : cao 43/18 - Wijziging van de cao 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimummaandinkomen
- wijziging van overeenkomst nummer 020666 van 02/05/1988
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 198963/CO/3000000.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 22/05/2025, neergelegd op 20/11/2025 en geregistreerd op 31/03/2026.
- toepassingsgebied :
- Werkgevers die aangesloten zijn bij het SAP PSC 149.02 Arbeiders Ondernemingsactiviteit Koetswerk en arbeiders in de Ondernemingsactiviteit Koetswerk
- niet van toepassing op :
- Buiten België gevestigde werkgevers waarvan de werknemers in België gedetacheerd worden
- onderwerp : Wijziging van de cao van 26/11/2024 tot oprichting van het Fonds voorbestaanszekerheid SAP Ondernemingsactiviteit Koetswerk
- vervanging van overeenkomst nummer 191184 van 26/11/2024
- geldigheidsduur : m.i.v. 01/07/2025, voor onbepaalde duur
- registratienummer : 198964/CO/1490200.
```

### cao-deposit-notice-2026-04-23 p-0f3684be46b33186f3665cc8 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
PARITAIR COMITE VOOR DE WARENHUIZEN
Collectieve arbeidsovereenkomst gesloten op 02/12/2025, neergelegd op 23/12/2025 en geregistreerd op 31/03/2026.
- onderwerp : Beroepsopleiding
- geldigheidsduur : van 01/01/2026 tot 30/06/2027
- registratienummer : 198965/CO/3120000.
PARITAIR COMITE VOOR DE GROTE KLEINHANDELSZAKEN
Collectieve arbeidsovereenkomst gesloten op 02/12/2025, neergelegd op 23/12/2025 en geregistreerd op 31/03/2026.
- onderwerp : Beroepsopleiding
- geldigheidsduur : van 01/01/2026 tot 30/06/2027
- registratienummer : 198966/CO/3110000.
PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING
Collectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026.
- onderwerp : Wijziging van de cao van 9 juni 2016 betreffende de écochèques (bedienden)
- wijziging van overeenkomst nummer 134425 van 09/06/2016
- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur
- registratienummer : 198967/CO/1260000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER KALKSTEENGROEVEN, CEMENTFABRIEKEN EN KALKOVENS VAN HET ADMINISTRATIEF ARRONDISSEMENT DOORNIK
Collectieve arbeidsovereenkomst gesloten op 09/03/2026, neergelegd op 18/03/2026 en geregistreerd op 31/03/2026.
- onderwerp : Werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen, indien zij worden ontslagen
- vervanging van overeenkomst nummer 196777 van 03/11/2025
```

### cao-deposit-notice-2026-04-23 p-d89aac6f7201353e472b3605 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
- geldigheidsduur : van 01/07/2025 tot 31/12/2025
- registratienummer : 198968/CO/1020700.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 20/03/2026 en geregistreerd op 31/03/2026.
- onderwerp : Bepaling van het bedrag, de wijzen van toekenning en vereffening van een sluitingstoelage aan de werknemers getroffen door de sluiting vaneen onderneming waar minder dan 20 werknemers (minder dan 5 in geval van faillissement) zijn tewerkgesteld op het ogenblik dat de onderneminghaar activiteit stillegt
- uitvoeringsmodaliteiten van overeenkomst nummer 185340 van 19/10/2023
- vervanging van overeenkomst nummer 191705 van 23/01/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198969/CO/1300000.
PARITAIR COMITE VOOR HET VERVOER EN DE LOGISTIEK
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 23/03/2026 en geregistreerd op 31/03/2026.
- toepassingsgebied :
- werkgevers van de subsector van het gemeenschappelijk personenvervoer over de weg en wiens activiteit bestaat uit het verzekeren van geregeld vervoer in opdracht van de Vlaamse Vervoermaatschappij en de OTW-TEC en hun rijdend personeel
- onderwerp : Wijziging van de cao van 30 april 1979 tot vaststelling van de minimumuurlonen en de arbeidsvoorwaarden van het rijdend personeel van de ondernemingen van openbare autobusdiensten
- wijziging van overeenkomst nummer 005649 van 30/04/1979
- geldigheidsduur : m.i.v. 01/12/2025, voor onbepaalde duur
- registratienummer : 198970/CO/1400000.
PARITAIR COMITE VOOR HET VERVOER EN DE LOGISTIEK
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 23/03/2026 en geregistreerd op 31/03/2026.
- toepassingsgebied :
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-2aed4c3521dce96553481cd6 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 7. De in het APCB vertegenwoordigde vakorganisaties verbinden zich ertoe om tijdens de geldigheidsduur van deze overeenkomst geen bijkomende eisen te stellen op het niveau van het paritair comité en van de ondernemingen in verband met de materies die in deze overeenkomst zijn vervat.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-32ad89676890064fc8ccc54f (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016. Zij werd gesloten voor onbepaalde duur en kan door één van de partijen opgezegd worden mits een opzegging van 3 maanden, gericht bij aangetekende brief aan de voorzitter van het Aanvullend Paritair Comité voor de bedienden en aan de ondertekenende organisaties.
Deze collectieve arbeidsovereenkomst heft de collectieve arbeidsovereenkomst op van 16 juli 2009, gesloten in het Aanvullend Nationaal Paritair Comité voor de bedienden, betreffende de koopkracht, luik ecocheques (geregistreerd onder het nr. 95416), zoals integraal overgenomen door de collectieve arbeidsovereenkomst van 1 april 2015, gesloten in de schoot van het Aanvullend Paritair Comité voor de bedienden, met betrekking tot de continuïteit van de collectieve arbeidsovereenkomsten en akkoorden gesloten op het niveau van het Aanvullend Nationaal Paritair Comité voor de bedienden (geregistreerd onder het nr. 126638), en zoals opgenomen in de inventaris in bijlage van deze laatste collectieve arbeidsovereenkomst.
Gezien om te worden gevoegd bij het koninklijk besluit van 31 januari 2017.
De Minister van Werk,
K. PEETERS
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-c5b82f31d64aed4f1a6736dd (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2017-02-14&lg_txt=n&numac_search=2017010207 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 14 februari 2017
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

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-dc3e7770-1da7-412e-a45c-64d34b970251, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-dc3e7770-1da7-412e-a45c-64d34b970251, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-dc3e7770-1da7-412e-a45c-64d34b970251, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-dc3e7770-1da7-412e-a45c-64d34b970251, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d14b29893114de825791bf1c (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 12 — Duur van de overeenkomst — Article 12 — Durée de la convention —
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-20e05e9cb495fc4d3db1dc71 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2027 en wordt gesloten entre en vigueur le 1er janvier 2027 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023 en Construction s'applique depuis le 1er janvier 2023
de globale patronale bijdrage pas met ingang van et la cotisation patronale globale ne sera
1 januari 2030 zal worden opgetrokken van augmentée qu'à compter du 1er janvier 2030, de
2,23% naar 3,264% van het referteloon. 2,23 % à 3,264% du salaire de référence.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail
de collectieve arbeidsovereenkomst van 13 remplace la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension
pensioenstelsel voor de bedienden complémentaire sectoriel pour les Employés
ondernemingsactiviteit bouw (registratienummer Activité d'entreprise Construction (numéro
192922/CO/200) die de collectieve d'enregistrement 192922/CO/200), laquelle a
arbeidsovereenkomst van 8 december 2022 tot remplacé la convention collective de travail du
invoering van een sectoraal aanvullend 8 décembre 2022 instaurant un régime de
pensioenstelsel voor de bedienden pension complémentaire sectoriel pour les
ondernemingsactiviteit bouw (registratienummer Employés Activité d'entreprise Construction
177842/CO/200), zoals gewijzigd door de (numéro d'enregistrement 177842/CO/200) telle
collectieve arbeidsovereenkomst van 14 que modifiée par la convention collective de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cba0f2e6063c52bce540eb86 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
september 2023 (registratienummer travail du 14 septembre 2023 (numéro
182603/CO/200), heeft vervangen. d'enregistrement 182603/CO/200).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-8f3919dd0a8e22e4fa039d3a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
met DmfA bezoldigingscode 15, zoals dit du 1er janvier 2026, le code de rémunération
uitdrukkelijk blijkt uit de betrokken kwartaalstaat DmfA 15, tel qu'il ressort explicitement du compte
voor de RSZ/DmfA-aangifte, maal 1,0368. trimestriel correspondant de la déclaration
ONSS/DmfA, multiplié par 1,0368.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-ab0b838a214a797928c31556 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 À compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%,is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-47bbd3a7c17c287176b6a4df (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence ;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-1f8a014c2760647168a0b9fe (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 Met ingang van 1 januari 2030 wordt de §3 A compter du 1er janvier 2030, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque Affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar est portée à 3,264% du salaire de référence.
3,264% van het referteloon.
Cette cotisation patronale globale est composée
Deze globale patronale bijdrage wordt opgedeeld de :
(i) de patronale bijdrage voor de (i) la contribution patronale destinée
financiering van de pensioentoezegging au financement de l'engagement
ter dekking van de pensioenbijdrage, de de pension, couvrant la cotisation
bijdrage voor de aanleg van een buffer de pension, la cotisation pour la
binnen het Afzonderlijk Vermogen constitution d'un buffer au sein du
Pensioen Bedienden Ondernemings­ Patrimoine Distinct Pension
activiteit Bouw van Pensio B OFP en de Employés Activité d'entreprise
bijzondere RSZ-bijdrage van 8,86%, Construction de Pensio B OFP,
gelijk aan 3,099% van het referteloon; ainsi que la cotisation spéciale
(ii) de patronale bijdrage voor de ONSS de 8,86 %, égale à 3,099%
financiering van de du salaire de référence ;
solidariteitstoezegging ter dekking van (ii) la cotisation patronale destinée au
de solidariteitsbijdrage, gelijk aan financement de l'engagement de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a24bb84b648cc0942eee5680 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,125% van het referteloon; solidarité, couvrant la cotisation |
(iii) de bijdrage ter dekking van de de solidarité, égale à 0,125% du
beheerskosten, gelijk aan 0,040% van salaire de référence ;
het referteloon. (iii) la cotisation couvrant les frais de
gestion, égale à 0,040% du
De vermenigvuldiging met de factor 1,0368 salaire de référence.
krijgt uitvoering door de bovenstaande
percentages overeenkomstig te verhogen. La multiplication par le facteur de
1,0368 intervient en augmentant
les pourcentages susmentionnés
en conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-3647d7327c7525892c4163f3 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 11 — Financiering, bijdragen en Article 11 — Financement, contributions et
inningsmodaliteiten modalités de perception
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-063297d32076a83f64240b35 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Met ingang van 1 januari 2023 tot 1 januari § 1 Du 1er janvier 2023 au 1er janvier 2026, la
2026 gebeurde de financiering van het SAP PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw via een était financée au moyen d'une cotisation
globale patronale bijdrage die voor elke actieve patronale globale égale, pour chaque affilié actif
aangeslotene bij het SAP Bedienden à la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw gelijk is aan 1,28 % Construction, à 1,28 % du salaire de référence
van het referteloon (ter dekking van de (visant à couvrir la cotisation pension, la
pensioenbijdrage, de bijdrage voor de aanleg van cotisation pour la création d'un buffer au sein du
een buffer binnen het Afzonderlijk Vermogen Patrimoine distinct Pension Employés Activité
Pensioen Bedienden Ondernemingsactiviteit d'entreprise Construction de Pensio B OFP pour
Bouw van Pensio B OFP om toekomstige éviter les déficits de financement futurs, et la
financieringstekorten te vermijden en de cotisation spéciale de l'ONSS de 8,86 %), auquel
bijzondere RSZ-bijdrage van 8,86%), s'ajoute 0,02 % du salaire de référence afin de
vermeerderd met 0,02% van het referteloon ter couvrir les frais de gestion.
dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de sociale Le salaire de référence correspond au salaire
zekerheidsbijdragen onderworpen brutoloon brut soumis aux cotisations de sécurité sociale
aangegeven met DmfA bezoldigingscodes 1, 3 déclaré sous les codes de rémunération DmfA 1,
en 4, alsook vanaf 1 januari 2024 met DmfA 3 et 4, ainsi que, à compter du 1er janvier 2024,
bezoldigingscode 14, en vanaf 1 januari 2026 du code de rémunération DmfA 14, et à compter
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-edca98aa201a71aacd95fb29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De globale patronale bijdrage zal door de
Rijksdienst voor Sociale Zekerheid (RSZ),
overeenkomstig artikel 7 van de wet van 7januari § 4 La cotisation patronale globale sera perçue
1958 betreffende de Fondsen voor par l'Office national de la sécurité sociale (ONSS)
bestaanszekerheid, worden geïnd bij alle conformément à l'article 7 de la loi du
Werkgevers die onder het toepassingsgebied 7 janvier 1958 concernant les Fonds de Sécurité
vallen van het SAP Bedienden d'Existence, auprès de tous les Employeurs
Ondernemingsactiviteit Bouw. Hiertoe wordt door couverts par le champ d'application de la PCS
de Inrichter een beheersovereenkomst gesloten Employés Activité d'entreprise Construction. Une
met de Rijksdienst voor Sociale Zekerheid. convention de gestion est conclue entre
l'Organisateur et l'Office national de la sécurité
Voor de inning van de voormelde patronale sociale à cette fin.
bijdrage wordt gebruik gemaakt van de
gedifferentieerde RSZ-inningstechniek waarbij Pour la perception de la contribution patronale
de bijdrage voor het SAP Bedienden susmentionnée, la technique de perception
Ondernemingsactiviteit Bouw wordt différenciée de l'ONSS est appliquée, qui
afgescheiden van de andere trimestriële distingue la contribution pour la PCS Employés
bijdragen bestemd voor het fonds voor Activité d'entreprise Construction des autres
bestaanszekerheid Sociaal Fonds PC 200. contributions trimestrielles destinées au fonds de
sécurité d'existence Fonds social CP 200.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-294b97c21be2e9dfba9738c7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 2 — Toepassingsgebied Article 2 — Champ d'application
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-56c6a4dc6f2e490119210b0b (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Deze collectieve arbeidsovereenkomst is van § 1 La présente convention collective de travail
toepassing op de Werkgevers die vallen onder de s'applique aux Employeurs relevant de la
bevoegdheid van PC 200 en de PC 200 compétence de la CP 200 et aux Employés
Bedienden die deze Werkgevers tewerkstellen, CP 200 occupés par ces Employeurs, à condition
op voorwaarde dat: que :
— de betrokken Werkgever voor alle — l'Employeur concerné, pour l'ensemble
arbeiders of een deel van de arbeiders ou une partie des ouvriers qu'il occupe,
die hij tewerkstelt valt onder de relève de la compétence de la CP 124 ;
bevoegdheid van PC 124; — les Employés CP 200 soient entièrement
— de PC 200 Bedienden volledig of deels ou partiellement occupés au sein de
tewerkgesteld zijn in de l'Activité d'entreprise Construction ; et
Ondernemingsactiviteit Bouw; en — les Employés CP 200 soient occupés par
— de PC 200 Bedienden door de betrokken l'Employeur concerné au sein d'une
Werkgever tewerkgesteld worden in een Unité technique d'exploitation dans
Technische Bedrijfseenheid waarin deze laquelle cet Employeur occupe
Werkgever ook arbeiders tewerkstelt également des ouvriers relevant de la
waarvoor hij valt onder de bevoegdheid compétence de la CP 124.
van PC 124.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cec5043b1dace2500185e9de (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De vaststelling of, en welk deel van, de PC § 2 La constatation que les Employés CP 200
200 Bedienden moeten beschouwd worden als doivent être considérés comme des Employés
Bedienden Ondernemingsactiviteit Bouw gebeurt Activité d'entreprise Construction ainsi que la
op basis van de regels bepaald in artikel 2 § 3 en détermination de la proportion d'entre eux
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-77d789586b49dca879abe93e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 10 — Uitsluiting uit het Article 10 — Exclusion du champ d'application
toepassingsgebied van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw ('buiten Construction (« hors champ d'application ») -
toepassing') — geen mogelijkheid tot opting- pas de possibilité d'opting-out
out
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-212644ae86c257db1a758f26 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 De Werkgevers, die voor al hun Bedienden § 1 Les Employeurs qui, au 1er janvier 2023 au
Ondernemingsactiviteit Bouw uiterlijk op 1 januari plus tard, prévoient déjà pour leurs Employés
2023 in de betrokken Technische Bedrijfseenheid Activité d'entreprise Construction de l'Unité
reeds voorzien in een of meerdere aanvullende technique d'exploitation concernée un ou
pensioenstelsels op ondernemingsniveau die plusieurs régimes de pension complémentaire au
minstens gelijkwaardig zijn aan het SAP niveau de l'entreprise au moins équivalent à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
worden uitgesloten uit het toepassingsgebied van Construction, sont exclus du champ d'application
het SAP Bedienden Ondernemingsactiviteit de la PCS Employés Activité d'entreprise
Bouw, overeenkomstig de regels zoals Construction conformément aux règles énoncées
vastgelegd in Bijlage 2 bij deze collectieve à l'Annexe 2 de la présente convention collective
arbeidsovereenkomst. de travail.
Daarnaast kunnen Werkgevers, die op of na 1 En outre, les Employeurs, qui sont établis le
januari 2023 worden opgericht of pas vanaf of na 1er janvier 2023 ou après cette date, ou qui,
1 januari 2023 ten gevolge van gewijzigde seulement à partir du 1er janvier 2023 ou après
omstandigheden (zoals o.m. een fusie, een cette date, en raison d'un changement de
splitsing, een overname of een andere transactie, circonstances (par ex. une fusion, une scission,
een wijziging van paritair comité, een wijziging une acquisition ou autre opération, un
van activiteiten, ...) hetzij (i) voor het eerst changement de commission paritaire, un
ressorteren onder PC 200 voor hun Bedienden changement d'activité, etc.), soit (i) relèvent pour
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d39e9c653779cc2fff0a7bfd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Ondernemingsactiviteit Bouw, hetzij (ii) voor het la première fois de la CP 200 pour leurs
eerst Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction, soit
tewerkstellen, hetzij (iii) voor het eerst (ii) occupent pour la première fois des Employés
ressorteren onder PC 124 voor een deel van hun Activité d'entreprise Construction, ou (iii) relèvent
arbeiders, ook worden uitgesloten uit het pour la première fois de la CP 124 pour une partie
toepassingsgebied van het SAP Bedienden de leurs ouvriers, peuvent également être exclus
Ondernemingsactiviteit Bouw, op voorwaarde dat du champ d'application de la PCS Employés
zij aantonen dat zij op dat moment voor al hun Activité d'entreprise Construction, à condition
Bedienden Ondernemingsactiviteit Bouw in de qu'ils prouvent qu'ils prévoient, à ce moment-là,
betrokken Technische Bedrijfseenheid voorzien à tous leurs Employés Activité d'entreprise
in een of meerdere aanvullende pensioenstelsels Construction de l'Unité technique d'exploitation
op ondernemingsniveau die minstens concernée un ou plusieurs régimes de pension
gelijkwaardig zijn aan het SAP Bedienden complémentaire au niveau de l'entreprise au
Ondernemingsactiviteit Bouw. moins équivalents à la PCS Employés Activité
d'entreprise Construction.
De voorwaarden en modaliteiten om uitgesloten Les conditions et modalités permettant de sortir
te worden en te blijven uit het toepassingsgebied et de rester en dehors du champ d'application de
van het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw ('buiten toepassing') worden verder Construction (« hors champ d'application ») sont
vastgelegd in Bijlage 2 bij deze collectieve décrites plus en détail à l'Annexe 2 de la présente
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-047a6285a04879ef815737bd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
arbeidsovereenkomst, die integraal deel uitmaakt convention collective de travail, qui fait partie
van deze collectieve arbeidsovereenkomst. intégrante de la présente convention collective de
travail.
Deze Werkgevers en de Bedienden En conséquence, ces Employeurs et les
Ondernemingsactiviteit Bouw die zij Employés Activité d'entreprise Construction qu'ils
tewerkstellen in de betrokken Technische occupent dans l'Unité technique d'exploitation
Bedrijfseenheid nemen bijgevolg niet deel aan concernée ne participeront pas à la PCS
het SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction,
Bouw, in zoverre en voor zolang de dans la mesure où et pour autant que les régimes
ondernemingspensioenstelsels van de betrokken de pension d'entreprise des Employeurs
Werkgevers te allen tijde gelijkwaardig zijn aan concernés soient à tout moment équivalents à la
het SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw en de betrokken Werkgevers (blijven) et que les Employeurs concernés
voldoen aan de voorwaarden van 'buiten remplissent/continuent à remplir les conditions
toepassing', zoals vastgelegd in Bijlage 2 bij deze relatives au « hors champ d'application », telles
collectieve arbeidsovereenkomst. que définies à l'Annexe 2 de la présente
convention collective de travail.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e53c27ad57d4a82fd7794064 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers die op basis van artikel 10,§1 §2 Les Employeurs qui, sur la base de
worden vrijgesteld van deelname aan het SAP l'article 10, § 1er, sont exemptés de participer à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
kunnen nadien op eender welk moment beslissen Construction, peuvent décider à tout moment de
om voor de toekomst voor hun Bedienden rejoindre la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw in de betrokken Construction pour leurs Employés Activité
Technische Bedrijfseenheid toch deel te nemen d'entreprise Construction de l'Unité technique
aan het SAP Bedienden Ondernemingsactiviteit d'exploitation concernée.
Bouw.
Zij dienen in dat geval hun wens tot deelname Dans ce cas, ils doivent informer l'Organisateur
aan het SAP Bedienden Ondernemingsactiviteit de leur souhait de participer à la PCS Employés
Bouw te melden aan de Inrichter, volgens de Activité d'entreprise Construction, selon les
modaliteiten die worden vastgelegd in Bijlage 2 modalités prévues à l'Annexe 2 de la présente
bij deze collectieve arbeidsovereenkomst. De convention collective de travail. La participation à
deelname aan het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw zal ingaan vanaf Construction prendra effet à partir du premier
het eerstvolgend kwartaal na de bevestiging van trimestre suivant la confirmation de la
deelname door de Inrichter aan de betrokken participation par l'Organisateur à l'Employeur
Werkgever. concerné.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-555d7bad06ba0b993abbab95 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Elke Werkgever, die overeenkomstig artikel 2 §1 Tout Employeur qui, conformément à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b23f22a64757d705221c3f0e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2, § 1er, de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2026 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moest ten laatste op 15 à compter du 1er janvier 2026 devait envoyer la
september 2025 per aangetekend schrijven de déclaration de l'Employeur et l'attestation
verklaring van de Werkgever en het actuarieel actuarielle - établies selon les modèles joints à la
attest — opgesteld volgens de modellen présente Annexe - par courrier recommandé à
bijgevoegd aan deze Bijlage - opsturen naar de l'Organisateur (Fonds de Sécurité d'Existence
Inrichter (Fonds voor Bestaanszekerheid voor de pour les Pensions complémentaires de la
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep construction - fbzp-fsep Constructiv, rue Royale
Constructiv, Koningsstraat 132, bus 3, 1000 132, bte 3, 1000 Bruxelles), au plus tard le 15
Brussel). De datum op de poststempel geldt als septembre 2025. La date du cachet de la poste
bewijs van verzending. tient lieu de preuve d'envoi.
Dit verzoek tot uitsluiting was eenmalig en Cette demande d'exclusion était unique et les
verklaringen en attesten die na 15 september déclarations et les attestations soumises après le
2025 werden ingediend zullen niet meer in 15 septembre 2025 ne seront pas prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b2f3aba0e4c280fbb706c47a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten enquête éventuelle, l'Organisateur décide du
toepassingsgebied gedekt door deze « hors champ d'application » couvert par ces
documenten en zal de Inrichter dit officieel aan de documents et confirme officiellement sa décision
betrokken Werkgever bevestigen binnen de 2 auprès de l'Employeur concerné dans les deux
maanden na ontvangst van de verklaring van de mois suivant la réception de la déclaration de
Werkgever en het actuarieel attest. l'Employeur et de l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à la suite de l'introduction de
invoering van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou par la suite,
of nadien, officieel uitgesloten werden uit het ont été officiellement exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction, mais qui n'ont pas
15 september 2025 geen (geldig) verzoek tot introduit de demande de prolongation de
verdere uitsluiting (met verklaring van de l'exclusion (valable) (accompagnée d'une
Werkgever en actuarieel attest) hebben déclaration de l'employeur et d'une attestation
ingediend bij de Inrichter, zijn vanaf 1 januari actuarielle) auprès de l'Organisateur au 15
2026 niet langer uitgesloten uit het septembre 2025 au plus tard, ne seront plus
toepassingsgebied van het SAP Bedienden exclus du champ d'application de la PCS
Ondernemingsactiviteit Bouw. Employés Activité d'entreprise Construction à
compter du 1er janvier 2026. À compter du
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-db508fe915b8d15a1d889412 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
De betrokken Werkgevers vallen vanaf 1 januari 1erjanvier 2026, les Employeurs concernés
2026 onder het toepassingsgebied van het SAP tomberont alors sous le champ d'application de la
Bedienden Ondernemingsactiviteit Bouw en hun PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw zullen et leurs Employés Activité d'entreprise
aangesloten worden aan het SAP Bedienden Construction seront affiliés à la PCS Employés
Ondernemingsactiviteit Bouw vanaf het eerste Activité d'entreprise Construction à partir du
kwartaal van 2026. premier trimestre de 2026. Ces Employeurs
Deze Werkgevers blijven er wel toe gehouden restent tenus de constituer une pension
om tot en met 2025 te zorgen voor verdere complémentaire jusqu'en 2025 inclus pour les
aanvullende pensioenopbouw voor de betrokken Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw in het concernés par le plan d'entreprise (PE) existant.
bestaande (BT) ondernemingsstelsel.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-358107861f2df3b01858c6e7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Elke Werkgever, die overeenkomstig artikel 2 § 2 Chaque Employeur qui, conformément à
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c65b2a08fd4d86685d7a3de6 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Art. 4. Procedure om vrijgesteld te worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing")
```

### pc200-pension-binding-royal-decree-2025-08-29 p-53df2c7a5c3642992b1c948f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1. Elke Werkgever, die overeenkomstig artikel 2, § 1 van deze Bijlage, gebruik wil blijven maken van de mogelijkheid om vanaf 1 januari 2026 verder buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd aan deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel). De datum op de poststempel geldt als bewijs van verzending.
Dit verzoek tot uitsluiting is eenmalig en verklaringen en attesten die na 15 september 2025 werden ingediend zullen niet meer in aanmerking worden genomen.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over het "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na ontvangst van de verklaring van de Werkgever en het actuarieel attest.
De Werkgevers die naar aanleiding van de invoering van het SAP Bedienden Ondernemingsactiviteit Bouw per 1 januari 2023, of nadien, officieel uitgesloten werden uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw. De betrokken Werkgevers vallen vanaf 1 januari 2026 onder het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw en hun Bedienden Ondernemingsactiviteit Bouw zullen aangesloten worden aan het SAP Bedienden Ondernemingsactiviteit Bouw vanaf het eerste kwartaal van 2026. Deze Werkgevers blijven er wel toe gehouden om tot en met 2025 te zorgen voor verdere aanvullende pensioenopbouw voor de betrokken Bedienden Ondernemingsactiviteit Bouw in het bestaande (BT) ondernemingsstelsel.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-35a283af671aea619a1675b6 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 2. De Werkgever, die nadien overeenkomstig artikel 2, § 2 van deze Bijlage toepassing wil maken van de mogelijkheid om buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200 voor zijn Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders, per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd bij deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel).
De betrokken Werkgever moet in dit aangetekend schrijven ook toelichten en aantonen dat hij aan de voorwaarden voldoet die zijn opgenomen in artikel 2, § 2 van deze Bijlage (zoals onder meer naargelang van toepassing de details omtrent de oprichting, de betrokken juridische wijziging of gewijzigde omstandigheden,...) en de nodige stavingstukken toevoegen (zoals onder andere een kopie van de publicatie van de oprichting of de juridische wijziging in de bijlagen van het Belgisch Staatsblad).
Teneinde onmiddellijk na de oprichting of de juridische wijziging, hetzij na de eerste tewerkstelling van Bedienden Ondernemingsactiviteit Bouw die vallen onder het toepassingsgebied van CAO SAP Bedienden Ondernemingsactiviteit Bouw, vrijgesteld te kunnen worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging, hetzij 6 maanden na de datum waarop de Werkgever voor het eerst (i) voor het eerst ressorteert onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders. De datum op de poststempel geldt als bewijs van verzending.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over de ingangsdatum van "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na de ontvangst van de verklaring van de Werkgever en het actuarieel attest.
Indien de RSZ, overeenkomstig artikel 11, § 3 van de CAO SAP Bedienden Ondernemingsactiviteit Bouw in de tussentijd reeds de patronale bijdragen ter financiering van het CAO SAP Bedienden Ondernemingsactiviteit Bouw zou geïnd hebben bij deze Werkgever (die vervolgens op basis van dit artikel vrijgesteld is van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw), dan zal de Inrichter de RSZ op de hoogte brengen dat de betrokken Werkgever is vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw en zal dit rechtgezet worden via een annulatie in de DmfA op basis van de informatie die door de Inrichter aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e889901ee4ad9db77bd74f92 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2 § 1 de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2030 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en-dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moet ten laatste op 14 à compter du 1er janvier 2030, doit envoyer, au
september 2029 per aangetekend schrijven de plus tard le 14 septembre 2029, par courrier
verklaring van de Werkgever en het actuarieel recommandé, la déclaration de l'Employeur, ainsi
attest — opgesteld volgens de modellen que l'attestation actuarielle — établies selon les
bijgevoegd aan deze Bijlage - opsturen naar de modèles annexés à la présente Annexe — à
Inrichter (Fonds voor Bestaanszekerheid voor de l'Organisateur (Fonds de sécurité d'existence
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep pour les pensions complémentaires de la
Constructiv, Koningsstraat 132, bus 3, 1000 construction — fbzp-fsep Constructiv, Rue Royale
Brussel). De datum op de poststempel geldt als 132, boîte 3, 1000 Bruxelles). La date du cachet
bewijs van verzending. de la poste faisant foi de la date d'envoi.
Dit verzoek tot uitsluiting is eenmalig en Cette demande d'exclusion est unique et les
verklaringen en attesten die na 14 september déclarations et attestations introduites après le
2029 worden ingediend zullen niet meer in 14 septembre 2029 ne seront plus prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et attestations, ainsi
eventuele stavingstukken en na eventueel que des éventuelles pièces justificatives et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a669585a5e9f571a842fd73e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten un éventuel examen, l'Organisateur statue sur
toepassingsgebied gedekt door deze l'exclusion du champ d'application couverte par
documenten en zal de Inrichter dit officieel aan de ces documents et la confirmera officiellement à
betrokken Werkgever bevestigen binnen de 2 l'Employeur concerné dans les 2 mois suivant la
maanden na ontvangst van de verklaring van de réception de la déclaration de l'Employeur et de
Werkgever en het actuarieel attest. l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à l'occasion de l'instauration
invoering van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou
of nadien, officieel uitgesloten werden uit het postérieurement, ont été officiellement exclus du
toepassingsgebied van het SAP Bedienden champ d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction mais qui n'ont introduit,
14 september 2029 geen (geldig) verzoek tot au plus tard le 14 septembre 2029, aucune
verdere uitsluiting (met verklaring van de demande (valable) de maintien de l'exclusion
Werkgever en actuarieel attest) hebben (accompagnée de la déclaration de l'Employeur
ingediend bij de Inrichter, zijn vanaf 1 januari et de l'attestation actuarielle) auprès de
2030 niet langer uitgesloten uit het l'Organisateur, ne seront plus exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw. De betrokken d'entreprise Construction à compter du 1er janvier
Werkgevers vallen in dat geval vanaf 1 januari 2030. Les Employeurs concernés relèveront,
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4b8adb3a81eb57f3d1810f29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
2030 onder het toepassingsgebied van het SAP dans ce cas, du champ d'application de la PCS
Bedienden Ondernemingsactiviteit Bouw en hun Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw zullen compter du 1er janvier 2030 et leurs Employés
aangesloten worden aan het SAP Bedienden Activité d'entreprise Construction seront affiliés à
Ondernemingsactiviteit Bouw vanaf het eerste la PCS Employés Activité d'entreprise
kwartaal van 2030. Construction à partir du premier trimestre 2030.
Deze Werkgevers blijven er wel toe gehouden Ces Employeurs restent toutefois tenus
om tot en met 2029 te zorgen voor verdere d'assurer, jusqu'à 2029 inclus, la poursuite de la
aanvullende pensioenopbouw voor de betrokken constitution de pension complémentaire pour les
Bedienden Ondernemingsactiviteit Bouw in het Employés Activité d'entreprise Construction
bestaande (BT) ondernemingsstelsel. concernés dans le régime d'entreprise existant
(HCA).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-0bef9524b6c170a8af0c5ea1 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
aangetekend schrijven ook toelichten en concerné doit également expliquer et démontrer
aantonen dat hij aan de voorwaarden voldoet die qu'il remplit les conditions prévues à l'article 2,
zijn opgenomen in artikel 2 §2 van deze Bijlage § 2, de la présente Annexe (telles que, entre
(zoals o.m. naargelang van toepassing de details autres, selon le cas, les détails concernant la
omtrent de oprichting, de betrokken juridische constitution, la modification juridique ou le
wijziging of gewijzigde omstandigheden, ...) en changement de circonstances concernés, etc.) et
de nodige stavingstukken toevoegen (zoals o.a. joindre les pièces justificatives nécessaires
een kopie van de publicatie van de oprichting of (telles que, notamment, une copie de la
de juridische wijziging in de bijlagen van het publication de la constitution ou de la modification
Belgisch Staatsblad). juridique dans les Annexes du Moniteur belge).
Teneinde onmiddellijk na de oprichting of de Afin d'être immédiatement exempté de la
juridische wijziging, hetzij na de eerste participation à la PCS Employés Activité
tewerkstelling van Bedienden d'entreprise Construction soit après la
Ondernemingsactiviteit Bouw die vallen onder constitution ou la modification juridique, soit
het toepassingsgebied van CAO SAP Bedienden après la première occupation d'Employés Activité
Ondernemingsactiviteit Bouw, vrijgesteld te d'entreprise Construction qui relèvent de la PCS
kunnen worden van deelname aan het SAP Employés Activité d'entreprise Construction,
Bedienden Ondernemingsactiviteit Bouw, moet l'Organisateur doit avoir reçu tous les documents
de Inrichter al de bovenvermelde documenten susmentionnés (courrier recommandé avec la
(aangetekend schrijven met de verklaring van de déclaration de l'Employeur, attestation actuarielle
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-62ab2042dfe3d3da7bd415ef (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Werkgever, het actuarieel attest en de et pièces justificatives) au plus tard six mois
stavingstukken) hebben ontvangen tegen hetzij après la constitution ou la modification juridique,
uiterlijk 6 maanden na de oprichting of juridische ou six mois après la date à laquelle l'Employeur
wijziging, hetzij 6 maanden na de datum waarop relève pour la première fois (i) de la CP 200 pour
de Werkgever (i) voor het eerst ressorteert onder ses Employés Activité d'entreprise Construction,
PC 200 voor hun Bedienden ou (ii) emploie pour la première fois des
Ondernemingsactiviteit Bouw, of (ii) voor het Employés Activité d'entreprise Construction, ou
eerst Bedienden Ondernemingsactiviteit Bouw (iii) relève pour la première fois de la CP 124 pour
tewerkstelt, of (iii) voor het eerst ressorteert une partie de ses ouvriers. La date du cachet de
onder PC 124 voor een deel van zijn arbeiders. la poste tient lieu de preuve d'envoi.
De datum op de poststempel geldt als bewijs van
verzending.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
onderzoek beslist de Inrichter over de enquête éventuelle, l'Organisateur décide de la
ingangsdatum van buiten toepassingsgebied date d'entrée en vigueur du « hors champ
gedekt door deze documenten en zal de Inrichter d'application » couvert par ces documents et
dit officieel aan de betrokken Werkgever confirme officiellement sa décision auprès de
bevestigen binnen de 2 maanden na de l'Employeur concerné dans les 2 mois suivant la
ontvangst van de verklaring van de Werkgever en réception de la déclaration de l'Employeur et de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cf5f51c4ce5d4262bd1f9d27 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
het actuarieel attest. l'attestation actuarielle.
Indien de RSZ, overeenkomstig artikel 11 §3 van Si, conformément à l'article 11, § 3, de la CCT
de CAO SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise
Bouw in de tussentijd reeds de patronale Construction, l'ONSS a déjà perçu les cotisations
bijdragen ter financiering van het CAO SAP patronales de financement de la CCT PCS
Bedienden Ondernemingsactiviteit Bouw zou Employés Activité d'entreprise Construction
geïnd hebben bij deze Werkgever (die auprès de cet employeur (qui est alors exempté
vervolgens op basis van dit artikel vrijgesteld is de participation à la PCS Employés Activité
van deelname aan het SAP Bedienden d'entreprise Construction sur la base de cet
Ondernemingsactiviteit Bouw), dan zal de article), alors l'Organisateur informera l'ONSS
Inrichter de RSZ op de hoogte brengen dat de que l'Employeur concerné est exempté de
betrokken Werkgever is vrijgesteld van participer à la PCS Employés Activité
deelname aan het SAP Bedienden d'entreprise Construction et ce point sera rectifié
Ondernemingsactiviteit Bouw en zal dit par une annulation dans la DmfA sur la base des
rechtgezet worden via een annulatie in de DmfA informations fournies par l'Organisateur à
op basis van de informatie die door de Inrichter l'ONSS.
aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is Cette demande d'exclusion formulée par
eenmalig en verklaringen en attesten die na de l'Employeur est unique et les déclarations et les
voormelde periode van 6 maanden werden attestations soumises ultérieurement à la période
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a8c4bb1607adeaea6efb0285 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 6 — Einde vrijstelling van deelname aan Article 6 — Fin de l'exemption de participation
het SAP Bedienden Ondernemingsactiviteit à la PCS Employés Activité d'entreprise
Bouw Construction
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a38172373ca3ebed19c52cd7 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Wanneer het ondernemingspensioenstelsel § 1 Si le régime de pension d'entreprise n'est plus
niet meer minstens gelijkwaardig is aan het SAP au moins équivalent à la PCS Employés Activité
Bedienden Ondernemingsactiviteit Bouw in de d'entreprise Construction au sens de l'article 3 de
zin zoals bepaald in artikel 3 van deze Bijlage of la présente Annexe ou si l'Employeur ne
de Werkgever nalaat de gevraagde attesten en présente pas les attestations et déclarations
verklaringen over te maken binnen de bepaalde demandées dans le délai imparti, l'Employeur
termijn, valt de betrokken Werkgever vooralsnog concerné relèvera alors du champ d'application
onder het toepassingsgebied van het SAP de la PCS Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Bouw en Construction et ses Employés Activité
zullen zijn Bedienden Ondernemingsactiviteit d'entreprise Construction seront affiliés à la PCS
Bouw aangesloten worden aan het SAP Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw vanaf partir du premier trimestre suivant le trimestre au
het eerste kwartaal volgend op het kwartaal dat cours duquel l'Employeur concerné ne propose
de betrokken Werkgever niet meer beschikt over plus de régime de pension d'entreprise
een gelijkwaardig ondernemingspensioenstelsel équivalent ou n'a pas fourni les attestations et
of heeft nagelaten de nodige attesten en déclarations demandées à l'Organisateur.
verklaringen te bezorgen aan de Inrichter.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9337d89e3d93aa061183faf0 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers, die conform de voorwaarden §2 Les Employeurs qui, conformément aux
en modaliteiten van deze Bijlage buiten het conditions de la présente Annexe, ne relèvent
toepassingsgebied vallen van het SAP pas du champ d'application de la PCS Employés
Bedienden Ondernemingsactiviteit Bouw, Activité d'entreprise Construction, peuvent à tout
kunnen nadien op eender welk moment beslissen moment décider, pour l'avenir, de rejoindre la
om voor hun Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw voor de toekomst toch deel te nemen aan pour leurs Employés Activité d'entreprise
het SAP Bedienden Ondernemingsactiviteit Construction. Pour ce faire, ils doivent informer
Bouw. Zij dienen hiertoe hun wens tot deelname par écrit l'Organisateur de leur souhait de
aan het SAP Bedienden Ondernemingsactiviteit rejoindre la PCS Employés Activité d'entreprise
Bouw schriftelijk te melden aan de Inrichter. De Construction. L'Organisateur confirmera cette
Inrichter zal deze aanvraag schriftelijk bevestigen demande par écrit à l'Employeur demandeur. La
aan de aanvragende Werkgever. De deelname participation à la PCS Employés Activité
aan het SAP Bedienden Ondernemingsactiviteit d'entreprise Construction prendra effet à partir du
Bouw zal ingaan vanaf het eerstvolgend kwartaal premier trimestre suivant la confirmation de
volgend op de bevestiging van de Inrichter aan l'Organisateur à l'Employeur concerné.
de betrokken Werkgever.
indien op het moment van de overstap naar het Si, au moment de la transition vers la PCS
SAP Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction,
sommige Bedienden Ondernemingsactiviteit certains Employés Activité d'entreprise
```

### pc200-cao-2016-06-09-eco-cheques p-fbd94f6f2dc338b837f2e146 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§ 1 Voor de toepassing van deze overeenkomst § 1. Aux fins de la présente convention, il convient
wordt onder ecocheque verstaan, het voordeel bij d'entendre par éco-chèque, l'avantage destiné à
de aankoop van producten en diensten van l'achat de produits et services à caractère
ecologische aard die zijn opgenomen in de bij de écologique repris dans la liste annexée à la
a
collectieve arbeidsovereenkomst nr. 98 gevoegde convention collective de travail n 98.
lijst.
```

### pc200-cao-2016-06-09-eco-cheques p-f1d6dc9cc09e54f2bacac9b0 (context by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§ 2. Les travailleurs ne peuvent acquérir avec des
```

### pc200-cao-2016-06-09-eco-cheques p-e263e55a2519bdad64f3be83 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§ 2 De werknemers kunnen met ecocheques éco-chèques que les produits ou services à
alleen de producten of diensten van ecologische caractère écologique mentionnés expressément
aard aankopen die expliciet opgenomen zijn in dans cette liste. Leur validité est limitée à 24 mois
deze lijst. Hun geldigheid is beperkt tot 24 à partir de la
maanden, vanaf de datum van hun date de leur mise à disposition au travailleur.
terbeschikkingstelling aan de werknemer.
```

### pc200-cao-2016-06-09-eco-cheques p-dea0e6a6d4941626e1be0638 (context by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§ 3. La valeur nominale maximum de I'écochèque
```

### pc200-cao-2016-06-09-eco-cheques p-022e99ed5217fc9688fa2c07 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§ 3 De maximale nominale waarde van de est de € 10 par eco-chèque.
ecocheque bedraagt € 10 per ecocheque.
22
Hoofdstuk III: Toekenningsmodaliteiten Chapitre III: Modalités d'octroi
Artikel4 Article 4
```

### pc200-cao-2016-06-09-eco-cheques p-6b08698e057cea7fe9878f28 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§1 Aan elke voltijds tewerkgestelde bediende met §1 II est octroyé, une fois par an, des écochèques
een volledige referteperiode worden ecocheques à chaque employé occupé à temps plein avec une
een keer per jaar toegekend ter waarde van 250 période de référence complète d'une valeur de
EUR 250 EUR.
```

### pc200-cao-2016-06-09-eco-cheques p-281206f842be34051628e8b1 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§2 Aan de deeltijdse bedienden zullen de §2 Les éco-chèques seront payés aux employés à
ecocheques worden betaald volgens de volgende temps partiel selon les paliers suivants:
schijven:
Durée de travail hebdomadaire
Wekelijkse arbeidsduur
A partir de 4/ € 250
Vanaf4/5 € 250 5 d'une
van een occupation à
voltijdse temps plein
betrekking:
A partir de 3 / €200
Vanaf3/5 € 200 5 d'une
van een occupation à
voltijdse temps plein
betrekking
A partir de 1/ € 150
Vanafl/2 € 150 2 d'une
van een occupation à
voltijdse temps plein
betrekking
```

### pc200-cao-2016-06-09-eco-cheques p-3e4e7fdc6b2df345499ae8ef (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Moins d'l / 2 € 100
Minder dan € 100 d'une
1/2 van een occupation à
voltijdse temps plein
betrekking
```

### pc200-cao-2016-06-09-eco-cheques p-5d1bd2ac50f3fc48ad24eaa5 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§3 De betaling van deze ecocheques vindt plaats §3 Le paiement de ces éco-chèques se fera une
één keer per jaar op het volgende tijdstip: fois par an à la date suivante:
elk kalenderjaar in de loop van de maandjuni. chaque année calendrier dans le courant du mois
de juin.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-c9e46ade0d107e8abacc4158 (context by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
§ 3. De maximale nominale waarde van de ecocheque bedraagt 10 EUR per ecocheque.
HOOFDSTUK III. - Toekenningsmodaliteiten
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-3925d694dc62d42db447b1f8 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a)

```text
Art. 4. § 1. Aan elke voltijds tewerkgestelde bediende met een volledige referteperiode worden ecocheques één keer per jaar toegekend ter waarde van 250 EUR.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-bb8cda3e69b10ece17808184 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 2. Aan de deeltijdse bedienden zullen de ecocheques worden betaald volgens de volgende schijven :
Durée de travail hebdomadaire - Wekelijkse arbeidsduur -
A partir de 4/5 d'une occupation
à temps plein 250 EUR Vanaf 4/5 van een voltijdse betrekking 250 EUR
A partir de 3/5 d'une occupation
à temps plein 200 EUR Vanaf 3/5 van een voltijdse betrekking 200 EUR
A partir de 1/2 d'une occupation
à temps plein 150 EUR Vanaf 1/2 van een voltijdse betrekking 150 EUR
Moins de l/2 d'une occupation
à temps plein 100 EUR Minder dan 1/2 van een voltijdse betrekking 100 EUR
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-7ea36083d719d412f6eac336 (cited by lk-2e2aca63-c412-4f4c-877f-2a95b418d83a, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 3. De betaling van deze ecocheques vindt plaats één keer per jaar op het volgende tijdstip : elk kalenderjaar in de loop van de maand juni.
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-1e70e0e4e2753fab4c9855d0 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
tot € 0,1579, blijven de volgende bepalingen van
kracht:
1. De arbeider die personeel naar en van de 1. L'ouvrier qui transporte du personnel à
werkplaats vervoert, buiten de werkuren destination et en provenance du lieu de
met een voertuig ter beschikking gesteld travail, en dehors des heures de travail au
door de werkgever, heeft, gelet op de moyen d'un véhicule mis à la disposition
afstanden die moeten worden afgelegd en par l'employeur, a droit à une indemnité de
mobilité corrigée à titre de de
de bijzondere onkosten eigen aan de
compensation forfaitaire, compte tenu des
werkgever, recht ten titel van forfaitaire
distances à parcourir et des dépenses
compensatie op een gecorrigeerde
spéciales propres à l'employeur. Cette
mobiliteitsvergoeding. Deze is gelijk aan €
indemnité s'élève à 0,1316 Euro par
0,1316 per werkelijk afgelegde kilometer
kilomètre effectivement parcouru dès le
vanaf de eerste kilometer. Bestaande
premier kilomètre. Les défraiements
```

### pc124-cao-2019-09-30-travel p-d7fa09f1af2612c418597140 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
onkostenvergoedingen die minstens
existants au moins équivalents restent
gelijkwaardig zijn blijven van kracht.
d'application.
2. Si le temps de déplacement par trajet
2. Indien de reistijd per rit de 2 uur
dépasse 2 heures, il y a deux conducteurs.
overschrijdt, zijn er twee chauffeurs.
3. Le conducteur qui, au nom de l'employeur,
3. 3. De chauffeur die in opdracht van de
transporte du personnel au lieu
werkgever personeel naar de plaats van
d'affectation et lou revient avec un
tewerkstelling vervoert enlof terug met een véhicule de l'employeur, perçoit
voertuig van de werkgever, ontvangt de l'indemnité de mobilité du conducteur pour
mobiliteitsvergoeding chauffeur voor de l'ensemble du trajet, y compris le trajet qu'il
volledige rit, dus ook voor het traject dat hij effectue seul.
alleen rijdt.
Tegemoetkoming in de reiskosten CAO 30/09/2019 - CCT -Intervention dans les frais de déplacement - 7
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Inhoudstafel
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-1fe001d779309b2ab134adfd (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### mobility-allowance-ceiling-royal-decree-2024-05-18 p-3cfbc45a1e08d586aceed233 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2024-05-18 p-f9026296f8b076aa2f7d0156 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Artikel 1. In artikel 19, § 2, 4°, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, ingevoegd bij het koninklijk besluit van 19 juli 1995 en laatstelijk gewijzigd bij het koninklijk besluit van 26 maart 2020, worden de woorden "0,1579 euro" vervangen door de woorden "0,1929 euro".
```

### mobility-allowance-ceiling-royal-decree-2024-05-18 p-58b764b375e2e19f25a5dbee (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b; excerpt; retrieve the complete passage with source.passages)

```text
[... 5233 characters before]
, ingevoegd bij de programmawet van 27 december 2021, zoals die gelden op 1 januari 2022]22;
[Wordt gelijkgesteld met een terugbetaling van de kosten, in de zin van het eerste lid, de mobiliteitsvergoeding die wordt betaald aan de werknemers bij toepassing van een forfaitaire regeling van terugbetaling van verplaatsingskosten, in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :
a) de forfaitaire regeling van terugbetaling moet zijn ingesteld voor 1 januari 1980 zijn toegepast zonder onderbreking;
(NOTA : het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002 (VIIde Kamer) vernietigt het a) van het onderhavig besluit, zie B.S. 11-04-2002, p. 14916)
b) de forfaitaire regeling van terugbetaling en die vergoedingen die zij vaststelt moeten worden omschreven bij collectieve arbeidsovereenkomsten, gesloten in de schoot van een paritair orgaan en algemeen verbindend verklaard bij koninklijk besluit. [23 Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeids-overeenkomsten, dan moet de toekenning geregeld worden, naargelang het geval, door een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomité of door de regeling vastgesteld door het paritair comité bedoeld hetzij in arti-kel 30 hetzij in artikel 31 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven]23;
c) het bedrag van de vergoeding mag de som van [30 0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats, te berekenen op de afstand heen en terug, niet overschrijden;] <KB 1995-07-19/32, art. 1, 063; Inwerkingtreding : 01-07-1992> <KB 2000-07-20/68, art. 1, 095; Inwerkingtreding : 01-01-2002> <KB 2006-09-27/34, art. 1, 132; Inwerkingtreding : 01-01-2004>
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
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

### pc124-cao-2019-09-30-travel p-264f6e03578ba20b36661db6 (context by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants
basisbedragen van de mobiliteitsvergoeding voor de base de l'indemnité de mobilité pour les
de arbeiders die op vraag van de werkgever met l'ouvriers qui, à la demande de l'employeur, se
een bedrijfsvoertuig zich alleen verplaatsen naar rendent seul au chantier avec un véhicule de
de werf en voor wie geen collectief vervoer l'entreprise et pour lesquels un transport collectif
mogelijk is, als volgt vastgesteld: n'est pas possible, sont fixés comme suit:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0650 o à 59 km € 0,0650
60 tot 77 km € 0,0710 60 à 77 km €0,0710
78 tot 103 km € 0,0735 78 à 103 km € 0,0735
104 tot 129 km € 0,0760 104 à 129 km € 0,0760
130 tot 155 km € 0,0812 130 à 155 km € 0,0812
156 tot 207 km € 0,0859 156 à 207 km € 0,0859
208 tot 259 km € 0,0886 208 à 259 km € 0,0886
260 km en meer € 0,0911 260 km et plus € 0,0911
```

### pc124-cao-2019-09-30-travel p-ad7d129ea825d1542ad3d7ff (cited by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,
arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du
vervoert, buiten de werkuren met een voertuig ter lieu de travail, en dehors des heures de travail,
beschikking gesteld door de werkgever, gelet op de avec un véhicule mis à disposition par l'employeur,
afstanden die moeten worden afgelegd en de a droit, eu égard aux distances à parcourir et aux
bijzondere onkosten eigen aan de werkgever, recht frais particuliers exposés pour compte de
ten titel van forfaitaire compensatie op een l'employeur, à une indemnité corrigée de mobilité à
gecorrigeerde mobiliteitsvergoeding. Deze is gelijk titre de compensation forfaitaire. Celle-ci est égale
aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès
vanaf de eerste kilometer. Bestaande le premier kilomètre. Les défraiements de frais
onkostenvergoedingen die minstens gelijkwaardig existants, au moins équivalents, restent
zijn blijven van kracht. d'application.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours
twee chauffeurs. dépasse 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling conduit du personnel jusqu'au lieu de travail et/ou
vervoert en/of terug met een voertuig van de retour avec un véhicule de l'employeur reçoit
werkgever, ontvangt de mobiliteitsvergoeding l'indemnité de mobilité "chauffeur" pour le trajet
chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il
traject dat hij alleen rijdt. parcourt seul.
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (cited by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (context by lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### programme-act-2022-12-26 p-800d66ec6630d5f01c97a0a1 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 26. De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de Rijksdienst voor Sociale Zekerheid.
De Rijksdienst voor Sociale Zekerheid en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg zijn de verwerkingsverantwoordelijken bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, � 1, van dezelfde verordening.
Onderafdeling 3. - Finaliteiten van de aanwezigheidsregistratie
```

### programme-act-2022-12-26 p-5e3d089523667a473a77568f (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 27. De in artikel 24 bedoelde aanwezigheidsregistratie heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de administratieve lasten voor aannemers en onderaannemers in verband met de bekendmaking van de arbeidsuren te verlichten.
De Rijksdienst voor Sociale Zekerheid en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociale Overleg kunnen, in overstemming met de bepalingen van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, de in toepassing van deze wet verwerkte gegevens verder verwerken om hun andere wettelijke bevoegdheden uit te oefenen met het oog op de preventie, de vaststelling, de vervolging en de bestraffing van de inbreuken op de reglementering die tot hun respectieve bevoegdheden behoren en met het oog op de inning en invordering van de bedragen die tot hun respectieve bevoegdheden behoren.
Onderafdeling 4. - Bewaartermijn van de gegevens
```

### programme-act-2022-12-26 p-36a8443e6251bdc6c9a52069 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 28. Voor de doeleinden bedoeld in artikel 27, worden de in artikel 25 bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die ��n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onderafdeling 5. - Consultatie en meedelen van de gegevens
```

### programme-act-2022-12-26 p-f3cbc17791b078651095c489 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 31. De Koning bepaalt, na advies van de Gegevens-beschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door:
1� elke natuurlijke persoon, voor zijn eigen gegevens;
2� elke aannemer voor zijn eigen werknemers die optreden op de arbeidsplaats waar hij zelf tewerkgesteld is om onderhouds- en/of reinigingsactiviteiten uit te oefenen.
Onderafdeling 7. - Transparantie
```

### programme-act-2022-12-26 p-9ba36c733b0f14bc12229e21 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 32. De Koning kan, na het advies van de Gegevens-beschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg of de overige verantwoordelijken voor de verwerking die gegevens leveren of gebruiken, verplicht zijn om hun informatieplicht overeenkomstig artikelen 36 en 37 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Onderafdeling 8. - Veiligheid
```

### programme-act-2022-12-26 p-b16239fa7e5b7dacb5f8046a (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 33. De verwerkingsverantwoordelijken, treffen de passende technische en organisatorische maatregelen die nodig zijn voor de bescherming van de persoonsgegevens tegen toevallige of ongeoorloofde vernietiging, tegen toevallig verlies, evenals tegen de wijziging van of de toegang tot, en iedere andere niet toegelaten verwerking van persoonsgegevens.
Deze maatregelen verzekeren een passend beveiligingsniveau, rekening houdend, enerzijds, met de stand van de techniek ter zake en de kosten voor het toepassen van de maatregelen en, anderzijds, met de aard van de te beveiligen persoonsgegevens en de potenti�le risico's.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
Onderafdeling 9. - Verplichtingen van de aannemers en onderaannemers
```

### programme-act-2022-12-26 p-df98e0635a0002978e29035e (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 30. Onverminderd de toepassing van de artikelen 182 en 183 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens mogen de sociale inspecteurs, op eigen initiatief of op verzoek, de in artikel 29 bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
Onderafdeling 6. - Recht tot toegang en rechtzetting
```

### programme-act-2022-12-26 p-f456e99a9c83b409c09799f6 (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f)

```text
Art. 29. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit�, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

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

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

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

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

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

### programme-act-2022-12-26 p-6c7148898fa1096b613572df (cited by lk-667e879a-cb38-4a6d-8c4e-2d8c9dda984f, lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

```text
Art. 25. � 1. Het registratiesysteem bedoeld in artikel 24, � 1, eerste lid, 1�, en de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, geven de volgende gegevens weer:
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;
3� de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6� het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes.
� 2. De gegevens, bedoeld in � 1, zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
� 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid:
1� de eigenschappen van het registratiesysteem;
2� de nadere regels betreffende het bijhouden van het registratiesysteem;
3� de inlichtingen die het registratiesysteem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.
Onderafdeling 2. - Verwerkingsverantwoordelijke
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-27500b15bb47e5557b584b78 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 14. De in artikel 4 opgenomen nninimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers van juli en augustus gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met liet feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK VI. - Verschillende modaliteiten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-0b9219f38e369a079b7d443f (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 15. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal voor het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de Europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK VII. - Vaststelling van de lonen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7fcfddc7158fbbb91009d65b (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 16. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie artikelen 5 tot 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18).
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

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
Inhoudstafel van 16 oktober 2012
Numac : 2012012039
2012012039
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010 (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### pc124-stamps-cao-binding-2014-04-28 p-c2ff1f919cfa03878d81dd12 (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 12. De gegevens uit de DMFA-aangiften en de bijzondere aangiftestaten worden opgetekend en per bijdrageplichtige werkgever op een individuele rekening genoteerd.
Op het einde van elk halfjaar van het dienstjaar sluit het in artikel 6 bedoelde inningsorganisme de individuele rekening af en maakt een vergelijking tussen het resultaat en de gegevens uit de aangiften, bedoeld in het vorige lid.
De aldus opgemaakte verrekening wordt meegedeeld aan de werkgevers die hun verplichtingen niet zijn nagekomen.
HOOFDSTUK V. - Bepalingen betreffende de verzending van de zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-43d5c786f145b7d240f499d4 (cited by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 13. Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :
1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;
2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft.
Het voormelde inningsorganisme stuurt tegelijk het in artikel 10, 3e lid bedoelde overzichtsdocument aan de werkgever.
```

### pc124-stamps-cao-binding-2014-04-28 p-86b0d51516299fee0733f35e (context by lk-6bdd8e3c-27f9-44c0-ad87-e300bbbbca05)

```text
Art. 14. Voor de arbeiders die in het dienstjaar naar België werden gedetacheerd in dienst van een buitenlandse werkgever, wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd.
De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data.
```

### pc124-cao-2005-12-22-working-time p-0d2f65d91e5ca0c669ef5122 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 2. De regel, zoals vastgesteld in paragraaf 1, § 2. La règle fixée au paragraphe 1 e r ne porte pas
doet geen afbreuk aan de toepassing van de be- préjudice à l'application du temps de disponibilité
schikbaarheidstijd bedoeld in artikel 4 van deze visé à l'article 4 de cette convention collective.
collectieve overeenkomst.
```

### pc124-cao-2005-12-22-working-time p-50003317ddbf674965c9323d (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 31. Het naleven van de in artikel 8 van Article 31. Le respect de la durée hebdomadaire
deze overeenkomst vastgestelde wekelijkse ar- fixée à l'article 8 de cette convention s'opère:
beidsduur geschiedt:
• door het invoeren van uurregelingen met een • par l'introduction d'horaires de travail d'une
duur die korter is dan de in artikel 8 vastge- durée inférieure à la durée hebdomadaire fixée
stelde wekelijkse duur, à l'article 8,
• en/of door de toekenning van betaalde volledi- et/ou par l'octroi de jours complets de repos
ge rustdagen. rémunérés
```

### pc124-cao-2005-12-22-working-time p-c48c7e928a9dda4ad258b6cb (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 32. § 1. Wanneer de in artikel 8 vastgestel- Article 32. § 1 e r . Lorsque le respect de la durée
de wekelijkse duur wordt nageleefd door het invoe- hebdomadaire fixée à l'article 8 est réalisé par
ren van uurregelingen van kortere duur dan de in l'introduction d'horaires d'une durée inférieure à la
```

### pc124-cao-2005-12-22-working-time p-14791ddea49229c8a78465ae (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
artikel 8 van deze overeenkomst voorgeschreven durée fixée à l'article 8 de la présente convention,
duur, mag de minimale dagelijkse arbeidsduur niet la durée minimale de travail par jour ne peut être
korter zijn dan 6 uur inférieure à 6 heures.
```

### pc124-cao-2005-12-22-working-time p-1f79b9ef684a895991786326 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 2. Wanneer de in artikel 8 vastgestelde wekelijk- § 2. Lorsque le respect de la durée hebdomadaire
se duur wordt nageleefd door het toekennen van fixée à l'article 8 est réalisé par l'octroi de jours de
rustdagen, gebeurt de compensatie naar rato van repos, la compensation s'opère à raison d'un jour
één rustdag per acht gepresteerde bijkomende de repos par tranche de 8 heures complémentaires
uren. Zij moet aan de arbeiders worden toegekend prestées. Elle doit être octroyée aux ouvriers
tijdens de ononderbroken période van 12 maan- durant la période ininterrompue de 12 mois visée à
den, bedoeld in artikel 48, zodra: l'article 48 dès que survient:
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
één of meerdere dagen slecht weer voor- une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben
zich een période van gebrek aan werk une période de manque de travail pour causes
aandient die, indien er geen rustdagen waren économiques qui, à défaut de repos, aurait
geweest, de tijdelijke werkloosheid van deze justifié la mise en chômage temporaire de ces
arbeiders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-cao-2005-12-22-working-time p-0267d4f6bffa953ca58ff160 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 3. De rust mag slechts in volledige rustdagen op § 3. Le repos ne peut être octroyé sous forme de
andere ogenblikken dan bedoeld in paragraaf 2 journées complètes à d'autres moments que ceux
worden toegekend wanneer: visés au paragraphe 2 que dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragrafen 1 en 2 • les journées ou périodes déterminées par les
worden bepaald, onvoldoende zijn om het sal- paragraphes 1 er et 2 sont insuffisantes pour
do van bijkomende uren weg te werken vôôr résorber le solde d'heures complémentaires
het einde van de ononderbroken période van avant la fin de la période ininterrompue de 12
12 maanden, bedoeld in artikel 48. mois visée à l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e8b398d1d3b6873df952c511 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 33. De bij artikel 32, §2 bedoelde inhaalrust Article 33. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 32, § 2 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié conformément aux
bepalingen van dit artikel 32 had genoten. dispositions de cet article 32 du repos
compensatoire.
```

### pc124-cao-2005-12-22-working-time p-7f1539fb58d4fa60da3219b3 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 34. De bepaling van artikel 32, §3 doet Article 34. La disposition de l'article 32, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la règle de la
de interne grens van 130 uren, vastgesteld bij limite interne des 130 heures déterminée par
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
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
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6° het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, § 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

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

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-9489352f5707f2246a382bf7 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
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

### labour-act-1971 p-30572a674f52503287340477 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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

### pc200-cao-2016-06-09-eco-cheques p-9a363df5dfce767d5242671f (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§4 De bovenvermelde bedragen zijn verschuldigd
aan de bedienden met een volledige §4 Les montants susmentionnés ne sont dus
referteperiode. De referteperiode is de periode qu'aux employés avec une période de référence
van 12 maanden die loopt vanaf de maand juni complète. La période de référence est la période
van het voorgaande kalenderjaar tot en met de de 12 mois qui court depuis le mois de juin de
maand mei van het betrokken kalenderjaar. l'année calendrier précédente jusque et en ce
Aan de bedienden met een onvolledige compris le mois de mai de l'année calendrier
referteperiode, zal het bedrag vastgesteld volgens concernée. Aux employés ayant une période de
de hierboven vermelde schijven, betaald worden référence incomplète, le montant fixé suivant le
pro rata van de werkelijke prestaties en daarmee tableau ci-dessus sera payé au prorata des
volgens de cao nr.98 gelijkstelde periodes prestations réellement effectuées et assimilées
(artikeI6,§3). selon la CCT n098 (artikeI6,§3).
De prorata regeling geldt eveneens bij overgang Le régime prorata est également d'application lors
van statuut voltijds naar deeltijds en omgekeerd. du passage du statut temps plein vers le temps
partiel et inversement.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-d1891d6dd4350b7414084933 (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 4. De bovenvermelde bedragen zijn verschuldigd aan de bedienden met een volledige referteperiode. De referteperiode is de periode van 12 maanden die loopt vanaf de maand juni van het voorgaande kalenderjaar tot en met de maand mei van het betrokken kalenderjaar.
Aan de bedienden met een onvolledige referteperiode zal het bedrag vastgesteld volgens de hierboven vermelde schijven, betaald worden pro rata van de werkelijke prestaties en daarmee volgens de collectieve arbeidsovereenkomst nr. 98 gelijkstelde periodes (artikel 6, § 3).
De pro rata regeling geldt eveneens bij overgang van statuut voltijds naar deeltijds en omgekeerd.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-f791bce7fb324729afd8a34a (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 3. Het bedrijfsoverleg kan enkel betrekking hebben op de omzetting van de ecocheques.
HOOFDSTUK V. - Informatieverstrekking aan de werknemers
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-8e15751fef073fc5c2c63917 (context by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 6. Als de ecocheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in de collectieve arbeidsovereenkomst nr. 98 genoemde lijst en ook telkenmale dat ze door de Nationaal Arbeidsraad wordt gewijzigd.
HOOFDSTUK VI. - Slotbepalingen
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2014-12-04-constructiv-information p-11acb159fefcaa078e9b978a (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Artikel 4. § 1. Indien de in artikel 2 bedoelde Article 4. § 1. Si les travaux visés à l'article 2
werken aan de RSZ moeten aangegeven worden doivent être déclarés à I'ONSS par une entreprise
door een onderneming bedoeld in artikel 1, moet visée à l'article 1, cette entreprise doit mettre à
deze onderneming een kopie van de aangifte op disposition une copie de la déclaration à un endroit
een voor het personeel en andere facilement accessible au personnel et aux autres
belanghebbenden gemakkelijk toegankelijke plek personnes intéressées sur le chantier du début à la
op de bouwplaats ter beschikking stellen vanaf de fin des travaux.
aanvang tot het einde van de werken.
```

### pc124-cao-2014-12-04-constructiv-information p-d06bdd954ff94ba353c9ddfd (cited by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
§ 2. Indien de in artikel 2 bedoelde werken aan de § 2. Si les travaux visés à l'article 2 doivent être
RSZ moeten aangegeven worden door een déclarés à I'ONSS par une entreprise qui n'est pas
onderneming niet bedoeld in artikel 1, ontvangt de visée à l'article 1, l'entreprise qui est reprise dans
onderneming die in deze aangifte is opgenomen cette déclaration et qui est considérée comme
en die geacht wordt als eerste onderneming première entreprise visée à l'article 1 à effectuer
bedoeld in artikel 1 activiteiten op de bouwplaats des travaux sur le chantier, reçoit une copie de la
uit te voeren, een kopie van de aangifte. De déclaration. L'entreprise qui reçoit cette copie doit
onderneming die deze kopie ontvangt moet ze op la mettre à disposition à un endroit facilement
een voor het personeel en andere accessible au personnel et à d'autres personnes
belanghebbenden gemakkelijk toegankelijke plek intéressées sur le chantier du début à la fin des
op de bouwplaats ter beschikking stellen vanaf de travaux.
aanvang tot het einde van de werken.
ArtikelS. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de
treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle
cao van 13 oktober 2011 betreffende de remplace la CCT du 13 octobre 2011 concernant
meldingsplicht aan het navb-cnac Constructiv l'obligation d'information au navb-cnac Constructiv
(registratienummer: 106853/CO/1240000). (numéro d'enregistrement: 106853/CO/1240000).
Zij wordt gesloten voor een onbepaalde duur met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
```

### pc124-cao-2014-12-04-constructiv-information p-ddb5190661feb992fb852c09 (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Paritair Comité voor het Bouwbedrijf besloten d'autres conventions collectives de travail conclues
cao's. au sein de la Commission paritaire de la
construction.
Zij kan door één der partijen worden opgezegd met. Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au Président de la Commission paritaire
van het Paritair Comité voor het bouwbedrijf. de la construction.
Informatieplicht navb -- CAO - 04/12/2014 - CCT - Obligation d'information cnac - 2
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-7ba75ebf40ea0441b04147cf (cited by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
47434 MONITEUR BELGE — 24.07.2015 — BELGISCH STAATSBLAD
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/202795] [2015/202795]
2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 4 décembre 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 4 decem-
Commission paritaire de la construction, relative à l’obligation ber 2014, gesloten in het Paritair Comité voor het bouwbedrijf,
d’information au navb-cnac Constructiv (1) betreffende de informatieplicht aan het navb-cnac Constructiv (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-ff217e74da140f6296ab797e (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-6ea4fdf2b9c82d291cf79b68 (cited by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 4 décembre 2014, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 4 december 2014,
Commission paritaire de la construction, relative à l’obligation d’infor- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
mation au navb-cnac Constructiv. informatieplicht aan het navb-cnac Constructiv.
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-7ccebcd5dbe423674f3b8282 (cited by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 2 juillet 2015. Gegeven te Brussel, 2 juli 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 4 décembre 2014 Collectieve arbeidsovereenkomst van 4 december 2014
Obligation d’information au navb-cnac Constructiv Informatieplicht aan het navb-cnac Constructiv
(Convention enregistrée le 3 mars 2014 (Overeenkomst geregistreerd op 3 maart 2015
sous le numéro 125599/CO/124) onder het nummer 125599/CO/124)
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-11165624951941b44d645cb9 (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs et ouvriers des entreprises relevant de la compétence op de werkgevers en de arbeiders van de ondernemingen die onder de
de la Commission paritaire de la construction. bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
On entend par ″ouvriers″ : les ouvriers et les ouvrières. Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters.
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-d0713ea55d7d908069395d93 (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
§ 2. Si les travaux visés à l’article 2 doivent être déclarés à l’ONSS par § 2. Indien de in artikel 2 bedoelde werken aan de RSZ moeten
une entreprise qui n’est pas visée à l’article 1er, l’entreprise qui est aangegeven worden door een onderneming niet bedoeld in artikel 1,
reprise dans cette déclaration et qui est considérée comme première ontvangt de onderneming die in deze aangifte is opgenomen en die
entreprise visée à l’article 1er à effectuer des travaux sur le chantier, geacht wordt als eerste onderneming bedoeld in artikel 1 activiteiten op
reçoit une copie de la déclaration. L’entreprise qui reçoit cette copie doit de bouwplaats uit te voeren, een kopie van de aangifte. De onderne-
la mettre à disposition à un endroit facilement accessible au personnel ming die deze kopie ontvangt moet ze op een voor het personeel en
et à d’autres personnes intéressées sur le chantier du début à la fin des andere belanghebbenden gemakkelijk toegankelijke plek op de bouw-
travaux. plaats ter beschikking stellen vanaf de aanvang tot het einde van de
werken.
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-6ce0389b7c74ff4fc1a575dd (cited by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking
le 1er janvier 2014. Elle remplace la convention collective de travail op 1 januari 2014. Zij vervangt de collectieve arbeidsovereenkomst
du 13 octobre 2011 concernant l’obligation d’information au navb-cnac van 13 oktober 2011 betreffende de meldingsplicht aan het navb-cnac
Constructiv (numéro d’enregistrement : 106853/CO/124). Constructiv (registratienummer : 106853/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde duur met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 2 juillet 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
2 juli 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/202787] [2015/202787]
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-33ba2d775932c651921f40af (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 4 décembre 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 4 decem-
Commission paritaire de la construction, modifiant la convention ber 2014, gesloten in het Paritair Comité voor het bouwbedrijf, tot
collective de travail du 29 janvier 2004 organisant le statut des wijziging van de collectieve arbeidsovereenkomst van
délégations syndicales (1) 29 januari 2004 betreffende het statuut van de syndicale afvaardi-
gingen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2014-12-04-constructiv-information p-719828eedf318678850d2b10 (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 • La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et ouvriers des
van de ondernemingen die onder de bevoegdheid entreprises relevant de la compétence de la
van het Paritair Comité voor het Bouwbedrijf Commission paritaire de la construction.
ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
```

### pc124-cao-2014-12-04-constructiv-information p-f9f9c844d5f6047bc41250f9 (cited by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Artikel 2. Het Nationaal Actiecomité voor Article 2. Le Comité National d'Action pour la
Veiligheid en Hygiëne in het Bouwbedrijf - navb- sécurité et l'hygiène dans la Construction - navb-
cnac Constructiv (navb-cnac Constructiv) moet cnac Constructiv (navb-cnac Constructiv) doit
beschikken over inlichtingen betreffende de disposer d'informations à propos des travaux
werken die de in artikel 1 bedoelde ondernemingen exécutés par les entreprises visées à l'article 1 et
uitvoeren en die aan de Rijksdienst voor de qui doivent être déclarés à l'Office National de
Sociale Zekerheid (RSZ) moeten aangegeven Sécurité Sociale (ONSS) en application de l'article
worden in toepassing van artikel 30bis, §7 van de 30bis, §7 de la loi du 27 juin 1969 révisant I'arrêté-
wet van 27 juni 1969 tot herziening van de loi du 28 décembre 1944 concernant la sécurité
besluitwet van 28 december 1944 betreffende de sociale des ouvriers.
maatschappelijke zekerheid der arbeiders.
Het bekomt deze inlichtingen volgens de II obtient ces informations conformément aux
modaliteiten vastgelegd in deze collectieve modalités fixées dans la présente convention
arbeidsovereenkomst. collective du travail.
```

### pc124-cao-2014-12-04-constructiv-information p-49e3783bc0fd7a36fd0bd49f (context by lk-dc3e7770-1da7-412e-a45c-64d34b970251)

```text
Artikel 3. De in artikel 1 bedoelde ondernemingen Article 3. Les entreprises visées à l'article 1 ne
moeten voor de in artikel 2 bedoelde werken geen doivent pas adresser de déclaration spécifique au
specifieke aangifte verrichten aan het navb-cnac navb-cnac Constructiv pour les travaux visés à
Constructiv. l'article 2.
Navb-cnac Constructiv haalt de nodige inlichtingen Navb-cnac Constructiv obtient les informations
uit de in artikel 2 bedoelde aangiftes aan de RSZ. nécessaires des déclarations visées à l'article 2
adressées à I'ONSS.
Het eerste en tweede lid van dit artikel gelden Les premier et deuxième alinéas du présent article
eveneens voor de werken die de in artikel 1 valent également pour les travaux qu'exécutent les
bedoelde ondernemingen uitvoeren, maar entreprises visées à l'article 1 mais pour lesquels
waarvoor de verplichting om ze aan de RSZ aan te l'obligation de les déclarer à I'ONSS incombe à
geven, berust bij een onderneming die niet une entreprise qui n'est pas visée à l'article 1.
bedoeld is in artikel 1.
Informatieplicht navb -- CAO - 04/12/2014 - CCT - Obligation d'information cnac - 1
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2019-09-30-travel p-c88d93ec392b712f2f892b8f (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
opnemen ingevolge schorsing of beëindiging van rupture de son contrat.
de overeenkomst.
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le
september 2023. 1er septembre 2023.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 30 dénonciation sont identiques à celles de la CCT
september 2019 betreffende de tegemoetkoming précitée du 30 septembre 2019 relative à
in de reiskosten die zij wijzigt. l'intervention dans les frais de déplacement qu'elle
modifie.
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 2
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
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
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### programme-act-2025-07-18 p-ac2e5e63234db8287739051c (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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
Dossiernummer : 2025071806
Naar boven
Naar boven
```

### programme-act-2025-07-18 p-0d003ee94f4f6f0ed99a152e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Titel
2025005578
18 JULI 2025. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-07-2025 en tekstbijwerking tot 04-08-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 29 juli 2025
Nummer: 2025005578
bladzijde: 63555
Dossiernummer: 2025-07-18/06
Inwerkingtreding : 8 augustus 2025
Opheffing : 31 december 2029 (ART. 220
Erratum :Publicatie van 29 augustus 2025, nummer 2025202568, bladzijde 68663, Rechtzetting. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1945020701 1971080201 1977030101 1996022170 2023042642 2023042860 2018011529 2016022135 1970072012 2023044881 1939113002 2022043127 1981001048 1927030201 2006022888 1944122850 2011022356 1978080501 2017012146 2002021488 1967072702 1992013272
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### programme-act-2025-07-18 p-56981f4faa6bf8bea1de7147 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### programme-act-2025-07-18 p-3d67c113b833c52aaa9f906d (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 63. In boek II, titel X, van het Wetboek diverse rechten en taksen wordt een artikel 201/9/6 ingevoegd, luidende:
"Art. 201/9/6. § 1. Voor de toepassing van dit artikel, wordt verstaan onder:
1° omzetting: de omzetting van financiële instrumenten die zijn ingeschreven op een effectenrekening naar financiële instrumenten die niet zijn ingeschreven op een dergelijke rekening, met behoud van alle andere kenmerken van het financieel instrument, voor zover dat onmiddellijk voor deze omzetting, de totale waarde van de belastbare financiële instrumenten op de betreffende rekening meer bedraagt dan 1.000.000 euro;
2° overdracht: de overdracht, naar een of meer effectenrekeningen, van een deel van de belastbare financiële instrumenten ingeschreven op een effectenrekening waarop, onmiddellijk voor deze overdracht, dergelijke instrumenten zijn ingeschreven voor een waarde van meer dan 1.000.000 euro, op voorwaarde dat:
a) de titularis van de betrokken rekeningen dezelfde is; of
b) de titularis van de rekening vanaf dewelke de overdracht wordt gedaan mede-titularis is van de rekening naar dewelke de overdracht wordt gedaan.
Uiterlijk op de laatste dag van de maand die volgt op het einde van de referentieperiode geeft de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger kennis aan de administratie die belast is met de vestiging van de taksen bepaald in Boek II van elke omzetting en elke overdracht bedoeld in het eerste lid, 1° en 2°, die tijdens deze referentieperiode hebben plaatsgevonden.
Wanneer het gaat om een effectenrekening die in het buitenland wordt aangehouden en waarvoor geen aansprakelijke vertegenwoordiger is aangeduid, rust de verplichting tot kennisgeving aan de administratie, bedoeld in het tweede lid, op de titularis van de rekening.
Wordt bestraft met een boete, gaande van 250 tot 2.500 euro, volgens een schaal waarvan de trappen door de Koning worden vastgelegd, het ontbreken van de kennisgeving bedoeld in het tweede en het derde lid evenals een laattijdige, onnauwkeurige of onvolledige kennisgeving.
Bij ontstentenis van kwade trouw is er geen boete verschuldigd.
§ 2. Voor de toepassing van deze taks en om een heffing overeenkomstig het doel van de wet toe te laten kunnen, wat de titularis betreft, de omzetting en de overdracht aan de administratie niet worden tegengeworpen behalve indien de titularis bewijst dat ze hoofdzakelijk verantwoord zijn door een ander motief dan het ontwijken van de taks.
De titularis is de taks verschuldigd onder aftrek van het bedrag dat de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger moet inhouden, aangeven en betalen.
De bepalingen van artikel 201/9/3 zijn van toepassing op de titularis bedoeld in het tweede lid.
§ 3. De Koning bepaalt de nadere regels van de kennisgevingsverplichtingen bedoeld in paragraaf 1.
De Koning kan in het bijzonder de vermelding voorschrijven van het identificatienummer van een natuurlijke persoon in het Rijksregister van de natuurlijke personen of in de registers van de Kruispuntbank van de sociale zekerheid wanneer deze natuurlijke persoon titularis of mede-titularis is van een effectenrekening die betrokken is bij een omzetting of een overdracht.".
```

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### overtime-annex-iii-royal-decree-2025-08-18 p-402a5cf764b4010ad2bb6520 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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
Dossiernummer : 2025081802
Naar boven
Naar boven
```

### overtime-annex-iii-royal-decree-2025-08-18 p-4da825fe1e39780057ba1c11 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Titel
2025005810
18 AUGUSTUS 2025. - Koninklijk besluit tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk
Bron: Financiën
Publicatie: 22 augustus 2025
Nummer: 2025005810
bladzijde: 67720
Dossiernummer: 2025-08-18/02
Inwerkingtreding : 1 juli 2025
```

### overtime-annex-iii-royal-decree-2025-08-18 p-1371d241384e69e7f99c6e6a (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Inhoudstafel
```

### overtime-annex-iii-royal-decree-2025-08-18 p-2303f7ae247ef50a738430c4 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Tekst
```

### overtime-annex-iii-royal-decree-2025-08-18 p-668fec4074fd33185ff93162 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 1. In nummer 45.2., derde lid, van de toepassingsregels van de bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025, worden de woorden "tot en met 30 juni 2025" vervangen door de woorden "tot en met 31 december 2025".
```

### overtime-annex-iii-royal-decree-2025-08-18 p-46ae91778c1f0d43b9a1cf44 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2025.
```

### overtime-annex-iii-royal-decree-2025-08-18 p-e8c16bfe77501d07fd9d988e (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 3. De minister bevoegd voor Financiën, is belast met de uitvoering van dit besluit.
```

### overtime-annex-iii-royal-decree-2025-08-18 p-5a0f78537c8ef18cce341fa8 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Handtekening
Gegeven te Nantes, 18 augustus 2025.
FILIP
Van Koningswege :
De Minister van Financiën
In afwezigheid van de Minister van Financiën ondertekend door,
R. BEENDERS
```

### overtime-annex-iii-royal-decree-2025-08-18 p-04f4eae0bc2ba70c50e1eb45 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, artikel 275, §§ 1 en 2, gewijzigd bij de wet van 31 juli 2023;
Gelet op het KB/WIB 92:
- artikel 88, gewijzigd bij het koninklijk besluit van 19 december 2022;
- bijlage III, vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025;
Overwegende de programmawet van 18 juli 2025, artikelen 65 en 66;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, artikel 3, § 1;
Gelet op de dringende noodzakelijkheid;
Overwegende:
- dat bij toepassing van artikel 154bis, van het Wetboek van de inkomstenbelastingen 1992, een belastingvermindering wordt toegekend voor de bezoldigingen voor 130 uren overwerk met overwerktoeslag die in het belastbare tijdperk worden gepresteerd door werknemers in de privésector of van bepaalde overheidsbedrijven en dat dit maximum van 130 uren verhoogd wordt voor bepaalde sectoren;
- dat in het kader van het interprofessioneel akkoord het basiscontingent van 130 uren voor alle sectoren werd verhoogd tot 180 uren tot en met 30 juni 2025;
- dat de programmawet van 18 juli 2025 voorziet in de verlenging van deze regeling tot 31 december 2025;
- dat met de verhoging van het aantal uren overwerk zo snel mogelijk rekening moet kunnen worden gehouden voor de toepassing van de bedrijfsvoorheffing;
- dat dit besluit dus van toepassing moet zijn vanaf 1 juli 2025;
- dat het ten spoedigste ter kennis moet worden gebracht van de schuldenaars van de bedrijfsvoorheffing;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### overtime-annex-iii-royal-decree-2025-08-18 p-594274be144c094d750e107e (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2025/08/18/2025005810/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-5ca3ab2c55771c7ce4a503a5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
16. De gecoördineerde versie van art. 154bis, WIB 92, met de wijzigingen door art. 65, PW 18.07.2025 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-8c40651a50904483d3e73b2c (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb; excerpt; retrieve the complete passage with source.passages)

```text
[... 1748 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenw
[... 1262 characters after]
```

### circular-2025-c-53-overtime p-a780695f01af65c62d75ac6e (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
VI. Wetgeving
- Art. 65, 66 en 69, PW 18.07.2025 (BS 29.07.2025 – Numac: 2025005578)
- Art. 154bis, derde lid, WIB92
- Art. 2751, zevende lid, WIB 92
- KB 18.08.2025 (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
Interne ref.: 745.975
```

### circular-2025-c-53-overtime p-8f821f972d56b74652b9a67d (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Inhoudstafel
I. Inleiding
II. Belastingvermindering met betrekking tot overwerk dat recht geeft op een overwerktoeslag – inkomstenjaar 2025, aanslagjaar 2026
III. Vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk dat recht geeft op een overwerktoeslag – bezoldigingen betaald of toegekend in 2025
IV. Inwerkingtreding
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
VI. Wetgeving
```

### circular-2025-c-53-overtime p-55114c1cb6ff51c5c01afaee (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
I. Inleiding
1. In het kader van de jobsdeal (1) werd het aantal overuren met recht op een wettelijke overwerktoeslag (2) waarvoor een belastingvermindering bij de werknemer en een vrijstelling van doorstorting van bedrijfsvoorheffing bij de werkgever kan worden verleend (hierna het aantal fiscaal voordelige overuren), voor alle sectoren verhoogd van 130 naar 180 uren voor de jaren 2019 en 2020 (3).
(1) Art. 6 tot en met 8 van de wet van 23.03.2019 tot wijziging van het Wetboek van de inkomstenbelastingen 1992 (WIB 92) voor wat betreft de fiscale bepalingen van de jobsdeal (BS 05.04.2019, Ed. 2 - Numac: 2019011564).
(2) Overeenkomstig art. 29 van de arbeidswet van 16.03.1971 (BS 30.03.1971 – Numac: 1971031602) of art. 7 van het koninklijk besluit nr. 213 van 26.09.1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren (BS 07.10.1983 – Numac: 1983021152).
(3) Zie in dat verband de circulaire 2019/C/79 van 30.08.2019 over de belastingvermindering en de vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk.
2. In het kader van het interprofessioneel akkoord (4) werd op vraag van de sociale partners, vertegenwoordigd in de Groep van Tien, het aantal fiscaal voordelige overuren opnieuw opgetrokken van 130 tot 180 uren voor alle sectoren en dit voor de periode van 01.07.2021 tot en met 30.06.2025 (5).
(4) Art. 18 tot en met 20 van de wet van 12.12.2021 tot uitvoering van het sociaal akkoord in het kader van de interprofessionele onderhandelingen voor de periode 2021-2022 (BS 31.12.2021 - Numac: 2021034488) en art. 6 tot en met 8 van de wet van 31.07.2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 (BS 05.09.2023 - Numac: 2023044881).
(5) Zie in dat verband de circulaire 2024/C/6 van 18.01.2024 over de belastingvermindering en de vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk – tijdelijke verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag.
3. Er is nu beslist om die tijdelijke verhoging van het aantal fiscaal voordelige overuren te verlengen tot 31.12.2025 (6).
(6) Art. 65, 66 en 69 van de Programmawet van 18.07.2025 (BS 29.07.2025 - Numac: 2025005578) (hierna PW 18.07.2025).
```

### circular-2025-c-53-overtime p-5e0b9585eccf76116d2ac8ce (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
II. Belastingvermindering met betrekking tot overwerk dat recht geeft op een overwerktoeslag – inkomstenjaar 2025, aanslagjaar 2026
4. Wat deze belastingvermindering bij de werknemer betreft, was aanvankelijk een tijdelijke verhoging van het aantal fiscaal voordelige overuren van 130 naar 180 uren voorzien tot en met 30.06.2025.
5. Concreet betekende dit voor het inkomstenjaar 2025 dat de werknemer in de periode van 01.01.2025 tot en met 30.06.2025 eerst het basiscontingent van 130 overuren moest presteren alvorens hij voor diezelfde periode aanspraak kon maken op het bijkomend contingent van 50 overuren. Een werknemer die op 30.06.2025 nog geen 130 uren overwerk had gepresteerd (en die niet werkte in sectoren waarvoor een permanente verhoging bestaat), viel terug op het maximum van 130 overuren voor het volledige inkomstenjaar 2025.
6. Nu die tijdelijke verhoging van het aantal fiscaal voordelige overuren door de PW 18.07.2025 is verlengd tot 31.12.2025, is het bovenstaande niet langer correct (7). Voor het volledige inkomstenjaar 2025 geldt dus een maximum van 180 fiscaal voordelige overuren, ongeacht op welk moment in 2025 deze overuren zijn gepresteerd.
(7) Daarom zijn de randnummers 11 tot en met 13 en 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 niet langer van toepassing.
7. Deze verlenging van de tijdelijke verhoging geldt voor alle sectoren, behalve voor de sectoren waarvoor reeds een permanente verhoging bestaat van 180, 280 of 360 uren (8).
(8) Zie art. 154bis, vierde en vijfde lid, WIB 92.
8. De belastingvermindering voor overwerk wordt ook in de bedrijfsvoorheffing verrekend. Voor de toepassing van de bedrijfsvoorheffing wordt dan ook rekening gehouden met deze verlenging van de tijdelijke verhoging van het aantal fiscaal voordelige overuren (9).
(9) Zie toepassingsregels 45.2 en 111.2 van de bijlage III van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB 92), zoals vervangen bij KB 12.12.2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 18.12.2024, Ed. 2 - Numac: 2024011273), van toepassing op de bezoldigingen die vanaf 01.01.2025 worden betaald of toegekend, en laatst gewijzigd door het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 - Numac: 2025005810).
9. De belastingvermindering voor overwerk wordt automatisch berekend op grond van de gegevens vermeld in de aangifte in de inkomstenbelasting, overgenomen van de inkomstenfiches 281.10. In tegenstelling tot hetgeen werd vermeld in het randnummer 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 zal er voor het inkomstenjaar 2025 op de fiche 281.10 dus geen onderscheid meer moeten worden gemaakt naargelang de overuren werden gepresteerd tot en met 30.06.2025 of vanaf 01.07.2025 (10).
(10) Zie randnummer 6.
```

### jobsdeal-act-2019-03-23 p-26242d071d76b898b7a76723 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 5. Artikel 4 heeft uitwerking met ingang van 1 januari 2019 en is van toepassing op de bezoldigingen die vanaf 1 januari 2019 worden betaald of toegekend.
HOOFDSTUK 4. - Overwerk
```

### jobsdeal-act-2019-03-23 p-8cd3794a56b5bb88120d330f (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 6. In artikel 154bis van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wetten van 27 december 2006, 17 mei 2007, 27 maart 2009, 7 november 2011, het koninklijk besluit van 11 december 2013, en de wetten van 26 december 2013, 8 mei 2014, 10 augustus 2015, 16 november 2015 en 25 december 2017, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid, dat het vierde lid wordt, wordt een lid ingevoegd, luidende:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020 en 2021. De Ministerraad evalueert de impact van deze verhoging op de arbeidsmarkt ten laatste tegen 30 juni 2020. In geval van een positieve evaluatie kan de verhoging door een besluit dat wordt vastgesteld na overleg in de Ministerraad en uiterlijk op 31 december 2020 wordt genomen voor onbepaalde duur worden verlengd.";
2° het zesde lid, dat het zevende lid is geworden, wordt vervangen als volgt:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het derde en zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.".
```

### jobsdeal-act-2019-03-23 p-ac076f2346391004b686c29e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 7. In artikel 2751 van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
1° tussen het zesde en het zevende lid, dat het achtste lid wordt, wordt een lid ingevoegd luidende:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 worden betaald of toegekend. De Ministerraad evalueert de impact van deze verhoging op de arbeidsmarkt ten laatste tegen 30 juni 2020. In geval van een positieve evaluatie kan de verhoging bij een besluit vastgesteld na overleg in de Ministerraad voor onbepaalde duur worden verlengd.";
2° het artikel wordt aangevuld met een lid, luidende:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van het ter uitvoering van het zevende lid genomen besluit. Dit besluit houdt op uitwerking te hebben indien het niet bij wet is bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn wordt het besluit geacht nooit uitwerking te hebben gehad.".
```

### jobsdeal-act-2019-03-23 p-4226b8ca2a4b8dce28f61eb4 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2019.
HOOFDSTUK 5. - Starterslonen voor jongeren
```

### jobsdeal-act-2019-03-23 p-151e744bdf16bb23774dcd2f (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 9. In artikel 38, § 1, eerste lid, 32°, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 26 maart 2018, worden de woorden "forfaitaire toeslag" vervangen door de woorden "compenserende toeslag".
```

### social-agreement-act-2021-12-12 p-0b2ba3b985205b4e593fb1a4 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 16 is van toepassing vanaf aanslagjaar 2022.
HOOFDSTUK 2. - Verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag
```

### social-agreement-act-2021-12-12 p-68a1bc1ff81acf5fdabf13a9 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 18. In artikel 154bis, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 23 maart 2019, worden de volgende wijzigingen aangebracht:
1° in het derde lid worden in de eerste zin de woorden "voor de aanslagjaren 2020 en 2021" vervangen door de woorden "voor de aanslagjaren 2020, 2021 en 2023";
2° in het derde lid worden de tweede en derde zin opgeheven;
3° het derde lid wordt aangevuld met een zin, luidende:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslag-jaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023.";
4° in het zevende lid worden de woorden "derde en" opgeheven.
```

### social-agreement-act-2021-12-12 p-d8ec13402d2675427262e47e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 19. In artikel 275/1, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het zevende lid worden in de eerste zin de woorden "en vanaf 1 januari 2022 tot en met 31 december 2022" ingevoegd tussen de woorden "31 december 2020" en de woorden "worden betaald of toegekend";
2° in het zevende lid worden de tweede en derde zin opgeheven;
3° het zevende lid wordt aangevuld met een zin, luidende:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.";
4° het laatste lid wordt opgeheven.
```

### social-agreement-act-2021-12-12 p-4605cce88ad3ee651a3ec062 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 20. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2021.
HOOFDSTUK 3. - Verhoging van het maximumbedrag van de fiscale werkbonus
```

### social-agreement-act-2021-12-12 p-15e98588c3fcef1e9b8f0fda (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 21.In artikel 289ter/1, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de woorden "500 euro" worden vervangen door de woorden "515 euro";
2° [1 ...]1
----------
(1)<W 2022-07-05/03, art. 51, 002; Inwerkingtreding : 25-07-2022>
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedr
[... 614 more characters]
```

### income-tax-code-art-275-1-historical p-4123cde08d7215830c475750 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2751, zevende lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 7 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-f7ae995bf492f86a549345b4 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2751, eerste en tiende lid, is van toepassing 10 dagen na publicatie van de wet in het Belgisch Staatsblad (10.04.2022) (art. 6, W 28.03.2022 - B.S. 31.03.2022; Numac: 2022031434)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2022 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-154bis-historical p-000a604e23270292a42cb06b (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, vierde lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 65 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-historical p-904ed118342857aa267dceea (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, derde lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 6 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-historical p-fa294d72b998338a7615efe1 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, vierde lid, treedt in werking op een datum door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (art. 29 en 31, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
[Titel 2, hoofdstuk 1, afdeling 7 van de programmawet van 27 december 2021, dat de artikelen 29 tot 31 omvat, wordt ingetrokken (art. 64, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)]
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021 en 2023. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslag-jaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 220 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### programme-act-2025-07-18-erratum p-ebdd0f57c087da89d68ea248 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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
Inhoudstafel van 29 augustus 2025
Numac : 2025202568
2025202568
```

### programme-act-2025-07-18-erratum p-9dbd73a27df85a282cb21323 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
18 JULI 2025. - Programmawet. - Rechtzetting
In het Belgisch Staatsblad nr. 170 van 29 juli 2025 moeten de volgende verbeteringen worden aangebracht:
1° bladzijde 63.562, in artikel 40, 11°, dient te worden gelezen "2171 en 2172" in plaats van "2171 en 2172";
2° bladzijde 63.562, in artikel 40, 11°, dient te worden gelezen "2028 of 2029" in plaats van "2028 of 2029";
3° bladzijde 63.575, in artikel 66 dient te worden gelezen "2751" in plaats van "2751".
```

### programme-act-2025-07-18-erratum p-56d106487f7920492bebe7c1 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-08-29&lg_txt=n&numac_search=2025202568 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 29 augustus 2025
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

### itc-annex-iii-student-work-royal-decree-2025-05-17 p-8ed522637b13bbb45c0b0b98 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Tekst
```

### itc-annex-iii-student-work-royal-decree-2025-05-17 p-1046f6332a67d11f29f342b2 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 1. In nummer 71. van de toepassingsregels van de bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 12 december 2024, worden de woorden "gedurende 475 aangegeven uren" vervangen door de woorden "gedurende 650 aangegeven uren".
```

### itc-annex-iii-student-work-royal-decree-2025-05-17 p-a3c74718c28817c1c6a86d7a (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 januari 2025.
```

### income-tax-ratifying-act-2025-12-11 p-d234d78c6211c3874b8f8148 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### income-tax-ratifying-act-2025-12-11 p-0668fdb8f0f54bfd25dffa8e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2. Worden bekrachtigd met ingang van hun respectieve datum van inwerkingtreding:
1° het koninklijk besluit van 12 december 2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing;
2° het koninklijk besluit van 20 december 2024 ter invoering van de investeringslijsten en de klimaat- en milieu-uitsluitingslijst bedoeld in de artikelen 69/1 en 75, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 en ter vaststelling van digitale investeringen die in aanmerking komen voor de in artikel 69, derde lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde verhoogde basisaftrek;
3° het koninklijk besluit van 17 mei 2025 tot wijziging van de bijlage III van het KB/WIB 92 op het stuk van studentenarbeid;
4° het koninklijk besluit van 12 juni 2025 tot wijziging van het KB/WIB 92 met het oog op de uitbreiding van het toepassingsgebied van de vrijstelling van de bezoldigingen voor prestaties in het kader van een flexi-job naar de sector van de zeevisserij.
```

### income-tax-ratifying-act-2025-12-11 p-67620345ae8a910abb8dfc79 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K56-1189 Integraal verslag: 4 december 2025.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7a3b7acaa02c7313788ace5a (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 5. Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2023.
TITEL 3. - Financiën
HOOFDSTUK 1. - Verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f5ff9910d58a05012d1ac260 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 6. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wet van 12 december 2021, worden de volgende wijzigingen aangebracht:
1° in de eerste zin worden de woorden "voor de aanslagjaren 2020, 2021 en 2023" vervangen door de woorden "voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025";
2° in de tweede zin worden de woorden "voor het aanslagjaar 2024" vervangen door de woorden "voor het aanslagjaar 2026";
3° in de tweede zin worden de woorden "in de periode van 1 januari 2023 tot en met 30 juni 2023" vervangen door de woorden "in de periode van 1 januari 2025 tot en met 30 juni 2025".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-113e5a3ed9cc0ab230fba418 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 7. In artikel 2751, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wet van 12 december 2021, worden de volgende wijzigingen aangebracht:
1° in de eerste zin worden de woorden "tot en met 31 december 2022" vervangen door de woorden "tot en met 31 december 2024";
2° in de tweede zin worden de woorden "voor de bezoldigingen die in 2023 worden betaald of toegekend" vervangen door de woorden "voor de bezoldigingen die in 2025 worden betaald of toegekend";
3° in de tweede zin worden de woorden "de periode van 1 januari 2023 tot en met 30 juni 2023" vervangen door de woorden "de periode van 1 januari 2025 tot en met 30 juni 2025".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7642943eba86c5fd46c4ad46 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
HOOFDSTUK 2. - Vrijstelling van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f86e806e252acbe87f81c5ab (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 9. § 1. In afwijking van de artikelen 31, tweede lid, 1°, en 32 van het Wetboek van de inkomstenbelastingen 1992, worden vrijgesteld van inkomstenbelastingen:
1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2025 worden betaald of toegekend;
2° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2024 tot en met 31 december 2024 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2026 worden betaald of toegekend;
3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend.
De in het eerste lid bedoelde vrijstelling is slechts van toepassing op voorwaarde dat de bezoldigingen voor de betrokken uren niet meer bedragen dan de bezoldigingen die overeenkomstig de arbeidsovereenkomst, het arbeidsreglement of een collectieve arbeidsovereenkomst verschuldigd zijn voor die uren wanneer ze niet als overuur zouden kwalificeren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### pc124-cao-2023-06-26-training-employment p-fa46cbee50d2ae885929526b (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Hoofdstuk 2. Aanmoedigingspremies voor Chapitre 2. Primes d'encouragement aux
alternerende jongeren jeunes en alternance
```

### pc124-cao-2023-06-26-training-employment p-cf39f09ed427c49b601cdcd2 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article t= de cette
onderneming bedoeld bij artikel 1 van deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 26 juin 2023
bepaald bij Hoofdstuk 5 van de cao van 26 juni 2023 relative à l'insertion durable, réinsertion et
over duurzame beroepsintegratie, herintegratie en formation professionnelle des groupes à risque.
opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-dde4b794acaa9f932734d747 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1 er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26106/2023 - CCT - Organisation régimes formation/emploi -4
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiveen aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-cao-2023-06-26-training-employment p-c56e65ae6cf9d2cbfbdb2c0a (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par le § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 26 juni 2023 définie par le Chapitre 5 de la CCT du 26 juin 2023,
wordt de aanmoedigingspremie bedoeld bij artikel la prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-a30926d0d57a846bf15aa443 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de [onqere'op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-cao-2023-06-26-training-employment p-6b7e2af6ff3ae44ea396e65a (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
toegekend aan de jongere op voorwaarde dat hij Constructiv au jeune pour autant qu'il soit toujours
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -5
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-cao-2023-06-26-training-employment p-d7d4bc7190bf0c91070f635d (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikel 1 van deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 26
26 juni 2023 over de duurzame beroepsintegratie, juin 2023 relative à l'insertion durable, réinsertion et
herintegratie en opleiding van risicogroepen, dan formation professionnelle des groupes à risque, la
wordt de aanmoedigingspremie bepaald bij artikel prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-0f3eed337f04bd3aa4ff9d02 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-cao-2023-06-26-training-employment p-89fee623eeb0e1e808d5d714 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 26 juni du Chapitre 5 de la CCT du 26 juin 2023 relative à
2023 over de duurzame beroepsintegratie, l'insertion durable, réinsertion et formation
herintegratie en opleiding van risicogroepen. professionnelle des groupes à risque.
```

### pc124-cao-2023-06-26-training-employment p-283e85980cab99394e63c678 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 15. Het Beheerscomité bedoeld in artikel 23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
Artikel16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
tewerkstelling van jongeren die aan de deeltijdse ou instruments en faveur de l'emploi et de la
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -6
```

### pc124-cao-2023-06-26-training-employment p-111b0a2835a309c10601b91a (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
Titel III. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er. Dispositions générales
Artikel17. § 1. In de ondernemingen bedoeld in Article 17. § 1er. Dans les entreprises visées à
artikel t van deze overeenkomst die minstens 20 l'article 1er de cette convention qui occupent au
werknemers tewerkstellen, wordt het individueel moins 20 travailleurs, le droit individuel à la
recht op opleiding, ingevoerd door hoofdstuk 12 van formation, instauré par le Chapitre 12 de la loi du 3
de wet van 3 oktober 2022 houdende diverse
octobre 2022 portant des dispositions diverses
arbeidsbepalingen, toegepast overeenkomstig de
relatives au travail, est mis en œuvre
bepalingen van deze titellil.
conformément aux dispositions de ce Titre III.
Om te bepalen of de onderneming bedoeld in artikel Pour déterminer si l'entreprise visée à l'article 1er
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-risk-groups p-0d443e34da35e0c67f7cf9ee (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 11. In het kader van de in dit hoofdstuk Article 11. Dans le cadre des actions définies par ce
omschreven acties, hebben de regiomanagers, in chapitre, les managers de régions, dans le cadre
het kader van de opdrachten die hen worden des missions qui leur sont dévolues par l'article 81,
gegeven door artikel 81, § 2 van de kader-cao § 2 de la CCT-cadre sont notamment chargés:
onder meer de taaie
1° de schoolplichtige jongeren te oriënteren naar 1° d'orienter les jeunes soumis à l'obligation
het bouwonderwijs of naar alternerende scolaire vers l'enseignement construction ou
trajecten; vers des trajets d'alternance;
2° bedrijfsstages te zoeken voor jongeren uit het 2° de reehereher des stages en entreprises pour
voltijds onderwijs; les jeunes de l'enseignement de plein exercice;
3° de jongeren te informeren over de 3° d'informer les jeunes sur les métiers de la
bouwberoepen; construction;
4° de overgang van afgestudeerden van het 4° d'organiser le passage vers les entreprises des
voltijds bouwonderwijs naar de diplômés de l'enseignement construction de
ondernemingen te organiseren. plein exercice.
Hoofdstuk 5 - Bijkomende acties ter Chapitre 5 - Actions complémentaires de
ondersteuning en bevordering van de soutien et de promotion de l' emploi des
tewerkstelling van de jongeren: jeunes: emplois-tremplin construction
ingroeibanen bouw
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-cao-2023-06-26-risk-groups p-80a14d2850dd43e079fe9cd8 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
artikel13 bedoelde jonge arbeiders die een betere temporaire des jeunes ouvriers visés à l'article 13
integratie van deze jongeren in de onderneming qui a pour objet de faciliter leur intégration dans
beoogt. l'entreprise.
Deze regeling is van toepassing op de bij artikel 1 Ce régime est applicable aux employeurs visés à
bedoelde werkgevers en op de jonge arbeiders die l'article L" et aux jeunes ouvriers que ces
door deze werkgevers met een voltijdse employeurs engagent dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur in travail à temps plein conclu pour une durée
dienst worden genomen. De regeling is van indéterminée. Ce régime est d'application pour
toepassing voor een periode van 18 maanden die une période de 18 mois qui prend cours à la date
aanvangt bij het begin van de uitvoering van de de début d'exécution du contrat de travail.
arbeidsovereenkomst.
Artikel13. De jonge arbeider Article 13. Le jeune ouvrier
I") is aan geen enkele leerplicht onderworpen, la) n'est plus soumis à aucune obligation scolaire;
0
2 mag niet ouder zijn dan 26 jaar bij het sluiten
) 2 ne peut pas être âgé de plus de 26 ans au
0
)
```

### pc124-cao-2023-06-26-risk-groups p-e4646ed262f868bd208eb6a9 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
van de arbeidsovereenkomst. moment de la conclusion du contrat de travail.
0 0
3 mag niet als arbeider tewerkgesteld
) zijn 3 ne peut pas avoir été occupé en qualité
)
geweest in een onderneming bedoeld in artikel 1 d'ouvrier dans une entreprise visée à l'article L" de
van deze overeenkomst gedurende een periode cette convention pendant une période qui excède
van meer dan 12 maanden. 12 mois.
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-cao-2023-06-26-risk-groups p-822cbb11aab28b48b6016b78 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 14. De verantwoordelijkheid voor de Article 14. La responsabilité de l'encadrement et
begeleiding van de jonge arbeider wordt du suivi du jeune ouvrier est confiée à un ouvrier
toevertrouwd aan een geschoolde arbeider van de qualifié de l'entreprise qui agit en qualité
onderneming die als begeleider van de jonge d'accompagnant du jeune ouvrier.
arbeider optreedt.
De begeleider moet een door Constructiv erkende L'accompagnant doit avoir suivi une formation
pedagogische opleidingvan een minimale duurvan pédagogique d'une durée minimale de 8 heures
8 uur hebben gevolgd of een ervaringsbewijs of reconnue par Constructiv ou avoir un titre de
een pedagogisch diploma hebben. validation de compétences ou encore un diplôme
pédagogique.
ArtikellS. De bij artikell van deze overeenkomst Article 15. L'employeur visé à l'article L" de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in artikel14, kan de functie déterminées par l'article 14, peut exercer la
van begeleider van de jonge arbeider op zich fonction d'accompagnant du jeune ouvrier dans les
nemen ingeval: cas où:
II de onderneming geen geschoolde arbeider Il l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 satisfaisant aux conditions du § L" ou désireux
of die de functie van peter op zich wenst te d'exercer la fonction de tuteur;
nemen;
II de jonge arbeider de eerste werknemer van de Il le jeune ouvrier est le premier travailleur
```

### pc124-cao-2025-09-25-risk-groups-extension p-76b22febeb043c218a2e1546 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
de arbeidsters. ouvrières.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
kornst heeft tot doel de geldigheidsduur te a pour objet de prolonger la durée de validité de
verlengen van de collectieve arbeidsovereen- la convention collective de travail du 26 juin
komstvan 26 juni 2023 betreffende de duurzame 2023 relative à l'insertion durable, la réinsertion
beroepsintegratie, herintegratie en opleidingvan et la formation professionnelle des groupes à
nsrcogrcepen (registratienummer: 181718/ risque (numéro d'enregistrement: 181718/CO/
CO/124). De geldigheidsduur van deze collee- 124). La durée de validité de cette convention
tieve arbeidsovereenkomst werd verlengd tot collective de travail a été prolongée jusqu'à la fin
eind 2025 door de collectieve arbeidsovereen- de 2025 par la convention collective de travail du
kornst van 3 juli 2025 houdende verlenglng van 3 juillet 2025 prolongeant certaines conventions
bepaalde collectieve arbeidsovereenkomsten collectives de travail conclues en exécution de
afgesloten in uitvoering van het sectoraal l'accord sectoriel 2023-2024 (numéro d'enre-
akkoord 2023-2024 (registratienummer: gistrement: 194542/CO/124). La présente
194542/CO/124). De huidige collectieve convention collective de travail prolonge la
arbeidsovereenkomst verlengt de geldigheids- durée de validité jusqu'à la fin de 2026.
duur tot eind 2026.
CAO verlenging cao risicogroepen - 25.09.2025 - CCT prolongation CCT groupes à risque - 1
Hoofdstul< 2 - Verlengingsbepaling Chapitre 2 - Disposition de prolongation
```

### pc124-cao-2025-09-25-risk-groups-extension p-24b23a8c81657e7e781024c6 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 3. Artikel 34, 1e lid van de voormelde Article 3.L'article 34, alinéa 1er, de la
collectieve arbeidsovereenkomst van 26 juni convention collective de travail précitée du 26
2023 betreffende de duurzame beroeps- juin 2023 relative à l'insertion durable, la
integratie, herintegratie en opleiding van réinsertion et la formation professionnelle des
risicogroepen, zoals gewijzigd door de groupes à risque, tel que modifié par la
voormelde collectieve arbeidsovereenkomst convention collective de travail précitée du 3
van 3 juli 2025, wordt vervangen door de juillet 2025, est remplacé par le disposition
volgende bepaling: suivante:
"Deze collectieve arbeidsovereenkomst wordt "Cette convention collective de travail est
gesloten voor een bepaalde duur. Zij treedt in conclue pour une durée déterminée. Elle entre
werking op 1 januari 2023 en verstrijkt op 31 en vigueur le 1er janvier 2023 et expire le 31
december 2026." décembre 2026."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artlkel 4. Deze collectieve arbeidsovereen- Article 4. Cette convention collective de travail
kornst is gesloten voor een bepaalde duur. Ze est conclue pour une durée déterminée. Elle
treedt in werking op 1 januari 2026 en houdt op entre en vigueur le 'l " janvier 2026 et expire le 31
van kracht te zijn op 31 december 2026. décembre 2026.
CAO verlenging cao risicogroepen - 25.09.2025 - CCT prolongation CCT groupes à risque - 2
```

### constructiv-bib-growth-jobs-page p-348d93cc279a971b078d3810 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Belangrijke melding!
Cyber security incident Constructiv
Meer info
Home
Opleiding
Instroomtrajecten en bijhorende premies
BouwIngroeiBanen (BIB)
```

### constructiv-bib-growth-jobs-page p-d52b6dec0c4696a11a3c567a (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
BouwIngroeiBanen (BIB)
Ben je een arbeider van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector, of wil je zo’n arbeider aanwerven?
Dankzij de BouwIngroeiBaan (BIB) is het eenvoudiger dan ooit om jonge arbeiders aan te werven! De BIB richt zich op jongeren van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector.
De BIB is gekoppeld aan een arbeidsovereenkomst van onbepaalde tijd met een bouwonderneming en de ontwikkeling van een persoonlijk opleidingsplan voor de 18 maanden na de aanwerving.
Constructiv begeleidt de arbeider en het bedrijf in het proces en biedt de werkgever € 1.000 financiële steun per aangeworven arbeider.
Stappenplan voor een BouwIngroeiBaan (BIB)
Om je te helpen bij een beter begrip van het BIB-proces, heeft Constructiv een compleet stappenplan samengesteld dat je hieronder kunt ontdekken.
Stap 1: Contact opnemen met je Constructiv-adviseur
De Constructiv-adviseur is het aanspreekpunt voor de overeenkomst voor onbepaalde tijd en de BIB. Hij of zij verstrekt je advies tijdens het hele begeleidings- en opleidingsproces.
Stap 2: De overeenkomst en het BIB-beding ondertekenen met de onderneming
De ondertekening van de overeenkomst van onbepaalde tijd met het BIB-beding is een belangrijke stap in het proces.
Het BIB-beding moet bij de arbeidsovereenkomst worden gevoegd. Het wordt ondertekend door de arbeider, de werkgever, de mentor binnen de onderneming en je Constructiv-adviseur.
Soms kan ook een vakbondsvertegenwoordiger het beding ondertekenen.
Stap 3: Het persoonlijk opleidingsplan (POP) volgen
Bijzonder aan de BIB is het opstellen van een POP, dat bedoeld is om arbeiders in staat te stellen hun vaardigheden te ontwikkelen en nog meer te leren over de job waarvoor ze zijn aangeworven.
Het POP is een programma met verschillende opleidingen, dat aangepast is aan de vaardigheden die de arbeider al bezit en de vaardigheden die de werkgever nodig acht om te zorgen dat de arbeider zelfstandig kan werken.
Het omvat minstens 8 uur basisveiligheidsopleiding en wordt aangevuld met praktijkgerichte bedrijfsinterne opleidingen en verplichte opleidingen (bijvoorbeeld: veilig werken op hoogte, EHBO). Het POP wordt opgesteld door de onderneming en de mentor.
Stap 4: Deelnemen aan het functioneringsgesprek
Het functioneringsgesprek vindt plaats tijdens de zesde maand van de opleiding en biedt de gelegenheid voor een formele uitwisseling van zowel positieve punten als verbeterpunten, zodat de relatie tussen arbeider en werkgever zo soepel mogelijk kan blijven verlopen.
Na de evaluatie van het gesprek kan de onderneming € 1.000 aan financiële steun ontvangen per aangeworven werknemer.
```

### constructiv-bib-growth-jobs-page p-acc77c030c96fadb81cc4ef0 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Download hier het document voor het functioneringsgesprek.
Stap 5: Einde van de BIB
De BIB eindigt na 18 maanden tewerkstelling en de arbeidsovereenkomst voor onbepaalde tijd loopt door als een gewone overeenkomst voor onbepaalde tijd.
Heb je nog vragen over dit stappenplan? Neem dan gerust contact op met je Constructiv-adviseur voor meer informatie!
Gerelateerde informatie
Meester-Mentor Traject (MMT)
Financieringen voor opleidingen
Constructiv
Koningsstraat 132 bus 1
1000 Brussel
+32 (0)2 209 65 65
BE 0406.466.622
info@constructiv.be
Schrijf je in voor onze nieuwsbrief
E-mailadres
Gegevensverwerking
Ik ga akkoord met het privacybeleid.
Recaptcha
This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
Inschrijven
```

### pc124-risk-groups-project-2022-2023-interim-report p-50e13060f2a3238e254e3f4d (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Deel I: de uitgevoerde acties en activiteiten
Actie/activiteit 1:
Ter kennisneming willen we graag een aantal punten verduidelijken:
 Ten eerste is het budget dat toegewezen werd aan de uitvoering van het bijkomende project
risicogroepen, zoals aangegeven in onze brief van 02/05/2022, bestemd voor de omkaderende
maatregelen van de BouwIngroeiBaan, in het bijzonder het bepalen van het bedrag van de premies
die uitbetaald geweest zullen zijn in het kader van een meester-mentortraject of een BouwIngroeiBaan
(zie hieronder voor de gedetailleerde toelichting).
 In het kader van het tussentijdse verslag dat hieronder volgt en dat betrekking heeft op de periode van
01/04/2022 tot en met 31/12/2022, konden enkel bedragen bepaald worden van de premies die
uitbetaald werden in het kader van een BIB. We vestigen uw aandacht op het feit dat het eindverslag
zowel MMT-premies als BIB-premies zal bevatten.
1. Geplande actie/activiteit en de bijhorende doelstelling(en) (+ doelgroep en aantal deelnemers)
In het kader van de gevoerde actie wordt een premie van € 1.000 aangeboden aan de bedrijven die hun
arbeiders een meester-mentortraject laten volgen en/of iemand aanwerven via een BouwIngroeiBaan (als het
bedrijf de twee acties uitvoert, worden er twee premies gestort) en die voldoen aan de uitbetalingscriteria.
Specifieker is deze actie enkel gericht op jongeren van minder dan 26 jaar aan het begin van hun MMT of BIB.
2. Uitgevoerde actie / activiteit
Zoals hierboven aangegeven, konden enkel bedragen bepaald worden van de premies die uitbetaald werden
in het kader van een BIB. In de volgende punten worden evenwel kwalitatieve en (waar dat van toepassing is)
```

### pc124-risk-groups-project-2022-2023-interim-report p-7895989651c844a32b896aa7 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
kwantitatieve gegevens voorgesteld voor elk van de twee omkaderende maatregelen.
1. De BouwIngroeiBaan
Bij de BIB-regeling is het belangrijk dat de werkgever ervoor zorgt dat de jonge arbeider gebruik kan maken
van de omkadering en de opleiding die vereist zijn om de technieken en werkwijzes aan te leren die specifiek
zijn voor de uitoefening van het beroep.
Om een BIB af te sluiten, moet het bedrijf een voltijdse arbeidsovereenkomst van onbepaalde duur
ondertekenen met een arbeider:
- die niet langer leerplichtig is;
- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;
- die minder dan een jaar ervaring heeft als arbeider PC 124 in de bouwsector.
De arbeider wordt bovendien opgevolgd door een mentor (een geschoolde arbeider die aangeduid wordt
door de werkgever), die hem omkadert en opvolgt.
In het kader van de BIB kunnen bedrijven aanspraak maken op een premie van € 1.000 als ze voldoen aan de
volgende cumulatieve voorwaarden:
a. Het BIB-beding werd ondertekend.
b. De mentor kan een pedagogisch attest aanleveren.
c. Het opleidingsplan wordt opgesteld en nageleefd.
d. Het evaluatiegesprek heeft plaatsgevonden.
2
Met een opvolgingssysteem kan bijgehouden worden welke BouwIngroeiBaan al dan niet voldoet aan de
```

### pc124-risk-groups-project-2022-2023-interim-report p-54cf18bd56f48578d23a0006 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
voorwaarden om de premie te ontvangen. Wanneer er voldaan is aan de vier bovenstaande voorwaarden,
wordt er een betalingsorder opgesteld en ontvangt de werkgever de premie. Daarvoor worden de volgende
acties ondernomen:
a. Ondertekening van het BIB-beding
Op basis van lijsten die de studiedienst voorziet, versturen de regionale kantoren e-mails aan de bedrijven
die een jongere aangeworven hebben die minder dan een jaar ervaring in de sector heeft.
De geïnteresseerde bedrijven bezorgen het BIB-beding en de arbeidsovereenkomst van de jongere aan
Constructiv. De documenten worden geüpload in het opvolgingssysteem. De bedrijven die niet gereageerd
hebben op de eerste e-mail, ontvangen een herinneringsmail en worden opgebeld als ze geen gevolg geven
aan deze mail. De bedrijven die aangeven niet geïnteresseerd te zijn, worden niet meer gecontacteerd.
b. Pedagogisch attest
Als de mentor niet over een pedagogisch attest beschikt, moet hij de sectorale mentoropleiding volgen. Deze
opleiding wordt ook gegeven op provinciaal niveau en wordt geüpload in het opvolgingssysteem. Als een
bedrijf de opleiding niet wenst te volgen, wordt er een einde gesteld aan de BouwIngroeiBaan en kan het
bedrijf geen aanspraak maken op de premie.
c. Naleving van het opleidingsplan
De provinciale medewerkers gaan na of de jongere die aangeworven werd in het kader van een
BouwIngroeiBaan, de vereiste veiligheidsopleiding volgt. Ook dit getuigschrift (of de gelijkstelling) wordt
geüpload in het opvolgingssysteem.
d. Functioneringsgesprek
```

### pc124-risk-groups-cao-binding-2024-01-25 p-65c1d07edcbe73d640c3d66d (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Overeenkomstig artikel 1 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor de risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct. van de jaarlijkse loonmassa van de sector tijdens de geldigheidsduur van deze overeenkomst.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-8c7805e72dcf562ed0f384d3 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 3. Overeenkomstig artikel 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct. van de jaarlijkse loonmassa van de sector tijdens de geldigheidsduur van deze overeenkomst en zijn bestemd voor jongeren die nog geen 26 zijn en die een opleiding volgen, hetzij in een systeem van alternerend leren, hetzij in het kader van een individuele beroepsopleiding.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-510004ed0c6a21c0c2078ca1 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-716b5626e4992c22b9b423c7 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
- de gehandicapte die het recht op verhoogde kinderbijslag opent op basis van een lichamelijke of geestelijke ongeschiktheid van minstens 66 %;
- de personen die in het bezit zijn van een attest afgeleverd door de Algemene Directie Personen met een Handicap van de Federale Overheidsdienst Sociale Zekerheid voor het verstrekken van sociale en fiscale voordelen;
- de persoon met een invaliditeitsuitkering of een uitkering voor arbeidsongevallen of beroepsziekten in het kader van programma's tot werkhervatting;
5° de jongeren die nog geen 26 jaar oud zijn en opgeleid worden, hetzij in een stelsel van alternerend leren, hetzij in het kader van een individuele beroepsopleiding in een onderneming, bedoeld in artikel 27, 6°, van het [2 koninklijk besluit van 25 november 1991, hetzij een voltijdse onderwijsopleiding, met uitzondering van opleidingen die leiden tot de graad van bachelor of master]2 houdende de werkloosheidsreglementering, hetzij in het kader van een instapstage, bedoeld in artikel 36quater van hetzelfde koninklijk besluit van 25 november 1991.
Voor de toepassing van het vorig lid wordt verstaan onder "sector", het geheel van werkgevers die onder een zelfde paritair comité of autonoom paritair subcomité ressorteren.
----------
(1)<KB 2014-04-19/06, art. 1, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
(2)<KB 2014-04-19/06, art. 2, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-b214824d56bee09f12edd1bc (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2. Van de in artikel één bedoelde inspanning moet minstens de helft besteed worden aan initiatieven ten voordele van één of meerdere van de volgende groepen :
a) de in artikel 1, 5°, bedoelde jongeren;
b) de in artikel 1, 3° en 4°, bedoelde personen die nog geen 26 jaar oud zijn.
In zover het paritair comité voorafgaandelijk het akkoord van de Minister van Werk verkrijgt en in haar collectieve arbeidsovereenkomst betreffende de risicogroepen aantoont dat het gaat om een sector in moeilijkheden waar de aanwerving grotendeels is stilgevallen, tellen de initiatieven ten voordele van één of meer van de hieronder vermelde groepen mee voor het bepalen van de helft van de middelen bedoeld in het eerste lid :
a) de onder artikel 1, 2°, bedoelde werknemers;
b) de volledig werklozen van minstens 40 jaar oud.
De vraag om akkoord bedoeld in het voorgaande lid, wordt vergezeld van een omstandige motivering die aantoont dat het gaat om een sector in moeilijkheden waar de aanwerving grotendeels is stilgevallen. De Minister kan een advies vragen aan de adviescommissie bedoeld in artikel 18, § 1 van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-1a2f984b91859ddad67bdafb (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2bis.[1 § 1. De in artikel 2, eerste lid, bedoelde inspanningen worden geconcretiseerd door het sluiten van één of meerdere partnerschapsovereeenkomsten tussen de voor deze projecten, op het niveau van de sector, bevoegde instelling en de ondernemingen, de onderwijs- of vormingsinstellingen of de gewestelijke arbeidsbemiddelings- of opleidingdiensten.
§ 2. De in artikel 2, eerste lid, bedoelde inspanningen worden uitgevoerd door :
- het stageaanbod in de onderneming;
- de aanwerving in het kader van een arbeidsovereenkomst voor bepaalde of onbepaalde duur of voor een duidelijk omschreven werk zoals bedoeld in artikel 7 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
- het opleidingsaanbod in ondernemingen of in externe instellingen;
- de vorming van opleiders;
- de investering in het technologisch materiaal;
- het gezamenlijk gebruik van opleidingsmateriaal.]1
----------
(1)<Ingevoegd bij KB 2014-04-19/06, art. 3, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-d53eb93eaaca4b4d8f34df91 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 1.De werkgevers die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190, § 1, van de wet van 27 december 2006 houdende diverse bepalingen (I), moeten een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid, van dezelfde wet, voorbehouden aan één of meerdere van de volgende risicogroepen :
1° de werknemers van minstens 50 jaar oud die in de sector werken;
2° de werknemers van minstens 40 jaar oud die in de sector werken en bedreigd zijn met ontslag :
a) hetzij doordat hun arbeidsovereenkomst werd opgezegd en de opzeggingstermijn loopt;
b) hetzij doordat zij tewerkgesteld zijn in een onderneming die erkend is als onderneming in moeilijkheden of in herstructurering;
c) hetzij doordat zij tewerkgesteld zijn in een onderneming waar een collectief ontslag werd aangekondigd;
3° de niet-werkenden en de personen die sinds minder dan een jaar werken en niet-werkend waren op het ogenblik van hun indiensttreding. Onder niet-werkenden wordt verstaan :
a) de langdurig werkzoekenden, zijnde de personen in het bezit zijn van een werkkaart, bedoeld in artikel 13 van het koninklijk besluit van 19 december 2001 tot bevordering van de tewerkstelling van langdurig werkzoekenden;
b) de uitkeringsgerechtigde werklozen;
c) de werkzoekenden die laaggeschoold of erg-laaggeschoold zijn in de zin van artikel 24 van de wet van 24 december 1999 ter bevordering van de tewerkstelling;
d) de herintreders, zijnde de personen die zich na een onderbreking van minstens één jaar terug op de arbeidsmarkt begeven;
e) de personen die gerechtigd zijn op maatschappelijke integratie in toepassing van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie en personen die gerechtigd zijn op maatschappelijke hulp in toepassing van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn;
f) de werknemers die in het bezit zijn van een verminderingskaart herstructureringen in de zin van het koninklijk besluit van 9 maart 2006 betreffende het activerend beleid bij herstructureringen;
g) de werkzoekenden die niet de nationaliteit van een lidstaat van de Europese Unie bezitten, of van wie minstens één van de ouders deze nationaliteit niet bezit of niet bezat bij overlijden, of van wie minstens twee van de grootouders deze nationaliteit niet bezitten of niet bezaten bij overlijden;
[1 h) de werkzoekenden die nog geen 26 jaar oud zijn;]1
4° de personen met een verminderde arbeidsgeschiktheid, namelijk :
- de personen die voldoen aan de voorwaarden om ingeschreven te worden in een regionaal agentschap voor personen met een handicap;
- de personen met een definitieve arbeidsongeschiktheid van minstens 33 %;
- de personen die voldoen aan de medische voorwaarden om recht te hebben op een inkomensvervangende of een integratietegemoetkoming ingevolge de wet van 27 februari 1987 op de tegemoetkomingen aan personen met een handicap ;
- de personen die als doelgroepwerknemer tewerkgesteld zijn of waren bij een werkgever die valt onder het toepassingsgebied van het Paritair Comité voor de beschutte en de sociale werkplaatsen;
```

### diverse-provisions-act-2006-12-27-i p-16b4a3361fcc2a71681672f8 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 188. Deze afdeling is van toepassing op de werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders of aan de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
(De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, onttrekken aan de toepassing van de bepalingen van deze afdeling.) <W 2007-04-27/35, art. 44, 003; Inwerkingtreding : 01-04-2007>
```

### diverse-provisions-act-2006-12-27-i p-caa7f428c03d0b47c716371a (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 189.De in artikel 188 bedoelde werkgevers zijn een bijdrage van 0,10 % verschuldigd, berekend op grond van het volledige loon van de werknemers tewerkgesteld op grond van een overeenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, zoals bedoeld in artikel 23 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en de uitvoeringsbesluiten van deze wet.
De Koning kan de categorieën van werkgevers die Hij bepaalt geheel of gedeeltelijk aan het toepassingsgebied van deze afdeling onttrekken.
De in het eerste lid bedoelde inspanning is bestemd voor de personen die behoren tot de risicogroepen. Het begrip risicogroepen wordt bepaald bij de in artikel 190 bedoelde collectieve arbeidsovereenkomst.
[1 In afwijking van de tweede zin van het derde lid, bepaalt de Koning de risicogroepen voor dewelke de werkgevers, die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190, § 1, een inspanning van ten minste 0,05 % van de loonmassa zoals voorzien in het eerste lid moeten voorbehouden.]1 [2 De Koning kan daarbij voor een of meerdere van de risicogroepen die Hij bepaalt, de wijze van uitvoering van de in het eerste lid bedoelde inspanningen bepalen.]2
----------
(1)<W 2009-12-30/02, art. 3, 008; Inwerkingtreding : 01-01-2011>
(2)<W 2013-12-26/09, art. 13, 022; Inwerkingtreding : 01-01-2014>
```

### diverse-provisions-act-2006-12-27-i p-6631ec8f40c1d033e4fe3c75 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 190.§ 1. De in artikel 189 bedoelde inspanning wordt geconcretiseerd door middel van een nieuwe of voortgezette collectieve arbeidsovereenkomst, gesloten in een paritair orgaan of gesloten voor een onderneming of een groep van ondernemingen.
§ 2. De in § 1 bedoelde collectieve arbeidsovereenkomst moet gesloten worden overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
[Tweede lid opgeheven] <W 2008-07-24/35, art. 80, 006; Inwerkingtreding : 17-08-2008>
Zij moet neergelegd worden op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, uiterlijk op 1 oktober van het jaar waarop ze betrekking heeft of tegen een andere, door de Koning bepaalde datum.
§ 3. De partijen die de collectieve arbeidsovereenkomst hebben ondertekend, moeten jaarlijks een evaluatieverslag en een financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst neerleggen op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg tegen uiterlijk 1 juli van het jaar volgend op het jaar waarop de collectieve arbeidsovereenkomst betrekking heeft.
[1 Wanneer een koninklijk besluit in uitvoering van artikel 189, laatste lid, werd genomen, hebben de in het eerste lid bedoelde evaluatieverslag en financieel overzicht eveneens betrekking op de in dit besluit omschreven risicogroepen.]1
De Koning kan de nadere regelen en voorwaarden vastleggen waaraan het evaluatieverslag en het financieel overzicht moeten voldoen. Deze evaluatieverslagen worden overgezonden aan de Kamer van volksvertegenwoordigers.
[2 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, administratieve sancties instellen van 10 euro tot 3.000 euro. Deze administratieve sancties hebben de aard van een administratieve geldboete zoals bedoeld in artikel 101 van het Sociaal Strafwetboek van 6 juni 2010.
De administratieve sanctie is onderworpen aan dezelfde voorwaarden voor zover de regels bedoeld in het 1ste boek van het Sociaal Strafwetboek van 6 juni 2010 nageleefd worden :
1) ten laste van de instellingen die in de in § 1 bedoelde collectieve arbeidsovereenkomst zijn aangeduid en die belast zijn met de besteding en het gebruik van de gelden van de in § 1 bedoelde inspanning, wanneer het evaluatieverslag en het financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst niet werden neergelegd, wanneer deze, na het verstrijken van de in § 2 vermelde uiterste datum van neerlegging, niet werden neergelegd of wanneer deze onvolledig werden opgemaakt;
2) ten laste van ondernemingen wanneer het evaluatieverslag en het financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst niet werden neergelegd, wanneer deze, na het verstrijken van de in § 2 vermelde uiterste datum van neerlegging, niet werden neergelegd of wanneer deze onvolledig werden opgemaakt.
De ambtenaren die aangeduid werden door de Koning houden toezicht op de naleving van de verplichtingen van dit artikel.]2
----------
(1)<W 2009-12-30/02, art. 4, 008; Inwerkingtreding : 01-01-2011>
(2)<W 2011-07-04/03, art. 9, 015; Inwerkingtreding : 19-07-2011>
```

### diverse-provisions-act-2006-12-27-i p-a3d68839f36f579d443862a2 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 191.§ 1. De werkgevers die niet of slechts voor een gedeelte van hun werknemers onder het toepassingsgebied van een in artikel 190, § 1, bedoelde collectieve arbeidsovereenkomst vallen, zijn gehouden tot de betaling van de in artikel 189, eerste lid, bedoelde bijdrage van 0,10 % voor het gedeelte van de werknemers dat niet onder het toepassingsgebied valt van een dergelijke collectieve arbeidsovereenkomst, overeenkomstig de bepalingen van § 2.
§ 2. De instellingen belast met de inning en de invordering van de socialezekerheidsbijdragen zijn, ieder wat hen betreft, belast met de inning en de invordering van de in § 1 bedoelde bijdrage, alsook met de overdracht daarvan aan de RSZ-Globaal beheer, bedoeld in artikel 5, 2°, van voornoemde wet van 27 juni 1969.
Deze bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
[1 § 3. [2 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op risicogroepen en die worden ingediend door de paritaire comités of paritaire subcomités, worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1.
Deze projecten kunnen enkel worden ingediend door de paritaire comités en paritaire subcomités die een collectieve arbeidsovereenkomst hebben gesloten bedoeld in artikel 190, § 1 en die voor de twee voorgaande jaren voldaan hebben aan de verplichting bedoeld in artikel 190, § 3.
[3 De projecten bedoeld in het eerste lid zijn bestemd voor de risicogroepen die de Koning aanwijst onder deze bedoeld in artikel 189, vierde lid.]3
[5 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op de preventie van burn-out en op toekomstgerichte arbeidsorganisatie, voor zover die worden ingediend door de paritaire comités of paritaire subcomités of door ondernemingen, worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1.]5
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, de wijze, de termijn en de selectie van de ingediende projecten. [5 Voor de projecten gericht op de preventie van burn-out en op toekomstgerichte arbeidsorganisatie, verduidelijkt hij de opdrachten van de Nationale Arbeidsraad en van de experten die hem bijstaan in het kader van de indiening, de selectie en de evaluatie van de projecten.]5 Hij bepaalt tevens de wijze waarop de middelen worden toegewezen en de controle op het gebruik van deze middelen. Hij bepaalt jaarlijks het bedrag aan middelen die aan nieuwe projecten kunnen worden besteed. [5 Hij kan daarbij afzonderlijk een bedrag bepalen voor de projecten gericht op risicogroepen, de projecten gericht op de preventie van burn-out en de projecten gericht op de toekomstgerichte arbeidsorganisatie.]5]2
§ 4. [2 ...]2]1
----------
(1)<W 2009-12-30/02, art. 5, 008; Inwerkingtreding : 01-01-2010>
(2)<W 2012-12-27/13, art. 13, 019; Inwerkingtreding : 01-01-2013>
(3)<W 2013-12-26/09, art. 14, 022; Inwerkingtreding : 01-11-2013>
(4)<W 2018-03-26/01, art. 13, 031; Inwerkingtreding : 01-01-2018>
(5)<W 2018-12-14/02, art. 7, 033; Inwerkingtreding : 01-07-2018>
Afdeling 2. - Actieve begeleiding en opvolging van werklozen.
```

### diverse-provisions-act-2006-12-27-i p-4a474c81f35e3a57cc450f0d (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 192. § 1. De werkgevers op wie de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid van de arbeiders of de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij toepasselijk zijn, zijn een bijdrage van 0,05 % verschuldigd, berekend op grond van het volledige loon van de werknemers, tewerkgesteld op grond van een overeenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, zoals bedoeld in artikel 23 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
(De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, onttrekken aan de toepassing van de bepalingen van deze afdeling.) <W 2007-04-27/35, art. 45, 003; Inwerkingtreding : 01-04-2007>
§ 2. De instellingen belast met de inning en de invordering van de socialezekerheidsbijdragen zijn, ieder wat hen betreft, belast met de inning en de invordering van de in § 1 bedoelde bijdrage, alsook met de overdracht daarvan aan de RSZ-Globaal beheer, bedoeld in artikel 5, 2°, van voornoemde wet van 27 juni 1969.
Deze bijdrage wordt gelijkgesteld met een sociale zekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de bevoegde rechter in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-5e96fa22b6ab8798c2662104 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Tekst
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-8ce2cba87c5ff006130c095f (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 1. Onder de voorwaarden bepaald in artikel 191, § 3, van de wet van 27 december 2006 houdende diverse bepalingen (1), en in dit besluit, kunnen paritaire comités en subcomités nieuwe projecten uitwerken ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, vierde lid, van de wet van 27 december 2006 houdende diverse bepalingen (1) en hiervoor bijkomende financiële middelen vragen.
Hoofdstuk 1. [1 - Projecten voor risicogroepen]1
----------
(1)<Ingevoegd bij KB 2018-07-30/31, art. 1, 004; Inwerkingtreding : 01-11-2013>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-68804330f526c7afae3fcf4d (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2.Wanneer een paritair comité of subcomité een aanvraag indient voor bijkomende financiële middelen ten voordele van de in artikel 1 bedoelde projecten, gelden de volgende voorwaarden en nadere regels :
1° in dit paritair comité of subcomité moet een collectieve arbeidsovereenkomst gesloten zijn in uitvoering van artikel 190, § 1, van voornoemde wet van 27 december 2006, met inachtneming van de bepalingen van artikel 190, § 2, van dezelfde wet van 27 december 2006; deze collectieve arbeidsovereenkomst moet geldig zijn gedurende de termijn bedoeld in artikel 195 [5 ...]5 van dezelfde wet van 27 december 2006. [1 In deze collectieve arbeidsovereenkomst moet een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid van dezelfde wet van 27 december 2006 voorbehouden worden aan personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het vermelde koninklijk besluit van 19 februari 2013]1;
2° het in artikel 190, § 3, van voornoemde wet van 27 december 2006 bedoeld evaluatieverslag en financieel overzicht moeten beide neergelegd zijn overeenkomstig de bepalingen van artikel 190, § 3, eerste tot derde lid, van dezelfde wet van 27 december 2006;
3° voor elk project sluit de instelling die op het niveau van de sector verantwoordelijk is voor deze projecten een of meer partnerschapsakkoorden met ondernemingen, onderwijs- of opleidingsinstellingen, en al dan niet met gewestelijke bemiddelings- of opleidingsdiensten met het oog op de concretisering van de inspanningen ten voordele van de jongeren die tot de risicogroepen behoren;
[2 3°/1. Het project bedoeld in 3° moet rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen. Voor toepassing van deze bepaling wordt onder ingroeibanen verstaan de combinatie op de werkplek van een praktijkopleiding met een werkervaring. Dit kan de vorm aannemen van een arbeidsovereenkomst, een startbaanovereenkomst, een individuele beroepsopleiding in de onderneming, een instapstage of elke andere vorm van combinatie op de werkplek van een praktijkopleiding en werkervaring geregeld door een normatief kader op het federale, gewestelijke of gemeenschapsniveau;]2
4° de aanvraag omvat een gedetailleerde beschrijving van de doelstellingen van de projecten, de doelgroepen, de acties en activiteiten die concreet zullen uitgevoerd worden, de voorziene begin- en einddatum van deze acties en activiteiten, de gegevens van de instelling die op het niveau van de sector verantwoordelijk is voor de projecten en van de verantwoordelijke van die instelling, de partnerschapsakkoorden die deze instelling heeft gesloten overeenkomstig de bepaling onder 3°, de eventuele andere samenwerkingen met nog andere instellingen of instanties, een gedetailleerde, opgesplitste opgave van de budgetten die voor elke actie of activiteit voorzien worden, alsook het totaal bedrag van de gevraagde bijkomende financiële middelen;
Wat de in het vorig lid bedoelde partnerschapsakkoorden betreft, volstaat het, in afwijking van het vorig lid, dat de in 2013 ingediende aanvragen de intentie bevatten om dergelijke partnerschapsakkoorden te sluiten en dat zij bij het verslag gevoegd worden, bedoeld in artikel 5, 4°, eerste streepje;
5° de aanvraag vermeldt duidelijk het nummer van de bankrekening waarop de gevraagde bijkomende financiële middelen overgeschreven moeten worden, alsook de volledige identificatiegegevens van de titularis van die rekening;
6° [3 de aanvraag wordt goedgekeurd]3 door het betrokken paritaire comité of subcomité en ingediend door de voorzitter ervan bij [4 de voorzitter van het Directiecomité van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg of zijn gemachtigde]4;
7° de aanvraag moet bij de onder 6° bedoelde ambtenaar toekomen, uiterlijk op 1 oktober of op de datum bepaald door de Koning, bedoeld in artikel 190, § 2, tweede lid van voornoemde wet van 27 december 2006, van het eerste jaar van de termijn bedoeld in artikel 195 [5 ...]5 van voornoemde wet van 27 december 2006;
[5 ...]5
8° [3 In afwijking van 6° kunnen verschillende paritaire comités en subcomités gezamenlijk een aanvraag indienen. Deze aanvraag wordt ingediend bij [4 de onder 6° bedoelde ambtenaar]4 door de voorzitter van één van de betrokken paritaire comités of subcomités.
De aanvraag bevat een duidelijke oplijsting van de betrokken paritaire comités of subcomités en moet door elk van deze worden goedgekeurd.
De voorwaarden uit artikel 2 zijn van toepassing op alle paritaire comités of subcomités die samen de aanvraag hebben ingediend.]3.
[3 9° Ingeval zowel een paritair comité als één of meerdere onderliggende paritaire subcomités een afzonderlijke aanvraag bezorgen of ingeval meerdere paritaire subcomités van eenzelfde paritair subcomité een afzonderlijke aanvraag bezorgen, wordt er bij de beoordeling van de ontvankelijkheid van de aanvraag enkel rekening gehouden met de afzonderlijke aanvraag van het desbetreffend paritair comité of subcomité.]3
----------
(1)<KB 2015-08-23/11, art. 1, 003; Inwerkingtreding : 31-08-2015>
(2)<KB 2015-08-23/11, art. 2, 003; Inwerkingtreding : 31-08-2015>
(3)<KB 2019-02-05/10, art. 1, 005; Inwerkingtreding : 01-10-2019>
(4)<KB 2019-11-03/03, art. 5, 006; Inwerkingtreding : 01-10-2019>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-498ad707767bf5c378b9f4f3 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
(5)<KB 2021-02-12/12, art. 1, 008; Inwerkingtreding : 26-02-2021>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-b5ee6f54185391632d41e809 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Tekst
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/202832] [2024/202832]
12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à l’organisation
betreffende de organisatie van opleidings- en tewerkstellingsstel- des régimes de formation et d’emploi (1)
sels (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0fc40ce24092c291da26dd52 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv § 4. Le bureau exécutif de la plateforme régionale de Constructiv
Building on People (BOP) is paritair samengesteld uit vertegenwoor- Building on People (BOP), composé, de manière paritaire, de représen-
digers van de patronale en syndicale organisaties van de bouwsector. tants des organisations patronales et syndicales du secteur de la
Het spant zich over het algemeen in om : construction s’efforce de manière générale :
- bouwopleidingen te bevorderen; - de promouvoir la formation dans les métiers de la construction;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector - de stimuler l’orientation professionnelle, notamment des jeunes,
te stimuleren; vers les emplois dans le secteur de la construction;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren - d’analyser les particularités du marché local du travail et d’en tirer
en er de lessen uit te trekken voor de volbrenging van de algemene les enseignements pour l’accomplissement de l’action générale de
promotieactie. promotion.
TITEL VI. — Slotbepalingen TITRE VI. — Dispositions finales
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (cited by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (context by lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a)

```text
§ 2. Artikel 1 en de bepalingen van hoofdstuk I van titel III van deze § 2. L’article 1er et les dispositions du chapitre Ier du titre III de cette
overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en
werking op 1 januari 2023. Dit onderdeel van deze overeenkomst kan vigueur le 1er janvier 2023. Cette partie de la convention peut être
worden opgezegd door één der partijen met een opzegtermijn van dénoncée par chacune des parties moyennant un préavis de six mois,
zes maanden betekend bij een ter post aangetekende brief gericht aan notifié par lettre recommandée à la poste adressée au président de la
de voorzitter van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 12 aoù̂t 2024.
12 augustus 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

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

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (context by lk-fc89900f-73c2-4a9a-aa86-b35699005c90)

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


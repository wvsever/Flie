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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 }
]
```

## lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55

- inputSha256: `e855669622325bb6f5a5562174d5e0732fea477bc42ceffd7d3243fddfb237e8`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-efea9edaa553b4aeee1ad8b9 (context), flemish-permit-decree-2014/p-260c36db8dde7ea98da82e37 (cited), flemish-permit-decree-2014/p-ce8346120a56edda0c347f40 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55","kind":"financial","title":"Environmental Permit Decree art. 77, § 6 (version from 20 August 2026): if a charge under art. 75 is not carried out within the set period, the competent authority can serve the debtor of the charge, by secured mail, a decision to apply administrative coercion at the debtor's cost with a period to carry out the charge after all; failing timely execution the authority can carry out the charge itself, and the debtor must reimburse all execution costs on presentation of a statement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-260c36db8dde7ea98da82e37","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 6. Als een last als vermeld in artikel 75 niet is uitgevoerd binnen de daartoe gestelde termijn, kan de bevoegde overheid aan de schuldenaar van de last een beslissing tot toepassing van bestuursdwang betekenen, per beveiligde zending."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-260c36db8dde7ea98da82e37","versionId":"1548806","versionStart":"2026-08-20","quote":"De beslissing vermeldt dat de toepassing van bestuursdwang op kosten van de schuldenaar plaatsvindt. In de beslissing wordt een termijn gesteld waarbinnen de schuldenaar de tenuitvoerlegging kan voorkomen door de last alsnog uit te voeren."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-260c36db8dde7ea98da82e37","versionId":"1548806","versionStart":"2026-08-20","quote":"Als niet tot tijdige uitvoering wordt overgegaan, kan de bevoegde overheid ambtshalve in de uitvoering van de lasten voorzien. De schuldenaar is verplicht alle uitvoeringskosten te vergoeden, op voorlegging van een staat, opgesteld door de bevoegde overheid."}],"actor":{"text":"Debtor of a charge (last) imposed in an environmental permit under art. 75, normally the permit holder.","evidenceIds":["e1"]},"action":{"text":"Must carry out the charge within the period set, failing which the authority may carry it out at the debtor's cost and the debtor reimburses all execution costs.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The charge was not carried out within the period set for it.","evidenceIds":["e1"]}],"timing":[{"text":"The coercion decision sets a period within which the debtor can still carry out the charge and avoid enforcement.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 77 is shown in its version from 20 August 2026 (Codex version 1548806, no end date given). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The financial guarantee of art. 77, §§ 1, 4 and 5 is in a companion proposition; the relation between the guarantee and coercion costs was not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4

- inputSha256: `053d6a7539136851901eeb7dd61c7a1d4d20f5d31a99cdb612654aff12109331`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-46771a9dc3f2b05ce4723aa3 (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (cited), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","kind":"exception","title":"Environmental Permit Decree art. 17, §§ 2 to 4 (version from 1 September 2019): the simplified permit procedure applies to a limited change of a permitted project, to a project comprising only temporary installations or activities (DABM art. 5.1.1, 11°), to the operation of a classified installation or activity that became permit-bound through a change of the classification list (unless an EIA, safety report or appropriate assessment becomes necessary) and to project types the Flemish Government designates; it does not apply where the application must include an EIA, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-ce3621ff4b2c0a36eec7c686","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:\n1° een beperkte verandering van een vergund project;\n2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;"},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-ce3621ff4b2c0a36eec7c686","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"4° de types van projecten die door de Vlaamse Regering worden aangewezen."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling"},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-ce3621ff4b2c0a36eec7c686","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;"}],"actor":{"text":"Applicant for an environmental permit and the competent authority choosing the procedure.","evidenceIds":["e1"]},"action":{"text":"The simplified procedure, rather than the ordinary one, applies to the listed project types.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Project types: a limited change of a permitted project, a project with only temporary installations or activities, the operation of a classified installation or activity that became permit-bound through a change of the classification list (unless that change makes an EIA, an environmental safety report or an appropriate assessment necessary), and types designated by the Flemish Government.","evidenceIds":["e1","e2","e5"]}],"exceptions":[{"text":"Not when the application must include an EIA, a safety report or an appropriate assessment.","evidenceIds":["e3"]},{"text":"Not when a municipal council decision on building, changing, moving or abolishing a municipal road is required.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 17 is shown in its version from 1 September 2019 (Codex version 1382418). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 17 (Codex version 1513336) with start date 3000-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here.","The project types the Flemish Government designated (Environmental Permit Government Decree, art. 11 ff.) and the decision periods of the simplified procedure were not researched here; the designated types are described in lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6 (Government Decree art. 11) and lk-409a84c2-8771-48a0-abe4-1012f1839c5d (art. 13). Related: lk-52700450-92a7-4988-a02d-52a21845f344 (temporary installations: at most one year when linked to a construction site).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87

- inputSha256: `cf6e0d3751137106da16019e122ca59e8504a1eae5f6ec84af2e2a0cec2ed738`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-214c512c385875e4b989eda8 (context), flemish-permit-decree-2014/p-34aeffd299f9353fc5ecbe89 (cited), flemish-permit-decree-2014/p-24f52107684bb9ab799f873c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87","kind":"obligation","title":"Environmental Permit Decree art. 7, § 2 (version from 29 June 2019): where a project contains inseparable elements subject to several permit or notification duties and at least one element is permit-bound, the application must cover all of them on pain of inadmissibility; this duty of joint filing does not apply to applying for or notifying urban-development acts and classified installations or activities needed only during the execution phase of the project, although joint filing is sought for execution aspects an EIA addresses","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-34aeffd299f9353fc5ecbe89","versionId":"1376578","versionStart":"2019-06-29","versionEnd":"2999-12-31","quote":"§ 2. Als het project elementen bevat die onderworpen zijn aan meerdere vergunnings- of meldingsplichten, bij of krachtens de decreten, vermeld in artikel 5, en die aspecten onlosmakelijk met elkaar verbonden zijn, omvat de vergunningsaanvraag de betrokken aspecten op straffe van onontvankelijkheid als minstens één element van de aanvraag vergunningsplichtig is."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-34aeffd299f9353fc5ecbe89","versionId":"1376578","versionStart":"2019-06-29","versionEnd":"2999-12-31","quote":"De verplichting tot gezamenlijke indiening, vermeld in het eerste lid, geldt niet voor het aanvragen of melden van stedenbouwkundige handelingen en exploitatie van ingedeelde inrichtingen of activiteiten die alleen nodig zijn tijdens de uitvoeringsfase van het project."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-34aeffd299f9353fc5ecbe89","versionId":"1376578","versionStart":"2019-06-29","versionEnd":"2999-12-31","quote":"Als voor het project een milieueffectrapport moet worden opgesteld en het milieueffectrapport relevante uitspraken doet over de uitvoeringswijze, wordt gestreefd naar een gezamenlijke indiening voor wat betreft de aspecten die in het milieueffectrapport worden behandeld."}],"actor":{"text":"Applicant for an environmental permit for a project with inseparable elements subject to several permit or notification duties.","evidenceIds":["e1"]},"action":{"text":"Includes all inseparable permit- and notification-bound aspects in one application, on pain of inadmissibility, if at least one element needs a permit.","evidenceIds":["e1"]},"exceptions":[{"text":"Urban-development acts and classified installations or activities needed only during the execution phase (for example site installations) may be applied for or notified separately.","evidenceIds":["e2"]},{"text":"Where an EIA is required and addresses the execution method, joint filing of those aspects is sought.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 7 is shown in its version from 29 June 2019 (Codex version 1376578). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 7 (Codex version 1513292) with start date 3000-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here. That future § 2 (p-86f3cfd3f9de8558b9c546bd) narrows the decree references and adds that a screening of environmental effects also covers the execution phase.","Art. 7, § 1 (the permit counts as acknowledgement for the notifiable part of a project) was read as context. Whether a given site installation (crusher, dewatering, fuel storage) is classified was not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1

- inputSha256: `f716c7c4fe9ce8f5c6fe5e9a7593096a2222ff20200b967fc10889428c66cdfc`
- dependencyDigests: `{}`
- passages: flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), flemish-klip-decree-2008/p-df4fb3cbcb3c414b4815379d (cited), flemish-klip-decree-2008/p-7bd7a9c73cc494c4dabd3fe9 (context), flemish-klip-decree-2008/p-e91a40d2cfe55facf4eb1bd2 (context), flemish-klip-decree-2008/p-67167318975c537715c87ecf (cited), flemish-klip-decree-2008/p-f8e8c4ca01300236346f0c77 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1","kind":"prohibition","title":"KLIP decree art. 17 (version from 8 September 2026): punishable with a level 1 penalty of the Criminal Code, with a maximum fine of EUR 800,000, are among others a person who must submit a plan request and does not submit it or not on time (3°), a person who must submit a plan request and starts before receiving the plans contrary to art. 11 § 2 (3°/1), and any person who knowingly supplies wrong information, uses KLIP information for purposes other than the decree's, or otherwise misuses KLIP (4°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"De volgende personen worden gestraft met een straf van niveau 1 van het Strafwetboek :"},{"id":"e2","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"3° elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen en die die planaanvraag niet indient of niet tijdig heeft ingediend;"},{"id":"e3","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"3°/1 elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen en die de verplichting uit artikel 11, § 2 miskent;"},{"id":"e4","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"4° elke persoon die ter uitvoering van dit decreet opzettelijk foutieve informatie verstrekt, de verkregen informatie gebruikt voor andere doeleinden dan bepaald in dit decreet of op gelijk welke andere wijze oneigenlijk gebruik maakt van het KLIP;"},{"id":"e5","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 800.000 euro voor de misdrij-ven, vermeld in het eerste lid."},{"id":"e6","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"1° elke KLB die zich niet of niet-tijdig registreert in het KLIP of die zijn KLB-zone niet invoert en activeert in het KLIP, zoals bepaald in artikel 6, § 1;"},{"id":"e7","sourceId":"flemish-klip-decree-2008","passageId":"p-67167318975c537715c87ecf","versionId":"1232276","versionStart":"2016-01-01","quote":"Alle informatie die een planaanvrager, ODB, een KLB of het agentschap via het KLIP ter beschikking krijgt, mag enkel gebruikt worden voor de uitvoering van de verplichtingen in het kader van dit decreet."}],"actor":{"text":"Persons who must submit a plan request (3°, 3°/1), any person acting under the decree (4°), and cable and pipe managers for their own duties (1°, 2°, 5°).","evidenceIds":["e2","e3","e4","e6"]},"action":{"text":"The listed conduct is punished with a level 1 penalty of the Criminal Code.","evidenceIds":["e1"]},"conditions":[{"text":"For plan requesters: not submitting a required plan request or submitting it late (3°), or starting ground works before receiving the plans contrary to art. 11 § 2 (3°/1).","evidenceIds":["e2","e3"]},{"text":"For any person: knowingly supplying wrong information, using information obtained for other purposes than the decree's, or otherwise misusing KLIP (4°); information received through KLIP may only be used to perform the decree's obligations (art. 13, context).","evidenceIds":["e4","e7"]}],"timing":[{"text":"Text version in force from 8 September 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum fine EUR 800,000 for the offences of the first paragraph, in derogation from arts. 36 and 38 of the Criminal Code.","evidenceIds":["e5"]}],"limitations":["KLIP decree of 14 March 2008 (decreet houdende de ontsluiting en de uitwisseling van informatie over ondergrondse kabels en leidingen), Codex Vlaanderen consolidation archived with SHA-256 c66b5af4…; art. 17 is quoted in its version from 8 September 2026 (version ID 1544676). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 13 (version from 1 January 2016) is cited as context only.","Related, not a duplicate: lk-43ddd6ca-3b30-4cbd-b95e-53ce4e87bcb6 records the amendment itself from the decree of 5 June 2026 (second implementing decree of the Kaderdecreet Vlaamse Handhaving); this proposition quotes the consolidated KLIP decree text.","What a 'level 1 penalty' of the new Criminal Code comprises, and how arts. 36 and 38 apply, was not read. Art. 17/1 (version from 8 September 2026, not assigned here) applies the Kaderdecreet Vlaamse Handhaving to the enforcement of the decree; administrative sanctions under that framework were not researched.","Flie must not tell a company that it has or has not committed an offence; at most it can show which site records (plan-request date, plans received) the company has entered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5dc39719-ed92-4826-8c79-07ef5a2af5be

- inputSha256: `5f42ff4a7b8abfdd2dd140d8136757a14824ba043ad57fee6faad5595631682d`
- dependencyDigests: `{}`
- passages: flemish-gipod-klip-amendment-decree-2026-01-30/p-8d5658dbca37d468bb57da7a (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-b81d32dcfc1e1ced4e7cf3f8 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-b14677bf6c033592689fcdd9 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-5e1295051e5331fdf89b09b5 (context), flemish-klip-decree-2008/p-360d849d67e2c853a928d4f2 (context), flemish-klip-decree-2008/p-a6bff9ea39f2525e70793d32 (cited), flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), klip-fee-decree-2017/p-6f93ff5e6ddb81cc62229803 (context), klip-fee-decree-2017/p-ebd31c70529b645641435535 (cited), klip-fee-decree-2017/p-ce4a3105d9fc7ac8b04ed4a3 (cited), klip-fee-decree-2017/p-bc299b641db6edae23fe7011 (context), klip-fee-decree-2017/p-cdd2f38406cc4d384dc499ba (context), klip-fee-decree-2017/p-7ba42d4895f00703105b50d7 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-971a6d55b1076d174c45ac60 (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-fc37b7b2fbb6a624608a8adb (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-ecfe14413a6262a88d89394c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5dc39719-ed92-4826-8c79-07ef5a2af5be","kind":"financial","title":"Flemish government decree of 30 January 2026, art. 2, inserting art. 3/1 into the KLIP fee decree of 8 September 2017: the KLIP plan-request fees of KLIP decree art. 5, § 1 and arts. 1-3 of the fee decree are indexed annually from 1 February 2026 as fee x new index / base index (consumer price index of November 2017 as base, the index of the second month before the indexed fee takes effect as new index), rounded up to the next ten cents, and no indexed amounts are collected for the period before 1 February 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule:"},{"id":"e2","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;"},{"id":"e3","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de ge"},{"id":"e4","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks ge"},{"id":"e5","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Het bedrag na de indexering wordt afgerond naar de hogere tien cent."},{"id":"e6","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden ge"},{"id":"e7","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b14677bf6c033592689fcdd9","quote":"Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026."},{"id":"e8","sourceId":"flemish-klip-decree-2008","passageId":"p-a6bff9ea39f2525e70793d32","versionId":"1461192","versionStart":"2024-01-01","quote":"Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap."},{"id":"e9","sourceId":"klip-fee-decree-2017","passageId":"p-ebd31c70529b645641435535","versionId":"1323828","versionStart":"2018-01-01","quote":"De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m²."},{"id":"e10","sourceId":"klip-fee-decree-2017","passageId":"p-ce4a3105d9fc7ac8b04ed4a3","versionId":"1323829","versionStart":"2018-01-01","quote":"Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is."},{"id":"e11","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer"},{"id":"e12","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd."},{"id":"e13","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-fc37b7b2fbb6a624608a8adb","quote":"Inwerkingtreding : 15 februari 2026"}],"actor":{"text":"The plan requester who files a KLIP plan request (such as a contractor), owing the fee to the agency.","evidenceIds":["e8","e10"]},"action":{"text":"Pay plan-request fees at the annually indexed amount.","evidenceIds":["e1","e11","e4","e12"]},"conditions":[{"text":"Base index November 2017; new index of the second month before the month the indexed fee applies.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Indexed annually from 1 February 2026; art. 2 in force 1 February 2026; no indexed amounts for earlier periods.","evidenceIds":["e4","e6","e7","e13"]}],"quantities":[{"text":"Rounded up to the next ten cents.","evidenceIds":["e5"]},{"text":"Amounts indexed (not themselves part of the amending decree): EUR 10 per plan request under KLIP decree art. 5, § 1 (version from 1 January 2024), EUR 5 where the plan-request zone is at most 200 m² (fee decree art. 1) and an extra EUR 5 for plan data in vector format requested by a professional plan requester (fee decree art. 2), all before indexation.","evidenceIds":["e8","e9","e10"]}],"limitations":["Archived Justel text of the Flemish government decree of 30 January 2026 (SHA-256 5552fed5…), published 5 February 2026; several quotes from it are cut before garbled characters ('geïndexeerd'). The archived Codex consolidation of the 2017 fee decree (klip-fee-decree-2017) holds the same art. 3/1 from 1 February 2026 without the garbling and the amounts of arts. 1 to 3; the Codex KLIP decree holds art. 5, § 1. No indexed amount is computed here, because no consumer price index is archived.","The decree was published on 5 February 2026 and the Justel header gives 15 February 2026 as its general entry into force, while its art. 3 puts art. 2 into force on 1 February 2026; the text of art. 3 is followed here. Whether a fee for a request made between 1 and 14 February 2026 could be indexed is not settled by the saved texts.","Flie could show a KLIP request cost estimate only as the company's own value, not as the official fee.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-89effb03-01e7-44c5-9167-cf3384414aba

- inputSha256: `d02ba4288e4dcc8060ce8b36459a1124b54c3a3a271e07294dfd4d5624f8e16e`
- dependencyDigests: `{}`
- passages: flemish-klip-decree-2008/p-91f58ef46d9d39fa5e9f7f4e (context), flemish-klip-decree-2008/p-e91a40d2cfe55facf4eb1bd2 (cited), flemish-klip-decree-2008/p-67167318975c537715c87ecf (context), flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), flemish-klip-decree-2008/p-df4fb3cbcb3c414b4815379d (cited), flemish-klip-decree-2008/p-7bd7a9c73cc494c4dabd3fe9 (context), flemish-klip-decree-2008/p-4cc263be7c9ddcb2913f73a1 (context), flemish-klip-decree-2008/p-c035b2eb31f8c8316c204b5f (cited), flemish-klip-decree-2008/p-9ddaa445cab5e1340daf998f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-89effb03-01e7-44c5-9167-cf3384414aba","kind":"prohibition","title":"KLIP decree art. 11 § 2 (version from 1 January 2016): a person who must submit a plan request may only start the ground works concerned after receiving, in answer to the request, the cable and pipe information of art. 11 § 1; disregarding this is a separate offence under art. 17, 3°/1 (version from 8 September 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-klip-decree-2008","passageId":"p-e91a40d2cfe55facf4eb1bd2","versionId":"1232275","versionStart":"2016-01-01","quote":"§ 2. Elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen, mag slechts een aanvang nemen met de uitvoering van de desbetreffende grondwerken nadat hij in antwoord op zijn planaanvraag de in paragraaf 1 bedoelde informatie ontvangen heeft."},{"id":"e2","sourceId":"flemish-klip-decree-2008","passageId":"p-df4fb3cbcb3c414b4815379d","versionId":"1544676","versionStart":"2026-09-08","quote":"3°/1 elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen en die de verplichting uit artikel 11, § 2 miskent;"},{"id":"e3","sourceId":"flemish-klip-decree-2008","passageId":"p-c035b2eb31f8c8316c204b5f","versionId":"1232272","versionStart":"2016-01-01","quote":"Elke persoon die op het grondgebied van het Vlaamse Gewest grondwerken zal uitvoeren, is verplicht om ten vroegste veertig werkdagen op voorhand via het KLIP een planaanvraag in te dienen."}],"actor":{"text":"Every person who must submit a plan request under the decree, i.e. who will carry out ground works in the Flemish Region and is not exempt under art. 8.","evidenceIds":["e1","e3"]},"action":{"text":"Not start the ground works concerned before having received the information of art. 11 § 1 in answer to the plan request.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where a plan request is required (art. 8 and its exceptions).","evidenceIds":["e1","e3"]},{"text":"Disregarding this duty is an offence of its own under art. 17, 3°/1.","evidenceIds":["e2"]}],"timing":[{"text":"The works may start only after receipt of the information; no other waiting period is stated.","evidenceIds":["e1"]}],"limitations":["KLIP decree of 14 March 2008 (decreet houdende de ontsluiting en de uitwisseling van informatie over ondergrondse kabels en leidingen), Codex Vlaanderen consolidation archived with SHA-256 c66b5af4…; art. 11 § 2 is quoted in its version from 1 January 2016 (version ID 1232275). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 17 is quoted in its version from 8 September 2026 (version ID 1544676).","The regulatory register (REG-21d350fa, note of 6 December 2026) records that starting before the plans arrive was already an offence before 8 September 2026; only the penalty changed on that date (see lk-43ddd6ca-3b30-4cbd-b95e-53ce4e87bcb6, which quotes the amending decree). That history was not re-verified here.","The text does not define how long received plans remain valid or whether plans must be kept on site; it sets neither. Sector rules (for example for gas transport pipelines) may add duties, such as keeping plans on site, which are outside this proposition.","Flie can show whether the company has recorded receipt of the plans for a site's ground works; it must not infer receipt, block a worker on it, or claim compliance because a date was entered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a61e4260-4afb-43fd-b8e6-35510bd54f18

- inputSha256: `39022003f8e8a4cc312faa383dda766d3015aaed3ab6a0cc4810fe958ba31e50`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-e52c68a7b91f97f64d01565f (context), flemish-housing-code-government-decree-2021/p-ec0cc7802fffc98fb83c272f (cited), flemish-housing-code-government-decree-2021/p-94b484428ac50f0feb0b0c50 (cited), flemish-housing-code-government-decree-2021/p-e6fadf0725efdad1b7aecd89 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a61e4260-4afb-43fd-b8e6-35510bd54f18","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021, arts. 5.84 and 5.87 (subsidy for caravan sites, woonwagenterreinen, version from 1 January 2021): the subsidy depends on compliance with the minister's norms for minimum individual and collective utilities, road, sewer and environment works, service buildings, pitches and management, and for utilities, service buildings and road, sewer and environment works is at most €55,000 per pitch, linked to the ABEX index and adjusted each January from the ABEX index of 1 January 2016","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-ec0cc7802fffc98fb83c272f","versionId":"1412670","versionStart":"2021-01-01","quote":"De toekenning van de subsidie is afhankelijk van de naleving van de normen die de minister vaststelt voor een minimale uitrusting met individuele en collectieve nutsvoorzieningen, voor de wegen-, riolerings- en omgevingswerken, voor de individuele en collectieve dienstgebouwen, voor de standplaatsen en voor het beheer."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-94b484428ac50f0feb0b0c50","versionId":"1412673","versionStart":"2021-01-01","quote":"De subsidie voor de individuele of collectieve nutsvoorzieningen, de individuele of collectieve dienstgebouwen en de wegen-, riolerings- en omgevingswerken bedraagt ten hoogste 55.000 euro per standplaats. Dat bedrag wordt gekoppeld aan de ABEX-index en jaarlijks aangepast in de maand januari met als basis de ABEX-index van 1 januari 2016."}],"actor":{"text":"The initiator of a caravan site receiving the Flemish subsidy (typically a public body); contractors carry out the subsidised utilities, buildings and road, sewer and environment works.","evidenceIds":["e1","e2"]},"action":{"text":"The subsidy is granted only if the ministerial norms are met and is capped per pitch.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Compliance with the minister's norms for utilities, road, sewer and environment works, service buildings, pitches and management.","evidenceIds":["e1"]}],"timing":[{"text":"The cap is adjusted each January to the ABEX index, base 1 January 2016.","evidenceIds":["e2"]}],"quantities":[{"text":"At most €55,000 per pitch (ABEX-indexed).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); arts. 5.84 and 5.87 are shown in versions from 1 January 2021 with no end date. Whether they apply unchanged on 9 December 2026 was not verified; the indexed amount for 2026 is not in the text.","The ministerial norms are not in the saved sources and were not read. Who may be an initiator (art. 5.81, 1°, which refers to art. 5.55 of the Flemish Housing Code 2021) and the application procedure were not checked; the subsidy concerns the site's initiator, not the contractor directly.","Context read but not quoted: in the versions from 10 October 2026, art. 5.82 grants the subsidy to initiators that renovate caravan sites, art. 5.85 sets it at most at 90% of the renovation cost, art. 5.86, § 2 lists the eligible costs of a renovation and applies the maximum of art. 5.87, and art. 5.83, § 3, 6° requires pro rata repayment if the art. 5.84 norms are not met. Since that date the per-pitch cap is therefore read within a renovation subsidy; earlier versions of those articles are not in the copy.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-c614948d-42b8-4803-b319-b4a13aa78f78

- inputSha256: `f8b4a72254c1c23c2efd742c16004385627bc1ecab5cb7b5cec551d498f1fbc8`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context), flemish-vlarel-2010/p-b45c4a293b17f42b460d83d3 (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (cited), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","kind":"obligation","title":"VLAREL arts. 39/1 and 58/1, § 2 (wording from 1 January 2026 and 1 July 2024): a recognised airco-energy expert shows his equipment on request, carries out the inspection of VLAREM II art. 5.16.3.3, § 3, 4°, correctly, gives the operator of the building after each inspection a report with the result, recommendations for cost-effective improvement of the system's energy performance and, where relevant, an evaluation of earlier recommendations, keeps inspection data and reports for at least three years, keeps a list of the previous calendar year's inspections and follows a refresher every five years; inspection reports may be sampled by a designated inspection body","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f)."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e9"]},"action":{"text":"Show equipment on request; carry out and interpret the inspection correctly; after each inspection give the building operator a report with the result and recommendations; keep inspection data and reports; keep a yearly list of inspections; follow the five-yearly refresher.","evidenceIds":["e1","e8","e2","e5","e6"]},"conditions":[{"text":"The report contains the inspection result, recommendations for cost-effective improvement of the energy performance and, where applicable, an evaluation of the previous recommendations.","evidenceIds":["e3"]},{"text":"Under art. 58/1, § 2, the competent division may at any time have the inspections or the inspection reports checked by an inspection body it designates; a random selection of at least a statistically relevant percentage of the yearly inspection reports is checked.","evidenceIds":["e10","e7"]}],"timing":[{"text":"Inspection data and reports are kept at least three years and available to the competent authority and the inspection body; the overview list covers the previous calendar year; refresher every five years.","evidenceIds":["e4","e5","e6"]}],"limitations":["The report goes to the 'exploitant van het gebouw' (operator of the building); a contractor doing the inspection on behalf of a client should check who that is in each case.","Lapse for a missed refresher is in art. 55, § 2 (separate proposition).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-cff880fb-f82a-4b48-87a5-9a310bee1322

- inputSha256: `1f41df4ec23ee6642652d4ec18305513037d7f0c78df2a181b3450d37b94e182`
- dependencyDigests: `{}`
- passages: flemish-klip-decree-2008/p-4cc263be7c9ddcb2913f73a1 (context), flemish-klip-decree-2008/p-c035b2eb31f8c8316c204b5f (cited), flemish-klip-decree-2008/p-9ddaa445cab5e1340daf998f (context), flemish-klip-decree-2008/p-df2bdc5af7674bfdaf3dc0e3 (context), flemish-klip-decree-2008/p-8105e1bfaad8b11b7cb77240 (cited), flemish-klip-decree-2008/p-4881cfa253f3131ac8804144 (context), flemish-klip-decree-2008/p-415aba9ff5a57ab4ffd11e93 (cited), flemish-klip-decree-2008/p-834a9359ca1481b248433b6b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cff880fb-f82a-4b48-87a5-9a310bee1322","kind":"deadline","title":"KLIP decree art. 8 (version from 1 January 2016): every person who will carry out ground works (grondwerken) in the Flemish Region must submit a plan request through KLIP, at the earliest forty working days in advance; the duty does not apply in case of force majeure, to ground works carried out manually, or to ground works on land the person owns or manages when the person knows that nothing has changed in the presence and position of cables and pipes since the previous plan request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-klip-decree-2008","passageId":"p-c035b2eb31f8c8316c204b5f","versionId":"1232272","versionStart":"2016-01-01","quote":"Elke persoon die op het grondgebied van het Vlaamse Gewest grondwerken zal uitvoeren, is verplicht om ten vroegste veertig werkdagen op voorhand via het KLIP een planaanvraag in te dienen."},{"id":"e2","sourceId":"flemish-klip-decree-2008","passageId":"p-c035b2eb31f8c8316c204b5f","versionId":"1232272","versionStart":"2016-01-01","quote":"De verplichting tot het indienen van een planaanvraag geldt niet in geval van overmacht en voor grondwerken die manueel worden uitgevoerd."},{"id":"e3","sourceId":"flemish-klip-decree-2008","passageId":"p-c035b2eb31f8c8316c204b5f","versionId":"1232272","versionStart":"2016-01-01","quote":"De verplichting geldt tevens niet indien het grondwerken betreft op grond die eigendom is of in beheer is van de persoon die de grondwerken zal uitvoeren en indien die persoon weet dat er sinds de voorafgaande planaanvraag aan de aanwezigheid en de ligging van de kabels en leidingen niets is veranderd."},{"id":"e4","sourceId":"flemish-klip-decree-2008","passageId":"p-8105e1bfaad8b11b7cb77240","versionId":"1546584","versionStart":"2026-07-23","quote":"10° grondwerken : alle activiteiten die een impact hebben op het grondoppervlak of de ondergrond en schade kunnen veroorzaken aan kabels en leidingen;"},{"id":"e5","sourceId":"flemish-klip-decree-2008","passageId":"p-8105e1bfaad8b11b7cb77240","versionId":"1546584","versionStart":"2026-07-23","quote":"9° werkdag : elke dag van de week, met uitzondering van zater- en zondagen, en de wettelijke, decretale of reglementaire feestdagen;"},{"id":"e6","sourceId":"flemish-klip-decree-2008","passageId":"p-415aba9ff5a57ab4ffd11e93","versionId":"1546584","versionStart":"2026-07-23","quote":"§ 2. De verplichtingen uit dit decreet doen geen afbreuk aan verplichtingen uit toepasselijke sectorreglementering, die in voorkomend geval cumulatief moeten worden nageleefd."}],"actor":{"text":"Every person who will carry out ground works in the Flemish Region, which includes a construction company digging, drilling or otherwise working the ground surface or subsoil.","evidenceIds":["e1","e4"]},"action":{"text":"Submit a plan request (planaanvraag) through KLIP before the ground works.","evidenceIds":["e1"]},"conditions":[{"text":"Ground works are all activities that affect the ground surface or the subsoil and can damage cables and pipes.","evidenceIds":["e4"]},{"text":"The KLIP decree's duties apply without prejudice to duties under applicable sector regulations, which must be complied with cumulatively where relevant.","evidenceIds":["e6"]}],"exceptions":[{"text":"No plan request is required in case of force majeure or for ground works carried out manually.","evidenceIds":["e2"]},{"text":"No plan request is required for ground works on land owned or managed by the person carrying them out, if that person knows that nothing has changed in the presence and position of cables and pipes since the previous plan request.","evidenceIds":["e3"]}],"timing":[{"text":"The request may be submitted at the earliest forty working days before the works.","evidenceIds":["e1"]},{"text":"Working days are all days of the week except Saturdays, Sundays and legal, decretal or regulatory public holidays.","evidenceIds":["e5"]}],"quantities":[{"text":"Forty working days: earliest moment for the plan request.","evidenceIds":["e1"]}],"limitations":["KLIP decree of 14 March 2008 (decreet houdende de ontsluiting en de uitwisseling van informatie over ondergrondse kabels en leidingen), Codex Vlaanderen consolidation archived with SHA-256 c66b5af4…; art. 8 is quoted in its version from 1 January 2016 (version ID 1232272). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 2 § 1 (definitions) and § 2 (cumulative sector rules) are quoted in their version from 23 July 2026.","Art. 8 sets only an earliest moment; it sets no latest moment. Read with art. 11 (plans are made available at the latest on the seventh working day after the request, and works may only start once they are received), a request must in practice be made early enough; that is an inference, not a stated deadline.","Whether particular work is 'manual' or falls under the own-land exception is a factual judgement Flie cannot make; Flie may record the company's own plan-request reference and date per site, but it must not mark a site as cleared or claim that a KLIP request was submitted unless the company records it.","Sector regulations such as the federal rules on works near gas transport pipelines (royal decree of 21 September 1988, mentioned in the KLIP implementing decree art. 1) may add duties; they were not read for this proposition.","Breaching the duty (no request or a late one) is an offence under art. 17, 3° (see the separate proposition on art. 17).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e88587a9-72c0-482c-874b-44b3f34ced26

- inputSha256: `84336cd555cc67761139a6a680592000f09636d74b1a4238a9a6680b589e6b69`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-2f10d5be94d5da96c7657f3f (context), flemish-housing-code-government-decree-2021/p-429e2602aec6ba7f0bd51c67 (cited), flemish-housing-code-government-decree-2021/p-b6ccfdc752996e6e4dccc946 (context), flemish-housing-code-government-decree-2021/p-1c8d2cb15caeacab7a30df5c (context), flemish-housing-code-government-decree-2021/p-9d2ae7fe732847dfac63479e (cited), flemish-housing-code-government-decree-2021/p-ed7347ae72dc041804c1e6bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e88587a9-72c0-482c-874b-44b3f34ced26","kind":"threshold","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.49, fourth and fifth paragraphs (VMSW energy-renovation premium for social housing companies, version from 10 October 2026): for a rebuilding, or for a renovation of more than 25% of the outer shell where the dwelling units concerned total more than 2,000 m² usable floor area, a demolition follow-up plan (sloopopvolgingsplan) is submitted (for single-family dwellings a VMSW template instead); for a rebuilding, or for a renovation where the dwelling units total more than 2,000 m², it is shown after completion that at least 70% by weight of the non-hazardous construction and demolition waste arising on site is prepared for reuse or recycled, by a demolition attestation (sloopattest) or equivalent proof such as weighbridge tickets; naturally occurring EWC 17 05 04 material is left out and backfilling does not count; whether the 2,000 m² limit also applies to a rebuilding is not clear from the wording","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Een woonmaatschappij komt in aanmerking voor de premie, vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan als vermeld in artikel 4.3.3 van het besluit van de Vlaamse Regering van 17 februari 2021 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, voorgelegd;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Natuurlijk voorkomend materiaal dat is opgenomen in categorie 17 05 04 van de Europese afvallijst, vastgesteld bij Beschikking 2000/532/EG, wordt daarbij buiten beschouwing gelaten. Aanvulgrond (backfilling) wordt niet beschouwd als voorbereiding voor hergebruik of recycling."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Het voormelde percentage wordt aangetoond met een sloopattest als vermeld in artikel 4.3.5 van het voormelde besluit van de Vlaamse Regering, of met gelijkwaardige bewijsstukken, zoals weegbonnen van het afgevoerde materiaal."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d2ae7fe732847dfac63479e","versionId":"1550869","versionStart":"2026-10-10","quote":"5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;"}],"actor":{"text":"A social housing company (woonmaatschappij) applying for the VMSW premium of art. 5.51.","evidenceIds":["e1"]},"action":{"text":"Submit a demolition follow-up plan where required and, after completion, show the 70% reuse or recycling rate of non-hazardous construction and demolition waste with a demolition attestation or equivalent proof such as weighbridge tickets.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Demolition follow-up plan: a rebuilding, or a renovation of more than 25% of the outer shell where the total usable floor area of the dwelling units concerned exceeds 2,000 m² (whether the area limit also applies to a rebuilding is not clear from the wording).","evidenceIds":["e2"]},{"text":"70% reuse or recycling: a rebuilding, or a renovation where the total usable floor area exceeds 2,000 m² (same open question for a rebuilding); measured in kilograms of non-hazardous construction and demolition waste arising on the construction site.","evidenceIds":["e3"]},{"text":"At application the company declares, where applicable, that a demolition follow-up plan has been drawn up (art. 5.54, first paragraph, 5°).","evidenceIds":["e7"]}],"exceptions":[{"text":"For single-family dwellings the company submits the VMSW template based on Regulation (EU) 2020/852 instead of a demolition follow-up plan.","evidenceIds":["e6"]},{"text":"Naturally occurring material of category 17 05 04 of the European waste list is left out of the calculation, and backfilling does not count as preparation for reuse or recycling.","evidenceIds":["e4"]}],"timing":[{"text":"The 70% rate is shown after completion of the works.","evidenceIds":["e3"]}],"quantities":[{"text":"More than 25% of the outer shell; more than 2,000 m² total usable floor area; at least 70% by weight.","evidenceIds":["e2","e3"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 16 July 2021), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.49 is quoted in its version from 10 October 2026 (version ID 1550864). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","The demolition follow-up plan and demolition attestation are those of arts. 4.3.3 and 4.3.5 of the VLAREMA decree of 17 February 2021, which was not read for this proposition; whether VLAREMA itself independently requires them for the same works was not checked here.","Relevance for Flie: on such a project the contractor's weighbridge tickets and waste-removal records may be the evidence the housing company needs. Flie could keep them as the company's own records per site; it must not compute or certify the 70% rate or present it as proof of eligibility.","Scope not settled by the text (second-opinion note of 10 December 2026): in 1° and 3° the floor-area limit stands in the clause that follows 'bij een renovatie waarbij', so read literally a rebuilding is covered whatever its floor area; the fifth paragraph's template for single-family dwellings fits that reading, but applying the 2,000 m² limit to both is also possible. Flie must not state which projects are concerned.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-decree-2014 p-efea9edaa553b4aeee1ad8b9 (context by lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55)

```text
§ 5. De waarborg kan zonder uitvoering van de lasten alleen worden vrijgemaakt als de vergunning waarvoor de lasten werden opgelegd, vervallen is en het project niet of zelfs niet gedeeltelijk werd uitgevoerd.
```

### flemish-permit-decree-2014 p-260c36db8dde7ea98da82e37 (cited by lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55)

```text
§ 6. Als een last als vermeld in artikel 75 niet is uitgevoerd binnen de daartoe gestelde termijn, kan de bevoegde overheid aan de schuldenaar van de last een beslissing tot toepassing van bestuursdwang betekenen, per beveiligde zending. De beslissing vermeldt dat de toepassing van bestuursdwang op kosten van de schuldenaar plaatsvindt. In de beslissing wordt een termijn gesteld waarbinnen de schuldenaar de tenuitvoerlegging kan voorkomen door de last alsnog uit te voeren. Als niet tot tijdige uitvoering wordt overgegaan, kan de bevoegde overheid ambtshalve in de uitvoering van de lasten voorzien. De schuldenaar is verplicht alle uitvoeringskosten te vergoeden, op voorlegging van een staat, opgesteld door de bevoegde overheid.
```

### flemish-permit-decree-2014 p-ce8346120a56edda0c347f40 (context by lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55)

```text
Een omgevingsvergunning die geen betrekking heeft op een vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit kan zonder plichtplegingen worden overgedragen.
Als de omgevingsvergunning betrekking heeft op een vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit moet de overdracht vooraf worden gemeld aan de overheid die bevoegd is voor het project voor de overdracht. De Vlaamse Regering bepaalt de inhoud van het formulier voor overdracht, de termijn waarbinnen en de wijze waarop de overdracht moet worden gemeld.
Het vergunningsbesluit wordt als gevolg van de melding, vermeld in het tweede lid, door de bevoegde overheid aangepast overeenkomstig de regels die de Vlaamse Regering bepaalt.
Als er lasten aan een omgevingsvergunning verbonden zijn, blijft de overdrager ertoe gehouden ten aanzien van de bevoegde overheid tenzij deze met de substitutie van haar schuldenaar heeft ingestemd.
Bij een overdracht van een vergunning blijft de overdragende partij ertoe gehouden borg te staan voor de goede uitvoering van de lasten totdat de nieuwe houder van de vergunning de bevoegde overheid een financiële waarborg heeft geleverd die gelijk is aan de waarborg, vermeld in artikel 77, § 1.
```

### flemish-permit-decree-2014 p-46771a9dc3f2b05ce4723aa3 (context by lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4)

```text
§ 1. Er bestaan twee onderscheiden procedures voor het verlenen van de omgevingsvergunning in eerste administratieve aanleg, namelijk:
1° de gewone vergunningsprocedure, vermeld in afdeling 2;
2° de vereenvoudigde vergunningsprocedure, vermeld in afdeling 3.
```

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (cited by lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-permit-decree-2014 p-214c512c385875e4b989eda8 (context by lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87)

```text
§ 1. Met behoud van de toepassing van artikel 5.2.1, § 3 en § 4, van het DABM, geldt de omgevingsvergunning als aktename voor het deel van het project dat meldingsplichtig is, als het project zowel aan de meldings- als aan de vergunningsplicht wordt onderworpen.
```

### flemish-permit-decree-2014 p-34aeffd299f9353fc5ecbe89 (cited by lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87)

```text
§ 2. Als het project elementen bevat die onderworpen zijn aan meerdere vergunnings- of meldingsplichten, bij of krachtens de decreten, vermeld in artikel 5, en die aspecten onlosmakelijk met elkaar verbonden zijn, omvat de vergunningsaanvraag de betrokken aspecten op straffe van onontvankelijkheid als minstens één element van de aanvraag vergunningsplichtig is.
De verplichting tot gezamenlijke indiening, vermeld in het eerste lid, geldt niet voor het aanvragen of melden van stedenbouwkundige handelingen en exploitatie van ingedeelde inrichtingen of activiteiten die alleen nodig zijn tijdens de uitvoeringsfase van het project. Als voor het project een milieueffectrapport moet worden opgesteld en het milieueffectrapport relevante uitspraken doet over de uitvoeringswijze, wordt gestreefd naar een gezamenlijke indiening voor wat betreft de aspecten die in het milieueffectrapport worden behandeld.
```

### flemish-permit-decree-2014 p-24f52107684bb9ab799f873c (context by lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87)

```text
De vergunningsaanvraag wordt per beveiligde zending ingediend bij de bevoegde overheid, vermeld in artikel 15.
De Vlaamse Regering bepaalt de inhoud van de vergunningsaanvraag.
```

### flemish-klip-decree-2008 p-b28d94bda027d27dcda66b7c (context by lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1, lk-5dc39719-ed92-4826-8c79-07ef5a2af5be, lk-89effb03-01e7-44c5-9167-cf3384414aba)

```text
§ 2. De Vlaamse Regering kan nadere regels vaststellen voor het bepalen en aanrekenen van kosten voor andere functionaliteiten van het KLIP.
```

### flemish-klip-decree-2008 p-df4fb3cbcb3c414b4815379d (cited by lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1, lk-89effb03-01e7-44c5-9167-cf3384414aba)

```text
De volgende personen worden gestraft met een straf van niveau 1 van het Strafwetboek :
1° elke KLB die zich niet of niet-tijdig registreert in het KLIP of die zijn KLB-zone niet invoert en activeert in het KLIP, zoals bepaald in artikel 6, § 1;
2° elke in het KLIP geregistreerde KLB die zijn KLB-zone niet bijhoudt zoals voorzien in artikel 6, § 2;
3° elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen en die die planaanvraag niet indient of niet tijdig heeft ingediend;
3°/1 elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen en die de verplichting uit artikel 11, § 2 miskent;
4° elke persoon die ter uitvoering van dit decreet opzettelijk foutieve informatie verstrekt, de verkregen informatie gebruikt voor andere doeleinden dan bepaald in dit decreet of op gelijk welke andere wijze oneigenlijk gebruik maakt van het KLIP;
5° elke KLB die de informatie, zoals voorzien in artikel 11, niet tijdig verstrekt.
In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 800.000 euro voor de misdrij-ven, vermeld in het eerste lid.
```

### flemish-klip-decree-2008 p-7bd7a9c73cc494c4dabd3fe9 (context by lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1, lk-89effb03-01e7-44c5-9167-cf3384414aba)

```text
Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 4 en 10, van toepassing op de handhaving van dit decreet en de uitvoeringsbesluiten ervan.
De Vlaamse Regering of haar gemachtigde wijst personeelsleden van het agentschap aan als herstelinstantie als vermeld in artikel 2, 15°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
```

### flemish-klip-decree-2008 p-e91a40d2cfe55facf4eb1bd2 (cited by lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1, lk-89effb03-01e7-44c5-9167-cf3384414aba)

```text
§ 2. Elke persoon die overeenkomstig dit decreet een planaanvraag moet indienen, mag slechts een aanvang nemen met de uitvoering van de desbetreffende grondwerken nadat hij in antwoord op zijn planaanvraag de in paragraaf 1 bedoelde informatie ontvangen heeft.
```

### flemish-klip-decree-2008 p-67167318975c537715c87ecf (cited by lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1, lk-89effb03-01e7-44c5-9167-cf3384414aba)

```text
Alle informatie die een planaanvrager, ODB, een KLB of het agentschap via het KLIP ter beschikking krijgt, mag enkel gebruikt worden voor de uitvoering van de verplichtingen in het kader van dit decreet.
```

### flemish-klip-decree-2008 p-f8e8c4ca01300236346f0c77 (context by lk-53ed54ba-a855-4bab-b649-4d18bd02e4e1)

```text
Het agentschap is niet aansprakelijk voor foutieve, laattijdige of ontbrekende planaanvragen of voor foutieve of laattijdige informatie die verstrekt wordt door de KLB's.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-8d5658dbca37d468bb57da7a (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Artikel 1. In artikel 1, 1�, van het besluit van de Vlaamse Regering van 9 december 2016 houdende de uitvoering van het decreet van 4 april 2014 houdende de uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest en van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, ingevoegd bij het besluit van de Vlaamse Regering van 9 september 2022, wordt de zinsnede "artikel 3, 1�, van het GIPOD-decreet van 4 april 2014" vervangen door de zinsnede "artikel 1, 2�, van het besluit van de Vlaamse Regering van 18 maart 2016 houdende de oprichting van het intern verzelfstandigd agentschap Digitaal Vlaanderen en de vaststelling van de werking, het beheer en de boekhouding van het Eigen Vermogen Digitaal Vlaanderen".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b81d32dcfc1e1ced4e7cf3f8 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 2. In het besluit van de Vlaamse Regering van 8 september 2017 tot diversificatie van het bedrag van de retributie voor een planaanvraag en het bepalen van een bijkomende retributie voor een andere functionaliteit van het KLIP als vermeld in artikel 5 van het KLIP-decreet van 14 maart 2008 wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De bedragen, vermeld in artikel 5, � 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: ge�ndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1� basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2� nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de ge�ndexeerde retributie ingaat;
3� retributie: de respectieve bedragen, vermeld in artikel 5, � 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks ge�ndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden ge�ndexeerd.".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b14677bf6c033592689fcdd9 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-5e1295051e5331fdf89b09b5 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 4. De Vlaamse minister, bevoegd voor de digitalisering, is belast met de uitvoering van dit besluit.
```

### flemish-klip-decree-2008 p-360d849d67e2c853a928d4f2 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
In het kader van het KLIP zullen er persoonsgegevens verwerkt worden. Het agentschap wordt hierbij aangewezen als de verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming).
In het kader van het KLIP worden persoonsgegevens verwerkt om het doel van het KLIP, vermeld in artikel 3, te realiseren en om de taken uit te voeren die door dit decreet aan het agentschap worden toegewezen.
```

### flemish-klip-decree-2008 p-a6bff9ea39f2525e70793d32 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen.
```

### klip-fee-decree-2017 p-6f93ff5e6ddb81cc62229803 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse Regering,
Gelet op het KLIP-decreet van 14 maart 2008, artikel 5, § 1, tweede lid, en § 2, gewijzigd bij het decreet van 17 januari 2014 en het besluit van de Vlaamse Regering van 18 maart 2016;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 16 juni 2017;
Gelet op advies 61.792/1/V van de Raad van State, gegeven op 4 augustus 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Binnenlands Bestuur, Inburgering, Wonen, Gelijke Kansen en Armoedebestrijding;
Na beraadslaging,
Besluit :
```

### klip-fee-decree-2017 p-ebd31c70529b645641435535 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m².
```

### klip-fee-decree-2017 p-ce4a3105d9fc7ac8b04ed4a3 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is.
```

### klip-fee-decree-2017 p-bc299b641db6edae23fe7011 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, kan de bedragen, vermeld in artikel 1 en 2, aanpassen met als doel de inkomsten en uitgaven van het KLIP in evenwicht te houden. Voor het bedrag, vermeld in artikel 1, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 8 euro als de planaanvraagzone niet groter is dan 200 m². Voor het bedrag, vermeld in artikel 2, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 30 euro.
```

### klip-fee-decree-2017 p-cdd2f38406cc4d384dc499ba (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-fee-decree-2017 p-7ba42d4895f00703105b50d7 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-971a6d55b1076d174c45ac60 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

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
Dossiernummer : 2026013001
Naar boven
Naar boven
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-fc37b7b2fbb6a624608a8adb (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Titel
2026000794
30 JANUARI 2026. - Besluit van de Vlaamse Regering tot wijziging van twee besluiten van de Vlaamse Regering tot uitvoering van het GIPOD en van het KLIP
Bron: Vlaamse Overheid
Publicatie: 5 februari 2026
Nummer: 2026000794
bladzijde: 5456
Dossiernummer: 2026-01-30/01
Inwerkingtreding : 15 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
2017010315 2017013440
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-ecfe14413a6262a88d89394c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Inhoudstafel
```

### flemish-klip-decree-2008 p-91f58ef46d9d39fa5e9f7f4e (context by lk-89effb03-01e7-44c5-9167-cf3384414aba)

```text
§ 1. Elke KLB aan wie een planaanvraag via het KLIP ter beschikking wordt gesteld, is verplicht om kosteloos en uiterlijk de vijfde werkdag die volgt op de terbeschikkingstelling via het KLIP, ofwel aan het agentschap via het KLIP mee te delen dat hij in de planaanvraagzone geen kabels en leidingen beheert of zal beheren op de dag van de geplande aanvang van de grondwerken, ofwel aan het agentschap via het KLIP op IMKL-conforme wijze alle informatie mee te delen om tot lokalisatie te kunnen overgaan van alle kabels en leidingen die de KLB in de planaanvraagzone beheert of zal beheren op de dag van de geplande aanvang van de werken.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan andere termijnen, zoals die zijn bepaald in de toepasselijke sectorreglementering.
Het agentschap controleert uiterlijk de eerste werkdag na ontvangst de IMKL-conformiteit van alle informatie van de KLB's die het via het KLIP heeft ontvangen.
Het agentschap stelt aan de planaanvrager via het KLIP in PMKL, en op basis van het GRB, alle informatie ter beschikking die het vanwege de KLB's op IMKL-conforme wijze ontvangen heeft. Dat gebeurt uiterlijk de zevende werkdag na de indiening van de planaanvraag via het KLIP of eventueel uiterlijk binnen de termijnen, zoals die zijn bepaald in de toepasselijke sectorreglementering. Daarbij wordt aan de planaanvrager meegedeeld welke informatie elke betrokken KLB via KLIP op IMKL-conforme wijze heeft meegedeeld aan het agentschapAGIV.
In het vierde lid wordt verstaan onder GRB : het Grootschalig Referentie Bestand, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand.
```

### flemish-klip-decree-2008 p-4cc263be7c9ddcb2913f73a1 (context by lk-89effb03-01e7-44c5-9167-cf3384414aba, lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
Onverminderd de taken van het agentschap bepaald door of krachtens andere decreten, wordt het agentschap belast met volgende taken :
1° de ontwikkeling, de openstelling,het beheer, de dienstverlening en het vaststellen van de gebruiksvoorwaarden van het KLIP;
2° de controle op de registratie van een persoon als KLB, professioneel planaanvrager of ODB voor het gebruik van het KLIP, alsook om de registratie te schorsen of op te heffen;
3° de bewaring van een elektronisch informatiebestand over de elektronische transacties die via het KLIP gebeuren, van de informatie die door de KLB via het KLIP in IMKL aan het agentschap wordt meegedeeld en van de informatie die door het agentschap in PMKL via het KLIP aan de planaanvrager ter beschikking wordt gesteld, gedurende een periode van tien jaar vanaf de dag na de planaanvraag;
4° de ontwikkeling van een IMKL en een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;
5° het innen van de retributies, verschuldigd aan het agentschap voor het gebruik van het KLIP;
6° alle andere taken die rechtstreeks of onrechtstreeks kunnen bijdragen tot de verwezenlijking van de taken, vermeld in punt 1° tot en met 5°, en het doel, vermeld in artikel 3.
De Vlaamse Regering kan nadere regels bepalen voor de taken vermeld in de punten 1°, 3° en 5°. De Vlaamse Regering bepaalt voor punt 2° de procedure en de voorwaarden voor de controle van de registratie, en de schorsing en de opheffing van de registratie.
```

### flemish-klip-decree-2008 p-c035b2eb31f8c8316c204b5f (cited by lk-89effb03-01e7-44c5-9167-cf3384414aba, lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
Elke persoon die op het grondgebied van het Vlaamse Gewest grondwerken zal uitvoeren, is verplicht om ten vroegste veertig werkdagen op voorhand via het KLIP een planaanvraag in te dienen.
De verplichting tot het indienen van een planaanvraag geldt niet in geval van overmacht en voor grondwerken die manueel worden uitgevoerd. De verplichting geldt tevens niet indien het grondwerken betreft op grond die eigendom is of in beheer is van de persoon die de grondwerken zal uitvoeren en indien die persoon weet dat er sinds de voorafgaande planaanvraag aan de aanwezigheid en de ligging van de kabels en leidingen niets is veranderd.
```

### flemish-klip-decree-2008 p-9ddaa445cab5e1340daf998f (context by lk-89effb03-01e7-44c5-9167-cf3384414aba, lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
Het agentschap kan nadere en afzonderlijke modaliteiten bepalen voor het afhandelen van de planaanvragen van de professionele planaanvragers enerzijds en de particuliere planaanvragers anderzijds.
Uiterlijk de eerstvolgende werkdag na de planaanvraag stelt het agentschap via het KLIP de planaanvraag op elektronische wijze ter beschikking aan alle KLB's in de planaanvraagzone die in het KLIP geregistreerd zijn.
```

### flemish-housing-code-government-decree-2021 p-e52c68a7b91f97f64d01565f (context by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
In dit deel wordt verstaan onder:
1° initiatiefnemer: een instantie als vermeld in artikel 5.55 van de Vlaamse Codex Wonen van 2021;
2° renovatie: de uitvoering van structurele of bouwfysische ingrepen die aan al de volgende voorwaarden voldoen:
a) de ingrepen hebben betrekking op de infrastructuur, op de collectieve of individuele dienstgebouwen of op de technische uitrusting van het woonwagenterrein of de dienstgebouwen;
b) de ingrepen worden uitgevoerd voor het volledige woonwagenterrein of voor alle standplaatsen of dienstgebouwen die in dezelfde fase zijn gerealiseerd.
```

### flemish-housing-code-government-decree-2021 p-ec0cc7802fffc98fb83c272f (cited by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
De toekenning van de subsidie is afhankelijk van de naleving van de normen die de minister vaststelt voor een minimale uitrusting met individuele en collectieve nutsvoorzieningen, voor de wegen-, riolerings- en omgevingswerken, voor de individuele en collectieve dienstgebouwen, voor de standplaatsen en voor het beheer.
```

### flemish-housing-code-government-decree-2021 p-94b484428ac50f0feb0b0c50 (cited by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
De subsidie voor de individuele of collectieve nutsvoorzieningen, de individuele of collectieve dienstgebouwen en de wegen-, riolerings- en omgevingswerken bedraagt ten hoogste 55.000 euro per standplaats. Dat bedrag wordt gekoppeld aan de ABEX-index en jaarlijks aangepast in de maand januari met als basis de ABEX-index van 1 januari 2016.
```

### flemish-housing-code-government-decree-2021 p-e6fadf0725efdad1b7aecd89 (context by lk-a61e4260-4afb-43fd-b8e6-35510bd54f18)

```text
De subsidiebedragen die toegestaan zijn met toepassing van dit deel, worden verleend met inachtneming van de voorwaarden van het Besluit nr. 2012/21/EU van de Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen.
Het agentschap voert op geregelde tijdstippen, en ten minste om de drie jaar, controles op overcompensatie uit. In geval van een overcompensatie vordert het agentschap het overschot terug. Als het bedrag van de overcompensatie niet meer bedraagt dan 10% van het bedrag van de gemiddelde jaarcompensatie, mag de overcompensatie naar de volgende periode worden overgedragen en op het voor die periode te betalen compensatiebedrag in mindering worden gebracht.
```

### flemish-vlarel-2010 p-a24c2252bf52bf39e24ac122 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART. 24/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 6, 4°, f) :
1° beschikken over degelijke procedures om de opleiding en de bijscholing met het bijhorende examen, vermeld in artikel 43/4, § 1 en § 2, te organiseren, waarbij alleen de personen tot de opleiding worden toegelaten die voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
2° het personeel dat belast wordt met het onderricht, beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6° ;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de examenjury bestaat uit minstens twee specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen, bachelor in de elektromechanica met afstudeerrichting klimatisering, of een persoon met minstens drie jaar praktijkervaring in de koelsector;
b) minstens één examenjurylid beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°.
```

### flemish-vlarel-2010 p-75218895d2230b033e383519 (cited by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART 39/1. (vanaf 2026-01-01)
De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;
3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem. Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;
4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is. Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;
5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;
6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f).
Als het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 13/1, 3°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de airco-energiedeskundige de bijscholing gevolgd hebben en voor het bijhorende examen geslaagd zijn, vermeld in het eerste lid, van dit artikel, voor hij de erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 6°, kan gebruiken.
```

### flemish-vlarel-2010 p-0cafff3531c292a2941c89a9 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART. 43/4. (vanaf 2026-01-01)
```

### flemish-vlarel-2010 p-b45c4a293b17f42b460d83d3 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (cited by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-klip-decree-2008 p-df2bdc5af7674bfdaf3dc0e3 (context by lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
...
```

### flemish-klip-decree-2008 p-8105e1bfaad8b11b7cb77240 (cited by lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
§ 1. In dit decreet wordt verstaan onder :
1° Kabel- en Leidinginformatieplatform, hierna KLIP te noemen : elektronisch informatiesysteem voor de ontsluiting en de uitwisseling van informatie over kabels en leidingen tussen KLB's, planaanvragers en ODB's;
2° kabels en leidingen : alle ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie;
3° kabel- en leidingbeheerder, hierna KLB te noemen : persoon die in het kader van zijn beroepsactiviteiten of taken van publiek belang kabels en leidingen op het grondgebied van het Vlaamse Gewest beheert of binnen uiterlijk vijftig werkdagen dit beheer op zich zal nemen;
4° belangenzone kabel- en leidingbeheerder, hierna KLB-zone te noemen : alle gebieden waarin een bepaalde KLB-kabels en leidingen beheert of binnen uiterlijk vijftig werkdagen dit beheer op zich zal nemen;
5° professionele planaanvrager : persoon die in het kader van zijn beroepsactiviteiten of taken van publiek belang op het grondgebied van het Vlaamse Gewest ofwel grondwerken zal uitvoeren, ofwel betrokken is bij de voorbereiding en planning van dergelijke werken, en zich in die hoedanigheid geregistreerd heeft in het KLIP;
6° particuliere planaanvrager : persoon die niet als professionele planaanvrager geregistreerd is in het KLIP;
7° planaanvraagzone : gebied waarop een planaanvraag betrekking heeft;
8° planaanvraag : aanvraag die via het KLIP is ingediend om informatie over de ligging van kabels en leidingen in de planaanvraagzone te verkrijgen;
9° werkdag : elke dag van de week, met uitzondering van zater- en zondagen, en de wettelijke, decretale of reglementaire feestdagen;
10° grondwerken : alle activiteiten die een impact hebben op het grondoppervlak of de ondergrond en schade kunnen veroorzaken aan kabels en leidingen;
11° openbaardomeinbeheerder, hierna ODB te noemen : persoon die openbaar domein in beheer heeft, en zich in die hoedanigheid geregistreerd heeft in het KLIP;
12° belangenzone openbaardomeinbeheerder, hierna ODB-zone te noemen : alle gebieden die een bepaalde ODB in beheer heeft;
13° Informatie Model Kabels en Leidingen, hierna IMKL te noemen : uitwisselingsformaat met als doel de informatie over kabels en leidingen van KLB's te standaardiseren zodat deze informatie via het KLIP kan uitgewisseld worden;
14° het agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
15° presentatiemodel Kabels en Leidingen, hierna PMKL te noemen : het geheel van visualisatieafspraken met als doel de wijze van voorstelling van IMKL-conforme informatie over kabels en leidingen van KLB's te standaardiseren zodat die informatie via het KLIP op uniforme wijze aan de planaanvragers meegedeeld kan worden;
16° elektronisch communicatienetwerk met hoge snelheid: de transmissiesystemen, de schakel- of routeringsapparatuur en andere middelen, zoals netwerkelementen die niet actief zijn, die het mogelijk maken signalen over te brengen, ongeacht de aard van de overgebrachte informatie, via:
a) draad;
b) radiogolven;
c) optische of andere elektromagnetische middelen, zoals satellietnetwerken, vaste en mobiele terrestrische netwerken;
```

### flemish-klip-decree-2008 p-4881cfa253f3131ac8804144 (context by lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
d) elektriciteitsnetten, als ze voor overdracht van signalen worden gebruikt;
e) netwerken voor de transmissie van radio-omroep en televisie.
Vaste terrestrische netwerken omvatten circuit- en pakketgeschakelde netwerken, met inbegrip van internet. Het gaat alleen om elektronische-communicatienetwerken die geheel of hoofdzakelijk gebruikt worden om voor het publiek beschikbare elektronische-communicatiediensten aan te bieden ter ondersteuning van de overdracht van informatie tussen netwerkaansluitpunten met een snelheid van minstens 30 Mbps;
17° elektronischecommunicatienetwerk: de transmissiesystemen, al dan niet gebaseerd op een permanente infrastructuur of gecentraliseerde beheer-capaciteit, en in voorkomend geval de schakel- of routeringsapparatuur en andere middelen, waaronder netwerkelementen die niet actief zijn, die het mogelijk maken signalen over te brengen via draad, radiogolven, optische of andere elektromagnetische middelen waaronder satellietnetwerken, vaste circuitgeschakelde en pakketgeschakelde netwerken, met inbegrip van internet, en mobiele netwerken, elektriciteitsnetten voor zover deze voor overdracht van signalen worden gebruikt, netwerken voor radio- en televisieomroep en kabeltelevisienetwerken, ongeacht de aard van de overgebrachte informatie.
```

### flemish-klip-decree-2008 p-415aba9ff5a57ab4ffd11e93 (cited by lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
§ 2. De verplichtingen uit dit decreet doen geen afbreuk aan verplichtingen uit toepasselijke sectorreglementering, die in voorkomend geval cumulatief moeten worden nageleefd.
```

### flemish-klip-decree-2008 p-834a9359ca1481b248433b6b (context by lk-cff880fb-f82a-4b48-87a5-9a310bee1322)

```text
Het doel van het KLIP is de directe en indirecte milieuschade, de economische schade (waaronder de schade aan de leidingen zelf) en de risico's inzake veiligheid en gezondheid ingevolge schade aan kabels en leidingen door grondwerken te voorkomen, dit door de informatie over kabels en leidingen beter te ontsluiten en uit te wisselen.
Naast de doelstelling, vermeld in het eerste lid, voert het KLIP de doelstelling, vermeld in artikel 1, lid 1, van de verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (gigabitinfrastructuurverordening), uit.
```

### flemish-housing-code-government-decree-2021 p-2f10d5be94d5da96c7657f3f (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
Binnen de perken van de kredieten die daarvoor op de begroting van de Vlaamse Gemeenschap vastgelegd zijn, wordt aan een erkende woonmaatschappij een tussenkomst in de huurprijs toegekend voor elke sociale huurwoning die de erkende woonmaatschappij inhuurt en die ze onderverhuurt.
De tussenkomst in de huurprijs van de woning wordt berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 6.47;
2° C: 10% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
De marktwaarde, vermeld in het tweede lid, 1°, verminderd met 10%, en de marktwaarde, vermeld in het vijfde lid, 1°, verminderd met 25%, wordt geplafonneerd op:
1° 610 euro als de woning een kamer is;
2° 762 euro voor een woning met één slaapkamer;
3° 915 euro voor een woning met twee slaapkamers;
4° 1067 euro voor een woning met drie slaapkamers;
5° 1143 euro voor een woning met vier of meer slaapkamers.
De bedragen, vermeld in het derde lid, worden in voorkomend geval verhoogd met 10% als de woning ligt in een van de gemeenten, vermeld in artikel 5.166, §1, vijfde lid. De bedragen vermeld in het derde lid, worden gekoppeld aan het gezondheidsindexcijfer 135,76 van oktober 2025 (basis 2013) en worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing. Het resultaat wordt naar boven afgerond tot op twee cijfers na de komma.
In afwijking van het tweede lid wordt de tussenkomst in de huurprijs van de woning die wordt ingehuurd met toepassing van boek 5, deel 2, titel 1/2, berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 5.47/3, §1, zesde lid;
2° C: 25% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
```

### flemish-housing-code-government-decree-2021 p-429e2602aec6ba7f0bd51c67 (cited by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
De subsidies uit het Vlaams Klimaatfonds en het Sociaal Klimaatfonds die via het begrotingsartikel QF0-1QDB2QK-IS aan de VMSW ter beschikking worden gesteld, om een premie te verstrekken als vermeld in artikel 5.51, kunnen alleen binnen de beschikbare begrotingskredieten aangewend worden voor de energetische renovatie en herbouw van sociale huurwoningen en basiskoten in eigendom van woonmaatschappijen.
De sociale huurwoningen of de basiskotenwoningen hebben na de uitvoering van de werkzaamheden minstens een EPC met energielabel C of een EPC bouw met energielabel A. Het energielabel wordt aangetoond met een rechtsgeldig EPC binnen een jaar nadat de werkzaamheden zijn beëindigd.
De voorwaarden, vermeld in het tweede lid, gelden niet voor het verstrekken van de premie voor een individuele warmtepompboiler als vermeld in artikel 5.51, §2, eerste lid, 23°, en de premie voor elektrische sturing en regeling van elektrische boilers en accumulatoren als vermeld in artikel 5.51, §2, eerste lid, 27°.
Een woonmaatschappij komt in aanmerking voor de premie, vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan als vermeld in artikel 4.3.3 van het besluit van de Vlaamse Regering van 17 februari 2021 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, voorgelegd;
2° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 5000 m² bedraagt, ligt het project buiten overstromingsgevoelig gebied of wordt aangetoond dat voldoende maatregelen worden genomen om overstromingsveilig te bouwen;
3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd. Natuurlijk voorkomend materiaal dat is opgenomen in categorie 17 05 04 van de Europese afvallijst, vastgesteld bij Beschikking 2000/532/EG, wordt daarbij buiten beschouwing gelaten. Aanvulgrond (backfilling) wordt niet beschouwd als voorbereiding voor hergebruik of recycling. Het voormelde percentage wordt aangetoond met een sloopattest als vermeld in artikel 4.3.5 van het voormelde besluit van de Vlaamse Regering, of met gelijkwaardige bewijsstukken, zoals weegbonnen van het afgevoerde materiaal.
In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt en dat is gebaseerd op de verordening (EU) 2020/852 van het Europees Parlement en de Raad van 18 juni 2020 betreffende de totstandbrenging van een kader ter bevordering van duurzame beleggingen en tot wijziging van Verordening (EU) 2019/2088.
Voor de premie, vermeld in artikel 5.51, §2, toont de woonmaatschappij voor een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, aan dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet overschrijdt.
```

### flemish-housing-code-government-decree-2021 p-b6ccfdc752996e6e4dccc946 (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
Een herbouw komt niet in aanmerking voor de premie, vermeld in artikel 5.51, als:
1° bij de herbouw alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden gesloopt voor de realisatie van sociale huurwoningen of basiskoten;
2° niet dezelfde woonmaatschappij de sloop en nieuwbouw laat uitvoeren;
3° er meer dan vijf jaar verstreken is tussen de datum van de voorlopige oplevering van de sloopwerkzaamheden en de premieaanvraag voor de herbouw.
Bij de berekening van de premie van een herbouw kunnen aaneengesloten percelen die in eigendom zijn van dezelfde woonmaatschappij, als een geheel beschouwd worden. De verhoging van het aantal nieuwe woningen of basiskoten dat op hetzelfde geheel van percelen gerealiseerd wordt en in aanmerking komt voor een premie binnen een herbouwproject wordt beperkt tot het laagste van de volgende aantallen:
1° drie woningen of basiskoten;
2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal.
```

### flemish-housing-code-government-decree-2021 p-1c8d2cb15caeacab7a30df5c (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
§4. De woonmaatschappij kan de premie, vermeld in artikel 5.51, §1, per woning of kamer- of basiskotenwoning maar één keer aanvragen. Nadat ze de premie heeft verkregen, kan ze geen andere premies als vermeld in artikel 5.51, §2, aanvragen.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 1° tot en met 8°, verstrekt, kan de VMSW gedurende vijf jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie voor dezelfde woning of kamer- of basiskotenwoning verstrekken.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 9° tot en met 27° verstrekt, kan ze gedurende tien jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie verstrekken voor dezelfde woning of kamer- of basiskotenwoning.
```

### flemish-housing-code-government-decree-2021 p-9d2ae7fe732847dfac63479e (cited by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
De woonmaatschappij voegt de volgende documenten bij de premieaanvraag:
1° het digitaal ondertekende en volledig ingevulde typeformulier dat de VMSW ter beschikking stelt;
2° het gunningsdossier;
3° in voorkomend geval een kopie van de goedgekeurde plannen en de omgevingsvergunning;
4° in voorkomend geval het EPC van de toestand vóór de aanvang van de werkzaamheden;
5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;
6° in voorkomend geval, de verklaring van de woonmaatschappij dat het project buiten overstromingsgevoelig gebied ligt, of dat voldoende maatregelen zijn genomen om overstromingsveilig te bouwen;
7° in voorkomend geval, de verklaring van de woonmaatschappij dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet wordt overschreden als de uitgevoerde werken betrekking hebben op herbouw, ontmanteling of ingrijpende energetische renovaties;
8° in voorkomend geval, de verklaring van de woonmaatschappij, volgens het sjabloon dat de VMSW ter beschikking stelt, dat er maatregelen zijn genomen zodat de oververhittingsindicator, vermeld in punt 7°, de grens, vermeld in punt 7°, niet overschrijdt, als de uitgevoerde werken betrekking hebben op renovaties en niet-vergunningsplichtige werken, andere dan de werken, vermeld in punt 7°.
Op het moment dat de woonmaatschappij de eerste vorderingsstaat ontvangt, bezorgt ze de volgende documenten aan de VMSW:
1° de bestelbrief;
2° de vorderingsstaat in kwestie;
3° een foto van het werfbord dat beantwoordt aan de communicatierichtlijnen voor steun vanuit Europese middelen.
Na de voltooiing van de werkzaamheden bezorgt de woonmaatschappij de volgende documenten aan de VMSW:
1° een kopie van de vorderingsstaten over de investeringskosten die in aanmerking worden genomen;
2° het EPC of EPC bouw na de uitvoering van de werkzaamheden;
3° de EPB-aangifte met ventilatieprestatieverslag in geval van vergunningsplichtige werkzaamheden;
4° het merk, het type en de nodige technische specificaties van de systemen die toegepast worden in geval van niet-vergunningsplichtige werkzaamheden;
5° de verklaring van de woonmaatschappij dat ze voor de subsidiabele werkzaamheden al dan niet een subsidie van een andere overheid of instantie heeft aangevraagd, heeft ontvangen of zal aanvragen met, in voorkomend geval, de vermelding van het bedrag;
6° het ingevulde sjabloon van een dimensioneringsnota, dat door de VMSW ter beschikking stelt, als de premie, vermeld in artikel 5.52, tweede lid, 9°, wordt aangevraagd.
```

### flemish-housing-code-government-decree-2021 p-ed7347ae72dc041804c1e6bd (context by lk-e88587a9-72c0-482c-874b-44b3f34ced26)

```text
Een subsidie kan worden toegekend aan de initiatiefnemers voor de aanleg of aanpassing van wooninfrastructuur, in het bijzonder:
1° bouwrijp maken van gronden en, alleen voor verrichtingen voor de realisatie en de instandhouding van sociale koopwoningen in een gemengd sociaal woonproject als vermeld in artikel 5.60, sloop van de aanwezige constructies;
2° uitvoering van infrastructuurwerken;
3° oprichting van gemeenschapsvoorzieningen;
4° ...
De subsidie voor de verrichtingen, vermeld in het eerste lid, wordt verstrekt aan de volgende initiatiefnemers:
1° de woonmaatschappijen;
2° ...
3° ...
4° ...
5° ...
De VMSW kan de financiering, vermeld in het eerste lid, ook zelf aanwenden volgens dezelfde voorwaarden.
In afwijking van het tweede lid kan de subsidie voor de verrichtingen, vermeld in het eerste lid, worden verstrekt aan gemeenten en intergemeentelijke samenwerkingsverbanden als vermeld in deel 3, titel 3, van het decreet van 22 december 2017, als ze ter uitvoering van artikel 5.58 van dit besluit optreden als aanbestedende overheid bij een project van een woonmaatschappij.
Een project dat alleen de realisatie van nieuwbouwwoningen omvat, komt in aanmerking voor een subsidie voor de aanpassing van wooninfrastructuur als vermeld in het eerste lid, 2° .
Andere projecten dan de projecten, vermeld in het vijfde lid, komen alleen in aanmerking voor een subsidie voor de aanpassing van wooninfrastructuur als vermeld in het eerste lid, 2°, als al de volgende voorwaarden vervuld zijn:
1° de infrastructuurwerken zijn technisch noodzakelijk om de beoogde renovatiewerken en eventuele andere verrichtingen aan de sociale huurwoningen en basiskoten te volbrengen. De minister kan het begrip technische noodzakelijkheid nader omschrijven;
2° de woningen op de projectfiche die worden gerenoveerd, ondergaan een renovatie van de buitenschil waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omsluiten en aan de buitenomgeving grenzen, wordt geïsoleerd;
3° de infrastructuur wordt heraangelegd om het openbaar domein opnieuw in te richten, waarbij aan de volgende voorwaarden wordt voldaan:
a) het betreft een integrale aanpak van het volledige, grotere samenhangende geheel;
b) de aanpassingen aan het gabarit en de aanleg van rijwegen, voetpaden, pleinen en groene ruimtes worden doorgevoerd om de leefbaarheid, veiligheid, verkeersveiligheid, toegankelijkheid, sociale controle en de eisen op het gebied van parkeren te verbeteren;
```


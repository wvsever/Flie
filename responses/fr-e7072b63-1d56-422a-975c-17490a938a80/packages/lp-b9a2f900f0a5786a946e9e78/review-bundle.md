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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 106446e5dd04e117df2608a1028e576f55cc1e81"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 106446e5dd04e117df2608a1028e576f55cc1e81"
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

## lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7

- inputSha256: `26686aadb2663bf7e931e81725af4bc5585df2a9b75e9e21321df5c3eb710c61`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-d91ce628abcbcabaf9203a23 (context), flemish-permit-decree-2014/p-b2c06420749bd1db6615ee92 (cited), flemish-permit-decree-2014/p-ee5bdd5c2b1652da4e1b9e70 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7","kind":"deadline","title":"Environmental Permit Decree art. 101 (version from 20 August 2026): the two-, three- and five-year lapse periods of art. 99 (as extended) are suspended while an annulment appeal against the permit is pending before the Council for Permit Disputes (unless the permitted acts conflict with a spatial implementation plan in force before the final ruling), during an archaeological excavation described in an acknowledged archaeology note (at most one year from its start), during soil remediation works of a project with an OVAM conformity certificate (at most three years from their start) and while a ratified safety measure ordering works to stop is not lifted; that last suspension ends by law if no lifting is sought or granted within two years of ratification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-b2c06420749bd1db6615ee92","versionId":"1548811","versionStart":"2026-08-20","quote":"De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1 worden geschorst zolang een beroep tot vernietiging van de omgevingsvergunning aanhangig is bij de Raad voor Vergunningsbetwistingen, overeenkomstig hoofdstuk 9 behoudens indien de vergunde handelingen in strijd zijn met een vóór de definitieve uitspraak van de Raad van kracht geworden ruimtelijk uitvoeringsplan."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-b2c06420749bd1db6615ee92","versionId":"1548811","versionStart":"2026-08-20","quote":"worden geschorst tijdens het uitvoeren van de archeologische opgraving, omschreven in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 van het Onroerenderfgoeddecreet van 12 juli 2013 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 van het Onroerenderfgoeddecreet van 12 juli 2013, met een maximumtermijn van een jaar vanaf de aanvangsdatum van de archeologische opgraving."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-b2c06420749bd1db6615ee92","versionId":"1548811","versionStart":"2026-08-20","quote":"worden geschorst tijdens het uitvoeren van de bodemsaneringswerken van een bodemsaneringsproject waarvoor de OVAM overeenkomstig artikel 50, § 1, van het Bodemdecreet van 27 oktober 2006 een conformiteitsattest heeft afgeleverd, met een maximumtermijn van drie jaar vanaf de aanvangsdatum van de bodemsaneringswerken."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-b2c06420749bd1db6615ee92","versionId":"1548811","versionStart":"2026-08-20","quote":"worden geschorst zolang een bekrachtigde beveiligingsmaatregel als vermeld in artikel 63, § 2, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die de staking van handelingen oplegt, niet wordt opgeheven door de bevoegde toezichthouder of herstelinstantie"},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-b2c06420749bd1db6615ee92","versionId":"1548811","versionStart":"2026-08-20","quote":"De schorsing eindigt van rechtswege wanneer geen opheffing van de beveiligingsmaatregel wordt gevorderd of geen opheffing ervan wordt gedaan door de bevoegde toezichthouder of herstelinstantie binnen een termijn van twee jaar vanaf de bekrachtiging van de beveiligingsmaatregel."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-b2c06420749bd1db6615ee92","versionId":"1548811","versionStart":"2026-08-20","quote":"In dat laatste geval blijft het eventuele recht op planschadevergoeding desalniettemin behouden."}],"actor":{"text":"Holder of an environmental permit whose lapse periods under art. 99 are running.","evidenceIds":["e1"]},"action":{"text":"The lapse periods of art. 99 stop running (are suspended) during the listed events.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"An annulment appeal against the permit is pending before the Council for Permit Disputes (Raad voor Vergunningsbetwistingen).","evidenceIds":["e1"]},{"text":"An archaeological excavation described in an acknowledged archaeology note or note under the Immovable Heritage Decree is being carried out.","evidenceIds":["e2"]},{"text":"Soil remediation works of a soil remediation project with an OVAM conformity certificate are being carried out.","evidenceIds":["e3"]},{"text":"A ratified safety measure under art. 63, § 2, 1°, of the Flemish Enforcement Framework Decree ordering the works to stop has not been lifted.","evidenceIds":["e4"]}],"exceptions":[{"text":"No suspension during the appeal if the permitted acts conflict with a spatial implementation plan that entered into force before the Council's final ruling (a possible right to planning compensation is kept).","evidenceIds":["e1","e6"]}],"timing":[{"text":"Archaeological excavation: suspension for at most one year from the start of the excavation.","evidenceIds":["e2"]},{"text":"Soil remediation works: suspension for at most three years from the start of the works.","evidenceIds":["e3"]},{"text":"Stop measure: the suspension ends by law if no lifting is requested or granted within two years of the ratification of the measure.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 101 is shown in its version from 20 August 2026 (Codex version 1548811, no end date given). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 103 sets similar suspensions for the lapse periods of subdivision permits (art. 102); not covered. The Enforcement Framework Decree, the Immovable Heritage Decree and the Soil Decree provisions referred to were not read for this proposition.","For Flie: a site record could note suspension events (excavation, remediation, stop order) with dates the company enters itself; computing a 'new' lapse date would be the company's own estimate, never a legal statement.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-40a94f8b-ce18-4c58-ae5f-5694ea64f799

- inputSha256: `120148349e11234c3a94b80abc68c7b5d6dd1a6c98b7c0cb7215b8a0d5eddfb4`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-9a61cda6f0618bc8960c4ad2 (context), flemish-permit-decree-2014/p-40ba467316b91f1ae3f55dfa (cited), flemish-permit-decree-2014/p-4edd7a5284e6555d170ba3ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40a94f8b-ce18-4c58-ae5f-5694ea64f799","kind":"deadline","title":"Environmental Permit Decree art. 114/8 (version from 6 April 2026): the environmental permit procedure for installing heat pumps below 50 MW lasts at most one month, for ground-source heat pumps at most three months; unless there are justified safety concerns, further grid-connection works are needed or system components are technically incompatible, a permit for connection to the transmission or distribution grid is granted within two weeks of notification to the entity concerned for heat pumps of at most 12 kW electrical power, or at most 50 kW for renewable self-consumers whose renewable generation is at least 60 % of the heat pump's power","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-40ba467316b91f1ae3f55dfa","versionId":"1541289","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"Met behoud van de toepassing van artikel 32 en 46, duurt de omgevingsvergunningsprocedure voor de installatie van warmtepompen van minder dan 50 megawatt niet langer dan één maand. In het geval van bodemwarmtepompen, duurt de omgevingsvergunningsprocedure niet langer dan drie maanden."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-40ba467316b91f1ae3f55dfa","versionId":"1541289","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"Tenzij er gerechtvaardigde veiligheidsoverwegingen zijn, verdere werkzaamheden nodig zijn voor netaansluitingen of sprake is van technische incompatibiliteit van de systeemonderdelen, wordt binnen twee weken na kennisgeving aan de betrokken entiteit een vergunning verleend voor aansluitingen op het transmissienet of het distributienet voor:\n1° warmtepompen met een maximaal elektrisch vermogen van 12 kilowatt;\n2° warmtepompen met een maximaal elektrisch vermogen van 50 kilowatt die zijn geïnstalleerd door zelfverbruikers van hernieuwbare energie, op voorwaarde dat het elektrisch vermogen van een opwekkingsinstallatie voor hernieuwbare elektriciteit van de zelfverbruiker van hernieuwbare energie minstens 60 procent van het elektrisch vermogen van de warmtepomp bedraagt."}],"actor":{"text":"Applicant for an environmental permit for a heat pump (installer or building owner); the grid entity notified of a connection.","evidenceIds":["e1","e2"]},"action":{"text":"The permit procedure for heat pumps has a maximum duration, and the grid connection of small heat pumps is permitted within two weeks of notification.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The two-week grid-connection rule yields to justified safety concerns, further works needed for grid connections or technical incompatibility of system components.","evidenceIds":["e2"]}],"timing":[{"text":"Permit procedure: at most one month (heat pumps below 50 MW), at most three months for ground-source heat pumps.","evidenceIds":["e1"]},{"text":"Grid connection: permit within two weeks of notification for the listed heat pumps.","evidenceIds":["e2"]}],"quantities":[{"text":"Thresholds: below 50 MW for the one-month procedure; 12 kW electrical; 50 kW for self-consumers with renewable generation of at least 60 % of the heat pump's electrical power.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 114/8 is shown in its version from 6 April 2026 to 31 December 2099 (Codex version 1541289). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 114/8 (Codex version 1541299) with start date 2100-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here. That version refers to art. 34 instead of arts. 32 and 46.","Whether a heat pump needs an environmental permit or notification at all (classification list, rubrics; borehole rules) and the grid operator's own connection rules were not researched. Outdoor units are often exempt from an urban-development permit under the permit-free acts decree (arts. 2.1, 8°/1 and 3.1, 7°/2; see the companion propositions).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-677c1046-23cf-4c04-a947-a2af4639bcd8

- inputSha256: `5838f242762954f3e4ee5182513916234e4fd4b9235ae5cd4a12ddfbb7fcaa9e`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-5cc40fe1501d0f3f76e969af (context), flemish-permit-decree-2014/p-45b4f911689dbc9966624b79 (cited), flemish-permit-decree-2014/p-65c7232e9460c88cb012e0cc (context), flemish-permit-decree-2014/p-353f4bf25bd0467f8fafcd48 (context), flemish-permit-decree-2014/p-bc34a601f20217a7a3181332 (cited), flemish-permit-decree-2014/p-efea9edaa553b4aeee1ad8b9 (cited), flemish-permit-decree-2014/p-260c36db8dde7ea98da82e37 (context), flemish-permit-decree-2014/p-d76319c98927bbee9ebd08b4 (context), flemish-permit-decree-2014/p-490658e7c258269326a52f8c (cited), flemish-permit-decree-2014/p-64913ff77d847c8af5c24eb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-677c1046-23cf-4c04-a947-a2af4639bcd8","kind":"financial","title":"Environmental Permit Decree art. 77, §§ 1, 4 and 5 (version from 20 August 2026): for charges in kind under art. 75, § 3, 1° to 3°, the permit holder provides a financial guarantee before the works start (not for subdivision permits); it covers the full estimated cost of the charges unless the authority lowers it for the beneficiary's financial situation, never below half; it can be provided through the Deposit and Consignment Office or a financial institution's surety, is released pro rata up to 60 % as the charge works are carried out and in full only after provisional acceptance, becomes claimable if the deadlines for the charges are missed or the permit lapses after partial execution, and is released without execution only if the permit lapsed and nothing was carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 1. Voor de lasten in natura, vermeld in artikel 75, § 3, 1° tot en met 3°, verleent de houder van de vergunning die daarop betrekking heeft, een financiële waarborg vóór er met de werken gestart wordt. Deze verplichting geldt niet voor omgevingsvergunningen voor het verkavelen van gronden, vermeld in artikel 5, 1°, b)."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"De waarborg dekt de volledige geraamde kostprijs van de lasten, vermeld in het eerste lid, behalve als kan worden vastgesteld dat de financiële toestand van de begunstigde van de vergunning dat niet toelaat. De bevoegde overheid kan die dekking verminderen tot een niveau dat aanvaardbaar is voor de financiële toestand van de begunstigde van de vergunning, maar de waarborg mag niet kleiner zijn dan de helft van de geraamde kosten van de lasten."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"De waarborg kan worden geleverd met een borgstelling via een overschrijving op de Deposito- en Consignatiekas of door een financiële instelling borg te laten staan voor het bedrag van het project."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"De waarborg kan worden vrijgemaakt naarmate de als lasten opgelegde handelingen en werken worden uitgevoerd, in verhouding tot de investeringen die in het kader van de lasten al zijn verricht, tegen maximaal 60% van de totale waarde, waarbij het saldo pas wordt vrijgemaakt als de bevoegde overheid of haar gemachtigde die handelingen en werken voorlopig opgeleverd heeft."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-bc34a601f20217a7a3181332","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 4. De waarborg is in de volgende gevallen opeisbaar of van rechtswege door de bevoegde overheid verworven ten belope van de waarde van de lasten die nog niet uitgevoerd zijn:\n1° bij niet-naleving van de uitvoeringstermijnen voor de lasten, vermeld in de definitief uitvoerbare vergunning, waartegen geen beroep meer mogelijk is bij de Raad voor Vergunningsbetwistingen;\n2° als de vergunning waarvoor lasten werden opgelegd, vervalt na gedeeltelijk te zijn uitgevoerd."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-efea9edaa553b4aeee1ad8b9","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 5. De waarborg kan zonder uitvoering van de lasten alleen worden vrijgemaakt als de vergunning waarvoor de lasten werden opgelegd, vervallen is en het project niet of zelfs niet gedeeltelijk werd uitgevoerd."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-490658e7c258269326a52f8c","versionId":"1548805","versionStart":"2026-08-20","quote":"1° de verwezenlijking of de renovatie van groene ruimten, ruimten voor openbaar nut, openbare gebouwen, infrastructuur om de mobiliteit, nutsvoorzieningen of woningen op kosten van de vergunninghouder te verbeteren."}],"actor":{"text":"Holder of an environmental permit with charges in kind under art. 75, § 3, 1° to 3° (for example green spaces, public buildings, mobility infrastructure, utilities or housing at the holder's cost).","evidenceIds":["e1","e7"]},"action":{"text":"Provides a financial guarantee covering the estimated cost of the charges before the works start.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The guarantee can take the form of a surety through a transfer to the Deposit and Consignment Office (Deposito- en Consignatiekas) or a financial institution standing surety.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not required for environmental permits for the subdivision of land (art. 5, 1°, b)).","evidenceIds":["e1"]},{"text":"The authority can lower the coverage to a level acceptable for the beneficiary's financial situation.","evidenceIds":["e2"]}],"timing":[{"text":"The guarantee must be provided before the works start (vóór er met de werken gestart wordt).","evidenceIds":["e1"]},{"text":"Release pro rata as the charge works are carried out; the balance only after provisional acceptance (voorlopige oplevering) by the authority or its delegate.","evidenceIds":["e4"]},{"text":"Claimable for the value of unexecuted charges if the execution deadlines in the final permit are missed or the permit lapses after partial execution; released without execution only if the permit lapsed and the project was not even partly carried out.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Coverage: full estimated cost of the charges, never less than half of it.","evidenceIds":["e2"]},{"text":"Pro rata release up to at most 60 % of the total value.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 77 is shown in its version from 20 August 2026 (Codex version 1548806, no end date given); art. 75, § 3 (p-490658e7c258269326a52f8c) is outside this batch and cited as context; §§ 2 (one guarantee for several charges) and 3 ('...') of art. 77 were read. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 75 itself (which charges may be imposed, in which cases) was not researched in full.","For Flie: a project may record that a permit imposes charges and whether the guarantee was provided, as office data the company enters; a start-of-works checklist may remind the office, but Flie must not block workers or claim that the guarantee condition is met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443

- inputSha256: `0778e67844139b0b8960367a5bfb1822e5bd4d8c1729353c69882f65ed42e2bc`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-a8f582a1ac767e2707e7c210 (context), flemish-permit-decree-2014/p-439e19c122737de7e5d6d8d2 (cited), flemish-permit-decree-2014/p-30d825706d773591805c1f56 (context), flemish-permit-decree-2014/p-86fd43869f5740214e927539 (cited), flemish-permit-decree-2014/p-3cf131a470d64b9303345ef6 (context), vcro-codex/p-1b30f842e08f7ab5cd26db95 (context), vcro-codex/p-beb8d2f508151fce5603d3dd (cited), vcro-codex/p-95045fabc576110f3e8c2fa3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443","kind":"amendment","title":"Environmental Permit Decree art. 346 (replacing VCRO art. 5.3.1; text from 23 February 2017): an urban-planning certificate (stedenbouwkundig attest) indicates on the basis of a plan whether a planned project for urban-development acts or subdivision can reasonably pass the test of planning rules, subdivision rules and good spatial planning; it is issued by the authority competent under art. 15 of the Environmental Permit Decree and cannot lead to an exemption from a permit application; it remains valid for two years from its issue (§ 3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-439e19c122737de7e5d6d8d2","versionId":"1254887","versionStart":"2017-02-23","quote":"§ 1. Het stedenbouwkundig attest geeft op basis van een plan aan of een overwogen project voor stedenbouwkundige handelingen of voor het verkavelen van gronden in redelijkheid de toets aan de stedenbouwkundige voorschriften, de eventuele verkavelingsvoorschriften en een goede ruimtelijke ordening zal kunnen doorstaan."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-439e19c122737de7e5d6d8d2","versionId":"1254887","versionStart":"2017-02-23","quote":"Het stedenbouwkundig attest kan niet leiden tot de vrijstelling van een vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-439e19c122737de7e5d6d8d2","versionId":"1254887","versionStart":"2017-02-23","quote":"Het wordt afgeleverd door de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 betreffende de omgevingsvergunning."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-86fd43869f5740214e927539","versionId":"1254887","versionStart":"2017-02-23","quote":"§ 3. Het stedenbouwkundig attest blijft geldig gedurende twee jaar vanaf het ogenblik van de uitreiking ervan."},{"id":"e5","sourceId":"vcro-codex","passageId":"p-beb8d2f508151fce5603d3dd","versionId":"1257114","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"Het stedenbouwkundig attest kan niet leiden tot de vrijstelling van een vergunningsaanvraag."}],"actor":{"text":"Person who obtains an urban-planning certificate for a planned project.","evidenceIds":["e1"]},"action":{"text":"May rely on the certificate as an indication of whether the project can pass the planning test, but must still apply for the permit: the certificate never exempts from a permit application.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The certificate is issued by the authority competent under art. 15 of the Environmental Permit Decree.","evidenceIds":["e3"]}],"timing":[{"text":"The certificate remains valid for two years from the moment it is issued.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 346 is an amending provision shown in its text from 23 February 2017 (Codex version 1254887). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 346 is the amending text. The consolidated VCRO is archived (vcro-codex, SHA-256 ef1c1d24…): its art. 5.3.1 in the version from 23 February 2017 (Codex version 1257114) has the same wording in §§ 1 to 4, and one sentence of it is quoted. § 2 (when the certificate's findings bind the later decision) was read as context. The VCRO archive also holds a future version with the placeholder start 3000-01-01 that refers to art. 17 instead of art. 15 of the Environmental Permit Decree; it is not covered here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-71fb303c-ed3c-44b4-9396-f747b9547572

- inputSha256: `4f5e7dc98d5b3036653d6bd22da2fdf83d382b8ee13b2855473d042b60ca35f1`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-efe110801206671de2f27bd1 (context), flemish-permit-decree-2014/p-7453253ee3de7e8fc781b5f9 (cited), flemish-permit-decree-2014/p-9a61cda6f0618bc8960c4ad2 (cited), flemish-permit-decree-2014/p-40ba467316b91f1ae3f55dfa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71fb303c-ed3c-44b4-9396-f747b9547572","kind":"deadline","title":"Environmental Permit Decree art. 114/7 (version from 6 April 2026): the permit procedure for installing solar-energy equipment and co-located energy storage on existing or future artificial structures whose primary purpose is not solar production or storage (artificial water surfaces excluded) lasts at most three months and needs no specific EIA under DABM art. 4.3.3, except for projects in, at or on protected heritage; for solar equipment of 100 kW or less the procedure lasts at most one month and, without a decision within that month, the permit is deemed granted, provided the capacity does not exceed the existing grid-connection capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-7453253ee3de7e8fc781b5f9","versionId":"1541288","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"§1. Met behoud van de toepassing van artikel 32 en 46 van dit decreet, duurt de vergunningsprocedure, vermeld in artikel 114/3, §1, van dit decreet, voor de installatie van apparatuur voor zonne-energie en energieopslag op één locatie, met inbegrip van in gebouwen geïntegreerde zonne-energie-installaties, in bestaande of toekomstige kunstmatige constructies, met uitzondering van kunstmatige wateroppervlakken, niet langer dan drie maanden, op voorwaarde dat het primaire doel van dergelijke kunstmatige constructies niet de productie van zonne-energie of energieopslag is."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-7453253ee3de7e8fc781b5f9","versionId":"1541288","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"wordt een dergelijke installatie van apparatuur voor zonne-energie vrijgesteld van het vereiste om, als van toepassing, een specifieke milieubeoordeling uit te voeren op grond van artikel 4.3.3 van het DABM."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-7453253ee3de7e8fc781b5f9","versionId":"1541288","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"Het eerste lid geldt niet voor projecten in, aan of op beschermd erfgoed."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-9a61cda6f0618bc8960c4ad2","versionId":"1541288","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"§2. De omgevingsvergunningsprocedure voor de installatie van apparatuur voor zonne-energie met een vermogen van 100 kilowatt of minder, ook voor zelfverbruikers van hernieuwbare energie en hernieuwbare-energiegemeenschappen, duurt niet langer dan één maand."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-9a61cda6f0618bc8960c4ad2","versionId":"1541288","versionStart":"2026-04-06","versionEnd":"2099-12-31","quote":"Het uitblijven van een beslissing binnen de maand na de datum dat de omgevingsvergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij afwezigheid van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten, leidt ertoe dat de vergunning wordt geacht te zijn verleend, op voorwaarde dat de capaciteit van de apparatuur voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt."}],"actor":{"text":"Applicant for an environmental permit for solar-energy equipment (installer or building owner) and the competent authority.","evidenceIds":["e1","e4"]},"action":{"text":"The permit procedure for solar equipment on artificial structures may last at most three months (one month for 100 kW or less), without a specific EIA.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The artificial structure's primary purpose is not solar production or energy storage; artificial water surfaces are excluded.","evidenceIds":["e1"]},{"text":"Deemed grant for 100 kW or less only if the equipment's capacity does not exceed the existing distribution-grid connection capacity.","evidenceIds":["e5"]}],"exceptions":[{"text":"The first subparagraph of § 1 (the three-month maximum and the exemption from a specific environmental assessment) does not apply to projects in, at or on protected heritage.","evidenceIds":["e3"]}],"timing":[{"text":"At most three months; at most one month for equipment of 100 kW or less, with a deemed grant if no decision follows within the month after the application is declared admissible and complete (or the thirtieth day after filing or completion).","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"Threshold of 100 kilowatt for the one-month procedure.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 114/7 is shown in its version from 6 April 2026 to 31 December 2099 (Codex version 1541288); § 2 (p-9a61cda6f0618bc8960c4ad2) is outside this batch and cited as context. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 114/7 (Codex version 1541298) with start date 2100-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here. That version refers to art. 34 instead of arts. 32 and 46.","Many rooftop and façade solar installations need no permit at all under the permit-free acts decree (arts. 2.1, 3° and 3.1, 3°; see the companion propositions); these maximum durations matter only where a permit is needed. The scope of art. 114/3, § 1, was not read.","For Flie: an installer's project may record the filing and admissibility dates as office data; Flie must not show a permit as deemed granted.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7f7d77c8-fafa-42d2-b597-47032ead75c3

- inputSha256: `dda8e7ee718a61beb9fd650607a99bea1f645345c1251bff13f4eb17a648ca6b`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context), flemish-notification-acts-decree-2010-07-16/p-4d25e3c44bb76cb30901e389 (context), flemish-notification-acts-decree-2010-07-16/p-c97c9a9449c0a1db93654e31 (cited), flemish-notification-acts-decree-2010-07-16/p-31d6dcff8396e224d3ce527a (cited), flemish-notification-acts-decree-2010-07-16/p-41300dd33b0b66c37da2988f (cited), flemish-notification-acts-decree-2010-07-16/p-df4d1f2d00425ef4cf6fb3b8 (context), flemish-notification-acts-decree-2010-07-16/p-41ea66e65c81b14daca68b97 (context), flemish-notification-acts-decree-2010-07-16/p-812251d85485fa8123cca19a (cited), flemish-notification-acts-decree-2010-07-16/p-f5a5ffa7c30a440032a8a4fe (context), flemish-notification-acts-decree-2010-07-16/p-23984652745fb2d09e8027ba (cited), flemish-notification-acts-decree-2010-07-16/p-3fb5bd4665cf8f495056cfd5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f7d77c8-fafa-42d2-b597-47032ead75c3","kind":"reference","title":"Flemish notification decree of 16 July 2010, art. 6 (operative, version from 23 February 2017) and the 2010 report to the government: an exemption from the planning permit or its replacement by a notification applies without prejudice to other regulations; sectoral duties (aviation easements, building lines, the water test, environmental permits, building-free strips along watercourses, railways, pipelines and utilities such as gas pipes, pedestrian-road rules, fire prevention, protected heritage, nature permits, the Civil Code) remain and may still need their own authorisation or permit, and the client must check that notified works comply with the planning rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c97c9a9449c0a1db93654e31","quote":"Een belangrijk principe bij beide besluiten is dat deze gelden onverminderd andere regelgeving."},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c97c9a9449c0a1db93654e31","quote":"Het is niet zo dat verplichtingen opgelegd door sectorale regelgeving automatisch ophouden te bestaan omdat de stedenbouwkundige vergunningsplicht in een aantal gevallen wegvalt of vervangen wordt door de meldingsplicht."},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c97c9a9449c0a1db93654e31","quote":"- de regelgeving inzake bouwvrije stroken en erfdienstbaarheden langs waterlopen, spoorlijnen, leidingen en nutsvoorzieningen (bijvoorbeeld gasleidingen);"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-31d6dcff8396e224d3ce527a","quote":"In dergelijke situaties zal bij een vrijstelling of een melding toch nog een machtiging of vergunning bekomen moeten worden voor wat deze regelgeving betreft."},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-41300dd33b0b66c37da2988f","quote":"Het is zeer belangrijk dat de rechtonderhorige zich realiseert dat in de gevallen waar de stedenbouwkundige vergunningsplicht wegvalt, er nog een andere machtigings- of vergunningsplicht kan gelden."},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-812251d85485fa8123cca19a","quote":"De bouwheer heeft hierin de verplichting na te gaan of de werken conform de stedenbouwkundige voorschriften zijn."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-23984652745fb2d09e8027ba","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt."},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"(4)<BVR 2015-11-27/29, art. 661, 009; Inwerkingtreding : 23-02-2017>"}],"actor":{"text":"Clients (bouwheren) and the contractors executing works that are exempt from a planning permit or subject only to notification.","evidenceIds":["e7"]},"action":{"text":"Still comply with sectoral rules and obtain any separate authorisation they require, and check that notified works conform to the planning rules.","evidenceIds":["e1","e2","e3","e5","e6","e7"]},"conditions":[{"text":"Examples given: building-free strips and easements along watercourses, railways, pipelines and utilities (for example gas pipes), protected heritage with its own authorisation system, fire prevention and environmental permits.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Art. 6, first subparagraph, in its wording from 23 February 2017.","evidenceIds":["e9"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","Apart from art. 6, the quoted passages are the 2010 report to the Flemish Government explaining the original notification and permit-free acts decrees: explanatory, not operative, and written for the 2010 regime; the listed laws (for example the 1985 environmental permit decree) have since been replaced. The principle is repeated in the operative art. 6 (\"met behoud van de toepassing van de andere regelgeving\").","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86

- inputSha256: `0f3b861fe2ae4322e607f0d0784602efc69f2afa5fa391a6aa930648b84db37a`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-d1588154ee4060d3068365af (context), flemish-permit-decree-2014/p-9856e452169670efc4733eea (cited), flemish-permit-decree-2014/p-72c994614513dcb9b281b3f4 (context), flemish-permit-decree-2014/p-f0046b67956f7b92789e26e3 (context), flemish-permit-decree-2014/p-1dd1060a16d434ee26a4d8d2 (cited), flemish-permit-decree-2014/p-0c200269f70319e1d1e85938 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86","kind":"deadline","title":"Environmental Permit Decree art. 32, § 4 (version from 23 February 2024): if the competent authority takes no decision within the set or extended period, the environmental permit is deemed refused; the periods are only indicative (termijnen van orde) where the application results from a change of the classification list requiring an EIA, environmental safety report or appropriate assessment, in which case operation may continue until a final decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-9856e452169670efc4733eea","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-9856e452169670efc4733eea","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-1dd1060a16d434ee26a4d8d2","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:\n1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;\n2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is."}],"actor":{"text":"Applicant for an environmental permit and the competent authority (art. 15).","evidenceIds":["e1","e3"]},"action":{"text":"Silence of the authority beyond the decision period counts as a refusal of the permit, not as a grant.","evidenceIds":["e1"]},"exceptions":[{"text":"For applications caused by a change of the classification list that requires an EIA, safety report or appropriate assessment, the periods are indicative and the operation may continue until a final decision.","evidenceIds":["e2"]}],"timing":[{"text":"Decision period in § 1: 105 days without, 120 days with an advice of an environmental permit commission (as possibly extended under the article).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 32 is shown in its version from 23 February 2024 (Codex version 1495836); § 1 (p-1dd1060a16d434ee26a4d8d2) is outside this batch and cited as context; §§ 2, 3 and 6 to 8 (start of the period, extension) were not read in full. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 32 (Codex version 1513472 and 1513473) with start date 3000-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here.","Art. 32 is read as governing the ordinary procedure in first instance; the corresponding rules for the simplified procedure and for appeal were not researched here. Special maximum durations for renewable-energy projects (arts. 114/3 to 114/8) apply 'met behoud van de toepassing van artikel 32 en 46'.","For Flie: no permit may be shown as granted because the authority did not answer; a project's permit status is information the company enters.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-decree-2014 p-efea9edaa553b4aeee1ad8b9 (cited by lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55, lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 5. De waarborg kan zonder uitvoering van de lasten alleen worden vrijgemaakt als de vergunning waarvoor de lasten werden opgelegd, vervallen is en het project niet of zelfs niet gedeeltelijk werd uitgevoerd.
```

### flemish-permit-decree-2014 p-260c36db8dde7ea98da82e37 (cited by lk-023a3e35-0ac8-4fcd-90c2-e9b693d7ca55, lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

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

### flemish-permit-decree-2014 p-d91ce628abcbcabaf9203a23 (context by lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7)

```text
§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten.
Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte.
Als de gevallen, vermeld in paragraaf 1 of 2/1, alleen betrekking hebben op een gedeelte van de kleinhandelsactiviteiten, vervalt de omgevingsvergunning alleen voor dat gedeelte.
```

### flemish-permit-decree-2014 p-b2c06420749bd1db6615ee92 (cited by lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7)

```text
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1 worden geschorst zolang een beroep tot vernietiging van de omgevingsvergunning aanhangig is bij de Raad voor Vergunningsbetwistingen, overeenkomstig hoofdstuk 9 behoudens indien de vergunde handelingen in strijd zijn met een vóór de definitieve uitspraak van de Raad van kracht geworden ruimtelijk uitvoeringsplan. In dat laatste geval blijft het eventuele recht op planschadevergoeding desalniettemin behouden.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de archeologische opgraving, omschreven in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 van het Onroerenderfgoeddecreet van 12 juli 2013 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 van het Onroerenderfgoeddecreet van 12 juli 2013, met een maximumtermijn van een jaar vanaf de aanvangsdatum van de archeologische opgraving.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de bodemsaneringswerken van een bodemsaneringsproject waarvoor de OVAM overeenkomstig artikel 50, § 1, van het Bodemdecreet van 27 oktober 2006 een conformiteitsattest heeft afgeleverd, met een maximumtermijn van drie jaar vanaf de aanvangsdatum van de bodemsaneringswerken.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst zolang een bekrachtigde beveiligingsmaatregel als vermeld in artikel 63, § 2, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die de staking van handelingen oplegt, niet wordt opgeheven door de bevoegde toezichthouder of herstelinstantie, hetzij niet wordt opgeheven bij een in kracht van gewijsde gegane beslissing. De schorsing eindigt van rechtswege wanneer geen opheffing van de beveiligingsmaatregel wordt gevorderd of geen opheffing ervan wordt gedaan door de bevoegde toezichthouder of herstelinstantie binnen een termijn van twee jaar vanaf de bekrachtiging van de beveiligingsmaatregel.
```

### flemish-permit-decree-2014 p-ee5bdd5c2b1652da4e1b9e70 (context by lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7)

```text
Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024.
```

### flemish-permit-decree-2014 p-9a61cda6f0618bc8960c4ad2 (cited by lk-40a94f8b-ce18-4c58-ae5f-5694ea64f799, lk-71fb303c-ed3c-44b4-9396-f747b9547572)

```text
§2. De omgevingsvergunningsprocedure voor de installatie van apparatuur voor zonne-energie met een vermogen van 100 kilowatt of minder, ook voor zelfverbruikers van hernieuwbare energie en hernieuwbare-energiegemeenschappen, duurt niet langer dan één maand. Het uitblijven van een beslissing binnen de maand na de datum dat de omgevingsvergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij afwezigheid van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten, leidt ertoe dat de vergunning wordt geacht te zijn verleend, op voorwaarde dat de capaciteit van de apparatuur voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt.
```

### flemish-permit-decree-2014 p-40ba467316b91f1ae3f55dfa (cited by lk-40a94f8b-ce18-4c58-ae5f-5694ea64f799, lk-71fb303c-ed3c-44b4-9396-f747b9547572)

```text
Met behoud van de toepassing van artikel 32 en 46, duurt de omgevingsvergunningsprocedure voor de installatie van warmtepompen van minder dan 50 megawatt niet langer dan één maand. In het geval van bodemwarmtepompen, duurt de omgevingsvergunningsprocedure niet langer dan drie maanden.
Tenzij er gerechtvaardigde veiligheidsoverwegingen zijn, verdere werkzaamheden nodig zijn voor netaansluitingen of sprake is van technische incompatibiliteit van de systeemonderdelen, wordt binnen twee weken na kennisgeving aan de betrokken entiteit een vergunning verleend voor aansluitingen op het transmissienet of het distributienet voor:
1° warmtepompen met een maximaal elektrisch vermogen van 12 kilowatt;
2° warmtepompen met een maximaal elektrisch vermogen van 50 kilowatt die zijn geïnstalleerd door zelfverbruikers van hernieuwbare energie, op voorwaarde dat het elektrisch vermogen van een opwekkingsinstallatie voor hernieuwbare elektriciteit van de zelfverbruiker van hernieuwbare energie minstens 60 procent van het elektrisch vermogen van de warmtepomp bedraagt.
Alle uit de omgevingsvergunningsprocedures voortvloeiende beslissingen worden in overeenstemming met dit decreet openbaar gemaakt.
```

### flemish-permit-decree-2014 p-4edd7a5284e6555d170ba3ae (context by lk-40a94f8b-ce18-4c58-ae5f-5694ea64f799)

```text
De planning, bouw en exploitatie van installaties voor de productie van hernieuwbare energie, de aansluiting van dergelijke installaties op het net, het bijbehorende net zelf en de opslagactiva worden vermoed van hoger belang te zijn en de menselijke gezondheid en de openbare veiligheid of de veiligheid van de mens te dienen, als rechtmatige belangen in afzonderlijke gevallen worden afgewogen voor de toepassing van artikel 36ter, §5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 1.7.2.5.4 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
```

### flemish-permit-decree-2014 p-5cc40fe1501d0f3f76e969af (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 5. ...
```

### flemish-permit-decree-2014 p-45b4f911689dbc9966624b79 (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 1. Voor de lasten in natura, vermeld in artikel 75, § 3, 1° tot en met 3°, verleent de houder van de vergunning die daarop betrekking heeft, een financiële waarborg vóór er met de werken gestart wordt. Deze verplichting geldt niet voor omgevingsvergunningen voor het verkavelen van gronden, vermeld in artikel 5, 1°, b).
De waarborg dekt de volledige geraamde kostprijs van de lasten, vermeld in het eerste lid, behalve als kan worden vastgesteld dat de financiële toestand van de begunstigde van de vergunning dat niet toelaat. De bevoegde overheid kan die dekking verminderen tot een niveau dat aanvaardbaar is voor de financiële toestand van de begunstigde van de vergunning, maar de waarborg mag niet kleiner zijn dan de helft van de geraamde kosten van de lasten.
De waarborg kan worden geleverd met een borgstelling via een overschrijving op de Deposito- en Consignatiekas of door een financiële instelling borg te laten staan voor het bedrag van het project.
De waarborg kan worden vrijgemaakt naarmate de als lasten opgelegde handelingen en werken worden uitgevoerd, in verhouding tot de investeringen die in het kader van de lasten al zijn verricht, tegen maximaal 60% van de totale waarde, waarbij het saldo pas wordt vrijgemaakt als de bevoegde overheid of haar gemachtigde die handelingen en werken voorlopig opgeleverd heeft.
```

### flemish-permit-decree-2014 p-65c7232e9460c88cb012e0cc (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 2. Als de uitvoering van diverse lasten financieel wordt gewaarborgd, hanteert de bevoegde overheid één waarborg voor de totaliteit van de lasten in kwestie, waarbij aangegeven wordt welk waarborggedeelte betrekking heeft op elke last afzonderlijk.
```

### flemish-permit-decree-2014 p-353f4bf25bd0467f8fafcd48 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 3. ...
```

### flemish-permit-decree-2014 p-bc34a601f20217a7a3181332 (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 4. De waarborg is in de volgende gevallen opeisbaar of van rechtswege door de bevoegde overheid verworven ten belope van de waarde van de lasten die nog niet uitgevoerd zijn:
1° bij niet-naleving van de uitvoeringstermijnen voor de lasten, vermeld in de definitief uitvoerbare vergunning, waartegen geen beroep meer mogelijk is bij de Raad voor Vergunningsbetwistingen;
2° als de vergunning waarvoor lasten werden opgelegd, vervalt na gedeeltelijk te zijn uitgevoerd.
```

### flemish-permit-decree-2014 p-d76319c98927bbee9ebd08b4 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 2. Die lasten vinden hun oorsprong in het voordeel dat de begunstigde van de omgevingsvergunning uit die vergunning haalt en in de bijkomende taken die de overheid door de uitvoering van de vergunning op zich neemt.
De lasten zijn redelijk in verhouding tot het vergunde project. Ze kunnen worden verwezenlijkt door toedoen van de aanvrager.
De bevoegde overheid kan een gefaseerde uitvoering van de lasten voorschrijven.
```

### flemish-permit-decree-2014 p-490658e7c258269326a52f8c (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 3. De lasten, vermeld in paragraaf 1, kunnen betrekking hebben op:
1° de verwezenlijking of de renovatie van groene ruimten, ruimten voor openbaar nut, openbare gebouwen, infrastructuur om de mobiliteit, nutsvoorzieningen of woningen op kosten van de vergunninghouder te verbeteren. Vóór er lasten voor nutsvoorzieningen worden opgelegd, vraagt de bevoegde overheid, de ambtenaar die ze gemachtigd heeft of in voorkomend geval de gemeentelijke omgevingsambtenaar advies aan de nutsmaatschappijen die actief zijn in de gemeente waarin het voorwerp van de vergunning ligt. Daarbij wordt gestreefd naar het gelijktijdig aanleggen van nutsvoorzieningen, waardoor de hinder ten gevolge van die aanleg zo veel mogelijk wordt beperkt;
2° de bewerkstelliging van een vermenging van kavels die tegemoetkomen aan de behoeften van diverse maatschappelijke groepen op grond van de grootte van de kavels, respectievelijk de typologie, de kwaliteit, de vloeroppervlakte, het volume of de lokalenindeling van de woningen die erop opgericht worden, of van de op te stellen vaste of verplaatsbare constructies die voor bewoning kunnen worden gebruikt;
3° de gratis, vrij en onbelaste grondafstand bij eigendomsoverdracht van de in de vergunningsaanvraag vermelde openbare wegen, groene of verharde ruimten, openbare gebouwen, nutsvoorzieningen, of de gronden waarop die worden of zullen worden aangelegd;
4° de storting van een geldwaarde, bestemd voor het ruimtelijk beleid, op voorwaarde dat dit geregeld wordt in een stedenbouwkundige verordening als vermeld in artikel 2.3.1 en 2.3.2 van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-permit-decree-2014 p-64913ff77d847c8af5c24eb5 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 4. De lasten in natura, vermeld in paragraaf 3, 1° tot en met 3°, bevinden zich in of in de nabijheid van projecten die de lasten doen ontstaan. Ze worden in de vergunning bepaald op basis van de aard en de te verwachten gevolgen van het project.
De inkomsten van de financiële lasten, vermeld in paragraaf 3, 4°, worden door de bevoegde overheid aangewend voor het ruimtelijk beleid. De bevoegde overheid bewerkstelligt bij de opmaak van haar begrotingen dat ten minste een equivalent van de in het vorige begrotingsjaar doorgestorte inkomsten bestemd wordt binnen het ruimtelijke beleid, zoals in het bijzonder het voldoen van planschadevergoedingen en de aanwending van het instrument planologische ruil. Onder planologische ruil wordt verstaan: de omwisseling van gebiedsbestemmingen vanuit een samenhangende visie op de duurzame ruimtelijke ordening van het volledige plangebied.
De bevoegde overheid kan beslissen om de bedragen van de lasten van meerdere vergunningen aan te wenden om gelijke handelingen en werken te verwezenlijken, als geen enkele bijdrage afzonderlijk zou volstaan om de verwezenlijking ervan volledig te financieren.
```

### flemish-permit-decree-2014 p-a8f582a1ac767e2707e7c210 (context by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
In artikel 5.2.6, eerste lid, van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in punt 1° worden de woorden "stedenbouwkundige vergunning" vervangen door de woorden "omgevingsvergunning voor stedenbouwkundige handelingen";
2° in punt 5° wordt het woord "verkavelingsvergunning" vervangen door de woorden "omgevingsvergunning voor het verkavelen van gronden".
```

### flemish-permit-decree-2014 p-439e19c122737de7e5d6d8d2 (cited by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
Artikel 5.3.1 van dezelfde codex wordt vervangen door wat volgt:
"Art. 5.3.1. § 1. Het stedenbouwkundig attest geeft op basis van een plan aan of een overwogen project voor stedenbouwkundige handelingen of voor het verkavelen van gronden in redelijkheid de toets aan de stedenbouwkundige voorschriften, de eventuele verkavelingsvoorschriften en een goede ruimtelijke ordening zal kunnen doorstaan. Het wordt afgeleverd door de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Het stedenbouwkundig attest kan niet leiden tot de vrijstelling van een vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-30d825706d773591805c1f56 (context by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
§ 2. De bevindingen van het stedenbouwkundig attest kunnen bij het beslissende onderzoek over een aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden niet worden gewijzigd of tegengesproken, als:
1° in de periode waarin het stedenbouwkundig attest geldt, geen sprake is van substantiële wijzigingen van het betrokken terrein of wijzigingen van de stedenbouwkundige voorschriften of de eventuele verkavelingsvoorschriften;
2° de verplicht in te winnen adviezen of de tijdens het eventuele openbaar onderzoek ingediende standpunten, opmerkingen en bezwaren geen feiten of overwegingen aan het licht brengen waarmee bij de opmaak van het stedenbouwkundig attest geen rekening is gehouden;
3° het stedenbouwkundig attest niet is aangetast door manifeste materiële fouten.
```

### flemish-permit-decree-2014 p-86fd43869f5740214e927539 (cited by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
§ 3. Het stedenbouwkundig attest blijft geldig gedurende twee jaar vanaf het ogenblik van de uitreiking ervan.
```

### flemish-permit-decree-2014 p-3cf131a470d64b9303345ef6 (context by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
§ 4. De Vlaamse Regering kan nadere formele en procedurele regels bepalen voor de toepassing van dit artikel.".
```

### vcro-codex p-1b30f842e08f7ab5cd26db95 (context by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
...
```

### vcro-codex p-beb8d2f508151fce5603d3dd (cited by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
§ 1. Het stedenbouwkundig attest geeft op basis van een plan aan of een overwogen project voor stedenbouwkundige handelingen of voor het verkavelen van gronden in redelijkheid de toets aan de stedenbouwkundige voorschriften, de eventuele verkavelingsvoorschriften en een goede ruimtelijke ordening zal kunnen doorstaan. Het wordt afgeleverd door de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Het stedenbouwkundig attest kan niet leiden tot de vrijstelling van een vergunningsaanvraag.
```

### vcro-codex p-95045fabc576110f3e8c2fa3 (context by lk-68d2055a-8a37-4a0b-ac5a-1f6178b67443)

```text
§ 2. De bevindingen van het stedenbouwkundig attest kunnen bij het beslissende onderzoek over een aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden niet worden gewijzigd of tegengesproken, als:
1° in de periode waarin het stedenbouwkundig attest geldt, geen sprake is van substantiële wijzigingen van het betrokken terrein of wijzigingen van de stedenbouwkundige voorschriften of de eventuele verkavelingsvoorschriften;
2° de verplicht in te winnen adviezen of de tijdens het eventuele openbaar onderzoek ingediende standpunten, opmerkingen en bezwaren geen feiten of overwegingen aan het licht brengen waarmee bij de opmaak van het stedenbouwkundig attest geen rekening is gehouden;
3° het stedenbouwkundig attest niet is aangetast door manifeste materiële fouten.
```

### flemish-permit-decree-2014 p-efe110801206671de2f27bd1 (context by lk-71fb303c-ed3c-44b4-9396-f747b9547572)

```text
Met behoud van de toepassing van artikel 32 en 46, duurt, als de repowering van een elektriciteitscentrale die gebruik maakt van hernieuwbare energie niet leidt tot een verhoging van de capaciteit van een elektriciteitscentrale die gebruik maakt van hernieuwbare energie met meer dan 15 procent, en zonder afbreuk te doen aan enige beoordeling van eventuele milieueffecten die zijn vereist op grond van het tweede lid, de omgevingsvergunningsprocedure voor aansluitingen op het transmissienet of het distributienet niet langer dan drie maanden na de aanvraag bij de betrokken entiteit, tenzij er sprake is van gerechtvaardigde veiligheidsoverwegingen of technische incompatibiliteit met de systeemonderdelen.
Als de repowering van een elektriciteitscentrale die gebruik maakt van hernieuwbare energie onderworpen is aan de screeningprocedure, die is bepaald in artikel 114/4, §4, van dit decreet, aan de vaststelling of het project een milieubeoordeling vereist of aan een milieubeoordeling op grond van artikel 4.3.3 van het DABM, wordt een dergelijke screeningsprocedure, vaststelling of milieubeoordeling beperkt tot de potentiële effecten van een wijziging of uitbreiding ten opzichte van het oorspronkelijke project.
Als de repowering van zonne-energie-installaties geen extra ruimte inneemt en de voor de oorspronkelijke installatie op zonne-energie vereiste mitigerende milieumaatregelen worden nageleefd, wordt het project vrijgesteld van enig toepasselijke vereiste om, als van toepassing, een screeningproces als bepaald in artikel 114/4, §4, van dit decreet, te ondergaan, te bepalen of voor het project een milieubeoordeling vereist is, of een milieubeoordeling uit te voeren op grond van artikel 4.3.3 van het DABM.
```

### flemish-permit-decree-2014 p-7453253ee3de7e8fc781b5f9 (cited by lk-71fb303c-ed3c-44b4-9396-f747b9547572)

```text
§1. Met behoud van de toepassing van artikel 32 en 46 van dit decreet, duurt de vergunningsprocedure, vermeld in artikel 114/3, §1, van dit decreet, voor de installatie van apparatuur voor zonne-energie en energieopslag op één locatie, met inbegrip van in gebouwen geïntegreerde zonne-energie-installaties, in bestaande of toekomstige kunstmatige constructies, met uitzondering van kunstmatige wateroppervlakken, niet langer dan drie maanden, op voorwaarde dat het primaire doel van dergelijke kunstmatige constructies niet de productie van zonne-energie of energieopslag is. In afwijking van artikel 4.3.3 van het DABM en bijlage 2, rubriek 3, a) en b), alleen of in samenhang met rubriek 13, bij het m.e.r.-besluit van 24 oktober 2025, wordt een dergelijke installatie van apparatuur voor zonne-energie vrijgesteld van het vereiste om, als van toepassing, een specifieke milieubeoordeling uit te voeren op grond van artikel 4.3.3 van het DABM.
Het eerste lid geldt niet voor projecten in, aan of op beschermd erfgoed.
```

### flemish-notification-acts-decree-2010-07-16 p-4e2a308ddba84d3b1e4f77d3 (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
(2)<BVR 2022-11-25/07, art. 23, 012; Inwerkingtreding : 01-01-2023>
(3)<BVR 2025-07-18/05, art. 3, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-faca9d0c88ea1099bd6b3730 (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 6.[4 De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is.]4
De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn, in voorlopig of definitief beschermde [2 cultuurhistorische]2 landschappen, [1 ...]1 in voorlopig of definitief beschermde stads- en dorpsgezichten, of in voorlopig of definitief beschermde [2 archeologische sites]2.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden in [3 een afgebakende oeverzone als vermeld in [5 artikel 1.1.3., � 2, 46�, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, geco�rdineerd op 15 juni 2018]5]3, noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook.
----------
(1)<BVR 2013-07-12/34, art. 2, 003; Inwerkingtreding : 01-09-2013>
(2)<BVR 2014-05-16/42, art. 13.1.52, 005; Inwerkingtreding : 01-01-2015>
(3)<BVR 2015-02-27/14, art. 8, 006; Inwerkingtreding : 01-05-2015>
(4)<BVR 2015-11-27/29, art. 661, 009; Inwerkingtreding : 23-02-2017>
(5)<BVR 2019-04-26/48, art. 94, 010; Inwerkingtreding : 01-01-2019>
HOOFDSTUK 3. - Indienings- en betekeningswijze van de melding
```

### flemish-notification-acts-decree-2010-07-16 p-3418c190f7df04916ac1757f (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 7.
<Opgeheven bij BVR 2015-11-27/29, art. 662, 009; Inwerkingtreding : 23-02-2017>
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-notification-acts-decree-2010-07-16 p-4d25e3c44bb76cb30901e389 (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening bepaalt :
" Art. 4.2.3. De Vlaamse Regering bepaalt de lijst van de handelingen met een tijdelijk of occasioneel karakter of met een geringe ruimtelijke impact waarvoor in afwijking van artikel 4.2.1 geen stedenbouwkundige vergunning vereist is. "
Het besluit van de Vlaamse Regering van 14 april 2000 bevat reeds een lijst van vrijgestelde handelingen. Men zou er voor kunnen opteren om die lijst ongewijzigd te laten en eventueel aan te vullen.
Er wordt uitdrukkelijk voor gekozen dit niet te doen omwille van drie redenen :
- De lijst, die via verschillende aanvullingen tot stand gekomen is, heeft daardoor niet langer een logische opbouw. Het is een opsomming zonder structuur of logische volgorde;
- Bovendien is de lijst zeer gedetailleerd. Dit leidt ertoe dat " a contrario " alles wat niet letterlijk op die lijst staat, door sommigen onterecht als vergunningsplichtig wordt aangezien. Kenmerkend is de discussie enkele jaren geleden waarbij een rechter oordeelde dat omdat onbemande camera's niet letterlijk in het besluit vermeld stonden, deze als vergunningsplichtig moesten worden beschouwd terwijl het voor de administratie duidelijk was dat die onbemande camera's onder het verzamelbegrip " straatmeubilair " moesten gecatalogeerd worden. Daarom is het aangewezen meer met verzamelbegrippen te werken;
- Het is noodzakelijk om het bestaande besluit af te stemmen op het in te voeren besluit betreffende de meldingsplichtige handelingen.
Het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is, is daarom logischer opgebouwd door met duidelijke onderdelen te werken :
- handelingen in, aan en bij woningen;
- handelingen in, aan en bij andere gebouwen dan woningen;
- handelingen in industriegebied;
- handelingen in agrarisch gebied;
- groen;
- tijdelijke handelingen;
- wijzigingen van al ingerichte terreinen;
- publiciteit;
- openbaar domein;
- algemeen belang;
- telecommunicatie;
- afbraak.
```

### flemish-notification-acts-decree-2010-07-16 p-c97c9a9449c0a1db93654e31 (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Het uitgangspunt bij dit besluit is ook dat handelingen die nu reeds vrijgesteld zijn van vergunning in principe vrijgesteld blijven, voor zover dit de leesbaarheid en eenvoud van het besluit niet aantast.
Een belangrijk principe bij beide besluiten is dat deze gelden onverminderd andere regelgeving.
Het is niet zo dat verplichtingen opgelegd door sectorale regelgeving automatisch ophouden te bestaan omdat de stedenbouwkundige vergunningsplicht in een aantal gevallen wegvalt of vervangen wordt door de meldingsplicht.
De rechtsonderhorige moet beseffen dat deze verplichtingen in de meeste gevallen verplicht blijven, en dus uitgevoerd moeten worden. Zo kan er onder meer gewezen worden op de verplichtingen, opgenomen in volgende regelgeving en normen :
- de regelgeving inzake luchtvaart, in het bijzonder luchtvaarterfdienstbaarheden;
- het decreet van 8 mei 2009 houdende vaststelling en realisatie van de rooilijnen;
- het decreet integraal waterbeleid van 18 juli 2003, in het bijzonder de watertoets;
- het decreet van 28 juni 1985 betreffende de milieuvergunning en de uitvoeringsbesluiten;
- de regelgeving inzake bouwvrije stroken en erfdienstbaarheden langs waterlopen, spoorlijnen, leidingen en nutsvoorzieningen (bijvoorbeeld gasleidingen);
- de algemene bouwverordening inzake wegen voor voetgangersverkeer (bijvoorbeeld bij handelingen op het openbaar domein);
- normen inzake brandpreventie;
- de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, landschappen en archeologische sites;
- de natuurregelgeving (bijvoorbeeld de natuurvergunning);
- het Burgerlijk Wetboek;
- etc.
Hier spelen immers andere afwegingen een rol. Een voorbeeld hiervan is de brandpreventie. Zo ontslaat het vrijstellen van de stedenbouwkundige vergunningsplicht van bepaalde handelingen de exploitant van een bedrijf niet van andere niet-stedenbouwkundige verplichtingen of verantwoordelijkheden die verband houden met de bedrijfsvoering, zoals milieugerelateerde verplichtingen.
Vaak voorziet sectorale regelgeving immers in het opheffen van de eigen machtiging of vergunning op voorwaarde dat er een stedenbouwkundige vergunning wordt bekomen.
Bij die bepalingen wordt ervan uitgegaan dat de 'sectorale' toets onrechtstreeks gebeurt via de stedenbouwkundige vergunningsprocedure en de adviesverlening. Deze onrechtstreekse toetsing kon als voldoende garantie worden beschouwd. Dit is zo bij :
- de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, landschappen en archeologische sites;
- de natuurregelgeving (natuurvergunning).
```

### flemish-notification-acts-decree-2010-07-16 p-31d6dcff8396e224d3ce527a (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
In dergelijke situaties zal bij een vrijstelling of een melding toch nog een machtiging of vergunning bekomen moeten worden voor wat deze regelgeving betreft.
```

### flemish-notification-acts-decree-2010-07-16 p-41300dd33b0b66c37da2988f (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 1.2. van het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is, is hiervan concreet een weerslag. Het is zeer belangrijk dat de rechtonderhorige zich realiseert dat in de gevallen waar de stedenbouwkundige vergunningsplicht wegvalt, er nog een andere machtigings- of vergunningsplicht kan gelden.
Hierbij wint de sectorregelgeving aan belang.
Dit neemt niet weg dat er globaal een sterke verlaging van de administratieve lasten wordt doorgevoerd. Zo kan bijvoorbeeld worden verwezen naar bepaalde handelingen waarvoor de meldingsplicht wordt ingevoerd onder de strikte voorwaarde dat er voor de handeling in kwestie een milieuvergunning werd bekomen.
Volledigheidshalve dient te worden opgemerkt dat er bij zowel de vrijgestelde als de meldingsplichtige handelingen geen adviezen worden ingewonnen en er dus ook geen beoordeling wordt doorgevoerd op niveau van de individuele handeling.
Zoals bepaald in art. 4.2.2, � 1 van de Vlaamse Codex Ruimtelijke Ordening, kan de meldingsplicht niet worden ingevoerd voor handelingen gelegen in ruimtelijk kwetsbaar gebied.
In het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is, is geopteerd voor een meer genuanceerde benadering; de Vlaamse Codex Ruimtelijke Ordening laat dit overigens ook toe. In het besluit is voor elke vrijgestelde handeling afgewogen of de vrijstelling ook geldt in ruimtelijk kwetsbaar gebied.
Zo werd bijvoorbeeld geoordeeld dat binnenverbouwingen zonder stabiliteitswerken in een hoofdzakelijk vergund of vergund geachte woning wel aanvaardbaar zijn in deze gebieden aangezien de mogelijke impact uitgaat van de woning en niet van de uit te voeren aanpassingen. Omgekeerd geldt dat er wel een ruimtelijke impact mogelijk is bij de bouw van vrijstaande bijgebouwen bij een dergelijke woning in eenzelfde gebied.
Voor wat betreft de verhouding tussen het uitvoeringsbesluit betreffende de meldingsplichtige handelingen en het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is enerzijds en het besluit van de Vlaamse regering van 23 mei 2003 tot bepaling van de handelingen die vrijgesteld zijn van de medewerking van de architect anderzijds, geldt als uitgangspunt dat deze drie besluiten samen dienen te worden gelezen.
Voor handelingen die vrijgesteld zijn van de stedenbouwkundige vergunningsplicht geldt als principe dat de medewerking van de architect niet vereist is. Er wordt immers geen voorgaande toelating tot bouwen opgelegd (cfr. artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect).
Voor de meldingsplichtige handelingen wordt de verplichte medewerking van de architect bepaald door het besluit van de Vlaamse regering van 23 mei 2003. Bepaalde meldingsplichtige handelingen zullen de medewerking van een architect vereisen, andere zijn daarvan vrijgesteld. Artikel 4.2.2, � 6 van de Vlaamse Codex Ruimtelijke Ordening bepaalt immers dat de melding gelijkgesteld wordt met een voorafgaande toelating tot bouwen voor wat betreft de wet van 20 februari 1939.
Voor de vergunningsplichtige handelingen blijft de bestaande regeling m.b.t. de verplichte medewerking van de architect onverminderd van toepassing.
Om te bepalen of de handeling is vrijgesteld van de vergunningsplicht, dan wel onder de meldingsplicht ressorteert en of de medewerking van de architect verplicht is, kan het volgend vereenvoudigd stappenplan worden gevolgd :
1. Vergunningsplicht voorzien in de Vlaamse Codex Ruimtelijke Ordening ?
a. Ja : ga naar 2
b. Neen : ga naar 6
2. Vrijstelling voorzien in besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is ?
a. Ja : ga naar 6
b. Neen : ga naar 3
3. Meldingsplicht voorzien in het besluit betreffende de meldingsplichtige handelingen ?
a. Ja : ga naar 4
```

### flemish-notification-acts-decree-2010-07-16 p-df4d1f2d00425ef4cf6fb3b8 (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
b. Neen : ga naar 5
4. Verplichting medewerking architect in het besluit ter zake ?
a. Ja : melden met medewerking architect en ga naar 6
b. Neen : melden zonder medewerking architect en ga naar 6
5. Verplichting medewerking architect vereist conform het besluit ter zake ?
a. Ja : vergunningsaanvraag met medewerking architect en ga naar 6
b. Neen : vergunningsaanvraag zonder medewerking architect en ga naar 6
6. Uitvoering onder voorbehoud sectorale machtigingen of vergunningen en voorwaarden uit andere regelgeving.
In dit stappenplan wordt abstractie gemaakt van de mogelijkheid die gemeenten en provincies hebben om de vergunningsplichtige handelingen aan te vullen (nuance bij stap 1), om voor vrijgestelde handelingen de meldingsplicht in te voeren (nuance bij stap 2) en om voor meldingsplichtige handelingen de vergunningsplicht in te voeren (nuance bij stap 3). Deze mogelijkheden vloeien voort uit artikel 4.2.5. van de Vlaamse Codex Ruimtelijke Ordening.
Verder moet nog worden gewezen op de mogelijkheid dat gemeentelijke en provinciale verordeningen vastgesteld voor 1 september 2009 nog andere bepalingen kunnen bevatten waardoor bepaalde in het besluit opgenomen vrijgestelde handelingen mogelijks toch vergunningsplichtig kunnen zijn (zie artikel 4.2.6. van de Vlaamse Codex Ruimtelijke Ordening).
Tot slot wordt hierbij ook abstractie gemaakt van de decretaal voorziene meldingsplicht voor zorgwonen (artikel 4.2.4, � 1 van de Vlaamse Codex Ruimtelijke Ordening). Gemeenten kunnen bovendien in een gemeentelijke stedenbouwkundige verordening vastleggen in welke (delen van) bijzondere plannen van aanleg of verkavelingen de vrijstellingen primeren boven strengere voorwaarden opgenomen in die plannen en verkavelingen
BESLUIT MELDINGSPLICHTIGE HANDELINGEN
Artikelsgewijze bespreking
```

### flemish-notification-acts-decree-2010-07-16 p-41ea66e65c81b14daca68b97 (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 5.
Voor verbouwings- en uitbreidingswerkzaamheden aan een bestaand, hoofdzakelijk vergund industrieel of ambachtelijk bedrijf in industriegebied wordt de vergunningsplicht onder bepaalde voorwaarden vervangen door de meldingsplicht. Gelet op de aard en het karakter van industrieterreinen en op de restricties die in de voorwaarden van dit besluit worden gesteld, naar hoogtes en inplantingswijze, is de meerwaarde van een bijkomende ruimtelijke beoordeling beperkt. Voor die gevallen waarbij een beoordeling een vrijwaring van de goede ruimtelijke ordening zou betekenen kunnen de nodige restricties in de milieuvergunning worden opgelegd. De koppeling met een milieuvergunning klasse I of klasse II is dan ook een vereiste opdat dit artikel kan toegepast worden.
Dit artikel is enkel van toepassing op gebouwen die in functie staan van de industri�le of ambachtelijke bedrijvigheid, met uitsluiting van een bedrijfswoning. Het is niet toepasbaar op de complementaire dienstverlenende bedrijven ten behoeve van de andere industri�le bedrijven.
```

### flemish-notification-acts-decree-2010-07-16 p-812251d85485fa8123cca19a (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 6.
In dit artikel worden bijkomende voorwaarden opgesomd waaraan bovenvermelde handelingen dienen te voldoen opdat toepassing kan gemaakt worden van het meldingsinstrument.
Deze voorwaarden bieden bijkomende garanties dat de meldingsplichtige werken geen nood hebben aan een ruimtelijke beoordeling.
Werken die in toepassing van dit besluit in aanmerking komen voor de meldingsplicht, kunnen niet worden uitgevoerd als deze strijdig zijn met de stedenbouwkundige voorschriften van bijvoorbeeld een verkaveling of RUP. De meldingsplicht geeft met andere woorden niet zomaar een vrijgeleide om werken uit te voeren.
De bouwheer heeft hierin de verplichting na te gaan of de werken conform de stedenbouwkundige voorschriften zijn.
Hetzelfde geldt voor de werken aan zonevreemde gebouwen, gelet op de strijdigheid met het plan van aanleg of ruimtelijk uitvoeringsplan. Voor deze werken blijft de vergunningsplicht gelden, waarbij de toetsing aan de basisrechten voor zonevreemde constructies door de vergunningverlener moet gebeuren.
```

### flemish-notification-acts-decree-2010-07-16 p-f5a5ffa7c30a440032a8a4fe (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 7.
Dit artikel bepaalt vorm en indieningswijze van een dossier waarvoor een melding gebeurt.
Artikels 8, 9 en 10.
Slotbepalingen.
Volledigheidshalve wordt gewezen op artikel 4.2.4. van de Vlaamse Codex Ruimtelijke Ordening, dat handelt over de meldingsplicht van rechtswege in het kader van zorgwonen.
Bovendien doet het aanwijzen van een handeling als meldingsplichtig op geen enkele wijze afbreuk aan de onderworpenheid van deze handeling aan voorschriften gesteld bij of krachtens de wet of het decreet.
BESLUIT VRIJSTELLING VERGUNNINGSPLICHT
Artikelsgewijze bespreking
```

### flemish-notification-acts-decree-2010-07-16 p-23984652745fb2d09e8027ba (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 1.1.
Defini�ring van een aantal begrippen. Nieuw hierin zijn de begrippen voortuin, zijtuin en achtertuin. Er kan verwezen worden naar dezelfde schetsen als bij de bespreking van artikel 1 van het besluit meldingsplichtige handelingen.
Voor punt 8� kunnen volgende voorbeelden van niet-overdekte constructies gegeven worden : verhardingen, terrassen, siervijvers en openluchtzwembaden.
De hoogte is beperkt tot 1,5 meter boven het maaiveld.
In toepassing van " hoofdstuk 10 : Openbaar domein " is het tevens van belang te definieren welke delen onder het openbaar domein vallen temeer gezien deze term of gelijkaardige termen in andere wetgeving op een verschillende manier gedefinieerd wordt.
Artikelen 1.2. en 1.3.
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt.
Niet limitatief wordt hier regelgeving opgesomd die moet gerespecteerd worden :
- de regelgeving inzake luchtvaart, in het bijzonder luchtvaarterfdienstbaarheden;
- het decreet van 8 mei 2009 houdende vaststelling en realisatie van de rooilijnen;
- het decreet van 28 juni 1985 betreffende de milieuvergunning en de uitvoeringsbesluiten;
- de regelgeving inzake bouwvrije stroken en erfdienstbaarheden langs waterlopen, spoorlijnen, leidingen en nutsvoorzieningen (bijvoorbeeld gasleidingen);
- de algemene bouwverordening inzake wegen voor voetgangersverkeer (bijvoorbeeld bij handelingen op het openbaar domein);
- normen inzake brandpreventie;
- de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, landschappen en archeologische sites;
- de natuurregelgeving (bijvoorbeeld de natuurvergunning);
- het Burgerlijk Wetboek;
- etc.
```

### flemish-notification-acts-decree-2010-07-16 p-3fb5bd4665cf8f495056cfd5 (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 1.4.
De strijdigheid met gewestplannen, provinciale en gewestelijke ruimtelijke uitvoeringsplannen wordt opgegeven voor de handelingen die vrijgesteld zijn van stedenbouwkundige vergunning. Voor bijzondere plannen van aanleg, algemene plannen van aanleg en gemeentelijke ruimtelijke uitvoeringsplannen en verkavellingen kan dit middels een gemeentelijke verordening conform artikel 4.4.1 � 3 van de wijziging van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-permit-decree-2014 p-d1588154ee4060d3068365af (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-9856e452169670efc4733eea (cited by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-72c994614513dcb9b281b3f4 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-f0046b67956f7b92789e26e3 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
Als de bevoegde overheid, vermeld in artikel 15 of artikel 52, vaststelt dat een onregelmatigheid die kan leiden tot een vernietiging van de beslissing, is begaan, kan ze de onregelmatigheid herstellen. De bevoegde overheid, vermeld in artikel 52, kan ook van die mogelijkheid gebruikmaken om onregelmatigheden te herstellen die de bevoegde overheid, vermeld in artikel 15, heeft begaan.
De bevoegde overheid kan in voorkomend geval:
1° een nieuw openbaar onderzoek organiseren;
2° het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 24, artikel 42 of artikel 59, alsnog, dan wel een tweede keer inwinnen.
```

### flemish-permit-decree-2014 p-1dd1060a16d434ee26a4d8d2 (cited by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:
1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;
2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-decree-2014 p-0c200269f70319e1d1e85938 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 30, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft.
De mededeling van de termijnverlenging wordt aan de aanvrager verzonden vóór de einddatum van de normale beslissingstermijn.
```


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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 8c844767507933f490402ab0992b3c0a3d5a84e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 8c844767507933f490402ab0992b3c0a3d5a84e1"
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

## lk-08082626-9fce-41bd-8e91-6856b2c0cf2d

- inputSha256: `2934364f15156321f58885692572f20207b7b7cc173961b4c81cbcd731493689`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-c9de493660b476f1e0f28881 (context), flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (cited), flemish-notification-acts-decree-2010-07-16/p-48df904ca5306819c68352e9 (context), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-08082626-9fce-41bd-8e91-6856b2c0cf2d","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 5/1 (inserted 2016, amended 2021 and 2025): splitting a dwelling or changing the number of housing units in a building is subject to notification instead of a permit if one subordinate unit is created in an existing dwelling, forms one physical whole with the main unit, takes at most one third of the gross floor area, serves to house persons who must leave Fedasil reception, citizens whose home became uninhabitable through unforeseen circumstances, or persons under temporary protection, is temporary (up to six months after temporary protection ends, otherwise at most three years per property) and main and subordinate unit have the same (bare) owner; ending the split is also subject to notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"Voor het opsplitsen van een woning of voor het wijzigen in een gebouw van het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"fysiek geheel met de hoofdwooneenheid;"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"derde uit van [2 de brutovloeroppervlakte]2 van de volledige woning;"},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"de opvang van Fedasil moeten verlaten;\nb) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;\n[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"voor een periode tot maximaal zes maanden na de be"},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"voor een totale duur van maximaal drie jaar per goed]3;"},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"de eigendom, of ten minste de blote eigendom, op de hoofd- en de ondergeschikte wooneenheid berust bij dezelfde titularis of titularissen."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"van het opsplitsen van een woning of het wijzigen in een gebouw van het aantal woongelegenheden, bedoeld in paragraaf 1, is eveneens meldingsplichtig.]1"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"(3)<BVR 2025-07-18/05, art. 2, 013; Inwerkingtreding : 28-07-2025>"},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn,"},{"id":"e12","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."},{"id":"e13","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"in een bestaande woning wordt"}],"actor":{"text":"The owner who splits a dwelling or changes its number of housing units (and the contractor carrying out the works for it).","evidenceIds":["e1","e7"]},"action":{"text":"Files a notification instead of applying for a permit for the split or change, and again when the split ends.","evidenceIds":["e1","e8"]},"conditions":[{"text":"One subordinate unit is created in an existing dwelling and forms one physical whole with the main unit.","evidenceIds":["e13","e2"]},{"text":"The subordinate unit, shared spaces excluded, takes at most one third of the gross floor area of the whole dwelling.","evidenceIds":["e3"]},{"text":"It houses persons who must leave Fedasil reception, citizens whose home became uninhabitable through unforeseen circumstances, or persons under temporary protection.","evidenceIds":["e4"]},{"text":"Housing is temporary: up to six months after temporary protection ends, or at most three years in total per property for the other groups.","evidenceIds":["e5","e6"]},{"text":"Main and subordinate unit have the same owner or bare owner.","evidenceIds":["e7"]}],"exceptions":[{"text":"Chapter 2 does not apply to acts contrary to planning regulations, spatial implementation plans, plans, subdivision permits or express permit conditions, on parcels with protected monuments (and in protected landscapes, townscapes and archaeological sites), in riparian zones and the 5 m strip along watercourses, or in front of the building line or in the setback zone.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Temporary-protection group and duration rules as amended with effect from 28 July 2025.","evidenceIds":["e9"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","Art. 6 (p-faca9d0c88ea1099bd6b3730, outside this batch) was read as context and is assumed to cover art. 5/1 because both stand in chapter 2; the riparian and watercourse exclusion is paraphrased because its quoted text contains replaced characters.","How and to whom the notification is filed now follows the environmental permit rules (art. 7 of this decree was repealed from 23 February 2017), which were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87

- inputSha256: `cf6e0d3751137106da16019e122ca59e8504a1eae5f6ec84af2e2a0cec2ed738`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-214c512c385875e4b989eda8 (context), flemish-permit-decree-2014/p-34aeffd299f9353fc5ecbe89 (cited), flemish-permit-decree-2014/p-24f52107684bb9ab799f873c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0bad2a4a-28f7-41e3-8d06-48f7b2960f87","kind":"obligation","title":"Environmental Permit Decree art. 7, § 2 (version from 29 June 2019): where a project contains inseparable elements subject to several permit or notification duties and at least one element is permit-bound, the application must cover all of them on pain of inadmissibility; this duty of joint filing does not apply to applying for or notifying urban-development acts and classified installations or activities needed only during the execution phase of the project, although joint filing is sought for execution aspects an EIA addresses","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-34aeffd299f9353fc5ecbe89","versionId":"1376578","versionStart":"2019-06-29","versionEnd":"2999-12-31","quote":"§ 2. Als het project elementen bevat die onderworpen zijn aan meerdere vergunnings- of meldingsplichten, bij of krachtens de decreten, vermeld in artikel 5, en die aspecten onlosmakelijk met elkaar verbonden zijn, omvat de vergunningsaanvraag de betrokken aspecten op straffe van onontvankelijkheid als minstens één element van de aanvraag vergunningsplichtig is."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-34aeffd299f9353fc5ecbe89","versionId":"1376578","versionStart":"2019-06-29","versionEnd":"2999-12-31","quote":"De verplichting tot gezamenlijke indiening, vermeld in het eerste lid, geldt niet voor het aanvragen of melden van stedenbouwkundige handelingen en exploitatie van ingedeelde inrichtingen of activiteiten die alleen nodig zijn tijdens de uitvoeringsfase van het project."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-34aeffd299f9353fc5ecbe89","versionId":"1376578","versionStart":"2019-06-29","versionEnd":"2999-12-31","quote":"Als voor het project een milieueffectrapport moet worden opgesteld en het milieueffectrapport relevante uitspraken doet over de uitvoeringswijze, wordt gestreefd naar een gezamenlijke indiening voor wat betreft de aspecten die in het milieueffectrapport worden behandeld."}],"actor":{"text":"Applicant for an environmental permit for a project with inseparable elements subject to several permit or notification duties.","evidenceIds":["e1"]},"action":{"text":"Includes all inseparable permit- and notification-bound aspects in one application, on pain of inadmissibility, if at least one element needs a permit.","evidenceIds":["e1"]},"exceptions":[{"text":"Urban-development acts and classified installations or activities needed only during the execution phase (for example site installations) may be applied for or notified separately.","evidenceIds":["e2"]},{"text":"Where an EIA is required and addresses the execution method, joint filing of those aspects is sought.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 7 is shown in its version from 29 June 2019 (Codex version 1376578). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 7 (Codex version 1513292) with start date 3000-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here. That future § 2 (p-86f3cfd3f9de8558b9c546bd) narrows the decree references and adds that a screening of environmental effects also covers the execution phase.","Art. 7, § 1 (the permit counts as acknowledgement for the notifiable part of a project) was read as context. Whether a given site installation (crusher, dewatering, fuel storage) is classified was not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2f992102-61ba-4266-8bfb-bc40efab7a5d

- inputSha256: `a5861a7a78d1784fb455f726d42d2452cdfd195fd509bb833a7ac71c67c29eeb`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (context), flemish-notification-acts-decree-2010-07-16/p-48df904ca5306819c68352e9 (cited), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2f992102-61ba-4266-8bfb-bc40efab7a5d","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 5/2 (inserted 2016, amended later): temporarily placing movable constructions usable for housing, and movable constructions for related functions, is subject to notification instead of a permit if placed by or for the government to house persons who must leave Fedasil reception, citizens whose home became uninhabitable, or persons under temporary protection; temporarily (up to six months after temporary protection ends, otherwise at most three years on military domain or community-facility areas and two years elsewhere); with a joint area of at most 1000 m² (military or community-facility areas) or 500 m² per property; not in erosion-sensitive or medium flood-risk areas; and at least ten metres from the parcel boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"Voor het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en voor het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"de plaatsing gebeurt door of in opdracht van de overheid met het oog op het huisvesten van:"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"1) drie jaar per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\n2) twee jaar per goed in alle andere gevallen"},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"c) 1000 vierkante meter per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\nd) 500 vierkante meter per goed in alle andere gevallen;"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"b) een gebied dat erosiegevoelig is;\nc) een gebied met middelgrote kans op overstromingen,"},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"de afstand tot de perceelsgrenzen bedraagt minimaal tien meter.]1"},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"voor een periode tot maximaal zes maanden na de be"},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."}],"actor":{"text":"The government, or whoever places movable housing constructions on its behalf (for example a modular-building contractor).","evidenceIds":["e2"]},"action":{"text":"Files a notification instead of applying for a permit for the temporary placement of movable housing constructions and related constructions.","evidenceIds":["e1"]},"conditions":[{"text":"Placement by or for the government to house the listed groups (persons who must leave Fedasil reception, citizens whose home became uninhabitable, persons under temporary protection).","evidenceIds":["e2","e8"]},{"text":"Temporary: up to six months after temporary protection ends; otherwise at most three years per property on military domain or community-facility areas and two years elsewhere.","evidenceIds":["e7","e3"]},{"text":"Joint area at most 1000 m² per property on military domain or community-facility areas, 500 m² elsewhere.","evidenceIds":["e4"]},{"text":"Not in an erosion-sensitive area or an area with medium flood risk; at least ten metres from the parcel boundaries.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Chapter 2 does not apply to acts contrary to planning rules or express permit conditions (art. 6, read as context).","evidenceIds":["e9"]}],"quantities":[{"text":"1000 m² or 500 m² per property; 10 m from the boundaries; two or three years.","evidenceIds":["e3","e4","e6"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","The amendment notes after the article were not all quoted; the exact current wording of point 4, a) is \"...\" (removed). Art. 6 was read as context.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-72979cee-72b3-41bc-a522-72c4120461fc

- inputSha256: `a156e1e781e6425f9e5245f8a756d85e8052586da748a7514b024a088a7e5ebf`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-bfe240e6eb0e8dd0c042764d (context), flemish-notification-acts-decree-2010-07-16/p-375aaa265ac8cf3039dde335 (cited), flemish-notification-acts-decree-2010-07-16/p-4a8fa66210f696033504f717 (context), flemish-notification-acts-decree-2010-07-16/p-7cc1706f1d623f44e2ba8e86 (context), flemish-notification-acts-decree-2010-07-16/p-c9de493660b476f1e0f28881 (cited), flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (context), flemish-notification-acts-decree-2010-07-16/p-1bbedd8eb09e0228c8e33e59 (context), flemish-notification-acts-decree-2010-07-16/p-d4f28de97ae6a3419dd27906 (cited), flemish-notification-acts-decree-2010-07-16/p-824a84d2c3c8beff0b979212 (cited), flemish-notification-acts-decree-2010-07-16/p-929df028d0619d80fa5ac73a (cited), flemish-notification-acts-decree-2010-07-16/p-41ea66e65c81b14daca68b97 (context), flemish-notification-acts-decree-2010-07-16/p-ffff528a9d91c1b7b359f400 (context), flemish-notification-acts-decree-2010-07-16/p-6810c1a8880974de5042dda3 (cited), flemish-notification-acts-decree-2010-07-16/p-093ff02d7b4c36234c9a8ab6 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5043469aa1680d523713ee2a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-9577bc8fee6fbbd1487ca55a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-2a0260a992b8ec440126864a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-631bd534d3e15baaeb92ee88 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-9385cba007452095d9522776 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0642fcdaf89b6abda839df3c (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-e07906a3f54ffa68effa23da (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-73566ae9256c5c4618935a55 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-774b07d9e24996c05c6ddb79 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-038645ef0d7587a8a7c16a23 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-ab72ed32d0f32333ec24c9df (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-2cace99cd11983f6afba920a (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-4855c3f73881fb555dd4389d (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e692e8f95ca8cde8928c88f7 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f00e2a788c2e6ac134a12140 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-5bdd3ceba6c2aa7471c5fa5c (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-96fa612104af220317177dd4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72979cee-72b3-41bc-a522-72c4120461fc","kind":"amendment","title":"Flemish Government decree of 6 February 2026 amending the notification decree of 16 July 2010, in force 1 March 2026: arts. 2 to 5 and art. 1, 1°, 2° and 4° to 9° of the notification decree are repealed, and acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification; per the report to the government, notification is reserved for temporary acts, the interior works and works on facades and roofs with stability works of old arts. 2 and 3 became permit-free (now arts. 2.1 and 3.1, 2° and 4°, of the permit-free acts decree, with an architect required for stability works in the version from 5 September 2026), the attached annexes up to 40 m² of old art. 4 are no longer notifiable and stay subject to a permit, and the seaport acts of old art. 5 are only exempt, under arts. 4.1 to 4.4 of the permit-free acts decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-375aaa265ac8cf3039dde335","quote":"<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c9de493660b476f1e0f28881","quote":"<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-d4f28de97ae6a3419dd27906","quote":"Algemeen principe binnenverbouwingen :\n- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;\n- met stabiliteitswerken : meldingsplichtig."},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-824a84d2c3c8beff0b979212","quote":"Algemeen principe verbouwingen van zijgevels en achtergevels en daken :\n- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;\n- met stabiliteitswerken : meldingsplichtig."},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-824a84d2c3c8beff0b979212","quote":"Voorwaarde voor de melding is dat het bouwvolume ongewijzigd blijft."},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-929df028d0619d80fa5ac73a","quote":"Voor de aan het hoofdgebouw aangebouwde constructies met een ondergeschikt karakter, wordt de vergunningsplicht vervangen door een meldingsplicht."},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-929df028d0619d80fa5ac73a","quote":"De totale oppervlakte van alle aangebouwde bijgebouwen blijft beperkt tot 40 m2, dit om te vermijden dat door een cumulatief gebruik van deze regeling, de werken een te grote stedenbouwkundige impact op de omgeving krijgen."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-6810c1a8880974de5042dda3","quote":"(NOTA : Raadpleging van vroegere versies vanaf 10-09-2010 en tekstbijwerking tot 26-02-2026)"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-d4f28de97ae6a3419dd27906","quote":"Voor binnenverbouwingen die gepaard gaan met stabiliteitswerken is namelijk de medewerking van een architect noodzakelijk en vereist, waardoor vrijstelling van de vergunningsplicht niet mogelijk is."},{"id":"e10","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-5f68d6e509e12ec7bbdb15f5","versionId":"1539360","versionStart":"2026-03-01","quote":"worden punt 1° en 2° en punt 4° tot en met 9° opgeheven."},{"id":"e11","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e12","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e13","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e14","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"wordt de melding voorbehouden voor tijdelijke handelingen."},{"id":"e15","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit."},{"id":"e16","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren."},{"id":"e17","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden."},{"id":"e18","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling."},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0642fcdaf89b6abda839df3c","versionId":"1549449","versionStart":"2026-09-05","quote":"4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0642fcdaf89b6abda839df3c","versionId":"1549449","versionStart":"2026-09-05","quote":"2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;"},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;"},{"id":"e24","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-4855c3f73881fb555dd4389d","versionId":"1539356","quote":"De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld."},{"id":"e25","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-6ec7e2272857d66f9ddc5c96","versionId":"1549450","versionStart":"2026-09-05","quote":"Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd."},{"id":"e26","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-d54638ea71939790ebb0e894","versionId":"1549451","versionStart":"2026-09-05","quote":"Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd."},{"id":"e27","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e28","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"},{"id":"e29","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"}],"actor":{"text":"Clients (bouwheren) and contractors deciding whether renovation, annex or seaport works need a permit, a notification or nothing in Flanders.","evidenceIds":["e3","e4","e6","e11"]},"action":{"text":"Cannot notify the acts of old arts. 2 to 5 for notifications made from 1 March 2026; must instead check whether the works fall under an exemption of the permit-free acts decree or need a permit. A notification made before 1 March 2026 is handled under the procedural rules valid on its date.","evidenceIds":["e1","e2","e10","e11","e12","e13"]},"conditions":[{"text":"Repealed from 1 March 2026: arts. 2 to 4, art. 5 (as replaced in 2016) and points 1°, 2° and 4° to 9° of art. 1 of the notification decree of 16 July 2010.","evidenceIds":["e1","e2","e10","e11"]},{"text":"What the repealed categories covered (2010 report): interior works with stability works as subject to notification (without them, exempt); side and rear facade and roof works with stability works as subject to notification if the building volume is unchanged; attached annexes of subordinate character, all together at most 40 m², as subject to notification. Stability works were then kept out of the exemption because they need an architect.","evidenceIds":["e3","e4","e5","e6","e7","e9"]},{"text":"Old arts. 2 and 3 (interior works and works on side and rear facades and roofs with stability works): per the reports to the government these works are moved to the permit-free acts decree, with the added condition that the energy performance of the building must not get worse. The Codex Vlaanderen text of art. 2.1 (dwellings; art. 3.1 reads the same for other buildings) in the version from 5 September 2026 exempts works on facades and roofs without worse energy performance or volume change, and interior renovations, but where stability works are involved only if an architect is appointed for design and supervision. That condition is not in the wording that applied from 1 March 2026: arts. 2 and 4 of the permit-free acts amendment decree of 6 February 2026 replaced point 4° of arts. 2.1 and 3.1 by 'binnenverbouwingen' alone, and arts. 14 and 15 of the decree of 10 July 2026 added the architect sentence to points 2° and 4°, in the version dated from 5 September 2026, without earlier effect (art. 19 names other articles only). From 1 March to 4 September 2026 the exemption of those points therefore carried no architect condition.","evidenceIds":["e15","e16","e19","e20","e24","e25","e26","e27","e28","e29"]},{"text":"Old art. 4 (attached annexes up to 40 m²): per the report, these constructions stay subject to a permit to protect citizens and give legal certainty.","evidenceIds":["e17"]},{"text":"Old art. 5 (seaport areas): per the report, only one regime remains, an exemption; the Codex Vlaanderen text of arts. 4.1 to 4.3 of the permit-free acts decree (version from 1 March 2026) now carries seaport limits of 300 m² per project zone for constructions and 500 m² per project zone for paving and for buildings.","evidenceIds":["e18","e21","e22","e23"]},{"text":"Per the report, notification is reserved for temporary acts (besides the notification for care housing provided by decree).","evidenceIds":["e14"]}],"timing":[{"text":"In force 1 March 2026; acts notified before that date are handled under the procedural rules valid on the date of notification. The archived Justel text of the notification decree is updated to 26 February 2026 and already marks the repeal.","evidenceIds":["e1","e2","e8","e12","e13"]}],"quantities":[{"text":"Old art. 4: attached annexes at most 40 m² in total. Seaport exemptions now: 300 m² (constructions), 500 m² (paving), 500 m² (buildings) per project zone.","evidenceIds":["e7","e21","e22","e23"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","The amending decree of 6 February 2026 (flemish-notification-acts-amendment-decree-2026-02-06, Codex Vlaanderen, with its report to the government and Council of State advice 78.591/1) was read in full; its art. 4 also brings arts. 71 and 79 of the decree of 17 May 2024 into force. The report's statements on where the acts went are explanation, not operative text; the operative exemptions are in the permit-free acts decree (flemish-permit-free-acts-decree-2010-07-16-codex) and its amending decree of 6 February 2026. The decree of 10 July 2026 that added the architect condition is now archived (flemish-permit-free-acts-architect-amendment-decree-2026-07-10, Codex Vlaanderen, numac 2026006258, Gazette 26 August 2026); arts. 14 and 15 add the sentence to points 2° and 4° of arts. 2.1 and 3.1, and Codex dates them from 5 September 2026. The decree's other articles concern vacant business premises and the Flemish Tax Code. No report to the government or Council of State advice (79.481/1) on it is saved. Other rules on the mandatory use of an architect were not checked beyond art. 4 of the Act of 20 February 1939 (see lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3).","The 2010 report (Verslag aan de Vlaamse Regering) explains the original 2010 text and is not itself an operative rule; its VCRO article references (4.2.2 etc.) are to the 2010 Codex. Old art. 5 (seaport areas) is summarised only through the 2026 report and the successor exemptions.","Settles the former open point of this proposition: the forms of the Omgevingsvergunningsbesluit that still quote arts. 2 to 5 of the notification decree (lk-fda7d3ee-533a-48b4-973b-f492ba8f0040, lk-6df7f579-18ba-47c7-9bf9-fb9a8175938c, lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7) print outdated extracts; the repeal by a legal instrument in force is followed. The arts. 4.1 to 4.4 exemptions are not identical to the old seaport notification conditions (for example the forms' fire-load class A statement does not appear in art. 4.3).","For Flie: whether specific works need a permit, a notification or nothing is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5

- inputSha256: `b34f504284f1cac9fbff4531407a175df5f0891f0691744d5d135552c426eb10`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-0c3464775b181ade44ac6133 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-33b46905e0e23fe9659e471c (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-638595a189d93ad5c2c7036a (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5","kind":"obligation","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 48 §§ 1-3 (in force 26 July 2026, also for existing installations): during works a third party (designer, client or contractor working near pipelines) takes all measures needed to prevent damage to distribution installations and their coating, taking account of the operator's information; respects distances to other installations and the operator's backfilling rules; after prior consultation with the operator takes the measures needed for the safety of people and goods, the stability of the installations and continuity of supply; and keeps the installations permanently accessible, with immediate access for the operator in emergencies","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde neemt tijdens de uitvoering van de werken alle nodige maatregelen om schade aan de distributie-installaties te voorkomen, inclusief de bekleding, waarbij die rekening houdt met de informatie ontvangen van de distributienetbeheerder, conform artikel 38."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde respecteert de afstanden tot andere installaties en past alle maatregelen toe die voortvloeien uit de voorschriften vastgelegd door de distributienetbeheerder voor het aanvullen van sleuven."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde neemt, na voorafgaandelijk overleg met de distributienetbeheerder, alle maatregelen die nodig zijn om de veiligheid van personen en goederen te waarborgen en om het behoud en de stabiliteit van de distributie-installaties en de continu"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde zorgt ervoor dat de distributie-installaties van de distributienetbeheerder permanent toegankelijk zijn."},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"In noodsituaties heeft de distributienetbeheerder onmiddellijk toegang. Als de installaties niet toegankelijk kunnen blijven, overlegt de derde voorafgaand met de distributienetbeheerder."},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1,"},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"}],"actor":{"text":"A third party (derde): anyone who, as designer, client (bouwheer) or contractor within the meaning of the royal decree of 21 September 1988, draws up a site design, has works carried out or carries them out near pipelines.","evidenceIds":["e6","e7"]},"action":{"text":"Takes all measures needed to prevent damage to the distribution installations including their coating, respects distances and the operator's trench-backfilling rules, and keeps the installations permanently accessible.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Safety, stability and continuity measures are taken after prior consultation with the distribution network operator.","evidenceIds":["e3"]},{"text":"If the installations cannot remain accessible, the third party consults the operator beforehand; in emergencies the operator has immediate access.","evidenceIds":["e5"]},{"text":"Art. 48 applies to existing distribution installations too (art. 3, third paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"During the execution of the works.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Chapter 8 (arts. 35-58) also requires a KLIP plan request before works (art. 37), no start before the plans are received and trial trenches dug by hand only (art. 42), and immediate reporting of damage (art. 50); those articles were read as context but are outside this batch and not part of this claim.","The \"bijzondere technische bepalingen\" and the operator's backfilling rules referred to are not saved. Flie could hold the plans, the consultation and access arrangements per site as the company's own records; it cannot show compliance.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140

- inputSha256: `2ba6a9322e8e3106063c4dc7588850f84ff25e089bd6ab98249f2d8738a0ca2c`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-0c3464775b181ade44ac6133 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-33b46905e0e23fe9659e471c (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-638595a189d93ad5c2c7036a (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 48 §§ 4-5: a third party must take into account that service pipes and fittings of distribution pipes (siphons, valves, pressure and cathodic-protection measuring points) are not always shown on the plans and may stick out above, beside or below the pipe; using mechanical excavators and other mechanical ground tools, and placing or driving heavy machines, in the immediate vicinity of distribution installations is prohibited where it creates a risk of damage, unless adapted protective devices excluding damage are placed, and the stability of the subsoil of the installations may never be compromised","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde houdt er rekening mee dat dienstleidingen en bepaalde hulpstukken van distributieleidingen, in het bijzonder sifons, afsluiters en meetpunten voor druk of voor kathodische bescherming, niet altijd aangeduid zijn op de plannen en boven, naast of onder de distributieleiding kunnen uitsteken."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"Het gebruik van mechanische graafwerktuigen en ander mechanisch grondgereedschap en de installatie of doorgang van zware machines in de onmiddellijke nabijheid van distributie-installaties is verboden als daardoor een risico op beschadiging ontstaat, tenzij aangepaste beveiligingsinrichtingen zijn geplaatst die beschadiging van de distributie-installaties uitsluiten. De stabiliteit van de ondergrond van de distributie-installaties mag in geen geval in het gedrang komen."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1,"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"}],"actor":{"text":"A third party (derde): anyone who, as designer, client (bouwheer) or contractor within the meaning of the royal decree of 21 September 1988, draws up a site design, has works carried out or carries them out near pipelines.","evidenceIds":["e3","e4"]},"action":{"text":"Does not use mechanical digging tools or place or drive heavy machines in the immediate vicinity of distribution installations where that creates a risk of damage, and allows for unmapped service pipes and fittings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e5"]}],"exceptions":[{"text":"Mechanical tools and heavy machines are allowed if adapted protective devices are placed that exclude damage; subsoil stability may never be compromised.","evidenceIds":["e2"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Chapter 8 (arts. 35-58) also requires a KLIP plan request before works (art. 37), no start before the plans are received and trial trenches dug by hand only (art. 42), and immediate reporting of damage (art. 50); those articles were read as context but are outside this batch and not part of this claim.","\"Onmiddellijke nabijheid\" is not given a distance in the quoted text. A crew-facing reminder in Flie should quote the operator's instructions and must not present a safe distance of its own.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-cbed727d-16b8-4096-800b-7daaf46c9c05

- inputSha256: `6b581095cbe5610c87a91f80a2a4ac3981e2ec4e600eb02e8754512b0db561bc`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-e14f8ae50152a6d34e012e5b (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42da6fce47032ba31dc6baf6 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-602b7b54e89056b1af93232d (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cbed727d-16b8-4096-800b-7daaf46c9c05","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 51: it is prohibited to approach plastic distribution installations with a flame closer than 60 cm without extra thermal protection of the gas installation, or to load the distribution installation from outside; when a pipe is uncovered the third party supports or suspends it with a rubber band between pipe and hanger, following the operator's instructions","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"distributie-installaties in kunststof met een vlam op minder dan 60 centimeter te benaderen zonder extra thermische bescherming van de gasinstallatie;"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"de distributie-installatie van buitenaf te belasten."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"Als een leiding wordt vrijgegraven, ondersteunt of hangt de derde de leiding op en brengt die een rubberen band aan tussen de buis en de hangbeugel, volgens de instructies van de distributienetbeheerder, om de buis of de bekleding niet te beschadigen."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"Art. 51. Het is verboden:"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1,"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"}],"actor":{"text":"Anyone working near distribution installations, and for exposed pipes the third party (designer, client or contractor working near pipelines).","evidenceIds":["e3","e5","e6"]},"action":{"text":"Does not bring a flame within 60 cm of plastic distribution installations without extra thermal protection, does not load the installation from outside, and supports or suspends an uncovered pipe with a rubber band between pipe and hanger.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e7"]}],"quantities":[{"text":"60 cm minimum distance for a flame near plastic installations without extra thermal protection.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","The operator's instructions for hanging pipes are not saved.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ee178905-8769-4ce3-8812-a3e4156cf2e5

- inputSha256: `8ef035ea585d8bf87ad9790ad2e1330ae55fd2957308df3c51746879e5851fee`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b591c00fb6064d6904de20ae (context), flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (cited), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-97c99f2d51ddf382ce7f4ba4 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-18dc736d0ae7d5a619e93129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b541768d2287376dc4b720b1 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-0f2de4a9febfdadfb096ade4 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ee178905-8769-4ce3-8812-a3e4156cf2e5","kind":"exception","title":"Permit-free acts decree art. 7.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for temporary acts needed to carry out permitted, acknowledged-notified, permit-free or non-permit-bound acts if they take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement, and they must be undone within thirty days after the end of the works; nor for temporarily placing movable constructions during permitted, notified, exempt or non-permit-bound renovation or rebuilding of buildings to house functions that cannot continue in the building, for at most two years (permitted or notified works) or one year (exempt or non-permit-bound works), at most 3.5 m high, at least 2 m from side and rear boundaries on private land, and removed within thirty days after the renovated building is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 ."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;\n2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;\n3� de maximale hoogte is beperkt tot 3,5 meter;\n4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;\n5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>\n(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-18dc736d0ae7d5a619e93129","versionId":"1539380","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren"},{"id":"e6","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-f3dd292e2fedd6f569638292","versionId":"1539341","versionStart":"2026-03-01","quote":"1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;"}],"actor":{"text":"Contractor and building owner carrying out permitted, acknowledged-notified or permit-free works.","evidenceIds":["e1"]},"action":{"text":"May carry out temporary site acts (site set-up) and place temporary movable constructions for displaced functions without a separate urban-development permit, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Temporary acts must be needed to carry out the permitted, acknowledged-notified, permit-free or non-permit-bound acts and take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement. The words \"or non-permit-bound\" in the first paragraph were inserted from 1 March 2026 by art. 15, 1° of the decree of 6 February 2026 and stand in the Codex Vlaanderen text; the Justel consolidation omits them.","evidenceIds":["e1","e5","e6"]},{"text":"Movable constructions house functions that cannot continue in the building during the works; at most 3.5 m high; on private land at least 2 m from side and rear boundaries.","evidenceIds":["e3"]}],"timing":[{"text":"Temporary acts are undone within thirty days after the end of the works.","evidenceIds":["e1"]},{"text":"Movable constructions: at most two years for permitted or notified renovation or rebuilding, at most one year for exempt or non-permit-bound renovation, removed within thirty days after the building is taken into use.","evidenceIds":["e3"]},{"text":"The works-and-site-strip wording and the 30-day rule date from an amendment in force on 24 August 2024; the references to non-permit-bound acts (first paragraph) and renovations (second paragraph) from 1 March 2026.","evidenceIds":["e4","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Checked on 10 December 2026 against the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, art. 7.1 in its version from 1 March 2026, p-18dc736d0ae7d5a619e93129) and art. 15 of the amending decree of 6 February 2026 (p-f3dd292e2fedd6f569638292): the Justel consolidation applied art. 15, 2° and 3° but not 1°; the text of the instrument is followed.","Art. 7.1 (p-ed5e1ae7866cf652e1b9ccb1) is outside this batch's assigned passages and is cited as context because it governs construction-site set-up next to art. 7.2. Use of public domain (road occupation, GIPOD, municipal permits for containers and scaffolding) is governed by other rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: a site may record the end-of-works date and a company-set reminder to clear temporary site facilities within thirty days; this is the company's own planning aid, not a compliance statement.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

### flemish-notification-acts-decree-2010-07-16 p-c9de493660b476f1e0f28881 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 5.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-87d252e98a0a0254de120405 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 5/1.[1 � 1. Voor het opsplitsen van een woning of voor het wijzigen in een gebouw van het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1� in een bestaande woning wordt ��n ondergeschikte wooneenheid gecre�erd;
2� de ondergeschikte wooneenheid vormt ��n fysiek geheel met de hoofdwooneenheid;
3� de ondergeschikte wooneenheid, daaronder niet begrepen de met de hoofdwooneenheid gedeelde ruimten, maakt maximaal ��n derde uit van [2 de brutovloeroppervlakte]2 van de volledige woning;
4� de creatie van de ondergeschikte wooneenheid gebeurt met het oog op het huisvesten van:
a) hetzij asielzoekers en vluchtelingen die op grond van artikel 6, � 1, vierde lid, en artikel 8, � 1, van de wet betreffende de opvang van asielzoekers en van bepaalde andere categorie�n van vreemdelingen van 12 januari 2007 de opvang van Fedasil moeten verlaten;
b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;
[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;]3
5� [3 de huisvesting is tijdelijk:
a) in geval van opvang van de personen, vermeld in punt 4�, c), voor een periode tot maximaal zes maanden na de be�indiging van de tijdelijke bescherming;
b) in geval van opvang van de personen, vermeld in punt 4�, a) en b), voor een totale duur van maximaal drie jaar per goed]3;
6� de eigendom, of ten minste de blote eigendom, op de hoofd- en de ondergeschikte wooneenheid berust bij dezelfde titularis of titularissen.
� 2. Het be�indigen van het opsplitsen van een woning of het wijzigen in een gebouw van het aantal woongelegenheden, bedoeld in paragraaf 1, is eveneens meldingsplichtig.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 34, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2021-07-16/07, art. 1, 011; Inwerkingtreding : 16-08-2021>
(3)<BVR 2025-07-18/05, art. 2, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-48df904ca5306819c68352e9 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 5/2.[1 Voor het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en voor het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden is voldaan:
1� de plaatsing gebeurt door of in opdracht van de overheid met het oog op het huisvesten van:
a) hetzij asielzoekers en vluchtelingen die op grond van artikel 6, � 1, vierde lid, en artikel 8, � 1, van de wet betreffende de opvang van asielzoekers en van bepaalde andere categorie�n van vreemdelingen van 12 januari 2007 de opvang van Fedasil moeten verlaten;
b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;
[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;]3
2� [3 de plaatsing is tijdelijk:
a) in geval van opvang van de personen, vermeld in punt 1�, c), voor een periode tot maximaal zes maanden na de be�indiging van de tijdelijke bescherming;
b) in geval van opvang van de personen, vermeld in punt 1�, a) en b), voor een totale duur van maximaal:
1) drie jaar per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
2) twee jaar per goed in alle andere gevallen dan de gevallen, vermeld in punt 1);]3
3� de verplaatsbare constructies hebben een gezamenlijke maximale oppervlakte van:
c) 1000 vierkante meter per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
d) 500 vierkante meter per goed in alle andere gevallen;
4� de plaatsing gebeurt niet in [2 een van de volgende gebieden:
a) [3 ...]3;
b) een gebied dat erosiegevoelig is;
c) een gebied met middelgrote kans op overstromingen, zoals vastgesteld in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, geco�rdineerd op 15 juni 2018]2;
5� de afstand tot de perceelsgrenzen bedraagt minimaal tien meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 35, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-notification-acts-decree-2010-07-16 p-4e2a308ddba84d3b1e4f77d3 (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
(2)<BVR 2022-11-25/07, art. 23, 012; Inwerkingtreding : 01-01-2023>
(3)<BVR 2025-07-18/05, art. 3, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-faca9d0c88ea1099bd6b3730 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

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

### flemish-notification-acts-decree-2010-07-16 p-3418c190f7df04916ac1757f (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 7.
<Opgeheven bij BVR 2015-11-27/29, art. 662, 009; Inwerkingtreding : 23-02-2017>
HOOFDSTUK 4. - Slotbepalingen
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

### flemish-notification-acts-decree-2010-07-16 p-bfe240e6eb0e8dd0c042764d (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 1.Voor de toepassing van dit besluit wordt verstaan onder :
1� [1 ...]1;
2� [1 ...]1;
3� het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;
4� [1 ...]1;
5� [1 ...]1;
6� [1 ...]1;
7� [1 ...]1;
8� [1 ...]1;
9� [1 ...]1.
----------
(1)<BVR 2026-02-06/04, art. 1, 014; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 2. - Aanwijzing van meldingsplichtige handelingen met toepassing van artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening
```

### flemish-notification-acts-decree-2010-07-16 p-375aaa265ac8cf3039dde335 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 2.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-4a8fa66210f696033504f717 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 3.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-7cc1706f1d623f44e2ba8e86 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Art. 4.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-1bbedd8eb09e0228c8e33e59 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 1
In dit artikel worden de noodzakelijke definities opgelijst. In het besluit tot bepaling van de handelingen waarvoor geen stedenbouwkundige vergunning nodig is, worden een aantal begrippen gedefinieerd. Deze worden - waar relevant - ook in dit besluit opgenomen. Nieuw hierin zijn de begrippen voortuin, zijtuin en achtertuin.
(Figuren niet opgenomen om technische redenen, zie B.St. van 10-09-2010, p. 57500)
```

### flemish-notification-acts-decree-2010-07-16 p-d4f28de97ae6a3419dd27906 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 2.
Binnenverbouwingen van vergunde (of vergund geachte) gebouwen die niet gepaard gaan met functiewijzigingen en/of het wijzigen van het aantal woongelegenheden hebben geen ruimtelijke impact op de omgeving. Een beoordeling door de vergunningverlenende overheid voor dergelijke werken is dan ook overbodig. Deze werken worden vrijgesteld van stedenbouwkundige vergunning als ze niet gepaard gaan met stabiliteitswerken. Voor binnenverbouwingen die gepaard gaan met stabiliteitswerken is namelijk de medewerking van een architect noodzakelijk en vereist, waardoor vrijstelling van de vergunningsplicht niet mogelijk is. Omwille van de beperkte ruimtelijke impact van dergelijke werken kan de vergunningplicht vervangen worden door een verplichte melding.
Algemeen principe binnenverbouwingen :
- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;
- met stabiliteitswerken : meldingsplichtig.
Stabiliteitswerken worden gedefinieerd in artikel 4.1.1, 11� van de Vlaamse Codex Ruimtelijke Ordening werken die betrekking hebben op de constructieve elementen van een constructie, zoals :
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen;
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
In deze context is vooral het laatste item relevant.
```

### flemish-notification-acts-decree-2010-07-16 p-824a84d2c3c8beff0b979212 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 3.
Het straatbeeld wordt in grote mate bepaald door de voorgevels en voortuinen. Het is dan ook aangewezen dat voor wijzigingen van voorgevels en werken ter hoogte van de voortuin de vergunningverlenende overheid nog een bepaalde opportuniteitsbeoordeling doet. De vergunningsplicht voor dergelijke werken blijft bestaan, met uitzondering van de relevante bepalingen in het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is.
Handelingen in die delen van de tuin die niet of minder vanaf de openbare weg waarneembaar zijn (de achtertuin en in mindere mate ook de zijtuin), hebben een geringere impact en een meer gangbaar karakter. Hiermee worden onder meer gevat : de normale tuinaanhorigheden en werken aan de zij- en achtergevels. Voor deze handelingen is het niet of minder wenselijk dat de overheid hierover een opportuniteitsoordeel velt. De ruimtelijke kwaliteit wordt hier bewaard door de in het besluit opgenomen randvoorwaarden inzake o.m. minimale afstanden tot de perceelsgrenzen en maximale hoogtes en oppervlaktes.
Ook hier wordt om zelfde redenen als in artikel 1 een onderscheid gemaakt op basis van het al dan niet uitvoeren van stabiliteitswerken.
Algemeen principe verbouwingen van zijgevels en achtergevels en daken :
- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;
- met stabiliteitswerken : meldingsplichtig.
Ook hier wordt voor stabiliteitwerken verwezen naar de reeds vermelde definitie in de Vlaamse Codex Ruimtelijke Ordening.
Voorwaarde voor de melding is dat het bouwvolume ongewijzigd blijft. Hiermee wordt niet het mathematische bouwvolume bedoeld, maar het werkelijke, fysisch aanwezige bouwvolume. Men kan dus geen gebouwonderdelen afbreken om elders bij te bouwen via de melding. Men kan ook geen nieuwe trappen of balkons of terrassen melden. Wat bijvoorbeeld wel kan is via een melding raam- en deuropeningen wijzigen die tevens de stabiliteit van het gebouw be�nvloeden.
```

### flemish-notification-acts-decree-2010-07-16 p-929df028d0619d80fa5ac73a (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 4.
Voor de aan het hoofdgebouw aangebouwde constructies met een ondergeschikt karakter, wordt de vergunningsplicht vervangen door een meldingsplicht. Volgende voorwaarden worden evenwel opgelegd :
- In de zijtuin dienen deze geplaatst te worden op minimaal 3 m van perceelsgrens;
- In de achtertuin dienen deze geplaatst te worden op minimaal 2 m van perceelsgrens;
- Het bijgebouw mag ook tot tegen de perceelsgrens voorzien worden, tegen bestaande, aanpalende bebouwing, voor zover men zich beperkt tot de bouwdiepte van de aanpalende bebouwing. Dit wordt mede gegarandeerd door te stellen dat er geen wijzigingen aan de scheidingsmuren kunnen worden uitgevoerd.
Dit artikel heeft betrekking op de veel voorkomende nevenvolumes die vaak in een tweede fase aan een hoofdgebouw worden bijgeplaatst in achter- of zijtuin. Voorbeelden hiervan zijn de gebruikelijke carport, de veranda, een annex waarin een bijkeuken voorzien wordt, een kleine uitbreiding van het gelijkvloerse volume van een rijwoning waarin de leefruimte wordt uitgebreid, e.a.
De ruimtelijke impact van een volume dat voldoet aan de gestelde voorwaarden is praktisch nihil waardoor een ruimtelijke beoordeling van een vergunningverlenende overheid een formaliteit wordt. Gelet op de voorgestelde maximale afmeting in combinatie met de inplantingsvereisten wordt het nevenkarakter van het bijgebouw ten opzichte van het hoofdgebouw gegarandeerd en blijft de ruimtelijke impact op aanpalenden en omgeving beperkt. Omwille van andere regelgeving (vb. energieprestatieregelgeving) en de veelvoorkomende combinatie met constructieve binnen- of gevelwerken, kunnen dergelijke werken niet vrijgesteld worden van de vergunningplicht.
De totale oppervlakte van alle aangebouwde bijgebouwen blijft beperkt tot 40 m2, dit om te vermijden dat door een cumulatief gebruik van deze regeling, de werken een te grote stedenbouwkundige impact op de omgeving krijgen.
Voor bedrijfswoningen blijft de decretale volumebepaling de bovengrens, het artikel 4.3.6. van de Vlaamse Codex Ruimtelijke Ordening is daarin bepalend.
Voor zonevreemde woningen verwijzen we naar de toelichting bij artikel 6.
```

### flemish-notification-acts-decree-2010-07-16 p-41ea66e65c81b14daca68b97 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 5.
Voor verbouwings- en uitbreidingswerkzaamheden aan een bestaand, hoofdzakelijk vergund industrieel of ambachtelijk bedrijf in industriegebied wordt de vergunningsplicht onder bepaalde voorwaarden vervangen door de meldingsplicht. Gelet op de aard en het karakter van industrieterreinen en op de restricties die in de voorwaarden van dit besluit worden gesteld, naar hoogtes en inplantingswijze, is de meerwaarde van een bijkomende ruimtelijke beoordeling beperkt. Voor die gevallen waarbij een beoordeling een vrijwaring van de goede ruimtelijke ordening zou betekenen kunnen de nodige restricties in de milieuvergunning worden opgelegd. De koppeling met een milieuvergunning klasse I of klasse II is dan ook een vereiste opdat dit artikel kan toegepast worden.
Dit artikel is enkel van toepassing op gebouwen die in functie staan van de industri�le of ambachtelijke bedrijvigheid, met uitsluiting van een bedrijfswoning. Het is niet toepasbaar op de complementaire dienstverlenende bedrijven ten behoeve van de andere industri�le bedrijven.
```

### flemish-notification-acts-decree-2010-07-16 p-ffff528a9d91c1b7b359f400 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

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
Dossiernummer : 2010071629
Naar boven
Naar boven
```

### flemish-notification-acts-decree-2010-07-16 p-6810c1a8880974de5042dda3 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Titel
2010035576
16 JULI 2010. - Besluit van de Vlaamse Regering betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening(NOTA : Raadpleging van vroegere versies vanaf 10-09-2010 en tekstbijwerking tot 26-02-2026)
Bron: Vlaamse Overheid
Publicatie: 10 september 2010
Nummer: 2010035576
bladzijde: 57496
Dossiernummer: 2010-07-16/29
Inwerkingtreding : 1 december 2010
13 gearchiveerde versies
6 uitvoeringbesluiten
```

### flemish-notification-acts-decree-2010-07-16 p-093ff02d7b4c36234c9a8ab6 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5043469aa1680d523713ee2a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.2, §1, eerste lid, vervangen bij het decreet van 25 april 2014 en gewijzigd bij het decreet van 17 mei 2024;
- het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, artikel 134.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 juni 2025.
- De Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed heeft advies gegeven op 27 augustus 2025.
- De Raad van State heeft advies nr. 78.591/1 gegeven op 24 december 2024 met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-9577bc8fee6fbbd1487ca55a (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
VERSLAG AAN DE VLAAMSE REGERING
1. Gewijzigd toepassingsgebied stedenbouwkundige vrijstellingen en meldingen
Sinds de totstandkoming van zowel het Vrijstellingenbesluit1 als het Besluit Meldingen2, zijn deze besluiten één keer grondig gewijzigd, nl. met een besluit van 15 juli 2016. Andere wijzigingen waren eerder punctueel van aard. Het in vraag stellen van het onderliggend systeem kwam daarbij nooit aan de orde.
Meer dan tien jaar nadat bovenvermelde indeling in werking trad, drong een nadenken over dit systeem zich op. Door de verschillende afzonderlijke wijzigingen, bleek het onderscheid tussen wat vrijgesteld, wat meldingsplichtig en wat (niet-)vergunningsplichtig is, niet steeds helder.
Bijgevolg werden reeds keuzes naar voor geschoven in de Mededeling aan de Vlaamse Regering betreffende de "Conceptnota bijsturing van de regelgeving inzake de omgevingsvergunning"3.
Daarnaast bekrachtigde de Vlaamse Regering op 17 mei 2024 het Verzameldecreet Omgeving 20244.
In uitvoering van de conceptnota, voorzag dit decreet in een wijziging van het toepassingsgebied van vrijstellingen en meldingen bij stedenbouwkundige vergunningsplicht.
Zo worden meldingen geheroriënteerd naar die tijdelijke handelingen waarvoor een melding gewenst is.5 Tegelijkertijd wordt ook het toepassingsgebied van de vrijstellingen herbekeken, deze zullen betrekking hebben op occasionele handelingen en de zeer frequent voorkomende handelingen met een beperkte impact6.
De memorie van toelichting bij het Verzameldecreet Omgeving 20247 gaf reeds aan dat de herijking van het systeem van vrijgestelde en meldingsplichtige handelingen [en de vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau] gepaard zou gaan met een aanpassing van Vrijstellingenbesluit en het Besluit Meldingen.
De memorie geeft aan dat de melding als eenvoudig instrument thans zijn meerwaarde grotendeels lijkt verloren te hebben, terwijl een melding nog steeds de opmaak van een plan - al dan niet met architect - en de samenstelling van een dossier vereist. Daarom wordt het instrument van de melding voor stedenbouwkundige handelingen geheroriënteerd naar tijdelijke handelingen waarvoor een melding aangewezen is.
De wijzigingen rond meldingen (artikel 4.2.2 VCRO) moeten samen gelezen worden met de wijzigingen rond vrijgestelde stedenbouwkundige handelingen (artikel 4.2.3 VCRO)
Deze herijking brengt een verschuiving met zich mee van stedenbouwkundige handelingen, die thans via meldingsplicht geregeld worden, richting vrijstelling of richting vergunningsplicht.
Naast de decretaal voorziene meldingsmogelijkheid voor zorgwonen, wordt de melding voorbehouden voor tijdelijke handelingen.
Dat betekent ook dat de permanente handelingen, die momenteel in het Besluit Meldingen zijn opgenomen, ofwel opgenomen worden in het Vrijstellingenbesluit, ofwel vergunningsplichtig worden.
Dit heeft tot gevolg dat een aantal definities niet langer opgenomen worden, aangezien de termen in kwestie niet langer opgenomen zijn in het Besluit Meldingen.
2. Bespreking van de handelingen die niet langer opgenomen worden in het besluit Meldingen
=> Oud artikel 2.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden binnen in hoofdzakelijk vergunde of vergund geachte gebouwen.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen. Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit.
=> Oud artikel 3.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-2a0260a992b8ec440126864a (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden aan zijgevels, achtergevels en daken van hoofdzakelijk vergunde of vergund geachte gebouwen.
Ook hier betreft het permanente handelingen, die worden vrijgesteld gelet op de geringe impact en omvang van de handelingen. Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren.
=> Oud artikel 4.
Dit artikel voorzag dat
"Voor de oprichting van bijgebouwen die aangebouwd zijn aan de hoofdzakelijk vergunde of vergund geachte woning, wordt de vergunningsplicht vervangen door een verplichte melding als aan de volgende voorwaarden voldaan is.
1° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
2° het aantal woongelegenheden blijft ongewijzigd;
3° de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen bedraagt maximaal 40 vierkante meter;
4° de gebouwen worden geplaatst in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen;
5° de hoogte is beperkt tot 4 meter.
In afwijking van 4°, mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw ook opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. Voor de toepassing van dit artikel worden als bijgebouwen beschouwd: de fysiek aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw.".
Dit is een permanente handeling. Uit contacten met lokale besturen blijkt dat ze het vaakst bij deze melding een weigering van aktename moeten verrichten.
Een opname in het Vrijstellingenbesluit is dan ook niet aangewezen.
Burgers zouden onwetend talrijke overtredingen begaan, die vaak ook niet regulariseerbaar zouden blijken te zijn, wegens strijdigheid met lokale voorschriften of voorschriften van verkavelingen. Dit leidt tot rechtsonzekerheid en moeilijkheden bij een latere verkoop van de woning.
Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden. Deze vergunningsprocedure zal quasi steeds verlopen zonder openbaar onderzoek. De vertraging die op zal treden door van een meldingsprocedure over te schakelen op een vergunningsprocedure is dan ook eerder beperkt.
=> Oud artikel 5.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen in zeehavengebied.
Het verschil met de handelingen in zeehavengebied die vrijgesteld zijn (art. 4.1 t.e.m. art. 4.4 Vrijstellingenbesluit) is zeer miniem, en heeft enkel betrekking op de maximale (grond)oppervlakte.
Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling.
De bespreking van de overheveling van meldingsplichtige naar vrijgestelde handelingen in het licht van het standstill-beginsel van artikel 23 van de Grondwet gebeurt in het verslag bij het huidig wijzigingstraject m.b.t. het Stedenbouwkundig Vrijstellingenbesluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-631bd534d3e15baaeb92ee88 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
3. Bespreking van de inwerkingtreding
Handelingen die gemeld zijn voor de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van melding. Aangezien meldingen snel behandeld worden, zal dit een korte overgangstermijn zijn.
Voorliggend besluit voorziet tevens in de inwerkingtreding van artikel 71 en 79 van het Verzameldecreet Omgeving 2024, die het toepassingsgebied van de stedenbouwkundige meldingen wijzigen. De Vlaamse Regering kreeg immers delegatie om deze datum te bepalen.
Een inwerkingtreding van het besluit wordt voorzien op 1 maart 2026.
De wijzigingen aan het Besluit Meldingen dienen samen gelezen te worden met de voorgestelde wijzingen van het Stedenbouwkundige Vrijstellingenbesluit en het Besluit m.b.t. de limitatieve lijst gemeentelijke vergunningsplichten.
_______
Nota's
1 Besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, B.S. 10 september 2010.
2 Besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening, B.S. 10 september 2010.
3 VR 2022 1102 MED.0045/1TER.
4 Decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, B.S. 10 juli 2024.
5 Wijziging van artikel 4.2.2 VCRO.
6 Wijziging van artikel 4.2.3 VCRO.
7 Parl.St. Vl.Parl. 2023-24, nr. 2182/1.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-9385cba007452095d9522776 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van voor het publiek toegankelijke vogelkijkhutten , met een oppervlakte van maximum zes vierkante meter en een maximale hoogte van zes meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0642fcdaf89b6abda839df3c (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volgende handelingen in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen:
1° gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan;
2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;
3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting
4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° toegangspoorten en open afsluitingen tot een hoogte van twee meter;
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt en voor zover het hemelwater dat op de niet-overdekte constructies valt, niet wordt afgevoerd van het eigen terrein. De overloop van een zwembad mag worden aangesloten op de riolering. Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;
8°/1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in de tuin, op een gevel of op een plat dak, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;
9° de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in artikel 12/1.3;
9°/1 ...;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. De maximale hoogte is beperkt tot 3,5 meter; Het hemelwater dat op de bijgebouwen valt, wordt niet afgevoerd van het eigen terrein;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet zichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-e07906a3f54ffa68effa23da (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen.
14° gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken. Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-73566ae9256c5c4618935a55 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° de handelingen, vermeld in artikel 3.1, 1° tot en met 5° en 7°/2 tot en met 13°, worden volledig uitgevoerd binnen een straal van 30 meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw;
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
3° ...;
4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-774b07d9e24996c05c6ddb79 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw of de betrokken hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-930218ccc00746b9a41c570e (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-038645ef0d7587a8a7c16a23 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ab72ed32d0f32333ec24c9df (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of wordt niet afgevoerd van het eigen terrein;
c) de constructies zijn niet gelegen in een van de volgende gebieden:
1) ...;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen;
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd;
4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-2cace99cd11983f6afba920a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Punt 7°
Er wordt verduidelijkt dat een zijgevel niet gericht is naar een voorliggende weg.
Punt 8°
Er wordt een definitie van projectzone toegevoegd. De projectzone is het gebied waar de van de gehele, van vergunning vrijgestelde stedebouwkundige handeling, wordt opgetrokken. De projectzone kan verschillende percelen omvatten.
HOOFDSTUK 2 Handelingen in, aan en bij woningen
Artikel 2. (artikel 2.1 Vrijstellingenbesluit)
Punt 1° (art. 2.1, 2° Vrijstellingenbesluit)
Momenteel geldt er een vrijstelling voor “handelingen zonder stabiliteitswerken en zonder wijziging van het fysiek bouwvolume aan zijgevels, achtergevels en daken”.
Hier worden drie inhoudelijke wijzigingen aangebracht aan de vrijstelling voor zijgevels, achtergevels en daken.
Bij besluit van de Vlaamse Regering van 6 juni 2024 werd het aanbrengen van isolatie aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt, vrijgesteld van vergunning; onder verwijzing naar de Vlaamse langetermijn-renovatiestrategie voor gebouwen 2050. Hierbij worden geen voorwaarden voorzien naar soort afwerking, materialen, uitzicht,… Men kan dus, in geval van vrijgesteld isoleren, een voorgevel veranderen van gevelsteen in crepi of omgekeerd.
Echter, dit had echter het ongewenste gevolg dat men wel de voorgevel van uitzicht kon wijzigen indien men isolatie aanbracht, maar dat dit vergunningsplichtig is zonder isolatiewerken.
Bijgevolg en ten eerste wordt deze vrijstelling uitgebreid naar àlle gevels, niet louter de zij- en achtergevels.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld van de vergunningsplicht gelet op de geringe impact en omvang van de handelingen.
Punt 2° (art. 2.1, 2/1° Vrijstellingenbesluit)
Zoals aangegeven is sinds de inwerkingtreding van het besluit van de Vlaamse Regering van 7 juni 2024 het aanbrengen van isolatie aan de buitenzijde van gevels en daken vrijgesteld van de vergunningsplicht.
Door de formulering rees bij sommigen de vraag of de afwerking inbegrepen was in de vrijstelling. Vanzelfsprekend was het de bedoeling om de afwerking mee vrij te stellen, zoniet heeft de vrijstelling geen zin. Dit wordt dan ook verduidelijkt. De afwerking kan ook in een ander gevelmateriaal zijn dan de oorspronkelijke gevel had. Het betreft niet enkel de afwerking van de vlakke wand, maar ook van de randen.
Daarnaast voorziet dit punt tevens dat de vrijstelling voor het aanbrengen van isolatie niet geldt voor bepaalde erfgoedpanden. Voortaan worden de uitzonderingen op de vrijstellingen inzake erfgoed gebundeld in artikel 2.2, 6° Vrijstellingenbesluit. Gelet op die bundeling, wordt de uitzondering voor erfgoed hier opgeheven.
Punt 3° (art. 2.1, 3° Vrijstellingenbesluit)
Huidig artikel 2.1, 3° handelt over zonnepanelen of zonneboilers op een plat dak of iets boven de dakrand, en zonnepanelen of zonneboilers geïntegreerd in het hellende dakvlak.
Sinds 17 april 2025 zijn ook stekkerzonnepanelen toegelaten in Vlaanderen. Deze zonnepanelen kunnen worden bevestigd aan gevels of aan balkonafsluitingen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-4855c3f73881fb555dd4389d (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Hoewel deze aanzien kunnen worden als gebruikelijke technische constructies wordt thans een specifieke vrijstelling voorzien, om alle twijfel weg te nemen.
Punt 4° (art. 2.1, 4° Vrijstellingenbesluit)
Voortaan worden alle binnenverbouwingen (zonder functiewijziging of wijziging van het aantal woongelegenheden) vrijgesteld van vergunning. De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen.
Punt 5° (art. 2.1, 8° Vrijstellingenbesluit)
Artikel 2.1, 8°, bevat de vrijstelling voor de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Ook warmtepompen en airco’s worden beschouwd als niet-overdekte constructies, en zouden in zij- en achtertuin tot op 1 meter van de perceelsgrens geplaatst kunnen worden.
Sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 geldt een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Deze twee meter werd ingegeven vanuit de bekommernis om geluidsoverlast in te perken.
Om te voorkomen dat bovengrondse onderdelen van warmtepompen en airco’s in zij- of achtertuin toch geplaatst zouden worden op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, wordt expliciet voorzien dat de vrijstelling voor de plaatsing van niet-overdekte constructies niet geldt voor die bovengrondse onderdelen.
Op die manier wordt ook hier rekening gehouden met mogelijke geluidshinder.
Bovendien is de plaatsing ervan binnen gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen of aan niet-beschermde maar in de vastgestelde inventaris van bouwkundig erfgoed-opgenomen gebouwen niet vrijgesteld (zie artikel 2.2, 6°)
Punt 6° (art. 2.1, 8/1° Vrijstellingenbesluit)
Zoals aangegeven geldt er sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s.
Dit betekent echter niet dat zij niet langer beschouwd zouden worden als een gebruikelijke technische constructie, die onder voorwaarden vrijgesteld zijn (zie artikel 2.1, 14°).
Sommigen zouden echter van oordeel kunnen zijn dat aangezien warmtepompen en airco’s letterlijk vermeld zijn in punt 8°/1, een plaatsing op het plat dak niet langer vrijgesteld zou zijn .
Om hierover geen discussie te laten bestaan, wordt de plaatsing op een plat dak expliciet vrijgesteld in punt 8°/1.
Daarnaast wordt niet langer gesproken over ‘in een voortuin, een zijtuin en een achtertuin’ maar over ‘de tuin’ – waardoor elk soort tuin gevat wordt.
Idem voor gevel, ook hierdoor wordt elk soort gevel gevat (plaatsing tegen de voorgevel kon immers ook op basis van artikel 2.1, 14°).
Punt 7° en 8° (art. 2.1, 9° en 9°/1 Vrijstellingenbesluit)
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e692e8f95ca8cde8928c88f7 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Punt 9° en 9°/1, van artikel 2.1 Vrijstellingenbesluit gaan over vergunningsplichtig blijven van overwelven of inbuizen van grachten en waterlopen, behalve in geval van een overwelving of inbuizing van een baangracht (onder bepaalde voorwaarden).
De vrijstelling voor inbuizing of overwelving van baangrachten geldt in volgende gevallen:
Aan en bij hoofdzakelijk vergunde of vergund geachte woningen (artikel 2.1, 9° en 9°/1 )
Dus niet voor onbebouwde percelen of nog niet vergunde woningen
Aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen (artikel 3.1, 8° en 8/1°)
Dus niet voor onbebouwde percelen of nog niet vergunde gebouwen
Toegang tot agrarische bedrijfsgebouwen en percelen voor land- en tuinbouw in agrarisch gebied (artikel 5.2, 3° en 3°/1)
Dus niet voor een landbouwperceel gelegen in een niet agrarische bestemming.
In welbepaalde plannen (o.a. landinrichtingsprojecten, natuurinrichtingsprojecten, beheer-plannen, ruilverkavelingen) (artikel 6.2 )
Toegang tot installaties van algemeen belang (artikel 11.7)
Bedoeling van de regeling was om de noodzakelijke toegang naar een woning of gebouw of terrein te vrijwaren, zij het voor baangrachten.
Gezien deze doelstelling niet helemaal bereikt wordt, wordt thans de vrijstelling voor het overwelven of inbuizen van een baangracht opgenomen in hoofdstuk 12/1, zodat deze niet gekoppeld is aan een welbepaald gebouw of gebied.
Vandaar dat punt 9°/1 wordt opgeheven, en de verwijzing in punt 9° wordt aangepast.
Punt 9° (art. 2.1, 14° Vrijstellingenbesluit)
Daar artikel 2.1, 3° Vrijstellingenbesluit de vrijstelling bevat voor de plaatsing van zonnepanelen en zonneboilers en punt 8/3° deze inzake de bovengrondse onderdelen van warmtepompen en airco’s, worden zonnepanelen, zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s uitgesloten van de vrijstelling, opgenomen in punt 14° (vrijstelling voor gebruikelijke technische constructies aan of op een woning).
Dit heeft tot gevolg dat bij plaatsing op een plat dak de afstand van twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur geldt.
Artikel 3. (artikel 2.2 Vrijstellingenbesluit)
Punt 1°
Door de wijziging van artikel 2.2 bij besluit van 7 juni 2024 is er in artikel 2.2 sprake van zowel “tot” als “tot en met”.
Voor deze wijziging was er alleen sprake van ‘tot’, waarbij dit gelezen werd als ‘tot en met’.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f00e2a788c2e6ac134a12140 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 31 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 december 2013, 17 januari 2014 en 24 september 2021, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “of artikel 20” opgeheven;
2° in punt 2° wordt de zinsnede “de basisstudie voorzien in artikel 20” vervangen door de zinsnede “het vernieuwingsvoorstel, vermeld in artikel 2.6.7.0.1 van het besluit Vlaamse Codex Fiscaliteit van 20 december 2013”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-5bdd3ceba6c2aa7471c5fa5c (cited by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 27 november 2015 en 7 juni 2023, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° in punt 7/2° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
6° in punt 8° wordt de zinsnede “vermeld in punt 8°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3 van dit besluit”;
7° punt 8°/1 wordt opgeheven;
8° aan punt 10° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-96fa612104af220317177dd4 (context by lk-72979cee-72b3-41bc-a522-72c4120461fc)

```text
In artikel 3.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 3.1, 1° tot 5°” vervangen door de zinsnede “artikel 3.1, 1° tot en met 5°”;
2° er wordt een punt 4° toegevoegd, dat luidt als volgt:
“4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.”.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-0c3464775b181ade44ac6133 (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140)

```text
Art. 47. Voordat de derde de proefsleuven graaft om distributie-installaties te lokaliseren of tijdens de uitvoering van grondwerken, brengt de derde het betrokken personeel op de hoogte van de maatregelen, vermeld in dit hoofdstuk, en van alle informatiedocumenten waarover de derde beschikt.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-33b46905e0e23fe9659e471c (cited by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140)

```text
Art. 48. � 1. De derde neemt tijdens de uitvoering van de werken alle nodige maatregelen om schade aan de distributie-installaties te voorkomen, inclusief de bekleding, waarbij die rekening houdt met de informatie ontvangen van de distributienetbeheerder, conform artikel 38.
� 2. De derde respecteert de afstanden tot andere installaties en past alle maatregelen toe die voortvloeien uit de voorschriften vastgelegd door de distributienetbeheerder voor het aanvullen van sleuven.
De derde neemt, na voorafgaandelijk overleg met de distributienetbeheerder, alle maatregelen die nodig zijn om de veiligheid van personen en goederen te waarborgen en om het behoud en de stabiliteit van de distributie-installaties en de continu�teit van de gasbevoorrading, zowel op korte als op lange termijn, niet in het gedrang te brengen.
� 3. De derde zorgt ervoor dat de distributie-installaties van de distributienetbeheerder permanent toegankelijk zijn.
De werken uitgevoerd door een derde mogen de distributienetbeheerder niet verhinderen toegang te hebben tot de distributie-installaties binnen een redelijke termijn en voor een redelijke duur. In noodsituaties heeft de distributienetbeheerder onmiddellijk toegang. Als de installaties niet toegankelijk kunnen blijven, overlegt de derde voorafgaand met de distributienetbeheerder.
� 4. De derde houdt er rekening mee dat dienstleidingen en bepaalde hulpstukken van distributieleidingen, in het bijzonder sifons, afsluiters en meetpunten voor druk of voor kathodische bescherming, niet altijd aangeduid zijn op de plannen en boven, naast of onder de distributieleiding kunnen uitsteken.
� 5. Het gebruik van mechanische graafwerktuigen en ander mechanisch grondgereedschap en de installatie of doorgang van zware machines in de onmiddellijke nabijheid van distributie-installaties is verboden als daardoor een risico op beschadiging ontstaat, tenzij aangepaste beveiligingsinrichtingen zijn geplaatst die beschadiging van de distributie-installaties uitsluiten. De stabiliteit van de ondergrond van de distributie-installaties mag in geen geval in het gedrang komen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-638595a189d93ad5c2c7036a (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140)

```text
Art. 49. Als de distributie-installatie beschadigd dreigt te worden door een terreinverzakking, neemt de derde gepaste maatregelen en brengt die onmiddellijk de distributienetbeheerder op de hoogte.
Als de distributie-installatie gevaar loopt beschadigd te worden door latere verzakkingen, stabiliseert de derde de onderliggende aarde.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 2. In dit besluit wordt verstaan onder:
1� aansluiting: de dienstleiding en de meter;
2� aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3� bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4� bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is v��r de inwerkingtreding van deze veiligheidscode;
5� bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6� binneninstallatie: de leiding met toebehoren na de meter;
7� componenten: constructie-elementen van een distributie-installatie;
8� derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2� tot en met 4�, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9� dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10� distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11� distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12� distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7�, van het Energiedecreet van 8 mei 2009;
13� distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91� /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14� druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15� groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materi�le schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materi�le schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16� incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17� KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, � 1, 1�, van het KLIP-decreet van 14 maart 2008;
18� kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19� lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20� leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21� maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22� middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23� middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24� nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25� normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26� noodplan: het noodplan, vermeld in artikel 70;
27� station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28� toezichthouders: de personen, vermeld in artikel 16.1.3, � 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29� werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42ee725443127d536fc8cda7 (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 3. Dit besluit is van toepassing op de volgende installaties:
1� nieuwe distributie-installaties;
2� uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit.
De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties. Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d5d4db045e2f51231c3d332d (cited by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75, 1� tot en met 3�. Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27e7678ad765cd40414439f (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 4. Dit besluit is van toepassing op de volgende personen:
1� de distributienetbeheerder;
2� elke natuurlijke of rechtspersoon die werken in de nabijheid van distributie-installaties wil aanvatten;
3� elke natuurlijke of rechtspersoon die belast is met toezicht op werken in de nabijheid van distributie-installaties.
HOOFDSTUK 2. - Technische kenmerken van het aardgasdistributienet
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-e14f8ae50152a6d34e012e5b (context by lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 50. In geval van schade aan de leiding of aan de bekleding informeert de derde onmiddellijk de distributienetbeheerder zodat die een controle van de leiding of de bekleding uitvoert en, zo nodig, de distributie-installaties, met inbegrip van de bekleding, herstelt.
De derde vrijwaart de distributie-installatie voor externe schade.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42da6fce47032ba31dc6baf6 (cited by lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 51. Het is verboden:
1� distributie-installaties in kunststof met een vlam op minder dan 60 centimeter te benaderen zonder extra thermische bescherming van de gasinstallatie;
2� de distributie-installatie van buitenaf te belasten.
Als een leiding wordt vrijgegraven, ondersteunt of hangt de derde de leiding op en brengt die een rubberen band aan tussen de buis en de hangbeugel, volgens de instructies van de distributienetbeheerder, om de buis of de bekleding niet te beschadigen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-602b7b54e89056b1af93232d (context by lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 52. De derde sluit elke ondergrondse muurdoorvoering van een andere leiding in een gebouw gasdicht af, in het bijzonder voor leidingen voor water, riolering, telefonie of elektriciteit, om te voorkomen dat aardgas binnendringt ten gevolge van een gaslek aan een installatie buiten het gebouw.
De derde sluit bij het einde van de werken alle kruisingen van ondergrondse constructies of doorvoeringen die hij in het kader van diens werken heeft uitgevoerd of die bestonden, en die de bouwheer-eigenaar niet of slechts gedeeltelijk gebruikt, gasdicht af.
```

### flemish-permit-free-acts-decree-2010-07-16 p-b591c00fb6064d6904de20ae (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 6.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel [3 of poel voor amfibie�n]3 met een maximale oppervlakte van 100 vierkante meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 19, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 15, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 14, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 7. - Tijdelijke handelingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 .
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde [3 of niet vergunningsplichtige]3 verbouwingen als aan al de volgende voorwaarden is voldaan :
1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;
3� de maximale hoogte is beperkt tot 3,5 meter;
4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1
----------
(1)<BVR 2018-09-28/07, art. 16, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>
(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1� [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2
2� de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3� de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4� de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.]1
----------
(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-97c99f2d51ddf382ce7f4ba4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel of poel voor amfibieën met een maximale oppervlakte van 100 vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-18dc736d0ae7d5a619e93129 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de werk- en werfstrook die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning of niet vergunningsplichtig zijn;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b541768d2287376dc4b720b1 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de herinrichting van de volgende al dan niet omheinde terreinen, als er geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;
4°/1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen met ondergrondse of bovengrondse installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt.
9° dienstenzones langs autosnelwegen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-0f2de4a9febfdadfb096ade4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 6.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, worden tussen het woord “veedrinkpoel” en de woorden “met een” de woorden “of poel voor amfibieën” ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```


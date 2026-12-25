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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `ff23eca0de5307fea54f3c98980b5445467272ab2fe421b93168799e8be7fef8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c3f613257eaab63d48fce4fa (context), flemish-energy-decree-2009/p-7acb51fee039c93c0d61c2e7 (cited), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f","kind":"obligation","title":"Flemish Energy Decree, art. 4.6.1 §2: a closed distribution network that goes beyond the own site may be laid only after authorisation by the Flemish Utilities Regulator, which counts as granted if the regulator does not decide within 60 days (90 after an extension)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is."}],"actor":{"text":"Applicant that wants to lay a closed distribution network beyond its own site","evidenceIds":["e1","e4"]},"action":{"text":"Obtain authorisation from the Flemish Utilities Regulator before the network is laid. The regulator asks the network operator concerned for advice.","evidenceIds":["e1"]},"conditions":[{"text":"The closed distribution network goes beyond the boundaries of the own site.","evidenceIds":["e1"]},{"text":"The network meets the criteria for a closed distribution network in article 1.1.3, 56°/2. The regulator also weighs inefficiency, safety, the effect on grid tariffs, the rights of customers, and any refusal or lack of a reasonable offer for connection or access by the network operator.","evidenceIds":["e7"]},{"text":"If the network must cross public domain or a municipal road, the procedure and conditions of articles 4.1.27 and 4.1.28 apply as well. That procedure can start only once this authorisation has been obtained.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"If the regulator does not decide in time, the authorisation is deemed to be granted tacitly. No express decision is then needed.","evidenceIds":["e6","e3","e4"]}],"timing":[{"text":"The authorisation is needed before the network is laid.","evidenceIds":["e1"]},{"text":"The regulator decides within 60 days after it receives the application.","evidenceIds":["e3"]},{"text":"If the application is hard to assess in time, the regulator can tell the applicant that the term becomes 90 days instead of 60. It must give its reasons.","evidenceIds":["e4","e5"]},{"text":"The network operator concerned has 15 days to give its advice.","evidenceIds":["e2"]},{"text":"The regulator can withdraw the authorisation as soon as it finds that the criteria of article 1.1.3, 56°/2 are no longer met.","evidenceIds":["e8"]}],"limitations":["A closed distribution network distributes electricity or natural gas within a geographically defined industrial or commercial location, or a location with shared services. It serves no household customers, except incidentally, and meets one of two further requirements: integrated operation or production process of the users for technical or safety reasons, or mainly supplying the owner or operator of the network and its linked companies (article 1.1.3, 56°/2).","A closed distribution network on the own site needs no authorisation, only prior notification to the regulator (article 4.6.1 §1).","The text does not name who must apply; it speaks of the applicant. A contractor that lays the network for a customer should check that the authorisation exists, or that the term has passed without a decision, before it starts.","The regulator can set further rules on notification, grant and withdrawal (article 4.6.1 §3). Those rules are not archived, so what a complete application must contain, and what happens to the term if it is incomplete, is UNKNOWN.","This authorisation is not an environmental permit and not a domain authorisation.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 24 December 2026: Added the decision and advice terms, the tacit authorisation, the assessment criteria, the withdrawal, the extra step for public domain and the start date, and settled the open notes on them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e3","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.6.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3b802ef-1f73-4246-a2e8-dea784f72702

- inputSha256: `da038f65d8fa80a344eca15015ad61a75061e3725b4f6e3b69aea63eb5461e26`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3b802ef-1f73-4246-a2e8-dea784f72702","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 7): the Director-General carries out the recovery of aid that must be paid back","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant."},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2"]},"action":{"text":"Carries out the repayment of the aid and signs the related letters, without a limit on the amount.","evidenceIds":["e2"]},"conditions":[{"text":"The aid is the aid of art. 6, which also covers the conditions for repayment.","evidenceIds":["e3"]},{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018).","evidenceIds":["e4"]},{"text":"The same powers belong to the official who replaces the Director-General during a temporary absence (art. 8) and to all hierarchical superiors of the Director-General (art. 10).","evidenceIds":["e5","e6"]},{"text":"The Director-General may pass on all or part of these powers by a written act, which must be sent without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit (art. 11).","evidenceIds":["e7"]},{"text":"The Director-General signs with the words \"Au nom du Ministre\" (in the name of the minister) (art. 9).","evidenceIds":["e8"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (art. 12).","evidenceIds":["e9"]}],"timing":[{"text":"Started on 4 April 2019 (art. 14). Whether the decree still applies today is UNKNOWN.","evidenceIds":["e10"]}],"limitations":["Art. 86, § 3, of the ordinance applies the ordinance of 8 October 2015 on withholding and recovering subsidies; that ordinance was not read.","Whether this decree still applies is UNKNOWN. Justel lists a ministerial decree of 18 June 2025 (NUMAC 2025004846, Gazette of 1 July 2025) on the delegation of powers under the same arts. 84 to 86, and an act of the Director-General of 25 March 2025 that passes on powers for aid to businesses. Neither text is archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","The French text was read; the Dutch text of this decree is not archived.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to carry out the recovery of the aid.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e10"],"note":"Art. 14. The decree was published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN."},"applicationUntil":{"status":"UNKNOWN","note":"A ministerial decree of 18 June 2025 on the same subject exists but is not archived. Whether and when it replaced this decree is UNKNOWN."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power to carry out the recovery of the aid."}]}
```

## lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0

- inputSha256: `82f960a3162086489c66f9126abc88db2d9f95cbd1845ab8ccd93f03cd2f3e4e`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0","kind":"reference","title":"Flemish decree of 4 February 2022, art. 46, first paragraph: energy premiums requested from the electricity network operator before 1 July 2022 stay under the old rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Electricity distribution network operators and persons who requested an energy premium from them.","evidenceIds":["e1"]},"action":{"text":"Arts. 6.4.1 to 6.4.1/9 of the Energiebesluit of 19 November 2010 continue to apply in the wording from before arts. 6 to 23 of this decree changed them.","evidenceIds":["e1"]},"conditions":[{"text":"The premium was requested from the electricity distribution network operator before 1 July 2022.","evidenceIds":["e1"]},{"text":"Arts. 12.3.7 and 12.3.27 of the Energiebesluit continue to apply alongside this rule.","evidenceIds":["e1"]}],"timing":[{"text":"Request made before 1 July 2022.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","This is a transition rule for old files. The premium rules changed again later, among others from 1 July 2025 and 1 January 2026 (archived Energiebesluit and Besluit Vlaamse Codex Wonen). Do not use this record for a new application.","The premium is requested by the person who invests in the building, normally the client of the contractor. A construction company is concerned only when it applies for its own building.","The wording of arts. 6.4.1 to 6.4.1/9 from before 1 July 2022 is not archived in full.","In 2022, art. 12.3.27 let protected customers use certain amounts if the final invoice was from before 1 July 2022 and the application was filed by 31 December 2022 (art. 34 of the decree). The archived later version has a different text. Which text of art. 12.3.7 is meant is UNKNOWN: the archived art. 12.3.7 is not about premiums.","Split on 24 December 2026 from lk-12e9d80a-49c7-4539-a84b-0984bdae25ad; this record states only the old rules for energy premiums requested before 1 July 2022.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2","e3","e1"],"note":"Art. 50 puts the decree into force on 1 July 2022. Art. 46 is not among the exceptions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-12e9d80a-49c7-4539-a84b-0984bdae25ad","evidenceIds":["e1"],"note":"Atomic successor: the old rules for energy premiums requested before 1 July 2022."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-c3f613257eaab63d48fce4fa (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§1. De aanleg en het beheer van een gesloten distributienet op eigen site is toegelaten na voorafgaande melding aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-7acb51fee039c93c0d61c2e7 (cited by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§2. De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint. De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen. De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel. Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend.
De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden.
De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan.
Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is.
```

### flemish-energy-decree-2009 p-6252877070c7aa6127bc6086 (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§3. De Vlaamse Nutsregulator kan de nadere modaliteiten vastleggen voor de melding, de toekenning en de opheffing van de toelating, onverminderd wat bepaald is in paragraaf 2, eerste lid.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, § 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (context by lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd vóór 1 juli 2022.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```


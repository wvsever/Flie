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
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 }
]
```

## lk-02ce0e79-b046-4161-92a9-0fbdd36813fc

- inputSha256: `355ced2cb3f74728e1e3c0b494ae3a5b2bab21379c6bd2849b44efb3298acab9`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-30d06b2470ce2a867278862b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02ce0e79-b046-4161-92a9-0fbdd36813fc","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 57: the applicant or its delegate must inform residents and road users of the worksite's characteristics and impact, its own contact details and those of the executing company, and the ways to complain, at the latest ten days before the start for programmed worksites (with a forty-working-day advance notice of the intended start), three working days before for permit worksites, the day before for permit-exempt worksites and the first working day after the start in urgency","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;\n- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;\n- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;\n- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;"}],"actor":{"text":"The applicant or its delegate (which can be the contractor) for a worksite on the Brussels public road.","evidenceIds":["e1"]},"action":{"text":"Inform the residents concerned and road users of at least the worksite's characteristics and impact, the contact details of the applicant and of the executing company, and how to submit complaints and suggestions.","evidenceIds":["e1","e2","e5","e6"]},"timing":[{"text":"Ten days before start (programmed worksites); three working days (permit worksites); the day before (permit-exempt, non-urgent); first working day after the start (urgency).","evidenceIds":["e3"]},{"text":"For programmed worksites, announce the intended start at the latest forty working days in advance.","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. The entry into force of each provision and the implementing decrees of the Brussels Government (e.g. of 4 April 2019) were not verified here.","The form of the information is set by the Government (implementing decree not read). Art. 60 requires dynamic information boards, where used, to be remotely controllable by the regional mobility authority in emergencies (passage p-844eb326da04961da6ee8123).","Art. 53 excludes worksites exempt from both the permit and special conditions from this Book 'unless stated otherwise'; whether art. 57's third indent (permit-exempt worksites) is such a statement must be checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-03695294-0af8-44da-a206-8aded5456f58

- inputSha256: `f8b07a305606ba3c9a58dfc9fbf8b0daf31fcea2cdf335a374abc3ca48a79764`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61304d5982032b95b02c3d93 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03695294-0af8-44da-a206-8aded5456f58","kind":"obligation","title":"Brussels road works ordinance art. 80 §§ 1-2: the Brussels Government and the municipal college designate officials and staff to supervise the ordinance; they have judicial police status, take an oath and, in the exercise of their mission, may enter the site at any hour of day or night (not a dwelling), call the police, bring experts, question any person and search, consult, copy or take documents against receipt","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"de politiediensten oproepen om hen bij te staan ;\n3° zich laten vergezellen door experten ;\n4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :\na) iedere persoon ondervragen ;\nb) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;\nc) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs."}],"actor":{"text":"Regional officials and staff designated by the Brussels Government and municipal officials and staff designated by the college of mayor and aldermen to supervise the ordinance, without prejudice to the powers of the police; persons on the site are subject to these powers.","evidenceIds":["e1","e2"]},"action":{"text":"In the exercise of their supervisory mission: enter the site at any hour of day or night, call the police for assistance, be accompanied by experts, carry out any investigation, check or questioning, question any person, search, consult or demand documents without moving them, and take photographs or copies of requested documents or take them away against receipt.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Entry is allowed only where the place is not a dwelling within the meaning of article 15 of the Constitution.","evidenceIds":["e4"]},{"text":"The officials and staff have the capacity of agents or officers of the judicial police and take an oath in accordance with the laws and regulations in force.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 80, §§ 1 and 2 is not among them.","What supervising officials may do once they find an infringement (warning or official report, art. 80 § 3) and the entry of warnings and reports in the IT system (art. 80 § 4) are separate successor records.","The ordinance sets no penalty in art. 81 for obstructing these powers; whether other law (for example the Criminal Code) applies to obstruction was not examined.","LR5 improvement 2026-12-16: split from lk-378bea2c-8636-49cf-9c7a-1d557e743d79, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 80, §§ 1 and 2 (designation, status and investigative powers of supervising officials) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-378bea2c-8636-49cf-9c7a-1d557e743d79","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 80, §§ 1-2 (designated supervising officials, judicial police status and investigative powers)."}]}
```

## lk-08a129cf-0cff-45e5-93d0-c71f101547c9

- inputSha256: `c49d9ecbc5ab7c09e74e659c21ed7798647a68f9a16196449d718df441ec1a3f`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-30d06b2470ce2a867278862b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-22678cf9c041b49c760bdd54 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-021edcfc3de4b0053de8b77e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-e5d96417915507301664f0db (context), brussels-road-works-implementing-decree-2019-04-04/p-faaab1d497bc4b98d2de8b43 (cited), brussels-road-works-implementing-decree-2019-04-04/p-459a9889b046fbed8348ba5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-08a129cf-0cff-45e5-93d0-c71f101547c9","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 59, with art. 31 of the implementing decree of 4 April 2019: the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out) or its delegate must report in real time, through the electronic means provided by the Government, the start and end of each phase of the worksite that involves serious disruption of the usability of the public road or a change in that disruption; under decree art. 31 any worksite intervention that diverts the route of, or prevents passage by, a category of road users (lorries, public transport vehicles, cyclists, pedestrians ...) is such a disruption, and any intervention that changes it in any way is a change; this also applies to worksites exempt from the execution permit and special conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-22678cf9c041b49c760bdd54","quote":"De verzoeker of zijn afgevaardigde meldt in reële tijd, met behulp van het door de Regering ter beschikking ge-stelde elektronisch communicatiemiddel, het begin en het einde van elke fase van de bouwplaats, i.e. van elke werkperiode die gepaard gaat met ernstige verstoringen van de leefbaarheid van de openbare weg of een wijziging van deze verstoringen. De Regering bepaalt wat er dient te worden verstaan onder \" ernstige verstoring van de leefbaarheid van de openbare weg \" en onder \" wijziging van deze verstoringen \"."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-22678cf9c041b49c760bdd54","quote":"Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-faaab1d497bc4b98d2de8b43","quote":"Constitue une perturbation significative de la viabilité de la voirie au sens de l'ordonnance toute intervention liée à un chantier qui a pour effet de dévier le cheminement ou d'empêcher le passage d'une catégorie d'usagers de la voirie (camions, véhicules de transports en commun, cyclistes, piétons ...)."},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-faaab1d497bc4b98d2de8b43","quote":"Constitue une modification de cette perturbation toute intervention qui a pour effet d'apporter un changement quelconque à la perturbation."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019"}],"actor":{"text":"The verzoeker (French 'impétrant') of a worksite on the Brussels public road, or its delegate; the verzoeker is defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'), so the duty binds the contractor that carries out the works as well as the person for whose account they are carried out. All persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 would put the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but Book II, title 4 on coordination has not entered into force (decree of 4 April 2019, art. 49, § 1, 1°).","evidenceIds":["e1","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Report in real time the start and end of each worksite phase with serious disruption of the road's usability (as defined in decree art. 31), or a change in that disruption, through the Government's electronic means.","evidenceIds":["e1","e9","e10"]},"conditions":[{"text":"Trigger, as defined by the Government under the second sentence of art. 59 in art. 31 of the decree of 4 April 2019: a significant disruption of the usability of the road 'au sens de l'ordonnance' is any intervention linked to a worksite that diverts the route of, or prevents passage by, a category of road users (lorries, public transport vehicles, cyclists, pedestrians ...); a change in that disruption is any intervention that changes the disruption in any way. A diversion or blocking of pedestrians or cyclists alone is therefore enough.","evidenceIds":["e1","e9","e10"]},{"text":"Also applies to worksites exempt from the execution permit and from special conditions.","evidenceIds":["e2"]}],"timing":[{"text":"In real time, at the start and end of each phase.","evidenceIds":["e1"]},{"text":"In force since 1 October 2019: the ordinance under art. 49, § 1 of the decree of 4 April 2019 (art. 59 is not among the deferred provisions) and decree art. 31 under art. 49, § 2 (not among the deferred provisions of the decree).","evidenceIds":["e7","e11"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…). Later amendments were not found in the archive.","Also applies to worksites exempt from the execution permit and from special conditions.","The Dutch ordinance speaks of 'ernstige verstoringen'; decree art. 31 (French) defines the 'perturbation significative de la viabilité' 'au sens de l'ordonnance' under the heading 'Information des autorités en temps réel', in the decree's Book III, title 2, chapter 2, section 1 that mirrors art. 59; the French ordinance text is not archived, so the matching French term of art. 59 was not read. Which electronic means the Government provides was not identified in the archived texts. The administrative fine for breach of art. 59 is in ordinance art. 81, § 3, 4° (lk-96cad648-d312-42fc-9c10-cb34fcfe4935).","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition, with art. 2, 7°, art. 54 (lead verzoeker, coordination title deferred by decree art. 49, § 1, 1°) and art. 55 (joint liability), quoted from the archived texts; no other change. The formal review no longer binds the new digest and is reset.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fz-fix): after final reviews run-lr5-opus-w21-r3-fa (f1 MAJOR, f2 MINOR) and run-lr5-opus-w21-r3-fb (f1 MINOR) found the Government's definition of the trigger archived but unread, decree art. 31 (p-faaab1d497bc4b98d2de8b43) was read and quoted (e9, e10) and now defines the trigger in the title, action and first condition; the entry-into-force note now cites decree art. 49, §§ 1 and 2 (e7, e11) instead of 'not verified'; the 'definitions not read' limitation is replaced. The formal review no longer binds the new digest.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f

- inputSha256: `bc9e681646ceb136c48d091cf91e4b7748867bc457d0097ad664b586c733dcba`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8a484b3c8c9616e7e3472bac (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61c678e37032ae026816a900 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48bf474a6894a7ce20781156 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-aa610eddad0f5acf8bb009b6 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6ca363a305578c264d1395e0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-459a9889b046fbed8348ba5f (context), brussels-road-works-implementing-decree-2019-04-04/p-48a8634d1a6752187a0a1c4d (cited), brussels-road-works-implementing-decree-2019-04-04/p-8d2c1ee0dd387a23467869be (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 62 (NOT IN FORCE in the archived texts: its entry into force was left to a date to be set by art. 49, § 1, 4° of the decree of 4 April 2019, and no commencement decree was found): once in force, all fencing and signalling equipment and all elements used to ensure the movement of active users must carry a device identifying their owner or the person responsible","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-61c678e37032ae026816a900","quote":"Alle afsluitings- en signalisatiematerieel alsook alle elementen die toelaten de verplaatsingen van de actieve gebruikers te verzekeren moeten voorzien zijn van een inrichting die toelaat hun eigenaar of de verantwoordelijke persoon te identificeren."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-61c678e37032ae026816a900","quote":"De Regering kan deze verplichting uitbreiden tot ander materieel dat op de bouwplaats aanwezig is."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"4° L'article 62, relatif à l'identification du matériel;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"c) L'article 33, relatif à l'identification du matériel;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-aa610eddad0f5acf8bb009b6","quote":"Art. 95. De bepalingen van deze ordonnantie worden van kracht op de door de Regering bepaalde datum."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e9","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-48a8634d1a6752187a0a1c4d","quote":"Chaque élément du matériel de clôture et de sécurisation des déplacements des usagers actifs est muni d'un code QR généré par le système informatique, qui permet d'en identifier le propriétaire."},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"}],"actor":{"text":"Not named: art. 62 is worded impersonally. Inference: as a Book III worksite duty it would fall on the verzoeker (French 'impétrant'), defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'), which covers the contractor that carries out the works as well as the person for whose account they are carried out; all verzoekers on the same worksite are jointly liable (art. 55; art. 54 would point to the lead verzoeker on a coordinated worksite, but the coordination title is not in force); the device identifies the owner of the equipment or the person responsible.","evidenceIds":["e1","e11","e8","e9"]},"action":{"text":"Once art. 62 enters into force: fit each item with a device that identifies its owner or the responsible person. Not a current duty under the archived texts.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Covers fencing and signalling equipment and elements for the movement of active users (pedestrians, persons with reduced mobility, cyclists and users of a mobility device).","evidenceIds":["e1","e3"]},{"text":"The Government may extend the duty to other equipment present on the worksite; no extension was found in the archived decree of 4 April 2019.","evidenceIds":["e2"]},{"text":"Scope once in force: art. 53 excludes from Book III, unless stated otherwise, worksites exempt from both the execution permit and particular execution conditions.","evidenceIds":["e7"]}],"timing":[{"text":"Not in force: art. 95 leaves the entry into force to the Government, and art. 49, § 1, 4° of the decree of 4 April 2019 excepts art. 62 from the 1 October 2019 commencement, to take effect on a date to be set later; art. 49, § 2, 2°, c) does the same for the QR-code rule of decree art. 33. No later commencement decree is in the archive. The QR-code rule of decree art. 33 is equally not in force.","evidenceIds":["e4","e5","e6","e10"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived.","Legal force: the Justel note under art. 95 still lists art. 62 among the provisions whose entry into force is to be set later (passage p-9fa5b573c948299ee2a1d3ec; lk-13e180eb-6e26-4309-a46a-b70024a7049e, lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897). The archived Justel lists of implementing decrees of the ordinance (eleven decrees, latest the ministerial decree of 18 June 2025 published 1 July 2025) and of the decree of 4 April 2019 (three special-powers decrees of 2020) show no decree fixing that date. Whether such a decree was adopted later is unknown; until one is archived this record must not be used as a current obligation.","The article does not specify the device. Art. 33 of the decree of 4 April 2019 (archived, French text, passage p-48a8634d1a6752187a0a1c4d; lk-5113d183-3bf4-4a92-9c2b-4339fda0173b) would require a QR code generated by the information system that identifies the owner, and would let the road manager take abandoned unmarked equipment; art. 33 is equally not in force (decree art. 49, § 2, 2°, c)).","No administrative fine in art. 81 of the ordinance names art. 62.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w21-03e4-a and -b) found that the title and action presented a provision whose entry into force was deferred as a current duty; title, action and timing now state that art. 62 and decree art. 33 are not in force in the archived texts, the actor is marked as inferred from arts. 54-55, and the art. 53 scope is added.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the inferred actor now states that definition; no other change.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94

- inputSha256: `0343a6a72a11210852a646aef28d42944d5795ecf7e4005c07281ec95d7fd8df`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-84502703e220f1c11792389c (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-45fcebaf6f33a19e6c2f32e6 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4775cd43928b02bd6784b2f4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94","kind":"obligation","title":"Brussels road works ordinance art. 90: before filing the site start notice or the site execution declaration, the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the site, or for whose account it is carried out) that files it uploads to the IT system photos that make it possible to establish and locate any damage that could affect the site area and its immediate surroundings; without them the site area and surroundings are presumed to be in good condition when the site starts","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-45fcebaf6f33a19e6c2f32e6","quote":"Art. 90. Alvorens het bericht van opstarting van de bouwplaats of de verklaring van uitvoering van de bouwplaats in te dienen, voert de verzoeker in het computersysteem foto's in die het mogelijk maken om alle schade vast te stellen en te situeren die eventueel gevolgen zou kunnen hebben voor het terrein van de bouwplaats en onmiddellijke omgeving ervan."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-45fcebaf6f33a19e6c2f32e6","quote":"Indien deze gegevens ontbreken, worden het terrein en de onmiddellijke omgeving verondersteld in goede staat te verkeren wanneer de bouwplaats wordt opgestart."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :"}],"actor":{"text":"The verzoeker (French 'impétrant') of a road works site in the Brussels-Capital Region, defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'). Because the photos must be entered before the start notice or the execution declaration is filed, the duty by its nature falls on the verzoeker that files that notice or declaration (for the start notice, art. 56, § 1 names the verzoeker or its delegate that obtained the execution permit); that may be the contractor carrying out the works or the person for whose account they are carried out. Art. 90 stands in Book IX, so the Book III rules on the lead verzoeker (art. 54) and joint liability (art. 55) do not by their terms apply to it.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Enter in the IT system photographs that make it possible to establish and locate any existing damage to the site area and its immediate surroundings (initial condition survey).","evidenceIds":["e1"]},"conditions":[{"text":"Applies to the start notice and to the site execution declaration.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the photographs are missing, the site area and immediate surroundings are presumed to be in good condition at the start of the site, which can count against the applicant when restoration is assessed.","evidenceIds":["e2"]}],"timing":[{"text":"Before filing the start notice or the site execution declaration.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","The IT system is the regional platform for road works (Osiris at the time of the ordinance); its current name and the technical upload requirements were not verified. The presumption's effect on later liability disputes is an inference from the wording.","Check wording against the authentic Moniteur belge publication or the French text.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition, limited to the verzoeker that files the start notice or execution declaration (art. 56, § 1 quoted for the start notice); no other change. The formal review no longer binds the new digest and is reset.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-1c37d8a1-e197-4268-94bd-fae2ce96723b

- inputSha256: `e77efe01820d23bc352d84a81aa41dab47d519a36e069bf575e5ae4aad56e328`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-106e914e45998a1e605a5a92 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ed4bc65e7a2c1fb0498aba35 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-9ccb05175debab7a4e21ac1b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-515b8ca33a641d5dedb66233 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-66de411bd26843e83d2078b4 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-440d51020dac4837e1b37828 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-9dd81f47e4835f40410d0af5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-729fbec18d3a7454598805c6 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1c37d8a1-e197-4268-94bd-fae2ce96723b","kind":"deadline","title":"Brussels road works ordinance art. 74: a conciliation request to the Conciliation Committee must be lodged within ten working days after the contested decision or after the deadline by which that decision should have been entered in the IT system; for the road manager's decision on an execution permit the permit applicant (aanvrager, the person who filed the execution-permit application) may use it, even against a tacit decision, without prejudice to the appeal of art. 77 (art. 36 § 4)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ed4bc65e7a2c1fb0498aba35","quote":"Art. 74. Er wordt bij het Comité een verzoeningsaanvraag aanhangig gemaakt binnen tien werkdagen die volgen op de betwiste beslissing of op de vervaldag van de termijn binnen welke deze beslissing had moeten worden ingevoerd in het informaticasysteem."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-66de411bd26843e83d2078b4","quote":"Zonder afbreuk te doen aan het in artikel 77 bedoelde beroep bij de Regering, kan de aanvrager de beslissing van de wegbestuurder, zelfs indien zij stilzwijgend is, aanhangig maken bij het Verzoeningscomité, met inachtneming van artikel 74."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"5° Le livre VI, relatif aux recours;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-729fbec18d3a7454598805c6","quote":"Het Comité heeft als taak om, door middel van verzoening, een minnelijke schikking te zoeken voor de geschillen betreffende de uitvoering van deze ordonnantie."}],"actor":{"text":"A party to a dispute about the execution of the ordinance (art. 72, § 2); art. 74 itself does not name who may lodge the request. For the road manager's decision on an execution permit, including a tacit decision, art. 36, § 4 gives the referral right to the 'aanvrager', the person who filed the execution-permit application. That right by its nature belongs to the filer; it is not stated for every verzoeker, a term that art. 2, 6° defines more widely as any person who intends to carry out, carries out or has carried out a worksite, or for whose account it is carried out. Whether another verzoeker of the same worksite (for example a contractor that did not file the application) may lodge a request under art. 74 is not settled by the text.","evidenceIds":["e1","e7","e2","e6"]},"action":{"text":"Lodge the conciliation request with the Conciliation Committee within the deadline.","evidenceIds":["e1"]},"conditions":[{"text":"There is a contested decision, or the deadline within which that decision should have been entered in the IT system has expired.","evidenceIds":["e1"]},{"text":"Conciliation is optional and without prejudice to the appeal of art. 77; that appeal (Book VI) is excluded from the entry into force of 1 October 2019 until a date to be set, whereas Book V (conciliation) is not excluded.","evidenceIds":["e2","e4","e5"]}],"timing":[{"text":"Within ten working days following the contested decision or the expiry of the deadline for entering it in the IT system; working days are counted from validation of the relevant step in the IT system (art. 4).","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree puts the ordinance in force on 1 October 2019 except listed provisions; § 1, 5° defers 'le livre VI, relatif aux recours' (the appeals book, art. 77 onwards), not Book V on conciliation (arts. 72-76). The Dutch Justel note under art. 95 reads 'Boek V, betreffende het beroep', which does not match the book numbering of the ordinance (Book V is conciliation, Book VI appeals); on the French decree text art. 74 is in force since 1 October 2019.","Conciliation is optional: art. 36 § 4 lets the applicant refer the decision to the Committee 'without prejudice to' the appeal to the Government of art. 77, so it is not a precondition for appeal. The art. 77 appeal (Book VI) has not entered into force on the archived texts, so this record does not state it as current law. Art. 40 § 3 contains the same wording for decisions of the Commission under delegation, but it stands in the delegation subsection, which art. 49, § 1, 2° of the decree also defers.","Art. 43, § 1 of the implementing decree has the chair of the Commission designate the three assessors within 7 working days of entry of the request in the IT system. The Committee's procedure is a separate successor record (art. 75).","LR5 improvement 2026-12-16: split from lk-5c340243-cd8a-4451-996e-b490d2f3c652, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 74 (deadline for the conciliation request), with the art. 36 § 4 referral right only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and this record, whose referral right in art. 36, § 4 uses the narrower term 'aanvrager', now states that right precisely as belonging to the person who filed the permit application, distinguishes it from the defined verzoeker and quotes art. 72, § 2; no other change.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5c340243-cd8a-4451-996e-b490d2f3c652","evidenceIds":["e1"],"note":"Atomic successor: art. 74 (ten-working-day conciliation request deadline)."}]}
```

## lk-1d94110c-0f79-47c7-980f-bef50c984c5c

- inputSha256: `5d8ffde2175678ae05a9111b56f62072b592e61f65b6c2bfe6d1e1f40404c20b`
- dependencyDigests: `{"lk-582adf48-2868-4479-8889-d0ddd9e9845c": "3988801fbf512fdc468aba044e15648f62071eab3de1a801ea97b76aaf4f6bb1", "lk-8aea765c-fc7d-472a-a8ac-382f32afd595": "7f42de5c1b2446fb94783428e84ca60b0fa47373ced31c5730de784a4c2565cd"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6d4439d88143469adb516c8b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-02719c6c4855e4d1575c017f (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-dcb8e05d8c7da1b42350b20c (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-90f4fab4d6b58adc941136ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d94110c-0f79-47c7-980f-bef50c984c5c","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 33 (in force since 1 October 2019): where an execution permit application is to be submitted to the Coordination Commission for advice under art. 32, the road manager submits a proposal of decision within twenty working days of the issue date of the acknowledgement of a complete and compliant file or of the end of the art. 31, § 1 period","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-02719c6c4855e4d1575c017f","quote":"Tenzij de Regering de bouwplaats daarvan vrijstelt wegens zijn geringe omvang of het gebrek aan relevantie van dit advies voor de bewuste bouwplaats, wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie wanneer de bouwplaats volledig of gedeeltelijk gelegen is :\n1° op een gewestweg ;\n2° op een gemeentelijke weg van duidelijk gewestelijk belang op het vlak van mobiliteit of met een belangrijke lijn van het openbaar vervoer ;\n3° in een hypercoördinatiezone."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-dcb8e05d8c7da1b42350b20c","quote":"Met het oog op de voorlegging om advies van de Commissie, dient de bestuurder een voorstel van beslissing in binnen twintig werkdagen vanaf de uitgiftedatum van het ontvangstbewijs van volledig en conform dossier of vanaf de einddatum van de termijn zoals bedoeld in artikel 31, § 1."},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"The road manager (bestuurder) handling an execution permit application that art. 32 requires to be referred to the Coordination Commission.","evidenceIds":["e3"]},"action":{"text":"Submit a proposal of decision to the Commission with a view to its advice.","evidenceIds":["e3"]},"conditions":[{"text":"Only for applications that art. 32 requires to be submitted to the Commission (worksite on a regional road, a listed municipal road or in a hypercoordination zone, unless exempted by the Government) (lk-8aea765c-fc7d-472a-a8ac-382f32afd595).","evidenceIds":["e1","e3"]}],"timing":[{"text":"Within twenty working days of the issue date of the acknowledgement of a complete and compliant file or of the end of the art. 31, § 1 period.","evidenceIds":["e3"]},{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); art. 33 is not among the deferred provisions.","evidenceIds":["e12"]}],"quantities":[{"text":"Working days exclude Saturdays, Sundays and public holidays.","evidenceIds":["e11"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Subsection 2 (arts. 32 to 35) is not among those exceptions. Later amendments were not found in the archive.","The ordinance states no consequence if the road manager files no proposal within twenty working days; the Commission's thirty-working-day advice period then runs from the end of the art. 33 period (art. 35, § 1; lk-ef39a076-254d-4aa7-875f-ca1915f10af8).","Transitional: art. 93, § 1 keeps the rules of the ordinance of 3 July 2008 for the content of files that received an acknowledgement of a complete file under art. 36 of that ordinance; such files date from before 1 October 2019. The Justel lists of implementing decrees name special-powers decrees 2020/034 and 2020/048 of the Brussels Government on an exceptional regime for execution permits (2020); they are not archived and their effect and duration are unknown.","Context: an execution permit is required for any worksite on the public road unless urgent necessity is reasoned in the execution declaration or the Government exempted the worksite (art. 11; lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded). The steps of the permit procedure are in lk-582adf48-2868-4479-8889-d0ddd9e9845c (acknowledgement, art. 31), lk-8aea765c-fc7d-472a-a8ac-382f32afd595 (Commission referral scope, art. 32), lk-1d94110c-0f79-47c7-980f-bef50c984c5c (road manager's proposal, art. 33), lk-ef39a076-254d-4aa7-875f-ca1915f10af8 (Commission advice period, arts. 34-35), lk-3952a88c-5694-4e8d-ad71-0283ff75b183 (decision periods, art. 36, § 1) and lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93 (silence, art. 36, § 2).","A planning tool could show these periods as an estimate of when a decision can be expected; it must not treat a missed deadline as a permit except in the favourable-advice case of art. 36, § 2.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fz-fix): split from lk-f86f7b55-8b74-403b-a413-75b8c1f41f1f after blind final review run-lr5-opus-w21-r3-fa (f1 MAJOR, ATOMICITY) found that record joined the referral scope (art. 32), the road manager's proposal duty (art. 33) and the Commission's advice duty (arts. 34-35) with different actors and consequences; the other review (run-lr5-opus-w21-r3-fb) accepted the compound. This record holds art. 33; quotations re-checked in the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f86f7b55-8b74-403b-a413-75b8c1f41f1f","evidenceIds":["e3"],"note":"Atomic successor holding art. 33 (road manager's proposal period)."},{"type":"DEPENDS_ON","target":"lk-582adf48-2868-4479-8889-d0ddd9e9845c","evidenceIds":["e3"],"note":"The twenty-working-day period runs from the art. 31 acknowledgement or the end of the art. 31, § 1 period."},{"type":"DEPENDS_ON","target":"lk-8aea765c-fc7d-472a-a8ac-382f32afd595","evidenceIds":["e1","e3"],"note":"The proposal is made 'met het oog op de voorlegging om advies van de Commissie', i.e. only for applications referred under art. 32."}]}
```

## lk-217578b3-e045-48bf-97e7-d291f2fd60dd

- inputSha256: `8751c386220d3a6bdce8ec62362fb2bd66088d9f41bea4d6a689f95d8a88855f`
- dependencyDigests: `{"lk-027670f8-8353-4067-81e2-4f9016623cfd": "c79dcdf1d38f7d3379ad072100ebc9422a93194a7838bf63a651404e4102ef2e", "lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2": "19549142f7f1c06027a62ab36ae17476f2b1b2adff258be135064da6369b8ea4", "lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0": "d3a87151c4c975dffed52b86e83f43728d08137ba205c37850bc58d9a7d45fb6"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-217578b3-e045-48bf-97e7-d291f2fd60dd","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 64, § 3 (in force since 1 October 2019): the mayor may allow work outside the working hours set by the Government under § 2; the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out, so the executing contractor as well as its client) must then state the site-related reasons on which the exception request rests and post the mayor's decision granting the exception on site, visibly and legibly, at the latest on the first day of the permission and throughout it; the mayor's exception is not the only route outside the standard hours (decree of 4 April 2019, art. 39, §§ 3 and 4: urgency, or express permission in the execution permit)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"In dit kader, dient de verzoeker :"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :\n1° En cas d'urgence;\n2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents."},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"}],"actor":{"text":"The verzoeker (French 'impétrant'), defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'): this covers the contractor that carries out the works as well as the person for whose account they are carried out. The duty to state the reasons by its nature falls on the verzoeker that files the exception request; the duty to post the mayor's decision on site binds the verzoeker of the worksite, and all persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 would put the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but the coordination title is not yet in force.","evidenceIds":["e3","e11","e12","e5","e6","e8"]},"action":{"text":"State the reasons connected with the worksite that ground the exception request, and post the mayor's decision granting the exception on site, visibly and legibly.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Trigger: the applicant seeks a mayor's exception allowing work outside the working hours set under § 2 (art. 39, §§ 1 and 2 of the decree of 4 April 2019: general hours in lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0, tunnel and tram-line hours in lk-027670f8-8353-4067-81e2-4f9016623cfd). The duty applies only to this route: the decree also allows work 24 hours a day in an emergency or where the execution permit expressly allows it after finding that night work will not cause noise or vibration nuisance (art. 39, § 3), and wider hours for pile driving, debris crushing and jackhammers where the permit expressly allows them (art. 39, § 4, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2); those routes do not require a mayor's exception under this article.","evidenceIds":["e1","e9","e10"]},{"text":"Scope: art. 53 excludes from Book III, unless stated otherwise, worksites exempt from both the execution permit and particular execution conditions; § 3 contains no contrary statement.","evidenceIds":["e4"]}],"timing":[{"text":"The decision is posted at the latest on the day the permission starts and stays posted for its whole duration.","evidenceIds":["e2"]},{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); art. 64 is not among the deferred provisions.","evidenceIds":["e7"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Art. 64 is not among those exceptions. Later amendments were not found in the archive.","Scope: art. 53 makes Book III inapplicable, unless stated otherwise, to worksites exempt from both the execution permit and particular execution conditions (the exemptions are in arts. 10 and 24 of the decree of 4 April 2019, lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 and lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32). Art. 54 puts the applicant's Book III duties on a coordinated worksite on the lead applicant, but Book II title 4 on coordination has not entered into force under art. 49, § 1, 1° of the decree; art. 55 makes all applicants on the same worksite jointly liable.","The ordinance does not say how the mayor's exception is requested or decided, nor what happens if the decision is not posted; no administrative fine in art. 81 names art. 64, § 3 (art. 81, § 2, 4° concerns the working hours referred to in § 1, lk-cf434c02-6499-45eb-a250-046101bf72c4).","The duty to limit the duration of the works within the authorised hours (§ 1) is in lk-4417537f-e4be-4711-af21-026b962bd593.","A site record could hold a copy of the mayor's decision and its period and remind the crew to post it; it does not replace the posted original.","LR5 improvement 2026-12-16: split from lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e after a blind Opus review (run-lr5-opus-w21-03e4-b) found it compound and found that its condition presented the mayor's exception as the only way to work outside the hours; the art. 39, §§ 3 and 4 routes of the decree of 4 April 2019, the art. 53 scope and the art. 54 lead-applicant rule were added from the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON relationship pointed at lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39 of the decree of 4 April 2019), which has been split; it is replaced by DEPENDS_ON relationships to its successors lk-f555abba (§ 1 with § 3), lk-027670f8 (§ 2 with § 3) and lk-383a5e77 (§ 4), and conditions[0] names them. Art. 64 of the ordinance and art. 39 of the decree were re-read in the archived texts; no other change.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition (with art. 2, 7°, art. 54 and art. 55); no other change.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 64, § 3 (mayor's exception, reasons and posting duty)."},{"type":"DEPENDS_ON","target":"lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0","evidenceIds":["e1","e9"],"note":"The exception is measured against the working hours set under § 2; for works other than tunnel and tram-line works those are the hours of art. 39, § 1 of the decree of 4 April 2019 (with the § 3 routes), recorded in lk-f555abba (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-027670f8-8353-4067-81e2-4f9016623cfd","evidenceIds":["e1","e9"],"note":"For tunnel and open-air tram-line works the hours set under § 2 are those of art. 39, § 2 of the decree (with the § 3 routes), recorded in lk-027670f8 (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2","evidenceIds":["e10"],"note":"The art. 39, § 4 route for pile driving, debris crushing and jackhammers named in conditions[0] is recorded in lk-383a5e77 (successor of the split lk-693a8863)."}]}
```

## lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a

- inputSha256: `fc244da4816a8e7331712812deaa15e165436e4237c15f803065d3db11b0f2d4`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-a936698f6d455e41fb029113 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-968599d4067afd17a1bbc772 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3503367ea3268a9dace117aa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a","kind":"financial","title":"Brussels road works ordinance art. 87: the road manager charges the verzoeker that files it a file fee for an execution permit or modification permit request, a site declaration not exempt from specific execution conditions, or a site start notice: 80 euro (coordinated site permit), 60 euro (non-coordinated site permit), 40 euro (modification permit), plus 20 euro if the Commission's advice is required, and 20 euro for a declaration or start notice; verzoekers whose budget is part of the budget of the Region or of one of its municipalities are exempt; the fee remains due if the site is not carried out and is indexed yearly","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"Onder voorbehoud van het tweede en derde lid, int de bestuurder op de openbare weg waarop de bouwplaats is gelegen een dossierrecht ten laste van de verzoeker die een aanvraag indient voor een uitvoeringsvergunning of een wijzigingsvergunning, een verklaring van bouwplaats die niet is vrijgesteld van bijzondere uitvoeringsvoorwaarden of een kennisgeving van opstarting van bouwplaats."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"Zijn vrijgesteld van dit dossierrecht, de verzoekers waarvan het budget deel uitmaakt van het budget van het Brussels Hoofdstedelijk Gewest of van het budget van een van de gemeenten van het Gewest."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"Het bedrag van het in § 1 bedoelde dossierrecht wordt vastgesteld als volgt :\n1° 80 euro voor de aanvraag van een uitvoeringsvergunning van een gecoördineerde bouwplaats ;\n2° 60 euro voor de aanvraag van een uitvoeringsvergunning van een niet-gecoördineerde bouwplaats ;\n3° 40 euro voor een aanvraag van een wijzigingsvergunning ;\n4° 20 euro voor een aanvraag waarvoor het advies van de Commissie nodig is, ter aanvulling van het bedrag waarin voorzien in een van de drie vorige punten ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"20 euro voor een verklaring van uitvoering van bouwplaats die niet is vrijgesteld van bijzondere uitvoeringsvoorwaarden of voor een kennisgeving van opstarting van bouwplaats."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"In de andere gevallen bepaalt de Regering op welk moment het dossierrecht verschuldigd is. Wanneer deze machtiging niet wordt uitgevoerd, is het dossierrecht verschuldigd ten laatste twintig werkdagen te rekenen vanaf :\n- ofwel de datum van de beslissing, uitdrukkelijk of stilzwijgend, met betrekking tot de aanvraag van uitvoeringsvergunning of met betrekking tot de bijzondere uitvoeringsvoorwaarden ;\n- ofwel de indiening van het advies voor de opstart van de bouwplaats."},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"In geval van niet-uitvoering van de bouwplaats, blijft het dossierrecht verschuldigd en wordt dit niet terugbetaald."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"Het bedrag van de dossierrechten bedoeld in § 2 wordt jaarlijks herzien op basis van de index van de consumptieprijzen, volgens deze formule :"},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e9","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e10","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-968599d4067afd17a1bbc772","quote":"In geval van een gecoördineerde bouwplaats, wordt het bedrag van deze dossierrechten op een evenredige manier verdeeld tussen de gecoördineerde verzoekers die niet zijn vrijgesteld in toepassing van § 1, derde lid."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"}],"actor":{"text":"The verzoeker (French 'impétrant') that files a request for a road works execution permit or modification permit, a site declaration not exempt from specific execution conditions or a site start notice in the Brussels-Capital Region: art. 87, § 1 charges the fee to 'de verzoeker die een aanvraag indient', so it binds the verzoeker that files, not every verzoeker of the site. The verzoeker is defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'), so the filer may be the contractor carrying out the works or the person for whose account they are carried out. On a coordinated site the fee is shared proportionally among the non-exempt coordinated verzoekers (verzoekers taking part in a coordination procedure, art. 2, 7°), but Book II, title 4 on coordination has not entered into force (decree of 4 April 2019, art. 49, § 1, 1°). The road manager collects the fee.","evidenceIds":["e1","e8","e9","e10","e11","e12"]},"action":{"text":"Pay the file fee (dossierrecht) to the road manager of the road on which the site lies.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The fee is charged for a request for an execution or modification permit, a site declaration not exempt from specific execution conditions, or a start notice.","evidenceIds":["e1"]}],"exceptions":[{"text":"Verzoekers whose budget is part of the budget of the Brussels-Capital Region or of one of its municipalities are exempt.","evidenceIds":["e2"]}],"timing":[{"text":"Unless the Government sets the moment, the fee is due at the latest twenty working days after the (express or tacit) decision on the permit request or specific conditions, or after filing the start notice; it remains due and is not refunded if the site is not carried out.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"80 euro (execution permit, coordinated site); 60 euro (execution permit, non-coordinated site); 40 euro (modification permit); plus 20 euro where the Commission's advice is needed.","evidenceIds":["e3"]},{"text":"20 euro for a site execution declaration not exempt from specific execution conditions or for a start notice.","evidenceIds":["e4"]},{"text":"Amounts are revised yearly on the basis of the consumer price index.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","The quoted amounts are the base amounts of the ordinance; § 4 revises them yearly by the consumer price index and the current indexed amounts were not verified. On the due date, the archived implementing decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, French text) only says in art. 45 that the secretariat draws up, at the end of each quarter, the totals of the file fees due by each applicant and sends them to the road managers, who collect them without delay; it names no other due date, so how this relates to the twenty-working-day fallback of § 3 was not established.","For coordinated sites the fee is shared proportionally among non-exempt coordinated applicants, and institutional applicants' fees are grouped per six months (due 30 June and 31 December); these rules are in the same article but not quoted.","Check wording against the authentic Moniteur belge publication or the French text.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title, actor and exception now state the actor precisely as the verzoeker that files the request, declaration or notice, under that definition, with the coordinated-site sharing rule (art. 2, 7°; coordination title deferred by decree art. 49, § 1, 1°); no other change. The formal review no longer binds the new digest and is reset.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2

- inputSha256: `3e2deaa61724faea52016fdf60eb01828602163f7c9f9df41eaeeeabcd758f71`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2","kind":"obligation","title":"Brussels road works ordinance art. 82 §§ 1-2: each road manager appoints a sanctioning official, who may not be a supervising official of art. 80 § 1; the sanctioning official decides whether to impose an administrative fine only after inviting the offender to submit written defences within fifteen working days of receiving the invitation, sets the amount by reasoned decision sent by registered post with an invitation to pay, and enters the decision in the IT system; payment of the fine ends the administration's action","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0b37f4f11e61ebaedc4d10b4","quote":"Art. 82. § 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, § 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt \" sanctionerend ambtenaar \" genoemd."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0b37f4f11e61ebaedc4d10b4","quote":"De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0b37f4f11e61ebaedc4d10b4","quote":"De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0b37f4f11e61ebaedc4d10b4","quote":"De betaling van de boete beëindigt het optreden van de administratie."}],"actor":{"text":"The sanctioning official appointed by each road manager; the alleged offender, who may submit written defences.","evidenceIds":["e1","e2"]},"action":{"text":"Invite the offender to submit written defences, then decide whether to impose a fine and set its amount by reasoned decision, notify it by registered post with an invitation to pay within the art. 83 period, and enter it in the IT system. Payment of the fine ends the administration's action.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The sanctioning official may not be one of the supervising officials or staff of art. 80 § 1.","evidenceIds":["e1"]}],"timing":[{"text":"The offender may submit written defences within fifteen working days after receipt of the invitation.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 82 (Book VII, sanctions) is not among them.","The payment period of two months is in art. 83 (lk-387791d4-0916-4e66-b7c5-c75667dfe765). The five-year limitation (art. 82 § 3) and the appeal to the civil court (art. 82 § 4) are separate successor records. The fine ranges are in art. 81; all applicants on the same site are jointly liable for payment (art. 81 § 9).","LR5 improvement 2026-12-16: split from lk-6343b0bb-38aa-4515-a593-1b54bf0b67c0, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 82, §§ 1 and 2 (sanctioning official and decision procedure) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6343b0bb-38aa-4515-a593-1b54bf0b67c0","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 82, §§ 1-2 (sanctioning official, fifteen-working-day defence period, reasoned decision; payment ends the action)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d6a8ce5cd4f5cb02199ae9e (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 57. De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :
- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;
- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;
- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;
- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden.
De informatie wordt ten laatste meegedeeld :
- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;
- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;
- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;
- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen.
Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan. Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid.
De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht.
Afdeling 2. - Bankwaarborg
Bankwaarborg
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-30d06b2470ce2a867278862b (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 58. § 1. De institutionele verzoekers zoals bedoeld in artikel 2, 8°, d) en j) stellen een meerjarenwaarborg ten gunste van alle wegbestuurders en geldend voor alle bouwplaatsen die ze uitvoeren op het hele grondgebied van het Brussels Hoofdstedelijk Gewest, tijdens een welbepaalde periode.
De bankwaarborg wordt uitgegeven door een kredietinstelling die erkend is ofwel bij de Autoriteit voor Financiële Diensten en Markten (FSMA) ofwel bij een overheid van een lidstaat van de Europese Unie die gemachtigd is om de kredietinstellingen te controleren.
De Regering stelt, met inachtneming van het evenredigheidsbeginsel, het bedrag van de bankwaarborg vast per vierkante meter terrein van de bouwplaats. Ze stelt ook de vorm en de regels vast voor het stellen, de vrijgave en de opname van de bankwaarborg alsook de wijze van bewijs van het stellen ervan en de aanpassing ervan.
§ 2. De bankwaarborg heeft tot doel de invordering te waarborgen van de bedragen die verschuldigd zijn met toepassing van de artikelen 10, 68, 82 en 86. De bedragen die op hun vervaldag niet zijn betaald, worden door de bestuurder van rechtswege verrekend met de bankwaarborg, zonder enige andere formaliteit dan de betrokken verzoeker daarvan op de hoogte te brengen volgens de door de Regering vastgestelde nadere bepalingen.
§ 3. De Regering mag de lijst opmaken van de bouwplaatsen die vrijgesteld zijn van de verplichting om een bankwaarborg te stellen als gevolg van hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
HOOFDSTUK 2. - Tijdens de werken
Afdeling 1. - Actieve informatie
Informatie aan de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61304d5982032b95b02c3d93 (context by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 79. De beslissing van de Regering of van de door haar afgevaardigde persoon wordt meegedeeld aan de partijen binnen zestig werkdagen volgend op de indiening van het beroep. Worden de partijen gehoord, dan wordt de termijn verlengd met vijftien werkdagen.
Bij gebrek aan mededeling van de beslissing binnen deze termijn, wordt de oorspronkelijke beslissing, ook stilzwijgend, beschouwd als bevestigd.
Indien de Regering of de door haar afgevaardigde persoon de uitvoeringsvergunning afgeeft, bevat deze beslissing, in voorkomend geval, de in artikel 42 bedoelde vermeldingen.
BOEK VII. - DE SANCTIES
Opsporing en vaststelling van overtredingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (cited by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (context by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-22678cf9c041b49c760bdd54 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 59. De verzoeker of zijn afgevaardigde meldt in reële tijd, met behulp van het door de Regering ter beschikking ge-stelde elektronisch communicatiemiddel, het begin en het einde van elke fase van de bouwplaats, i.e. van elke werkperiode die gepaard gaat met ernstige verstoringen van de leefbaarheid van de openbare weg of een wijziging van deze verstoringen. De Regering bepaalt wat er dient te worden verstaan onder " ernstige verstoring van de leefbaarheid van de openbare weg " en onder " wijziging van deze verstoringen ".
Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-021edcfc3de4b0053de8b77e (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 60. Wanneer de ter beschikking gestelde informatiemiddelen dynamische informatieborden omvatten, moeten die borden in spoedgevallen van op afstand kunnen worden gecontroleerd door de gewestelijke overheid die bevoegd is voor Mobiliteit.
Afdeling 2. - Passieve informatie
Voorlegging van documenten op de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-1c37d8a1-e197-4268-94bd-fae2ce96723b, lk-217578b3-e045-48bf-97e7-d291f2fd60dd, lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-1c37d8a1-e197-4268-94bd-fae2ce96723b, lk-1d94110c-0f79-47c7-980f-bef50c984c5c, lk-217578b3-e045-48bf-97e7-d291f2fd60dd, lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-1c37d8a1-e197-4268-94bd-fae2ce96723b, lk-1d94110c-0f79-47c7-980f-bef50c984c5c, lk-217578b3-e045-48bf-97e7-d291f2fd60dd, lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-1c37d8a1-e197-4268-94bd-fae2ce96723b, lk-1d94110c-0f79-47c7-980f-bef50c984c5c, lk-217578b3-e045-48bf-97e7-d291f2fd60dd, lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-1c37d8a1-e197-4268-94bd-fae2ce96723b, lk-1d94110c-0f79-47c7-980f-bef50c984c5c, lk-217578b3-e045-48bf-97e7-d291f2fd60dd, lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-1c37d8a1-e197-4268-94bd-fae2ce96723b, lk-1d94110c-0f79-47c7-980f-bef50c984c5c, lk-217578b3-e045-48bf-97e7-d291f2fd60dd, lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5d96417915507301664f0db (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 30. Formalités liées à la garantie bancaire
§ 1er. L'impétrant institutionnel qui est soumis par l'ordonnance à l'obligation de constituer une garantie bancaire se conforme à cette obligation dans les 30 jours ouvrables de sa première inscription dans le système informatique ou, en cas de renouvellement ou de remplacement de la garantie précédemment constituée, au plus tard 10 jours ouvrables avant l'échéance de la garantie en cours.
L'impétrant transmet à la Commission une copie de l'acte de constitution de la garantie, qui contient, au moins les mentions suivantes :
1° Le montant de la garantie;
2° La durée de la garantie, qui ne peut être inférieure à cinq ans à compter de la date de signature de l'acte de constitution de la garantie;
3° L'engagement de l'établissement de crédit de payer à l'administrateur, à sa première demande, le montant figurant dans la lettre recommandée par laquelle ce dernier fait appel à la garantie;
4° L'engagement de l'établissement de crédit de provisionner la garantie au montant initial visé au point 1° en cas de payement effectué en application du point 3° ;
5° La soumission de la garantie au droit belge et l'exclusivité de la compétence, en cas de litige, des tribunaux de Bruxelles;
6° L'incessibilité de la garantie et du bénéfice de celle-ci.
§ 2. Lorsqu'il fait appel à la garantie bancaire, l'administrateur en informe concomitamment l'impétrant par le biais du système informatique.
CHAPITRE 2. - Pendant le chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-faaab1d497bc4b98d2de8b43 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 31. Information des autorités en temps réel - Notion de perturbation significative de la viabilité
Constitue une perturbation significative de la viabilité de la voirie au sens de l'ordonnance toute intervention liée à un chantier qui a pour effet de dévier le cheminement ou d'empêcher le passage d'une catégorie d'usagers de la voirie (camions, véhicules de transports en commun, cyclistes, piétons ...).
Constitue une modification de cette perturbation toute intervention qui a pour effet d'apporter un changement quelconque à la perturbation.
```

### brussels-road-works-implementing-decree-2019-04-04 p-459a9889b046fbed8348ba5f (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 32. Information des usagers et des riverains - Emplacement déplacé - Panneaux
Si l'autorisation d'exécution de chantier ou les conditions particulières d'exécution impose(nt) le déplacement provisoire d'un emplacement de stationnement réservé aux taxis, aux livraisons, à la police, aux véhicules diplomatiques ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR, l'impétrant renseigne l'existence du nouvel emplacement au moyen d'un panneau d'information placé à hauteur de l'emplacement provisoirement inutilisable.
Section 2. - Information passive
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8a484b3c8c9616e7e3472bac (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 61. Op de bouwplaats legt de verzoeker of zijn afgevaardigde, op het eerste verzoek van de politiediensten of de personen zoals bedoeld in artikel 80, § 1, een digitale versie of een kopie op papier voor van de uitvoeringsvergunning en haar eventuele wijzigingen, van de bijzondere uitvoeringsvoorwaarden en van het bericht van opstarting van de bouwplaats.
Identificatie van het materieel
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61c678e37032ae026816a900 (cited by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 62. Alle afsluitings- en signalisatiematerieel alsook alle elementen die toelaten de verplaatsingen van de actieve gebruikers te verzekeren moeten voorzien zijn van een inrichting die toelaat hun eigenaar of de verantwoordelijke persoon te identificeren.
De Regering kan deze verplichting uitbreiden tot ander materieel dat op de bouwplaats aanwezig is.
Afdeling 3. - Bouwplaatsbeheer
Bouwplaatsbeheer
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b16f69443a65b86f904b37fa (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 63. § 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1° het terrein van de bouwplaats afsluiten met afsluitingen ;
2° de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3° het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4° signalisatie aanbrengen op zijn terrein en in de omgeving ;
5° verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6° indien nodig, de bouwplaats in fasen uitvoeren ;
7° het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8° langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9° langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10° de toegang tot de naburige gebouwen verzekeren ;
11° zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12° geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
§ 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-1d94110c-0f79-47c7-980f-bef50c984c5c)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48bf474a6894a7ce20781156 (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 94. De uitvoeringsvergunning en het bericht van opstarting maken geen deel uit van de aanvraag tot beginselakkoord bedoeld in artikel 22 van de ordonnantie van 16 juli 1998 betreffende de toekenning van subsidies om investeringen van openbaar nut aan te moedigen.
Inwerkingtreding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-aa610eddad0f5acf8bb009b6 (cited by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 95. De bepalingen van deze ordonnantie worden van kracht op de door de Regering bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 84 ; 85 ; 86 ; 91,2° ; 95 vastgesteld op 25-03-2019 door BESL 2019-02-14/02, art. 13)
(NOTA : Inwerkingtreding vastgesteld op 01-10-2019 door BESL 2019-04-04/34, art. 49,§1,
behalve de volgende bepalingen, die op een later te bepalen datum in werking zullen treden:
1° in boek II, titel 4, betreffende de coördinatie van de werven;
2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de mogelijkheid tot delegatie aan de Commissie;
3° artikel 45, betreffende de vergunningsaanvraag ingediend door een niet-gecoördineerde verzoeker;
4° artikel 62, betreffende de identificatie van het materieel;
5° Boek V, betreffende het beroep;
6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de bestuurder en de Commissie tijdens de gegevensinvoer in het informaticasysteem van een verwittiging of een proces-verbaal;
7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008 betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) titel 3, betreffende de coördinatie van bouwterreinen;
b) Boek V met betrekking tot beroepen.)
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6ca363a305578c264d1395e0 (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Parlementaire werkzaamheden
Gewone zitting 2017-2018 Documenten van het Parlement : A-631/1 Ontwerp van ordonnantie. A-631/2 Verslag. Integraal verslag : Bespreking en aanneming : vergadering van vrijdag 30 maart 2018.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f, lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-road-works-implementing-decree-2019-04-04 p-48a8634d1a6752187a0a1c4d (cited by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 33. Identification du matériel
Chaque élément du matériel de clôture et de sécurisation des déplacements des usagers actifs est muni d'un code QR généré par le système informatique, qui permet d'en identifier le propriétaire.
L'administrateur peut s'approprier tout matériel qui n'est pas muni du code QR requis et qui est abandonné après le terme du chantier sur une voirie qu'il administre. Tant que l'administrateur n'a pas physiquement pris possession du matériel en question, celui-ci reste sous la responsabilité de son propriétaire, qui répond seul de tout dommage qui serait causé par ce matériel.
Section 3. - Gestion du chantier
```

### brussels-road-works-implementing-decree-2019-04-04 p-8d2c1ee0dd387a23467869be (context by lk-0e1c6e85-7e54-4f77-90bc-cb398cece94f)

```text
Art. 34. Accessibilité des propriétés riveraines
Les accès aux immeubles riverains sont rendus accessibles par une passerelle conforme aux exigences reprises en annexe 4, titre II.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-84502703e220f1c11792389c (context by lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 89. Zonder afbreuk te doen aan de toepassing van de bepalingen van deze ordonnantie, mogen gebruik maken van de openbare weg :
1° de Belgische Staat, voor de uitvoering, door middel van een samenwerkingsakkoord, van bepaalde initiatieven om de internationale rol en de hoofdstedelijke functie van Brussel te bevorderen, met betrekking tot de openbare weg ;
2° het Vlaams Gewest, voor het beheer, door middel van een samenwerkingsakkoord, van de wegen die de grenzen van een Gewest overschrijden ;
3° het Brussels Hoofdstedelijk Gewest, voor de aanleg van fietspaden en -routes op gemeentelijke wegen ;
4° de operatoren bedoeld in de artikelen 17, § 1 en 18, §§ 1 en 2, met de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid, voor de behoeften bedoeld in deze bepalingen ;
5° de BMWB voor de zuivering van het afvalwater van de stad ;
6° de naamloze vennootschap naar openbaar recht Infrabel, voor het beheer van de spoorweginfrastructuur, met betrekking tot de openbare weg ;
7° de Haven van Brussel, voor de exploitatie van haventerreinen, met betrekking tot de openbare weg ;
8° Leefmilieu Brussel-BIM, voor het beheer van groene ruimtes, natuurgebieden en semi-natuurgebieden, met betrekking tot de openbare weg ;
9° de politiezones, voor het beheer van hun zonale infrastructuur ;
10° het Gewestelijk Agentschap voor Netheid, voor de inzameling van het afval via ondergrondse containers.
De Regering kan de lijst van rechtspersonen bedoeld in het eerste lid vervolledigen, voor zover het gaat over rechtspersonen die een openbare dienst verlenen die te vergelijken is met die welke vermeld zijn in het eerste lid.
Oorspronkelijke plaatsbeschrijving
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-45fcebaf6f33a19e6c2f32e6 (cited by lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 90. Alvorens het bericht van opstarting van de bouwplaats of de verklaring van uitvoering van de bouwplaats in te dienen, voert de verzoeker in het computersysteem foto's in die het mogelijk maken om alle schade vast te stellen en te situeren die eventueel gevolgen zou kunnen hebben voor het terrein van de bouwplaats en onmiddellijke omgeving ervan. Indien deze gegevens ontbreken, worden het terrein en de onmiddellijke omgeving verondersteld in goede staat te verkeren wanneer de bouwplaats wordt opgestart.
Opheffingsbepalingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4775cd43928b02bd6784b2f4 (context by lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 91. Zijn opgeheven :
1° de ordonnantie van 3 juli 2008 betreffende de bouwplaatsen op de openbare weg ;
2° de wet van 3 december 2005 betreffende de uitkering van een inkomenscompensatievergoeding aan zelfstandigen die het slachtoffer zijn van hinder ten gevolge van werken op het openbaar domein.
Wijzigingsbepalingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-106e914e45998a1e605a5a92 (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 73. § 1. Het Comité bestaat uit de voorzitter van de Commissie en uit drie bijzitters die hij aanstelt, bij iedere verzoeningsaanvraag. De eerste bijzitter wordt gekozen uit de leden van de Commissie die het Gewest vertegenwoordigen, de tweede uit de leden die de gemeenten vertegenwoordigen en de derde uit de leden die de Raad van Netwerkbeheerders in Brussel vertegenwoordigen.
§ 2. De Regering bepaalt de modaliteiten van de werking en de organisatie van het Comité.
TITEL 2. - De verzoeningsprocedure
Aanhangigmaking bij het Comité
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ed4bc65e7a2c1fb0498aba35 (cited by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 74. Er wordt bij het Comité een verzoeningsaanvraag aanhangig gemaakt binnen tien werkdagen die volgen op de betwiste beslissing of op de vervaldag van de termijn binnen welke deze beslissing had moeten worden ingevoerd in het informaticasysteem.
Onderzoek van de verzoeningsaanvraag
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-9ccb05175debab7a4e21ac1b (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 75. Na de partijen te hebben opgeroepen om gehoord te worden, houdt het Comité zitting binnen tien dagen volgend op de ontvangst van de aanvraag.
Het Comité kan zich alle inlichtingen en documenten die het nodig acht voor het onderzoek van de verzoeningsaanvraag laten bezorgen en alle getuigen horen.
Het Comité vergadert met gesloten deuren en is verplicht tot geheimhouding ; de informatie die het verzamelt of de vaststellingen die het doet, mogen niet worden doorgegeven aan derden die niets met de verzoeningsaanvraag te maken hebben.
Conclusies van de verzoening
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-515b8ca33a641d5dedb66233 (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 35. § 1. De Commissie verleent haar advies binnen dertig werkdagen vanaf de indiening van het voorstel van de bestuurder of vanaf de einddatum van de termijn zoals bedoeld in artikel 33.
Wanneer, bij toepassing van artikel 34, een hoorzitting heeft plaatsgevonden of bijkomende informatie of een advies is ingediend, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de hoorzitting of de indiening van de bijkomende informatie of het advies.
In afwijking van het vorige lid :
- als de hoorzitting niet plaatsvindt op de voorziene datum, dan begint de termijn zoals bedoeld in het eerste lid toch te lopen vanaf de voorziene datum ;
- indien de bijkomende informatie of het advies zoals gevraagd door de Commissie niet wordt ingediend of verzonden binnen twintig werkdagen na de indiening of de verzending van het verzoek van de Commissie, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de einddatum van deze termijn van twintig werkdagen.
§ 2. In geval van overschrijding van de termijn zoals bedoeld in § 1, wordt het advies van de Commissie geacht gunstig te zijn.
Subafdeling 3. - Beslissing van de bestuurder
Afgifte van de beslissing
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-66de411bd26843e83d2078b4 (cited by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 36. § 1. De bestuurder verleent zijn beslissing :
1° wanneer de aanvraag niet om advies aan de Commissie wordt voorgelegd, binnen dertig werkdagen vanaf het ontvangstbewijs of de einddatum van de termijn zoals bedoeld in artikel 31, § 1 ;
2° wanneer de aanvraag om advies aan de Commissie wordt voorgelegd, binnen twintig werkdagen vanaf de ontvangst van het advies of de einddatum van de termijn zoals bedoeld in artikel 35, § 1.
§ 2. Het gebrek aan beslissing binnen de termijn zoals bepaald in § 1 komt overeen met een weigering van uit-voeringsvergunning.
In afwijking van het eerste lid, voor de dossiers die om advies aan de Commissie worden voorgelegd, bij gebrek aan beslissing binnen de termijn zoals bepaald in § 1, wanneer de Commissie binnen de opgelegde termijn een gunstig advies heeft verleend, geldt dit advies als beslissing.
§ 3. De bestuurder motiveert zijn beslissing gelet op het advies van de Commissie.
§ 4. Zonder afbreuk te doen aan het in artikel 77 bedoelde beroep bij de Regering, kan de aanvrager de beslissing van de wegbestuurder, zelfs indien zij stilzwijgend is, aanhangig maken bij het Verzoeningscomité, met inachtneming van artikel 74.
§ 5. De Regering bepaalt de inhoud van de uitvoeringsvergunning.
Subafdeling 4. - Mogelijkheid van delegatie aan de Commissie
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-440d51020dac4837e1b37828 (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 37. § 1. Wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie, dan kan de bestuurder belast met de afgifte van de vergunning beslissen om aan de Commissie de bevoegdheden over te dragen die hem worden toegewezen door de subafdelingen 1 tot 3.
Deze delegatie kan :
- algemeen zijn ;
- betrekking hebben op een of meer categorieën van bouwplaatsen zoals bepaald door de Regering ;
- beperkt zijn tot een bijzondere vergunningsaanvraag.
§ 2. Neemt de bestuurder deze beslissing in het kader van een bijzonder aanvraagdossier, dan dient hij de aan-vrager en de Commissie binnen tien werkdagen kennis te geven van de indiening van het dossier van uitvoeringsvergunningsaanvraag. De beslissing van de bestuurder is onherroepelijk.
In de overige gevallen, brengt de bestuurder de Commissie onverwijld op de hoogte van zijn beslissing. De beslissing van de bestuurder kan eender wanneer worden herroepen, maar de Commissie blijft bevoegd voor de dossiers die zij volledig en conform heeft verklaard.
Ontvangstbewijs van dossier
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-9dd81f47e4835f40410d0af5 (context by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 71. Op basis van de aanbevelingen van de Commissie, stelt de Regering bijkomende communicatieplannen op, en voert ze die uit, in functie van de categorie en/of de aard van de betrokken bouwplaats(en).
BOEK V. - VERZOENING
TITEL 1. - Algemeen
Verzoeningscomité
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-729fbec18d3a7454598805c6 (cited by lk-1c37d8a1-e197-4268-94bd-fae2ce96723b)

```text
Art. 72. § 1. Er wordt, binnen de Commissie, een Verzoeningscomité ingesteld, hierna genoemd het Comité.
§ 2. Het Comité heeft als taak om, door middel van verzoening, een minnelijke schikking te zoeken voor de geschillen betreffende de uitvoering van deze ordonnantie.
Samenstelling, werking en organisatie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6d4439d88143469adb516c8b (context by lk-1d94110c-0f79-47c7-980f-bef50c984c5c)

```text
Art. 31. § 1. Binnen dertig werkdagen vanaf de indiening van het dossier van uitvoeringsvergunningsaanvraag, bezorgt de bestuurder :
1° ofwel een ontvangstbewijs van volledig en conform dossier ;
2° ofwel een ontvangstbewijs van onvolledig of niet-conform dossier dat aan de aanvrager aangeeft welke inlichtingen of documenten ontbreken en/of welke aanvullende informatie de bestuurder noodzakelijk acht om de aanvraag te begrijpen en die hij de aanvrager verzoekt in te dienen.
§ 2. De aanvrager dient de ontbrekende inlichtingen en/of documenten in. De bepalingen van § 1 zijn opnieuw toepasselijk.
Subafdeling 2. - Het advies van de Commissie
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-02719c6c4855e4d1575c017f (cited by lk-1d94110c-0f79-47c7-980f-bef50c984c5c)

```text
Art. 32. Tenzij de Regering de bouwplaats daarvan vrijstelt wegens zijn geringe omvang of het gebrek aan relevantie van dit advies voor de bewuste bouwplaats, wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie wanneer de bouwplaats volledig of gedeeltelijk gelegen is :
1° op een gewestweg ;
2° op een gemeentelijke weg van duidelijk gewestelijk belang op het vlak van mobiliteit of met een belangrijke lijn van het openbaar vervoer ;
3° in een hypercoördinatiezone.
De Regering stelt de lijst op van de gemeentelijke wegen zoals bedoeld in het eerste lid, 2°, na het advies van de gemeenten te hebben gevraagd. De gemeente die haar advies niet geeft binnen een termijn van zestig werkdagen vanaf de invoering van de adviesaanvraag in het informaticasysteem, wordt geacht een gunstig advies te hebben gegeven.
In geval van latere wijziging van de lijst zoals bedoeld in het vorige lid, wordt de termijn binnen welke de gemeenten hun advies dienen te geven beperkt tot twintig werkdagen.
Aanhangigmaking voor de Commissie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-dcb8e05d8c7da1b42350b20c (cited by lk-1d94110c-0f79-47c7-980f-bef50c984c5c)

```text
Art. 33. Met het oog op de voorlegging om advies van de Commissie, dient de bestuurder een voorstel van beslissing in binnen twintig werkdagen vanaf de uitgiftedatum van het ontvangstbewijs van volledig en conform dossier of vanaf de einddatum van de termijn zoals bedoeld in artikel 31, § 1.
Hoorzitting, bijkomende informatie en advies
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-90f4fab4d6b58adc941136ad (context by lk-1d94110c-0f79-47c7-980f-bef50c984c5c)

```text
Art. 34. De Commissie :
1° kan, op eigen initiatief, de aanvrager, de bestuurder(s) alsook iedere expert horen ;
2° hoort, op hun verzoek, de aanvrager en de bestuurder(s) ; wanneer een van deze personen vraagt om gehoord te worden, dan worden de andere personen uitgenodigd om te verschijnen ;
3° kan de aanvrager en de bestuurder vragen om haar bijkomende informatie te verschaffen, binnen de termijn die zij vaststelt ;
4° kan het advies vragen van iedere andere bij de bouwplaats betrokken persoon dan de aanvrager, de eventuele gecoördineerde verzoekers en de bestuurder(s). Heeft de aanvraag betrekking op een bouwplaats binnen een hypercoördinatiezone, dan is het advies van de hyperpiloot vereist.
Overmaking van het advies
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b4b4352cffcf2d6be29d10a (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 64. § 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
§ 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorieën van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
§ 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-49bf503d2da41f35070c11a9 (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 65. § 1. Zodra de werken zijn voltooid, geeft de verzoeker het terrein van de bouwplaats vrij en haalt hij alle bouwplaatsmaterieel weg teneinde de leefbaarheid van de openbare weg te herstellen overeenkomstig de leefbaarheid die bestond vóór de werken of de leefbaarheid die moet bestaan na afloop van de werken. De termijn tussen het moment waarop de werken worden beëindigd en het vrijgeven van de bouwplaats en het weghalen van het materiaal mag niet meer bedragen dan drie werkdagen.
Hoe dan ook, schikt de verzoeker zich naar de voorschriften van de uitvoeringsvergunning of van de bijzondere uitvoeringsvoorwaarden.
§ 2. De dag waarop er volledig is voldaan aan alle verplichtingen zoals bedoeld in § 1, brengt de verzoeker de bevoegde wegbestuurder daarvan op de hoogte.
Binnen de tien werkdagen die volgen op de vervulling van de formaliteit zoals bedoeld in lid 1, kan de bevoegde bestuurder aan de verzoeker laten weten :
- dat hij niet beschouwt dat de bouwplaats is beëindigd ;
- welke problemen inzake leefbaarheid hij heeft vastgesteld en op grond waarvan hij tot deze conclusie komt ;
- welke maatregelen de verzoeker moet nemen om de leefbaarheid van de openbare weg te verzekeren overeenkomstig de eisen van § 1.
Wanneer de verzoeker meent dat hij de maatregelen zoals bedoeld in het tweede lid volledig heeft uitgevoerd, zijn §§ 1 en 2 opnieuw toepasselijk.
§ 3. Het einde van de bouwplaats wordt bereikt op het einde van de termijn zoals bedoeld in § 2, tweede lid, bij gebrek aan verzet vanwege de bevoegde bestuurder dat voldoet aan alle voorwaarden waarin deze bepaling voorziet.
Vrijgave van de bankwaarborg
```

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 39. Horaires du chantier
§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :
1° De 6 heures à 22 heures en continu pour :
a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;
b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;
c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination.
2° pendant minimum 7h30 en continu entre :
a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;
b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels.
§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :
1° Travaux en tunnel : de minuit à 6 heures, en continu;
2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures.
§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :
1° En cas d'urgence;
2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires.
§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents.
```

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-a936698f6d455e41fb029113 (context by lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 86. § 1. De ambtenaren, benoemd door de Regering, controleren de toepassing van artikel 84 en van de uitvoeringsmaatregelen ervan, en houden toezicht op het respecteren hiervan.
§ 2. In het licht van het onderzoek en de vaststelling van overtredingen van artikel 84 en van de uitvoeringsmaatregelen ervan, beschikken de ambtenaren, bedoeld in § 1, over de volgende bevoegdheden :
1° het betreden van of toegang hebben tot, tijdens de openingsuren of de gebruikelijke werkuren, de plaatsen waar ze achten dat het noodzakelijk is om deze te betreden, op basis van redelijke motieven, om hun taak te vervullen, met uitzondering van bewoonde lokalen waar ze geen toegang tot hebben tenzij met een voorafgaande en schriftelijke toelating van de bewoner ;
2° het doen van alle noodzakelijke vaststellingen, het overgaan tot alle onderzoeken, controles, inspecties en het verzamelen van alle informatie die ze noodzakelijk achten om te verzekeren dat de bepalingen van huidige ordonnantie en haar uitvoeringsbesluiten worden gerespecteerd ;
3° het ondervragen van elke persoon rond elk feit waarvan de kennis nuttig is voor het onderzoek of de vaststelling ;
4° het verzamelen van alle inlichtingen, documenten, stukken, boeken, dossiers, databanken en informatiedragers met gegevens die ze noodzakelijk achten om hun taken te vervullen, en hiervan gratis een kopie nemen of ze gratis meenemen tegen afgifte van een ontvangstbewijs ;
5° het overgaan tot vaststellingen door het maken van beelden of geluidsopnames, ongeacht de drager, en het gebruiken van beelden van derden, voor zover deze personen deze beelden hebben gemaakt of verkregen op legitieme wijze.
§ 3. De bepalingen van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie zijn van toepassing op de forfaitaire schadevergoedingen, bedoeld in artikel 84, § 1.
BOEK IX. - SLOT-, WIJZIGINGS- EN OVERGANGSBEPALINGEN
Dossierrechten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-968599d4067afd17a1bbc772 (cited by lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 87. § 1. Onder voorbehoud van het tweede en derde lid, int de bestuurder op de openbare weg waarop de bouwplaats is gelegen een dossierrecht ten laste van de verzoeker die een aanvraag indient voor een uitvoeringsvergunning of een wijzigingsvergunning, een verklaring van bouwplaats die niet is vrijgesteld van bijzondere uitvoeringsvoorwaarden of een kennisgeving van opstarting van bouwplaats.
Wanneer voor het dossier het advies vereist is van de Commissie en de bestuurder van de openbare weg een gemeente is, wordt het gedeelte van het dossierrecht dat betrekking heeft op het advies van de Commissie, geïnd door het Gewest.
Zijn vrijgesteld van dit dossierrecht, de verzoekers waarvan het budget deel uitmaakt van het budget van het Brussels Hoofdstedelijk Gewest of van het budget van een van de gemeenten van het Gewest.
§ 2. Het bedrag van het in § 1 bedoelde dossierrecht wordt vastgesteld als volgt :
1° 80 euro voor de aanvraag van een uitvoeringsvergunning van een gecoördineerde bouwplaats ;
2° 60 euro voor de aanvraag van een uitvoeringsvergunning van een niet-gecoördineerde bouwplaats ;
3° 40 euro voor een aanvraag van een wijzigingsvergunning ;
4° 20 euro voor een aanvraag waarvoor het advies van de Commissie nodig is, ter aanvulling van het bedrag waarin voorzien in een van de drie vorige punten ;
5° 20 euro voor een verklaring van uitvoering van bouwplaats die niet is vrijgesteld van bijzondere uitvoeringsvoorwaarden of voor een kennisgeving van opstarting van bouwplaats.
In geval van een gecoördineerde bouwplaats, wordt het bedrag van deze dossierrechten op een evenredige manier verdeeld tussen de gecoördineerde verzoekers die niet zijn vrijgesteld in toepassing van § 1, derde lid.
§ 3. De dossierrechten die verschuldigd zijn door de institutionele verzoekers worden, voor hun gecoördineerde bouwplaatsen, samengebracht gedurende een periode van zes maanden. Hun globaal bedrag is verschuldigd op uiterlijk 30 juni en 31 december.
In de andere gevallen bepaalt de Regering op welk moment het dossierrecht verschuldigd is. Wanneer deze machtiging niet wordt uitgevoerd, is het dossierrecht verschuldigd ten laatste twintig werkdagen te rekenen vanaf :
- ofwel de datum van de beslissing, uitdrukkelijk of stilzwijgend, met betrekking tot de aanvraag van uitvoeringsvergunning of met betrekking tot de bijzondere uitvoeringsvoorwaarden ;
- ofwel de indiening van het advies voor de opstart van de bouwplaats.
In geval van niet-uitvoering van de bouwplaats, blijft het dossierrecht verschuldigd en wordt dit niet terugbetaald.
§ 4. Het bedrag van de dossierrechten bedoeld in § 2 wordt jaarlijks herzien op basis van de index van de consumptieprijzen, volgens deze formule :
(basisbedrag x nieuw indexcijfer)/aanvangsindexcijfer
Het basisbedrag is het bedrag dat vermeld staat in § 2 ; het nieuwe indexcijfer is het cijfer van de maand die voorafgaat aan de verjaardag van de invoegetreding van onderhavig artikel ; de aanvangsindex is de index van de maand voorafgaand aan de inwerkingtreding van onderhavig artikel.
Bevelschrift
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3503367ea3268a9dace117aa (context by lk-2a4e8cf3-4d84-4e10-a033-a884be733b1a)

```text
Art. 88. § 1. Een bevelschrift wordt uitgevaardigd, ofwel door de ambtenaar die daartoe werd aangesteld door de Regering, ofwel door de gemeentelijke ontvanger, in geval van :
1° niet-betaling van de in artikel 10 verschuldigde bedragen, de in artikel 81 bedoelde administratieve boeten en de in artikel 87 bedoelde dossierrechten ;
2° niet-terugbetaling van de uitgaven voortvloeiend uit de toepassing van de in artikel 69 bedoelde procedurele maatregelen.
Het bevelschrift wordt meegedeeld bij een ter post of via elektronische weg verstuurde aangetekende zending.
§ 2. De ambtenaar die overeenkomstig § 1 door de Regering wordt aangesteld moet het uitgevaardigde bevelschrift ook viseren en uitvoerbaar verklaren.
Gebruiksrecht
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-824536317db737657474fcad (context by lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2)

```text
§ 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
§ 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
§ 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0b37f4f11e61ebaedc4d10b4 (cited by lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2)

```text
Art. 82. § 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, § 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
§ 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete beëindigt het optreden van de administratie.
§ 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in § 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
§ 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen vóór de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context by lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```


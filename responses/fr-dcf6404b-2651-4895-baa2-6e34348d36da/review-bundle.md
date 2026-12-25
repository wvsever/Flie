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
  "detail": "run by the remote factory executor at 2e2b3e5ec43de28cb9d24b4bd2b230f57edf676b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 2e2b3e5ec43de28cb9d24b4bd2b230f57edf676b"
 }
]
```

## lk-217578b3-e045-48bf-97e7-d291f2fd60dd

- inputSha256: `8751c386220d3a6bdce8ec62362fb2bd66088d9f41bea4d6a689f95d8a88855f`
- dependencyDigests: `{"lk-027670f8-8353-4067-81e2-4f9016623cfd": "6f8ff57908f883c1c4a78c6918911b450530c432800c72d9e4ef6aed9c3b9fc8", "lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2": "919ba700c9fa56514f1817edbbd61ade254c4f2b670636b07b84d0995da6ce75", "lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0": "1485226dcde491db3f2ed3abaa65711596684ce6b3558f9edc705bbceee29f21"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-217578b3-e045-48bf-97e7-d291f2fd60dd","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 64, § 3 (in force since 1 October 2019): the mayor may allow work outside the working hours set by the Government under § 2; the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out, so the executing contractor as well as its client) must then state the site-related reasons on which the exception request rests and post the mayor's decision granting the exception on site, visibly and legibly, at the latest on the first day of the permission and throughout it; the mayor's exception is not the only route outside the standard hours (decree of 4 April 2019, art. 39, §§ 3 and 4: urgency, or express permission in the execution permit)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"In dit kader, dient de verzoeker :"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :\n1° En cas d'urgence;\n2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents."},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"}],"actor":{"text":"The verzoeker (French 'impétrant'), defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'): this covers the contractor that carries out the works as well as the person for whose account they are carried out. The duty to state the reasons by its nature falls on the verzoeker that files the exception request; the duty to post the mayor's decision on site binds the verzoeker of the worksite, and all persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 would put the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but the coordination title is not yet in force.","evidenceIds":["e3","e11","e12","e5","e6","e8"]},"action":{"text":"State the reasons connected with the worksite that ground the exception request, and post the mayor's decision granting the exception on site, visibly and legibly.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Trigger: the applicant seeks a mayor's exception allowing work outside the working hours set under § 2 (art. 39, §§ 1 and 2 of the decree of 4 April 2019: general hours in lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0, tunnel and tram-line hours in lk-027670f8-8353-4067-81e2-4f9016623cfd). The duty applies only to this route: the decree also allows work 24 hours a day in an emergency or where the execution permit expressly allows it after finding that night work will not cause noise or vibration nuisance (art. 39, § 3), and wider hours for pile driving, debris crushing and jackhammers where the permit expressly allows them (art. 39, § 4, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2); those routes do not require a mayor's exception under this article.","evidenceIds":["e1","e9","e10"]},{"text":"Scope: art. 53 excludes from Book III, unless stated otherwise, worksites exempt from both the execution permit and particular execution conditions; § 3 contains no contrary statement.","evidenceIds":["e4"]}],"timing":[{"text":"The decision is posted at the latest on the day the permission starts and stays posted for its whole duration.","evidenceIds":["e2"]},{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); art. 64 is not among the deferred provisions.","evidenceIds":["e7"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Art. 64 is not among those exceptions. Later amendments were not found in the archive.","Scope: art. 53 makes Book III inapplicable, unless stated otherwise, to worksites exempt from both the execution permit and particular execution conditions (the exemptions are in arts. 10 and 24 of the decree of 4 April 2019, lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 and lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32). Art. 54 puts the applicant's Book III duties on a coordinated worksite on the lead applicant, but Book II title 4 on coordination has not entered into force under art. 49, § 1, 1° of the decree; art. 55 makes all applicants on the same worksite jointly liable.","The ordinance does not say how the mayor's exception is requested or decided, nor what happens if the decision is not posted; no administrative fine in art. 81 names art. 64, § 3 (art. 81, § 2, 4° concerns the working hours referred to in § 1, lk-cf434c02-6499-45eb-a250-046101bf72c4).","The duty to limit the duration of the works within the authorised hours (§ 1) is in lk-4417537f-e4be-4711-af21-026b962bd593.","A site record could hold a copy of the mayor's decision and its period and remind the crew to post it; it does not replace the posted original.","LR5 improvement 2026-12-16: split from lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e after a blind Opus review (run-lr5-opus-w21-03e4-b) found it compound and found that its condition presented the mayor's exception as the only way to work outside the hours; the art. 39, §§ 3 and 4 routes of the decree of 4 April 2019, the art. 53 scope and the art. 54 lead-applicant rule were added from the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON relationship pointed at lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39 of the decree of 4 April 2019), which has been split; it is replaced by DEPENDS_ON relationships to its successors lk-f555abba (§ 1 with § 3), lk-027670f8 (§ 2 with § 3) and lk-383a5e77 (§ 4), and conditions[0] names them. Art. 64 of the ordinance and art. 39 of the decree were re-read in the archived texts; no other change.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition (with art. 2, 7°, art. 54 and art. 55); no other change.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 64, § 3 (mayor's exception, reasons and posting duty)."},{"type":"DEPENDS_ON","target":"lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0","evidenceIds":["e1","e9"],"note":"The exception is measured against the working hours set under § 2; for works other than tunnel and tram-line works those are the hours of art. 39, § 1 of the decree of 4 April 2019 (with the § 3 routes), recorded in lk-f555abba (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-027670f8-8353-4067-81e2-4f9016623cfd","evidenceIds":["e1","e9"],"note":"For tunnel and open-air tram-line works the hours set under § 2 are those of art. 39, § 2 of the decree (with the § 3 routes), recorded in lk-027670f8 (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2","evidenceIds":["e10"],"note":"The art. 39, § 4 route for pile driving, debris crushing and jackhammers named in conditions[0] is recorded in lk-383a5e77 (successor of the split lk-693a8863)."}]}
```

## lk-2304299d-d8d3-4d72-84bc-181d532a0d58

- inputSha256: `79a3fc28921499e61e2e5882a1ad8d059a76f903b58047ed0bd42f3c9c26e499`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3342228a84fffcffffd85784 (cited), flemish-energy-decree-2010/p-1a917db3e2b4207e53e6fafd (cited), flemish-energy-decree-2010/p-1cfe83fcb3d24f4aba5100b2 (context), flemish-energy-decree-2010/p-5e4b11f079c961864f058007 (context), flemish-energy-decree-2010/p-da4ce7163bef03e76fe7f2ab (cited), flemish-energy-decree-2010/p-4262eecbafdc42486b36f221 (context), flemish-energy-decree-2010/p-518de460682002824554ad79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2304299d-d8d3-4d72-84bc-181d532a0d58","kind":"obligation","title":"Historical Flemish zero-emission vehicle premium (Energiebesluit art. 7.8.1, § 5, first paragraph; applications registered up to 1 March 2021, at most 1 June 2021 if extended): the premium must be repaid if the owner disposes of the vehicle within three years of its first registration or the lease ends within three years of its start (two years for car-sharing providers)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-1a917db3e2b4207e53e6fafd","versionId":"1414502","versionStart":"2021-01-01","quote":"§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-da4ce7163bef03e76fe7f2ab","versionId":"1414502","versionStart":"2021-01-01","quote":"natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig te leasen"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-da4ce7163bef03e76fe7f2ab","versionId":"1414502","versionStart":"2021-01-01","quote":"natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig aan te schaffen"}],"actor":{"text":"The premium must be repaid ('moet worden teruggestort'); the provision does not name who repays. Under § 1 the premium was granted to the natural person, non-profit association, taxi-licence holder or car-sharing provider that bought or leased the vehicle.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Historical scheme, closed to applications since 2021: repay the zero-emission vehicle premium.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The owner disposes of the vehicle within three years after its first registration, or the lease of the vehicle ends within three years after the start of the lease.","evidenceIds":["e1"]},{"text":"The premium was granted under art. 7.8.1 for an application registered with VEKA no later than 1 March 2021 (extendable by the minister three times by one month).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Three years from first registration (disposal) or from the start of the lease (termination); two years for car-sharing providers (aanbieders van voertuigdelen).","evidenceIds":["e1"]},{"text":"The premium could be applied for until 1 March 2021, or 1 June 2021 at most if extended, and only for a vehicle already registered. For a disposal by the owner the three years after first registration therefore ended on 1 June 2024 at the latest. For a lease the period runs from the start of the lease, for which the text gives no last date.","evidenceIds":["e1","e3","e4"]}],"limitations":["Archived article 7.8.1., publisher version 1414502; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Historical scheme: the premium (premium years 2016-2019, art. 7.8.1, § 2) required registration with VEKA within three months after first registration and no later than 1 March 2021, which the minister could extend three times by one month (to 1 June 2021 at most); the archived text sets no later application date. Version 1414502 (from 1 January 2021) is the only archived version. For a vehicle first registered by then the three-year (two-year) disposal window ended by mid-2024 at the latest; for leases the window runs from the start of the lease, which the text does not tie to a date, so a still-open case cannot be excluded from the text alone.","The application window itself is recorded in lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7.","Who must repay, and by when, is not stated in the archived text; no repayment liability of the leasing company or of a lessee that did not receive the premium follows from it. The notification duty of owner, lessee and leasing company is a separate record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1a917db3-e2b4-407e-a3e6-fafdd4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: the repayment rule of art. 7.8.1, § 5, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.8.1. The premium covers premium years 2016 to 2019, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"No single end date is proven. For a disposal by the owner the last possible day was 1 June 2024 (three years after a first registration on 1 June 2021 at the latest). For a lease the period runs from the start of the lease, for which the archived text gives no last date. Do not treat this as a current scheme."},"verifiedOn":"2026-12-24"}}
```

## lk-26809330-af43-4a4c-b272-767107832885

- inputSha256: `f945bab6949620fd8241251a44cea269d36e1ca685e8955acba1e590f3ea1c72`
- dependencyDigests: `{"lk-2d59dacc-316d-43b8-8aa5-df50206d408b": "74c728d10c009605b1d6a888095cb88e64f89a7ba9b7a19aa8c25d1d5b7395f5"}`
- passages: flemish-energy-decree-2010/p-cecdc5700d4b124c4a10ce32 (context), flemish-energy-decree-2010/p-90dfdb131f812d849c0c7bc2 (cited), flemish-energy-decree-2010/p-cddfc91c6c86e121c0db5633 (context), flemish-energy-decree-2010/p-7f474f39f87c56e8e5237458 (context), flemish-energy-decree-2010/p-9e23a406631f1739405a0ee7 (cited), flemish-energy-decree-2010/p-96007c69d09fd61d224daf8b (context), flemish-energy-decree-2010/p-7879e97f303e07a246d87543 (context), flemish-energy-decree-2010/p-2390aefe683dad093559bc8c (cited), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26809330-af43-4a4c-b272-767107832885","kind":"financial","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 6.1.3/2, third to fifth paragraphs (next version, from 1 January 2027): where production during negative-price periods cannot be derived unambiguously from the network operator's meter readings, or the metering is not impartial, it may be set by a conservative estimate with a factor f of 4 (standard files), 1 (wind) or 0.5 (biogas, biomass or hydropower)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door de beheerder van het net in geval van standaarddossiers en door het VEKA in het geval van expertisedossiers, een conservatieve inschatting worden toegepast om de productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens met een factor f die afhankelijk is van de technologie. Voor standaarddossiers is f gelijk aan 4, voor expertisedossiers op basis van windenergie is f gelijk aan 1 en voor expertisedossiers op basis van biogas, biomassa of waterkracht is f gelijk aan 0,5."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"Als het VEKA vaststelt dat de netbeheerder of de transmissienetbeheerder, die conform artikel 6.1.9 voor een productie-installatie meetgegevens aan het VEKA bezorgt, niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.1.9, kan het VEKA een conservatieve inschatting toepassen om de productie tijdens de periodes van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op groenestroomproductie-installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers. Voor groenestroomproductie-installaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-9e23a406631f1739405a0ee7","versionId":"1552302","versionStart":"2027-01-01","quote":"97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-2390aefe683dad093559bc8c","versionId":"1552302","versionStart":"2027-01-01","quote":"40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"Voor standaarddossiers en expertisedossiers, worden geen groenestroomcertificaten toegekend voor de productie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens een kwartier."}],"actor":{"text":"The network operator for standard files (solar); VEKA for expertise files.","evidenceIds":["e1","e3","e5","e6"]},"action":{"text":"May apply a conservative estimate of the production in negative-price periods: total production of the month, times the number of hours with negative day-ahead prices during at least a quarter of an hour divided by the total number of hours of the month, times factor f.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Ground 1: the production in those periods cannot be calculated unambiguously from the readings taken by the network operator.","evidenceIds":["e1"]},{"text":"Ground 2 (VEKA): the network or transmission operator that supplies the data under art. 6.1.9 is not impartial towards the certificate holder, or the certificate holder supplies the data directly to VEKA under art. 6.1.9.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not for installations excluded by the seventh paragraph: below 400 kW, or below 200 kW if commissioned from 1 January 2026.","evidenceIds":["e4"]}],"timing":[{"text":"Calculated per month. Version from 1 January 2027; the version to 31 December 2026 has no such estimate.","evidenceIds":["e2","e7"]}],"quantities":[{"text":"Factor f: 4 for standard files; 1 for expertise files based on wind energy; 0.5 for expertise files based on biogas, biomass or hydropower.","evidenceIds":["e2"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. Version start dates are the publisher's dates for the article version, not verified commencement dates of each sentence. Earlier wordings are not archived.","Future law on the date of this record (24 December 2026). It is a power ('kan'), not an automatic consequence. No factor is given for other technologies.","Practical point: a certificate holder with readings per quarter of an hour taken by the network operator avoids ground 1; what metering suffices is not defined in the text read.","No transition rule was found in the archived texts for production months of 2026 that are settled in 2027, and the amending act behind the version from 1 January 2027 is not archived. The decree of 29 May 2026 does not amend art. 6.1.3/2.","Concerns the owner of a production installation (for a construction company: its own installation on a yard, depot or building), not a contractor as installer.","Research record only: no executable rule, eligibility decision or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2d59dacc-316d-43b8-8aa5-df50206d408b","evidenceIds":["e1","e7"],"note":"The estimate determines the production that the award rule of the first and sixth paragraphs removes."}]}
```

## lk-2722d583-d8ca-4468-9c17-9aa9d3998672

- inputSha256: `90b6449e02b740856b786d53cf7498a2c1c97db159772f33b20affa8baeb0587`
- dependencyDigests: `{"lk-63d9e99a-051e-4358-bd80-ab2328844794": "21df578d97d72ffc9d526fd0fb900ac38aae4ef135677e278ef69349d49a8bfe", "lk-796c6e3b-a826-48a0-b39c-d79d26eb6bb1": "3f39d0fb9a4918186bcb338644bee743fd11b63cf27615f81d3d45a80f0ae5af", "lk-f4973d45-4205-449f-89b7-24f68ba81717": "3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c"}`
- passages: flemish-energy-decree-2010/p-80bb10e31258fc18e59b1147 (context), flemish-energy-decree-2010/p-35a41aeef010376e9193425a (cited), flemish-energy-decree-2010/p-08a8560d341315166bbe3d52 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (context), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-38eca9b867f1017137a04d5a (context), flemish-energy-decree-2010/p-9177b466a33dfa6340995d62 (cited), flemish-energy-decree-2010/p-0866e6ca03d8162001af2680 (cited), flemish-energy-decree-2010/p-250ccb99a9311fb47c8e0214 (context), flemish-energy-climate-amending-decree-2026-05-29/p-6249bcd444488c2b0932cc8a (context), flemish-energy-climate-amending-decree-2026-05-29/p-0428e1a663daad82eb7d1c1c (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2722d583-d8ca-4468-9c17-9aa9d3998672","kind":"exception","title":"Energiebesluit art. 9.1.12/5, second and third paragraphs (version from 20 July 2026): an EPW unit in a new residential building with an S-level of S29, S30 or S31 also satisfies the S-level requirement if its E-level is at most E20 (files from 1 January 2023; E25 for files of 2022), provided the renewable-energy conditions of art. 9.1.12/2 and, for the E20 route, the 45°C design temperature of art. 9.1.12/4 are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-35a41aeef010376e9193425a","versionId":"1545994","versionStart":"2026-07-20","quote":"In afwijking van het eerste lid kan voor EPW-eenheden in nieuw op te richten woongebouwen waarvan het S-peil S29, S30 of S31 bedraagt, ook voldaan worden aan het S-peil als het E-peil niet meer bedraagt dan:\n1° E25, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022 tot en met 31 december 2022;\n2° E20, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-35a41aeef010376e9193425a","versionId":"1545994","versionStart":"2026-07-20","quote":"In beide gevallen, vermeld in het tweede lid, moeten de voorwaarden, vermeld in artikel 9.1.12/2, ook vervuld zijn. In het geval, vermeld in het tweede lid, 2°, moeten de voorwaarden, vermeld in artikel 9.1.12/4, tweede lid, ook vervuld zijn."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-9177b466a33dfa6340995d62","versionId":"1508358","versionStart":"2024-07-05","quote":"In afwijking van het eerste tot en met vierde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in het eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c). Systemen die in dergelijke gebouwen, geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b), 2°, b), 3°, a) en 4°, a). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° tot 5°, wordt in dat geval berekend conform de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen voor een systeem van externe warmtelevering, fRE,dh, en het aandeel restwarmte voor een systeem van externe warmtelevering, fWH,dh kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-9177b466a33dfa6340995d62","versionId":"1508358","versionStart":"2024-07-05","quote":"In afwijking van het eerste tot en met vijfde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1°, 2° en 6°. Systemen die in dergelijke gebouwen geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b) en 2°, b). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° en 2°, wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-0866e6ca03d8162001af2680","versionId":"1508359","versionStart":"2024-07-05","quote":"De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-0428e1a663daad82eb7d1c1c","quote":"Art. 34. In artikel 9.1.12/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 oktober 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 9 oktober 2020, 10 december 2021 en 2 december 2022, worden de volgende wijzigingen aangebracht:\n1° het tweede lid wordt opgeheven;"},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-0428e1a663daad82eb7d1c1c","quote":"2° in het bestaande vierde lid, dat het derde lid wordt, worden de woorden \"derde lid\" telkens vervangen door de woorden \"tweede lid\"."},{"id":"e12","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."}],"actor":{"text":"The provision is impersonal: its object is the alternative way in which an EPW unit satisfies the S-level requirement. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2"]},"action":{"text":"May satisfy the S-level requirement with an S-level of S29, S30 or S31 by keeping the E-level at or below the stated value.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first paragraph): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification.","evidenceIds":["e3","e4"]},{"text":"An EPW unit in a new residential building whose S-level is S29, S30 or S31; above S31 the alternative is not available.","evidenceIds":["e1","e5"]},{"text":"In both cases the conditions of art. 9.1.12/2 (minimum energy from renewable sources in new residential buildings) are also met.","evidenceIds":["e6","e7","e8"]},{"text":"For the E20 route the conditions of art. 9.1.12/4, second paragraph are also met: a design supply temperature of at most 45°C for water-based heat delivery systems.","evidenceIds":["e6","e9"]}],"timing":[{"text":"E25 applies to files notified or applied for from 1 January 2022 to 31 December 2022, E20 to files from 1 January 2023.","evidenceIds":["e1"]},{"text":"The renumbering of these paragraphs by art. 34 of the decree of 29 May 2026 applies to files from 1 January 2027; the changes art. 34 lists do not alter the alternative itself.","evidenceIds":["e10","e11","e12"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e13","e14"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e15"]}],"quantities":[{"text":"S-level S29, S30 or S31 combined with at most E25 (files of 2022) or at most E20 (files from 1 January 2023).","evidenceIds":["e1"]}],"limitations":["The archived text of art. 9.1.12/5 (publisher version from 20 July 2026) is the text as amended by art. 34 of the decree of 29 May 2026. Grounds: art. 34 repeals the second paragraph and turns the existing fourth paragraph into the third, replacing \"derde lid\" by \"tweede lid\" each time; the archived article has exactly three paragraphs, and its third refers to \"het tweede lid\". The archived arts. 9.1.23 and 9.1.24 of the same date likewise already contain the text added by arts. 38 and 39 of that decree. The Codex file does not itself name the amending act.","Art. 34 of the decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68). For earlier files the article therefore still has the repealed second paragraph, whose wording is not archived and is unknown; it may add a condition or an exception. The alternative recorded here was the third paragraph before that amendment; art. 34 lists no change to it, so it is read as available for files before and after 1 January 2027, subject to the unknown paragraph. The limitation in lk-796c6e3b-a826-48a0-b39c-d79d26eb6bb1 that the paragraph numbering does not match was written before this comparison.","The E-level cap is lower than the general limit of E30 for EPW units (art. 9.1.11, § 1). Whether a tightened E-level under § 4 of that article interacts with this route is not stated; the renewable-energy and 45°C conditions must in any case be met for the E20 route.","The full art. 9.1.12/2 (systems and participation) is not restated. The archived Codex item for Annex XIII holds only a link to the Gazette and the text of later amendments; the S-level calculation method itself is not archived, was not read and is unknown here.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e2"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."},{"type":"EXCEPTION_TO","target":"lk-63d9e99a-051e-4358-bd80-ab2328844794","evidenceIds":["e1"],"note":"The second paragraph derogates expressly from the first paragraph, stated in the target."},{"type":"DEPENDS_ON","target":"lk-796c6e3b-a826-48a0-b39c-d79d26eb6bb1","evidenceIds":["e6","e9"],"note":"The E20 route requires the conditions of art. 9.1.12/4, second paragraph (45°C design supply temperature), stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e1","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Energiebesluit art. 9.1.12/5, Energiebesluit art. 1.1.1, the latest version start among the quoted passages. The Codex shows art. 9.1.12/5 as amended by art. 34 of the decree of 29 May 2026, although that change applies only to files from 1 January 2027 (art. 68); it repeals the former second paragraph and renumbers the rest, but does not change this alternative. The alternative covers files from 1 January 2022 and so existed before this date in wording that is not archived. Which requirement applies to a building follows from the date of its notification or permit application, as the record says, not from this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The archived version of Energiebesluit art. 1.1.1 ends on 31 December 2026 and the version from 1 January 2027 repeats the quoted definitions. Later amendments not checked. The renumbering for files from 1 January 2027 is stated in the record."},"verifiedOn":"2026-12-24"}}
```

## lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6

- inputSha256: `417b51fed1baf301a37c93912440f90e00452163e0ad8148f66e6351bbbcf763`
- dependencyDigests: `{"lk-dedd4148-b177-461e-9a75-4565f64faa8e": "3fcefe0c25ee82d483f746afc62fae4add27f054287a12b26a5aff60d0f6d45a"}`
- passages: flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6","kind":"exception","title":"Energiebesluit art. 12.3.23 (expired transitional rule): until 1 January 2025 at the latest, an existing still-valid EPC for public buildings could be used for public buildings of at most 500 m2 to meet the art. 9.2.10/2 display duty (public buildings of at least 250 m2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"User of a public building with a useful floor area of at least 250 m2 (the person bound by art. 9.2.10/2) and at most 500 m2; for the late-submission rule, also the energy expert who submits the EPC for public buildings.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Could use an existing, still valid EPC for public buildings (instead of a non-residential EPC) to meet the art. 9.2.10/2 duty to display the cover page of a valid non-residential EPC visibly to the public.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Public building with a useful floor area of at most 500 m2 (500 m2 included); the derogated duty itself applies only from 250 m2, so in practice the window concerned public buildings of 250 to 500 m2.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"The validity of the EPC for public buildings lapses when an EPC for non-residential buildings or an EPC for small non-residential buildings is drawn up.","evidenceIds":["e2"]}],"timing":[{"text":"Usable until 1 January 2025 at the latest; the window has ended and gives no current exemption.","evidenceIds":["e1"]},{"text":"If the measurements for the EPC for public buildings started before 1 January 2023, the energy expert could submit it until 1 February 2024 at the latest, and the user could use it under the conditions of the first and second paragraphs.","evidenceIds":["e3"]}],"limitations":["Archived article 12.3.23., publisher version 1431035; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired transitional use; no current exemption inferred.","LR5 improvement 2026-12-16: bound each element to its own paragraph, stated the art. 9.2.10/2 display duty it derogates from (user of a public building of at least 250 m2; linked by EXCEPTION_TO to lk-dedd4148-b177-461e-9a75-4565f64faa8e) and that the window concerned 250 to 500 m2 and ended on 1 January 2025. Art. 12.3.23 version 1431035 and art. 9.2.10/2 version 1483140 are the only archived versions; the article was not repealed but its window has expired."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1","e4"],"note":"Art. 12.3.23 opens 'In afwijking van artikel 9.2.10/2'; the target states the art. 9.2.10/2 display duty of the user of a public building of at least 250 m2."}]}
```

## lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7

- inputSha256: `91086f89fe4a9b2376b060b1b1a72abd1c89fe12944f17b04312ad395037cdb9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-ff72407916100d19db0fa09e (context), flemish-energy-decree-2010/p-42232b728cac8a4be0f86d76 (cited), flemish-energy-decree-2010/p-02183b57d97204c6c5b205ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7","kind":"financial","title":"Historical tariff compensation premium one per EAN","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-42232b728cac8a4be0f86d76","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 6. De premie, vermeld in paragraaf 1, wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid. De premie kan per EAN-nummer maar één keer worden toegekend."}],"actor":{"text":"Eligible claimant under article 6.4.2 premium","evidenceIds":["e1"]},"action":{"text":"Premium calculated and awarded only once per EAN number","evidenceIds":["e1"]},"limitations":["Archived article 6.4.2., publisher version 1449251; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical application window ended; calculation tables not validated."]}
```

## lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b

- inputSha256: `c96772fca606ed8817b9bd7bcda5326177bcea343bca3e02bb08ca5333f1d0a6`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-6a702f06902d2b58e7f37fa6 (context), flemish-dabm-decree-1995/p-499ac9397219a75b8466f424 (cited), flemish-dabm-decree-1995/p-b9009d272fb4fd9b48083387 (cited), flemish-dabm-decree-1995/p-673d574fc6a45ed59149b7e0 (cited), flemish-dabm-decree-1995/p-8396367cbb4965c960513e53 (cited), flemish-dabm-decree-1995/p-7f75a1dcf9d75403cb114c4e (cited), flemish-dabm-decree-1995/p-41c7498fd8f9f15c46b534e6 (context), flemish-dabm-amendment-decree-2026-07-10/p-ed5d33457c8a4da5b98b54c7 (context), flemish-dabm-amendment-decree-2026-07-10/p-4b8541450932728292c2c06f (cited), flemish-dabm-amendment-decree-2026-07-10/p-1617ea96699932cd15cd39db (context), flemish-dabm-amendment-decree-2026-07-10/p-b03b1fd714e1b5e4a69bbc08 (context), flemish-dabm-amendment-decree-2026-07-10/p-2eb49c51635a1563937dfca9 (cited), flemish-dabm-amendment-decree-2026-07-10/p-2073aaaddb336c361efe1d0b (context), flemish-dabm-amendment-decree-2026-07-10/p-1e61df1bab9a97b678c2c249 (context), flemish-dabm-amendment-decree-2026-07-10/p-b56c7a9d9ec2c19527654f9a (cited), flemish-dabm-amendment-decree-2026-07-10/p-8d406cff1cdef8f3bbb9c89b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b","kind":"obligation","title":"DABM art. 3.2.1 §§ 1-3 (version from 3 November 2026, as replaced by the decree of 10 July 2026): the operator of a first-class classified installation or activity appoints an environmental coordinator unless the Flemish Government exempts its category; the operator of a second-class one does so only where the Government designates it; for any other classified installation or activity, the permitting authority may impose the appointment where its nature, environmental effects or aspects justify it, and then sets the coordinator's required level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-499ac9397219a75b8466f424","versionStart":"2026-11-03","quote":"ART. 3.2.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-b9009d272fb4fd9b48083387","versionStart":"2026-11-03","quote":"§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-673d574fc6a45ed59149b7e0","versionStart":"2026-11-03","quote":"§2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-8396367cbb4965c960513e53","versionStart":"2026-11-03","quote":"§3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-7f75a1dcf9d75403cb114c4e","versionStart":"2026-11-03","quote":"§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon."},{"id":"e6","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-4b8541450932728292c2c06f","quote":"Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027."},{"id":"e7","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2eb49c51635a1563937dfca9","quote":"Inwerkingtreding : 3 november 2026"},{"id":"e8","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-b56c7a9d9ec2c19527654f9a","quote":"Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-b56c7a9d9ec2c19527654f9a","quote":"milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieuco"}],"actor":{"text":"The operator of a classified installation or activity: of the first class (§ 1); of a second-class one designated by the Flemish Government (§ 2); or of another classified installation or activity on which the permitting authority imposes it (§ 3).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Appoints an environmental coordinator, who may be an employee of the operator or an external person.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Alternative triggers: (a) the installation or activity is of the first class; (b) it is of the second class and designated by the Flemish Government; (c) the permitting authority imposes the appointment because the nature, environmental effects or environmental aspects justify it, and then also sets the required level. For second-class and other installations there is no duty without the designation or the permit condition.","evidenceIds":["e2","e3","e4","e9"]}],"exceptions":[{"text":"The Flemish Government may exempt certain categories of (first-class) installations or activities.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 3.2.1 applies in its version from 3 November 2026, as replaced by art. 5 of the decree of 10 July 2026, which enters into force on a date set by the Government and at the latest on 1 January 2027 (Justel: 3 November 2026). The earlier wording (inserted 1995, amended 2009-2019) is not archived.","evidenceIds":["e1","e6","e7","e8"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The amending decree of 10 July 2026 (Belgian Official Gazette 13 August 2026) is archived as Justel copy flemish-dabm-amendment-decree-2026-07-10: under its art. 23 it enters into force on a date set by the Flemish Government and at the latest on 1 January 2027; the Justel header gives entry into force on 3 November 2026 and notes an implementing Government decree of 1 October 2026 (published 20 November 2026), which matches the Codex heading. The Justel header is editorial metadata; the Government decree setting the date was not read.","Transitional rule: art. 3.2.3 § 2 (from 3 November 2026) lets the Flemish Government adopt transitional measures or derogations on the qualification conditions for persons who already performed the coordinator tasks as an employee of the operator before the decree of 10 July 2026 entered into force; whether and how it did so is in VLAREM II, not restated here. Art. 3.2.3 § 1 requires the coordinator to have the qualifications and competences for the art. 3.2.2 tasks.","Joint coordinators (§ 4, second paragraph, and § 5) are recorded in lk-83095565-0069-4baf-8f81-9b74e200b3d9. The operative designation (letters in the classification list), the exemptions, the coordinator's tasks, training and reporting are in VLAREM II as replaced by the Government decree of 1 October 2026; see lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-5ac71299-6e0b-4c6e-930e-5a045d314341, lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf and lk-8af59d96-0650-48cf-8368-a91e046d33e5. The VLAREM II exemptions were not compared with § 1.","The operator's support duty (art. 3.2.4) and the coordinator's protection against disadvantage (art. 3.2.5) are recorded in lk-237e0aea-dd0a-4a86-af47-f9514ba536e4 and lk-2416242c-e4aa-4986-bc77-60236e74cf18.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the appointment duty of art. 3.2.1 §§ 1-3 with its three alternative triggers and the Government exemption power, and dates it with the archived amending decree of 10 July 2026 (arts. 5 and 23). Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: the appointment duty of art. 3.2.1, which the original stated first."}]}
```

## lk-6ceff5ed-2137-4126-a87a-ece2d342a23f

- inputSha256: `6bade2e9db13a4a15b1b60e267dafef82e37cb2a2dc663186208caf83506f86e`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-1239c96f970cc886ab040ce7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-575aaf4277002fbabb4d47c7 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1dc573ce51b71ec29ed9e547 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-88193af7aefeb47a68f4c0d8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-005e7a01954ee91d154b0028 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-cdbf8898f370633049a6a5f7 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b75e7fefba4b6b17fe10bf37 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-97783544200de0c7451cd269 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e30bc7d353ac0c5c8c47970d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c1401d4044114cd1543b979d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-41733b30e5c20a4b6b4e1de6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-959439758e86bbbca794651b (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-3cc37f2952f12d6d2b3a73a2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-7e72fceb7ccf284087bf1937 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-392d59bfce48ec35df9dbe03 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b922d172c2962a9d4457bac2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-00c87efe94cce066d7d86daf (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6db9c6b5ae3836e0926f7c10 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f10391c172b243652dedd857 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6338035900330658213df422 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-d0eba18ae3ff0f073948c471 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-29201f2b12cd9975d529ee4f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b9d64b0f4581d5906ce4d5b8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-64f96c328452505fd58f69a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0e606b3cfe7f234ee518b7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ed8679f4b90e192ed02150e1 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e1c912297a0209db010d0f21 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-0cae5599ca4090f82e80d280 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-197bb3f6cd0b9fa0383cb3a4 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-95eaf73d4cfb1e1a98ce9dcb (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-c3631077d49c41d3b74941e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ceff5ed-2137-4126-a87a-ece2d342a23f","kind":"deadline","title":"Brussels Planning Code arts. 178 §§ 1, 2 and 4 and 178/1 (as amended with effect from 1 September 2019): subject to the mixed-project procedure of art. 176/1, the delegated official must notify the decision granting or refusing an urban planning permit by registered letter to the applicant and the municipality at the same time, within 75 days of sending the art. 176 acknowledgement of a complete file (or of the expiry of the period for sending it) where no special publicity measures are required, 160 days where they are and 450 days where an impact study is required (with adjustments for applicants bound by public procurement rules and for studies longer than six months); the period may be extended by thirty days around the summer holidays, it is extended by the days of delay when the fire service sends its opinion late (art. 177 § 3), and it is extended by sixty days when the Royal Commission for Monuments and Sites or Brussels Mobility orders an additional study; without notification in time the permit is deemed refused, except that from 20 August 2026 an application concerning only solar installations of 100 kW or less (art. 197/19 § 1, 1°) is deemed granted as applied for when the solar capacity does not exceed the existing grid-connection capacity (art. 197/22)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"De beslissing van de gemachtigde ambtenaar tot verlening of weigering van de vergunning wordt gelijktijdig aan de aanvrager en aan de gemeente bij een ter post aangetekende brief ter kennis gebracht."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"Onder voorbehoud van de in artikel 176/1 bedoelde procedures betreffende de gemengde projecten, geschiedt deze]2 kennisgeving [2 ...]2 binnen volgende termijnen te rekenen vanaf de datum [1 de verzending van]1 van het ontvangstbewijs [2 voorzien in artikel 176, derde lid, of bij ontstentenis vanaf het verstrijken van de termijn voor verzending die is voorzien in deze bepaling]2 :"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"vijfenzeventig dagen indien de aanvraag de speciale regelen van openbaarmaking bedoeld [2 in artikel 188/7]2 niet vereist;\n2° [2 honderdzestig]2 dagen indien de aanvraag dergelijke regelen vereist [2 ;]2\n[2 3° vierhonderdvijftig dagen indien de aanvraag moet worden onderworpen aan een effectenstudie."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"a) de aanvrager onderworpen is aan de verplichting om de regelgeving op de overheidsopdrachten te respecteren om de opdrachthouder te kiezen; deze termijn wordt gerekend vanaf de datum waarop het begeleidingscomité of de Regering de keuze van de opdrachthouder goedkeurt of, indien de Regering geen uitspraak doet binnen de in artikel 175/6 gestelde termijn, vanaf de vervaldag van deze termijn;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"b) het begeleidingscomité of de Regering vanwege uitzonderlijke omstandigheden een realisatieduur van de studie vaststelt van meer dan zes maanden, wordt de onder dit streepje bedoelde termijn verlengd met evenveel dagen of maanden als het begeleidingscomité of de Regering heeft toegestaan als bijkomende termijn voor de studie."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"De gemachtigde ambtenaar kan beslissen om deze termijn van dertig dagen te verlengen, mits kennisgeving van deze beslissing aan de aanvrager binnen de overeenkomstig het eerste lid berekende termijn :\n1° wanneer deze termijn verstrijkt tijdens de zomervakantie;\n2° wanneer volgens de bepalingen van het Wetboek de speciale regelen van openbaarmaking moeten worden uitgesteld vanwege de zomervakantie."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"Wanneer de Koninklijke Commissie voor Monumenten en Landschappen [2 of Brussel Mobiliteit]2 heeft besloten om [2 de in artikel 177, § 3, tweede lid bedoelde bijkomende studie]2 te laten uitvoeren, worden de termijnen bedoeld [2 in § 2]2 verlengd met zestig dagen."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1dc573ce51b71ec29ed9e547","quote":"Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen de in artikel 178 gestelde termijnen, wordt de vergunning geacht geweigerd te zijn."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e30bc7d353ac0c5c8c47970d","quote":"De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen."},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-959439758e86bbbca794651b","quote":"In afwijking van artikel 178, § 2, eerste lid, wordt de beslissing van de gemachtigde ambtenaar tot het verlenen of weigeren van de vergunning betekend binnen de volgende termijnen, te rekenen vanaf de verzending van het ontvangstbewijs van volledig dossier :"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-959439758e86bbbca794651b","quote":"Artikel 178/1 is niet van toepassing"},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-392d59bfce48ec35df9dbe03","quote":"op aanvragen voor stedenbouwkundige vergunningen ingediend tussen de datum van inwerkingtreding van de ordonnantie van 28 januari 2021 tot wijziging van hoofdstuk IIIbis van Titel IV van het Brussels Wetboek van Ruimtelijke Ordening en 30 juni 2025 betreffende handelingen en werken bedoeld om de opvangcapaciteit van een schoolvoorziening"},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs"},{"id":"e15","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"(2)<ORD 2017-11-30/19, art. 156, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e16","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-392d59bfce48ec35df9dbe03","quote":"betreffende handelingen en werken bedoeld om een vloeroppervlakte sociale woningen te creëren die overeenkomt met minstens 25 % van de totale vloer oppervlakte van de aanvraag."},{"id":"e17","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-392d59bfce48ec35df9dbe03","quote":"(1)<ORD 2021-01-28/26, art. 2, 028; Inwerkingtreding : 13-05-2021>"},{"id":"e18","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten."},{"id":"e19","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222"},{"id":"e20","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.\nDe opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd."},{"id":"e21","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e22","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag."},{"id":"e23","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-87e2dd8f98c214a041c34b22","quote":"Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing."},{"id":"e24","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-87e2dd8f98c214a041c34b22","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e25","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e26","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies"},{"id":"e27","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°."},{"id":"e28","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ed8679f4b90e192ed02150e1","quote":"3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming."},{"id":"e29","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-197bb3f6cd0b9fa0383cb3a4","quote":"[1 De termijn voor de aflevering van de vergunning wordt opgeschort vanaf de datum waarop de aanvrager zijn voornemen om zijn aanvraag te wijzigen ter kennis brengt tot de datum van indiening van de wijzigingen.]1"},{"id":"e30","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-197bb3f6cd0b9fa0383cb3a4","quote":"§ 1. In het geval bedoeld in artikel [1 175/11, 2°]1, maakt de aanvrager, in het gevraagde aantal exemplaren, de wijzigingen in de aanvraag van attest of vergunning binnen de zes maanden na de in artikel [1 175/10]1 bedoelde kennisgeving van de sluiting van de effectenstudie over"},{"id":"e31","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0cae5599ca4090f82e80d280","quote":"2° hetzij om ze te wijzigen zodat het project verenigbaar is met de besluiten van de effectenstudie."},{"id":"e32","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-197bb3f6cd0b9fa0383cb3a4","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 121, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e33","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid."},{"id":"e34","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e30bc7d353ac0c5c8c47970d","quote":"In dat geval, vervalt de in § 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 3."}],"actor":{"text":"Delegated official (gemachtigde ambtenaar) deciding as permitting authority on an urban planning permit application; the applicant relies on the period.","evidenceIds":["e1"]},"action":{"text":"Notify the decision granting or refusing the permit by registered letter to the applicant and the municipality simultaneously, within the applicable period counted from the sending of the art. 176 acknowledgement of a complete file or, failing it, from the expiry of the period for sending it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"75 days where the application needs no special publicity measures (art. 188/7); 160 days where it does; 450 days where it must undergo an impact study.","evidenceIds":["e3"]},{"text":"For an impact study: where the applicant must apply public procurement rules to choose the study author, the period runs from the approval of that choice by the steering committee or the Government (or from expiry of the art. 175/6 period); where the steering committee or Government sets a study duration of more than six months for exceptional circumstances, the period is extended by the same additional time.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The delegated official may extend the period by thirty days, by a decision notified to the applicant within the period, when the period expires during the summer holidays or when the special publicity measures must be postponed because of them.","evidenceIds":["e6"]},{"text":"The periods are extended by sixty days when the Royal Commission for Monuments and Sites or Brussels Mobility has decided to have the additional study of art. 177 § 3, second paragraph, carried out.","evidenceIds":["e7"]},{"text":"Where the Fire and Emergency Medical Assistance Service (SIAMU/DBDMH) does not send its opinion within the applicable period, the procedure continues and the period within which the permitting authority must decide is extended by the number of days of delay of that service (art. 177 § 3, second paragraph, a)). That service must in principle be consulted on every application (record lk-c1b779b8-8bc2-41a0-859b-4d054b46736c), so the extension can also move the date of the deemed refusal.","evidenceIds":["e26"]},{"text":"The period is suspended from the sending of the applicant's registered letter announcing an amendment of the application (art. 177/1 § 2; see record lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef) and from the sending of the authority's request to amend it (art. 191 § 1; see record lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335). Where the amendment is more than minor and the examination acts have to be done again, the suspension lapses and the period for the decision starts only from the sending of the acknowledgement of the complete amended file (arts. 177/1 § 6 and 191 § 5).","evidenceIds":["e9","e10","e33","e34"]},{"text":"For an application with an impact study: when, after the study is closed, the applicant gives notice that the application will be amended to make the project compatible with the conclusions of the study (art. 175/11, 2°), the period for issuing the permit is suspended from that notice until the amendments are filed (art. 175/12 § 1, third paragraph, in force since 1 September 2019). The amendments must be filed within six months of the notification that the study is closed.","evidenceIds":["e29","e30","e31","e32"]},{"text":"Mixed projects needing both an urban planning permit and an environmental permit for a class 1A or 1B installation follow the art. 176/1 procedure (record lk-bab03e64-b5f4-4431-b2f2-97666a04b421).","evidenceIds":["e2"]},{"text":"Transitional chapter IIIbis: applications filed between the entry into force of the ordinance of 28 January 2021 (13 May 2021 per the Justel note) and 30 June 2025 for works creating or enlarging school capacity, or creating social housing of at least 25 % of the floor area, have periods of 50, 80 or 95 days (art. 197/13 § 1), and art. 178/1 does not apply to them (art. 197/13 § 2).","evidenceIds":["e11","e12","e13","e16","e17"]},{"text":"Chapter IIIter applications (solar and heat-pump installations only, from 20 August 2026) have periods of 30 or 90 days under art. 197/21 (record lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858); arts. 177/1, 178 § 2, second paragraph, and 191 do not apply while such an application is examined (art. 197/21, third paragraph), so the suspensions for amendments listed above do not run for them. For property that is wholly or partly on the safeguard list or protected, or for which a listing or protection procedure is under way (art. 123/2 § 1, 3°), chapter IIIter covers only the applications concerning exclusively solar installations of 100 kW or less; heat-pump and combined applications for such property keep the ordinary art. 178 periods.","evidenceIds":["e14","e22","e25","e27","e28"]},{"text":"Art. 197/22 (in force since 20 August 2026): for applications concerning exclusively solar installations of 100 kW or less (art. 197/19 § 1, 1°), in derogation from art. 178/1 the permit is deemed granted as applied for if the delegated official does not notify the decision within the art. 197/21 period, provided the capacity of the solar installation does not exceed the existing capacity of the connection to the distribution grid; if it does, art. 178/1 (deemed refusal) remains applicable. The rule is stated in record lk-975381cf-f9db-4694-bbc7-f704285ed112.","evidenceIds":["e23","e24"]},{"text":"Art. 194/1 § 1 (in force since 1 September 2019): the examination of the application and the periods of arts. 156, 178 and 178/2 are suspended ('opgeheven') from the notification of the acknowledgement of a complete file of a protection proposal or request concerning all or part of the property targeted by the application until the notification of the Government's decision whether to start the protection procedure under arts. 222, 223 and 227, or until that procedure becomes void by operation of law under art. 222 § 5; the authority handling the permit sends the applicant a copy of these notifications. A deemed refusal under art. 178/1 counts only once the suspended period has run.","evidenceIds":["e18","e19","e21"]},{"text":"Art. 194/1 § 2: the examination and the periods of arts. 156, 178 and 178/2 may be suspended at the applicant's request or on the competent authority's initiative where the examination must take account of a separate administrative act; the suspension starts on the date the authority accepts or decides it and ends on the date the separate act is definitively approved.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Default: without notification of the decision within the art. 178 periods, the permit is deemed refused (art. 178/1), except for the art. 197/22 deemed grant for solar-only applications within the existing grid-connection capacity and the chapter IIIbis applications to which art. 178/1 does not apply (see the exceptions); the periods are subject to the extensions and suspensions listed in the exceptions, including the delay of the fire service (art. 177 § 3), an amendment after an impact study (art. 175/12 § 1) and art. 194/1, so the deemed refusal counts only from the end of the extended or suspended period.","evidenceIds":["e8","e12","e23","e26","e29"]},{"text":"Version in force since 1 September 2019 (ORD 2017-11-30/19, art. 156), per the Justel note.","evidenceIds":["e15"]}],"quantities":[{"text":"75, 160 or 450 days; 30-day summer extension; 60-day extension for an additional study; extension by the days of delay of the fire service.","evidenceIds":["e3","e6","e7","e26"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, fresh official copy brussels-planning-code-cobat-2004-recopy-2026-12, SHA-256 bb50f23a…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Where the delegated official decides after an automatic referral from the college (art. 156/1), art. 178/2 applies instead (45 days; record lk-f05a9841-9a3f-4582-b02b-e2929113c545). The Government decree setting the start and end dates of the summer holidays (art. 12/1) is not archived; those dates stay unknown.","Periods are counted under art. 12/1 (from the day after the triggering act; an expiry date on a Saturday, Sunday or public holiday moves to the next working day). The applicant's appeal against a deemed refusal runs thirty days from the expiry of the period (art. 188/1; record lk-986928f9-feed-44e9-9c1b-71a9707d4d34).","Art. 194/1: the Dutch text says the periods are 'opgeheven' in § 1 and 'opgeschort' in § 2; § 1 is read as a suspension because it ends on the Government's decision. The equally authentic French text is not archived. The suspension of appeal periods before the Government (§ 1, second paragraph) is outside this record, and the article does not define which separate administrative acts qualify under § 2.","Split on 16 December 2026 from the compound record lk-12d6d195-b602-4d5e-a6df-fd68db546352; this record states the delegated official's decision periods under art. 178 with the art. 178/1 deemed refusal; the college's periods are in record lk-f05a9841-9a3f-4582-b02b-e2929113c545. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e15"],"note":"Entry into force of the current wording of art. 178 § 2 (ORD 2017-11-30/19, art. 156), per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-12d6d195-b602-4d5e-a6df-fd68db546352","evidenceIds":["e2"],"note":"Atomic successor: art. 178 §§ 1, 2 and 4 (delegated official) with the art. 178/1 deemed refusal."}]}
```

## lk-bbfa0f92-4dcf-410b-92bd-001784cbc984

- inputSha256: `79053cbb809c6c7937acd03e7f5e2deaf349de779fadc0a03ee24191086a2dda`
- dependencyDigests: `{"lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8": "53f654149126b005cf376cd1ae330582ba035c30b3cfaa341c53a24b95026694"}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-f00488dae282b22f62f09f76 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-c6dada2869b25d7df4ba84df (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-9cf84f0e196c86d1cb10fcee (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3e695e24fd2478a02ea3febe (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b30b4a2b7a457310c52c1338 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2d0658cf287a25b0f33b3d66 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-8ba0fad6d088164a6ff2e6ee (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2935b3554a9df53d7a722a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f5d0b3e9d4f25844c48c4934 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-eec2b77c66db91a1f9068101 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-1a6ac01a69d6f69ae2216960 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0ac2d0ea1e2ae21bcc8af8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bbfa0f92-4dcf-410b-92bd-001784cbc984","kind":"obligation","title":"Brussels Planning Code art. 175/7 (in force since 1 September 2019): for a project subject to an impact study (annex A projects, art. 175/2, and annex B projects for which the Government orders a study in exceptional circumstances, art. 175/21), the cost of the study is borne by the applicant, and the contract between the applicant and the consultant must respect the decisions taken by the steering committee under art. 175/5 or by the Government under art. 175/6","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c6dada2869b25d7df4ba84df","quote":"De kosten van de effectenstudie komen ten laste van de aanvrager."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c6dada2869b25d7df4ba84df","quote":"In de overeenkomst tussen de aanvrager en de opdrachthouder moeten de beslissingen die overeenkomstig artikel [1 175/5]1, of artikel [1 175/6]1, zijn genomen, worden nageleefd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-b30b4a2b7a457310c52c1338","quote":"Voor de projecten vermeld in bijlage A van dit Wetboek is een effectenstudie vereist."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c6dada2869b25d7df4ba84df","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 116, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2935b3554a9df53d7a722a2","quote":"§ 1. In uitzonderlijke omstandigheden kan de overlegcommissie in een bijzonder met redenen omkleed advies, de Regering aanbevelen een effectenstudie te laten verrichten.\n[1 Onder uitzonderlijke omstandigheden moet worden begrepen elk aanzienlijk negatief effect dat een project, opgenomen in bijlage B, kan hebben op een of meer van de factoren, opgenomen in artikel 175/1, § 2,"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2935b3554a9df53d7a722a2","quote":"§ 2. Wanneer de Regering van mening is dat een effectenstudie dient te worden verricht, brengt ze haar beslissing ter kennis van de aanvrager [1 en van de gemachtigde ambtenaar]1 binnen dertig dagen vanaf de ontvangst van het dossier.\n[1 In dit geval wordt de procedure voortgezet overeenkomstig artikelen 175/5 en volgende.]1"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1a6ac01a69d6f69ae2216960","quote":"§ 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1a6ac01a69d6f69ae2216960","quote":"- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;"}],"actor":{"text":"The permit applicant whose project is subject to an impact study, including the applicant of an annex B project for which the Government orders a study.","evidenceIds":["e1","e3","e5","e6"]},"action":{"text":"Bears the cost of the impact study, and must respect, in its contract with the consultant, the decisions of the steering committee (art. 175/5) or the Government (art. 175/6).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The project is subject to an impact study: a project listed in annex A of the Code (art. 175/2), or a project listed in annex B for which the Government, in exceptional circumstances and on a specially reasoned recommendation of the consultation committee, considers that a study must be made; the procedure then continues under arts. 175/5 and following (art. 175/21).","evidenceIds":["e3","e5","e6"]}],"exceptions":[{"text":"Art. 205 § 2: where the application for an urban planning certificate was already subject to an impact assessment, and the permit application, filed within the period of art. 204, matches the certificate or departs from it only on aspects outside annexes A and B, the permit application is exempt from the impact assessment formalities. If changes made after the certificate fall under annex A, the application is subject to an assessment under arts. 175/2 and following. See record lk-50472125-f40c-4fac-849b-855fe40a869f.","evidenceIds":["e7","e8"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, fresh official copy brussels-planning-code-cobat-2004-recopy-2026-12, SHA-256 bb50f23a…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The steering committee's decision (art. 175/5) and the study's minimum contents (art. 175/8) are separate records (same split).","Split on 16 December 2026 from the compound record lk-b0124cbe-1a39-4fda-b0ef-06b14d42c9cf; this record states the applicant's cost burden and contract duty under art. 175/7. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4"],"note":"Inserted by ORD 2017-11-30/19, art. 116, per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-b0124cbe-1a39-4fda-b0ef-06b14d42c9cf","evidenceIds":["e1"],"note":"Atomic successor: art. 175/7 (applicant bears the cost; contract respects the decisions)."},{"type":"DEPENDS_ON","target":"lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8","evidenceIds":["e2"],"note":"The contract must respect the steering committee's decisions taken under art. 175/5."}]}
```

## lk-bf16207c-ecb7-474a-a97b-111ca3df459a

- inputSha256: `f75a1958404b74d4f03e2fb30f8d67902f5fb729a7a9fd1516610d9efe7fc5e4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2adbd23d3881a754c05b052d (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (cited), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (context), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (cited), flemish-dabm-decree-1995/p-9fc061322dd01a0afa67f13e (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-bf16207c-ecb7-474a-a97b-111ca3df459a","kind":"threshold","title":"VLAREM II annex 1, rubric 50 (version from 3 November 2026; the archived version from 26 September 2027 has the same rubric 50 row): a store of de-icing salt (strooizout) of more than 20 tonnes, other than stores of rubric 48 (sea-port transit stores), is a class 2 installation; under DABM art. 5.2.1, § 6, the operation or change of a classified installation or activity of the first or second class needs an environmental permit, and that permit concerns the classified installation or activity of which the store is part","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0c16efa622a21cc35d4efaa5","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-6a099354249c1d25f63e3842","versionStart":"2017-02-23","quote":"In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-9fc061322dd01a0afa67f13e","versionStart":"2017-02-23","quote":"§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is."}],"actor":{"text":"The operator of a de-icing salt store, for example a road contractor or depot holding salt for winter maintenance.","evidenceIds":["e1"]},"action":{"text":"A store of more than 20 tonnes of de-icing salt is a class 2 installation (rubric 50). The operation or change of the classified installation or activity of which it is part needs an environmental permit (DABM art. 5.2.1, § 6, first subparagraph). That classified installation or activity is of the second class if it has at least one class 2 installation and no class 1 installation (§ 4); where it is of the first class, it also includes the second- and third-class installations operated together at the location (§ 3).","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Stores of rubric 48 (sea-port and harbour transit stores) are excluded from rubric 50.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 20 tonnes of de-icing salt: class 2.","evidenceIds":["e1"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are quoted from the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. The later version from 26 September 2027 is archived (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex version 1517813); in it the rubric 50 row reads word for word as the row quoted here ('opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton'), with class 2 and code A, so the archived texts show no change to rubric 50 on that date. Whether the archived versions are in force was not verified against the Belgian Official Gazette, and later amendments were not checked.","Only the description and the class are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted. The permit consequence follows from DABM art. 5.2.1, § 6 (archived DABM text, version from 23 February 2017), not from the annex row; art. 6 of the decree of 25 April 2014 on the environmental permit, to which § 6 refers, was not read for this record.","No lower class is listed for 20 tonnes or less; whether such stores fall under another rubric was not checked.","Sectoral conditions for de-icing salt stores (if any in part 5) were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-25: after blind Opus initial reviews claude-w25-rev-a (findings f1, f2) and claude-w25-rev-b (finding f1), package lp-e1cf630e6654f8a995556405, the permit consequence is now sourced from DABM art. 5.2.1, § 6, first subparagraph (e2), and §§ 3 and 4 (e3, e4) state that the permit concerns the classified installation or activity as a whole; the unsourced class statement was removed, and the note that the version from 26 September 2027 is not archived was wrong: that version keeps rubric 50 unchanged, so the title no longer ends the rule on 25 September 2027.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b16f69443a65b86f904b37fa (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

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

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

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

### flemish-energy-decree-2010 p-3342228a84fffcffffd85784 (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
§ 4. Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens:
1° de unieke identificatie en de contactgegevens van de premieaanvrager;
2° een kopie van de factuur en het betalingsbewijs of de betalingsbewijzen, waaruit blijkt dat aan de voorwaarden, vermeld in paragraaf 1, tweede en derde lid, is voldaan, en waaruit het merk, het type en de cataloguswaarde blijken;
3° een kopie van het inschrijvingsbewijs van het voertuig, waaruit blijkt dat het voertuig en de aanvrager voldoen aan de voorwaarden, vermeld in paragraaf 1;
4° het rekeningnummer waarop de premie wordt uitbetaald.
Een natuurlijke persoon kan per voertuigcategorie maar één keer de premie ontvangen.
De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-1a917db3e2b4207e53e6fafd (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar.
De eigenaar, de lessee en de betrokken leasemaatschappij van het voertuig melden aan het VEKA als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-1cfe83fcb3d24f4aba5100b2 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
De steun aan ondernemingen, die toegekend wordt met toepassing van artikel 7.8.1, wordt verleend binnen de grenzen en de voorwaarden, vermeld in de Algemene Groepsvrijstellingsverordening. Indien de individuele aanmeldingsdrempels, vermeld in artikel 4 van voormelde verordening, overschreden worden, zal de voorgenomen steun voorafgaandelijk worden aangemeld bij de Europese Commissie.
Het VEKA kan met toepassing van dit besluit investeringssteun toekennen aan ondernemingen om hen in staat te stellen verder te gaan dan Unienormen inzake milieubescherming of om, bij ontstentenis van Unienormen, het niveau van milieubescherming te verhogen zoals vermeld in artikel 36 van de groepsvrijstellingsverordening. De steunintensiteit per begunstigde bedraagt maximaal de steunpercentages, vermeld in artikel 36, lid 6 en 7, van de voormelde verordening. De totale steun per begunstigde per jaar bedraagt maximaal 200.000 euro.
De onderneming, die de steunaanvraag indient, mag op de datum van de toekenning van de steunaanvraag geen achterstallige schulden hebben bij de Rijksdienst voor Sociale Zekerheid, geen onderneming in moeilijkheden zijn als vermeld in art 2, 18, van de Algemene Groepsvrijstellingsverordening en geen procedure op basis van Europees of nationaal recht hebben lopen waarbij een toegekende steun wordt teruggevorderd als vermeld in art 1, lid 4, van de voormelde verordening.
Er kan geen steun worden toegekend met toepassing van dit besluit voor werkzaamheden die verband houden met de uitvoer naar derde landen of voor werkzaamheden die afhangen van het gebruik van binnenlandse goederen, vermeld in art 1, lid 2, van de voormelde verordening.
Er kan geen steun worden toegekend met toepassing van dit besluit voor activiteiten van ondernemingen in de sectoren, vermeld in art 1, lid 3, van de voormelde verordening.
De steun kan niet worden toegekend als ze zou leiden tot een schending van het Unierecht als vermeld in art 1, lid 5, van de voormelde verordening.
```

### flemish-energy-decree-2010 p-5e4b11f079c961864f058007 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
De subsidie wordt als volgt uitbetaald :
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
3° een derde schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.2.19, § 3, 4° is verstreken en na :
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van eer van de promotor dat de ingediende kosten niet gesubsidieerd werden of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-da4ce7163bef03e76fe7f2ab (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
§ 1. Het Vlaamse Gewest voert een premie voor zero-emissievoertuigen in. Het VEKA verleent die premie binnen de perken van de daarvoor op de algemene uitgavenbegroting van de Vlaamse Gemeenschap beschikbare middelen en tot het budget is opgebruikt aan:
1° natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig aan te schaffen, op voorwaarde dat het voertuig is ingeschreven op een adres in het Vlaamse Gewest;
2° natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig te leasen, op voorwaarde dat de natuurlijke persoon-lessee gedomicilieerd is in het Vlaamse Gewest of dat de vereniging zonder winstoogmerk of de aanbieder van voertuigdelen een zetel heeft in het Vlaamse Gewest.
Alleen zero-emissie voertuigen die behoren tot de categorieën M1 en N1, vermeld in het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en zero-emissievoertuigen van het type motorfiets en bromfiets klasse B (met uitzondering van de speed pedelecs), zoals vermeld in het Koninklijk besluit van 1/12/1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, komen in aanmerking voor deze premie. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan deze voertuigen moeten voldoen.
```

### flemish-energy-decree-2010 p-4262eecbafdc42486b36f221 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
§ 2. De hoogte van de premie bedraagt :
batterij-elektrische wagen of brandstofcelwagen* (M1 of N1) cataloguswaarde C premiejaar 2016 premiejaar 2017 premiejaar 2018 premiejaar 2019
C < 31.000 euro 5000 euro 4000 euro 4000 euro 4000 euro
31.000 euro =< C < 41.000 euro 4500 euro 3500 euro 3500 euro 3500 euro
41.000 euro =< C < 61.000 euro 3000 euro 2500 euro 2500 euro 2500 euro
C => 61.000 euro 2500 euro 2000 euro 2000 euro 2000 euro
brandstofcelwagen n.v.t n.v.t 4000 euro 4000 euro
motorfiets geen Geen 1500 euro 1500 euro
bromfiets klasse B geen Geen 750 euro 750 euro
De bedragen in bovenstaande tabel kunnen niet leiden tot een premie die hoger is dan 25% van de effectieve aankoopwaarde.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar bepaalt de datum van de aanmelding, vermeld in § 4, eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar van toepassing zijn.
In afwijking van het eerste en derde lid komen voor premiejaar 2019 enkel zero-emissievoertuigen in aanmerking voor zover het voertuig uiterlijk op 31 december 2019 werd besteld.
```

### flemish-energy-decree-2010 p-518de460682002824554ad79 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58)

```text
§ 3. De cataloguswaarde wordt voor de toepassing van de premieregeling voor een bepaald model van zero-emissievoertuig door het VEKA per kalenderjaar eenmaal vastgesteld en blijft tot de vaststelling ervan bij het volgende kalenderjaar van kracht.
Het VEKA stelt in het kader van de premieregeling op zijn website een lijst van die cataloguswaarden van categorie M1 en N1 ter beschikking, en past de samenstelling van de voertuigen op die lijst op basis van de best beschikbare gegevens op regelmatige wijze aan.
Indien voor een bepaald model van zero-emissievoertuig nog geen cataloguswaarde bekend is, dan geldt zolang in afwijking van paragraaf 2 voor de bepaling van de premiehoogte de aankoopprijs in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief btw, voor een periode van 36 maanden gerekend.
```

### flemish-energy-decree-2010 p-cecdc5700d4b124c4a10ce32 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
§ 3. Aan de hand van een addendum bij de samenwerkingsovereenkomst, vermeld in paragraaf 2, worden de streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken, vermeld in artikel 7.9.2/1, in een meerjarig perspectief overeengekomen. Het energiehuis:
1° - formuleert daarvoor zesjaarlijks een voorstel en bezorgt dat uiterlijk op 30 juni aan het VEKA, waarna overgegaan kan worden tot overleg en waarna uiterlijk op 1 oktober het VEKA een voorstel van addendum aan het energiehuis bezorgt ;
2° - evalueert de evolutie van de streefwaarden en mijlpalen via een jaarlijks functioneel verslag, en bezorgt dat uiterlijk op 31 maart van het daarop volgend jaar aan het VEKA.
Naast de actualisatie, vermeld in het eerste lid, punt 1°, komt het energiehuis een addendum met geactualiseerde streefwaarden en mijlpalen overeen met de minister, als de vergoedingen, vermeld in artikel 7.9.3/1, §2, eerste lid, 1° of 2°, worden verhoogd of verminderd. De geactualiseerde streefwaarden en mijlpalen worden voor de aanvang van de periode waar de gewijzigde vergoedingen betrekking op hebben, overeengekomen.
Als geen geactualiseerd addendum wordt overeengekomen vóór het tijdstip, vermeld in het tweede lid, past het VEKA gedurende maximaal drie maanden een proportionele aanpassing van het niveau van de streefwaarden en mijlpalen toe, op basis van de omvang van de wijzigingen en in verhouding tot de gerealiseerde resultaten en personeelsinzet van het voorgaande werkingsjaar.
```

### flemish-energy-decree-2010 p-90dfdb131f812d849c0c7bc2 (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
Voor standaarddossiers en expertisedossiers, worden geen groenestroomcertificaten toegekend voor de productie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens een kwartier.
Als de situatie, vermeld in het eerste lid, minstens één keer in een bepaalde kalendermaand voorkomt, dan informeert wat betreft expertisedossiers de beheerder van het net waarop de installatie is aangesloten het VEKA over de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier. Zij delen deze gegevens ten laatste de volgende kalendermaand mee aan het VEKA. Het VEKA kan nadere regels bepalen met betrekking tot de wijze waarop deze gegevens worden medegedeeld.
Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door de beheerder van het net in geval van standaarddossiers en door het VEKA in het geval van expertisedossiers, een conservatieve inschatting worden toegepast om de productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel.
De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens met een factor f die afhankelijk is van de technologie. Voor standaarddossiers is f gelijk aan 4, voor expertisedossiers op basis van windenergie is f gelijk aan 1 en voor expertisedossiers op basis van biogas, biomassa of waterkracht is f gelijk aan 0,5.
Als het VEKA vaststelt dat de netbeheerder of de transmissienetbeheerder, die conform artikel 6.1.9 voor een productie-installatie meetgegevens aan het VEKA bezorgt, niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.1.9, kan het VEKA een conservatieve inschatting toepassen om de productie tijdens de periodes van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast.
Het aantal groenestroomcertificaten voor de betreffende kalendermaand zal in de gevallen, vermeld in het eerste tot en met het vijfde lid, bij standaarddossiers en expertisedossiers vermenigvuldigd worden met een factor die berekend wordt als 1 verminderd met de verhouding tussen de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier en de totale elektriciteitsproductie van de installatie gedurende deze kalendermaand.
De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op groenestroomproductie-installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers. Voor groenestroomproductie-installaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers.
```

### flemish-energy-decree-2010 p-cddfc91c6c86e121c0db5633 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
Er worden geen warmtekrachtcertificaten toegekend voor de warmtekrachtbesparing gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens een kwartier.
Als de situatie, vermeld in het eerste lid, minstens één keer in een bepaalde kalendermaand voorkomt, dan informeert de beheerder van het net waarop de installatie is aangesloten het VEKA over de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier. De beheerder van het net deelt deze gegevens ten laatste de volgende kalendermaand mee aan het VEKA. Het VEKA kan nadere regels bepalen met betrekking tot de wijze waarop deze gegevens worden medegedeeld.
Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door het VEKA een conservatieve inschatting worden toegepast om de elektrische productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel.
De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-aheadprijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens te vermenigvuldigen met een factor f die afhankelijk is van de technologie. Voor warmte-krachtinstallaties is f gelijk aan 0,5.
Als het VEKA vaststelt dat de netbeheerder, de transmissienetbeheerder of de beheerder van het vervoersnet die conform artikel 6.2.9 voor een warmte-krachtinstallatie meetgegevens aan het VEKA bezorgt niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.2.9, kan het VEKA een conservatieve inschatting toepassen om de elektrische productie tijdens de periode van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast.
Het aantal warmtekrachtcertificaten voor de betreffende kalendermaand zal in dit geval vermenigvuldigd worden met een factor die berekend wordt als 1 verminderd met de verhouding tussen de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier en de totale elektriciteitsproductie van de installatie gedurende deze kalendermaand.
De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2. Voor warmte-krachtinstallaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2.
```

### flemish-energy-decree-2010 p-7f474f39f87c56e8e5237458 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
```

### flemish-energy-decree-2010 p-9e23a406631f1739405a0ee7 (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
97° specifiek energiegebruik : het energiegebruik per eenheid van product van een bepaalde kwaliteit;
97°/0 stadsverwarmings- en stadskoelingssystemen: installaties voor warmte- of koudeopwekking en het netwerk voor de opslag en distributie van warmte of koude, bestaande uit zowel primaire transmissienetwerken als secundaire pijpleidingnetwerken voor de levering van warmte of koude aan consumenten. Wanneer hier sprake is van “stadsverwarming”, moet dit worden begrepen als stadsverwarmings- en/of stadskoelingssystemen, al naar gelang de netwerken samen of apart warmte of koude leveren;
97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
97/3° standaardwaarde : een waarde die is afgeleid van een typische waarde middels toepassing van tevoren vastgestelde factoren en die, onder welomschreven voorwaarden, gebruikt mag worden in plaats van een feitelijke waarde;
98° stedenbouwkundige vergunning : de stedenbouwkundige vergunning, vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
98°/0 stekkerzonnepaneel: een mobiel decentraal elektriciteitsproductie-toestel voor zonne-energie dat zonder vaste verbinding wordt gekoppeld aan de elektrische binneninstallatie via een stopcontact;
98°/0/1 steunregeling voor hernieuwbare energie: een instrument, regeling of mechanisme, toegepast door een lidstaat of een groep lidstaten, die het gebruik van energie uit hernieuwbare bronnen bevordert door de kosten van deze energievorm te verlagen, de verkoopprijs te verhogen of het volume aangekochte energie te vergroten door een verplichting tot het gebruik van energie uit hernieuwbare bronnen of op een andere wijze; dit omvat, maar blijft niet beperkt tot, investeringssteun, belastingvrijstelling of -verlaging, terugbetaling van belasting, steunregelingen voor verplichting tot het gebruik van energie uit hernieuwbare bronnen, met inbegrip van regelingen betreffende groenestroomcertificaten, en rechtstreekse prijssteunregelingen, met inbegrip van feed-in-tarieven en degressieve of vaste premiebetalingen;
98/1° stronk: het gedeelte van een boom dat aan de wortel blijft vastzitten nadat de stam is geveld;
99° ...
99/1° tak: een uitspruitsel uit een stam of stengel of een secundaire stam of stengel die uit de hoofdstam of -stengel van een plant voortkomt;
99/1/1° taxidiensten: de taxidiensten vermeld in artikel 2, 4°, van het decreet van 20 april 2001 betreffende de organisatie van het personenvervoer over de weg;
99° /2 tariefperiode: een weerkerende periode in de tijd waarover meetgegevens gecumuleerd worden en waarop een overeenkomstig nettarief toegepast kan worden;
99° /2/1 telecontrole: een centraal besturingssysteem dat de netbeheerder de mogelijkheid geeft om beperkingen op te leggen overeenkomstig de regels van het toepasselijke technisch reglement;
99° /3 terugleveringscontract: contract dat de relatie regelt tussen de netgebruiker en de koper van de elektriciteit die de netgebruiker injecteert in het net;
99°/4 thermisch net: een warmte- of koudenet inclusief productie- en backup-infrastructuur en de bijhorende ondersteunende diensten;
100° thermisch rendement : nuttige warmte, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
100°/0 thuisbatterij: voor de toepassing van titel VIII, hoofdstuk V, een stationaire installatie voor elektrochemische opslag van elektriciteit met een nominale capaciteit van meer dan 2 kWh, die geschikt is voor installatie en gebruik in een huishoudelijke omgeving;
100°/0/1 toegang weigeren tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld: de situatie waarin, nadat door de netbeheerder een aangetekende ingebrekestelling verstuurd werd, geen toegang verleend werd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld binnen de door de netbeheerder vooropgestelde termijn;
100/1° typische waarde : een raming van de broeikasgasemissie en broeikasgasemissiereductie voor een bepaalde productieketen van vloeibare biomassa of biomassabrandstoffen, die representatief is voor het verbruik in de Unie;
```

### flemish-energy-decree-2010 p-96007c69d09fd61d224daf8b (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
```

### flemish-energy-decree-2010 p-7879e97f303e07a246d87543 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
d) concrete energiebesparende maatregelen;
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
```

### flemish-energy-decree-2010 p-2390aefe683dad093559bc8c (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
a) over rechtspersoonlijkheid beschikken;
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
```

### flemish-energy-decree-2010 p-80bb10e31258fc18e59b1147 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
De oververhittingsindicator per EPW-eenheid Ioverh,EPR_ bedraagt niet meer dan 6500 Kh. De oververhittingsindicator wordt berekend overeenkomstig de bepalingen, vermeld in hoofdstuk 8 van bijlage V.
```

### flemish-energy-decree-2010 p-35a41aeef010376e9193425a (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Voor EPW-eenheden in nieuw op te richten woongebouwen, bedraagt het S-peil, zoals berekend in overeenstemming met de bepalingen van bijlage XIII bij dit besluit, niet meer dan:
1° S31, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2018;
2° S28, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2022.
In afwijking van het eerste lid kan voor EPW-eenheden in nieuw op te richten woongebouwen waarvan het S-peil S29, S30 of S31 bedraagt, ook voldaan worden aan het S-peil als het E-peil niet meer bedraagt dan:
1° E25, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022 tot en met 31 december 2022;
2° E20, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
In beide gevallen, vermeld in het tweede lid, moeten de voorwaarden, vermeld in artikel 9.1.12/2, ook vervuld zijn. In het geval, vermeld in het tweede lid, 2°, moeten de voorwaarden, vermeld in artikel 9.1.12/4, tweede lid, ook vervuld zijn.
```

### flemish-energy-decree-2010 p-08a8560d341315166bbe3d52 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:
1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:
a) het E-peil is niet hoger dan E90;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:
a) het E-peil is niet hoger dan E70;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:
a) het E-peil is niet hoger dan E60;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2010 p-82fbaa70c051f493d2013bc0 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
3) nieuwe installaties met een maximaal AC-vermogen van de omvormer(s) groter dan 250 kW tot en met 750 kW;
is de maximaal toegelaten bandingfactor: 0,870;
b) voor installaties met betrekking tot windenergie op land, met een maximaal vermogen per turbine tot en met 4 MWe is de maximaal toegelaten bandingfactor: 0,857;
c) voor groenestroominstallaties, voor zover ze niet tot 1° en 2° of tot de vastgelegde representatieve projectcategorieën, vermeld in artikel 6.2/1.2, behoren en een minimaal vermogen hebben van meer dan 20 MWe is de maximaal toegelaten bandingfactor: 0,940.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672; excerpt; retrieve the complete passage with source.passages)

```text
[... 2628 characters before]
f een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het ve
[... 165 characters after]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-38eca9b867f1017137a04d5a (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672; excerpt; retrieve the complete passage with source.passages)

```text
In nieuw op te richten woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, moet minstens een van de volgende systemen toegepast worden :
1° een thermisch zonne-energiesysteem dat voldoet aan de volgende voorwaarden :
a) ...;
b) de apertuuroppervlakte van de collectoren bedraagt minstens 0,02 m2 per m2 bruikbare vloeroppervlakte van de wooneenheid en minstens 0,025 m2 per m2 bruikbare vloeroppervlakte van de wooneenheid wanneer de omgevingsvergunning voor stedenbouwkundige handelingen wordt aangevraagd vanaf 1 januari 2018;
c) het thermisch zonne-energiesysteem moet minstens aangesloten zijn op een tappunt voor warm tapwater;
2° een fotovoltaïsch zonne-energiesysteem dat voldoet aan de volgende voorwaarden :
a) ...;
b) het systeem produceert minstens 7 kWh/jaar energie, zoals berekend in de energieprestatieregelgeving, per m2 bruikbare vloeroppervlakte van de wooneenheid en minstens 10 kWh/jaar energie, zoals berekend in de energieprestatieregelgeving, per m2 bruikbare vloeroppervlakte van de wooneenheid als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016 en minstens 15 kWh/jaar energie, zoals berekend in de energieprestatieregelgeving, per m2 bruikbare vloeroppervlakte van de wooneenheid als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
3° een biomassaketel, biomassakachel of een gebouwgebonden kwalitatieve WKK op biomassa voor verwarming, die voldoet aan de volgende voorwaarden :
a) de biomassaketel, biomassakachel of een gebouwgebonden kwalitatieve WKK op biomassa voor verwarming is als enige of als hoofdverwarmingssysteem geïnstalleerd (minstens 85 % van de bruto-energiebehoefte voor ruimteverwarming van de wooneenheid wordt ermee afgedekt).
b) de biomassaketel of biomassakachel voldoet aan de bepalingen uit de Europese Verordening (EU) n°2015/1185 en 2015/1189. Bovendien voldoet de biomassakachel minstens aan de energie-efficiëntieklasse A+ zoals vermeld op het Europese energielabel van het toestel, vastgesteld conform de bepalingen van verordening (EU) 2015/1186. De biomassaketel voldoet minstens aan de energie-efficiëntieklasse A+, zoals vermeld op het Europese energielabel van het toestel, vastgesteld conform de bepalingen van verordening (EU) 2015/1187;
4° een warmtepomp die :
a) als enige of als hoofdverwarmingssysteem is geïnstalleerd (minstens 85 % van de bruto-energiebehoefte voor ruimteverwarming van de wooneenheid wordt ermee afgedekt);
b) ...;
5° aansluiting op een systeem van externe warmtelevering;
6° participatie in de productie van energie uit hernieuwbare energiebronnen in het Vlaamse Gewest voor minstens 75 eurocent per kWh/jaar energie van de EPW-eenheid uit hernieuwbare energiebronnen.
De participatie gebeurt in een organisatie die dergelijke projecten als doel heeft, en waarbij de projecten gelegen zijn in het Vlaamse Gewest. De projectinstallatie mag in geen enkele EPB-aangifte gebruikt worden om het E-peil te verlagen, moet een indienstnamedatum hebben van na 1 januari 2014 en moet worden gerealiseerd binnen drie jaar of binnen de drie jaar na het bekomen van de noodzakelijke vergunningen, indien vergunningen vereist zijn. Bij de aangifte wordt het bewijs van de participatie voorgelegd door middel van een overeenkomst tussen participant en projectuitvoerder. De participatie-overeenkomst bevat een verbod om de participatie gedurende de eerste 10 jaar van uitbating onder enige vorm te vervreemden, en kan slechts één maal ingediend worden om te voldoen aan dit besluit. De overeenkomst beschikt over een uniek nummer en wordt geregistreerd door de projectuitvoerder, die de lijst van participanten en participatienummers ter beschikking stelt van het VEKA. Het project produceert minstens 7 kWh/jaar energie per m2 bruikbare vloeroppervlakte, opgeteld voor de gebouwen van alle participanten die deze maatregel nemen om te voldoen aan dit besluit. Indien het project een indienstnamedatum heeft van na 1 maart 2017 produceert het project minstens 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte, opgeteld voor de gebouwen van alle participanten die deze maatregel nemen om te voldoen aan dit besluit. Als het project een indienstnamedatum heeft van na 1 januari 2023 produceert het project minstens 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte, opgeteld voor de gebouwen van alle participanten die die maatregel nemen om te voldoen aan dit besluit. Het VEKA kan nadere regels vastleggen voor de uitvoering en controle van deze maatregel.
In afwijking van het eerste lid, kan voor nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, ook voldaan worden indien ze minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de wooneenheid halen uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in het eerste lid, 1°, b, 2°, b, 3°, a en 4°, a. Het energieverbruik uit hernieuwbare energiebronnen wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen voor een systeem van externe warmtelevering kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%.
In afwijking van het eerste lid en tweede lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wor
[... 1956 more characters]
```

### flemish-energy-decree-2010 p-9177b466a33dfa6340995d62 (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
In afwijking van het eerste tot en met vierde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in het eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c). Systemen die in dergelijke gebouwen, geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b), 2°, b), 3°, a) en 4°, a). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° tot 5°, wordt in dat geval berekend conform de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen voor een systeem van externe warmtelevering, fRE,dh, en het aandeel restwarmte voor een systeem van externe warmtelevering, fWH,dh kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%.
In afwijking van het eerste tot en met vijfde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1°, 2° en 6°. Systemen die in dergelijke gebouwen geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b) en 2°, b). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° en 2°, wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd.
In afwijking van het vijfde en het zesde lid, voldoet een participant, vermeld in het eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid:
a) minimaal 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023;
b) minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025.
Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het eerste lid, 6° wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-6249bcd444488c2b0932cc8a (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Art. 33. In artikel 9.1.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0428e1a663daad82eb7d1c1c (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Art. 34. In artikel 9.1.12/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 oktober 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 9 oktober 2020, 10 december 2021 en 2 december 2022, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt opgeheven;
2° in het bestaande vierde lid, dat het derde lid wordt, worden de woorden "derde lid" telkens vervangen door de woorden "tweede lid".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b9a46dacf78450af1bf749a (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Art. 35. In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede ", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-2722d583-d8ca-4468-9c17-9aa9d3998672)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-energy-decree-2010 p-ff72407916100d19db0fa09e (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 5. De elektriciteitsdistributienetbeheerder is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de verwerkingen van persoonsgegevens.
De verwerkte gegevens over de aanvragen van de retroactieve investeringspremie worden bewaard tot maximaal drie jaar na de beslissing om de tegemoetkoming te weigeren of uit te betalen.
```

### flemish-energy-decree-2010 p-42232b728cac8a4be0f86d76 (cited by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 6. De premie, vermeld in paragraaf 1, wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid. De premie kan per EAN-nummer maar één keer worden toegekend.
Om de hoogte van de premie te bepalen, wordt rekening gehouden met:
1° de laatste dag van de leveringsperiode vervat in de laatste slot- of afrekeningsfactuur die de netgebruiker :
a) bij wie op 1 maart 2021 reeds een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten was geplaatst, voor 1 maart 2021 heeft ontvangen;
b) bij wie na 1 maart 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten werd geplaatst voorafgaand aan de plaatsing van die meter, heeft ontvangen;
2° het aantal kVA van de omvormer van de decentrale productie-installatie.
De hoogte van de premie bedraagt per kVA:
1° voor de netgebruikers bij wie op 1 maart 2021 reeds een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Maart 2020 April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021
Bedrag per kVA omvormer €0,10 €0 €1,71 €5,21 €8,76 €12,53 €15,71 €16,84 €15,70 €12,03 €7,42 €3,33
2° voor de netgebruikers bij wie in de periode na 1 maart 2021 tot 1 april 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Maart 2020 April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021
Bedrag per kVA omvormer €0,10 €0 €1,71 €5,21 €8,76 €12,53 €15,71 €16,84 €15,70 €12,03 €7,42 €3,33
3° voor de netgebruikers bij wie in de periode vanaf 1 april 2021 tot 1 mei 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021
Bedrag per kVA omvormer €0,11 €2,14 €5,64 €9,19 €12,96 €16,14 €17,27 €16,13 €12,46 €7,86 €3,77 €0,43
4° voor de netgebruikers bij wie in de periode vanaf 1 mei 2021 tot 1 juni 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021
Bedrag per kVA omvormer €0,08 €3,58 €7,13 €10,90 €14,08 €15,21 €14,07 €10,40 €5,79 €1,70 €0 €0
5° voor de netgebruikers bij wie in de periode vanaf 1 juni 2021 tot 1 juli 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
```

### flemish-energy-decree-2010 p-02183b57d97204c6c5b205ac (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021
Bedrag per kVA omvormer €0,03 €3,58 €7,35 €10,53 €11,66 €10,52 €6,85 €2,24 €0 €0 €0 €0
6° voor de netgebruikers bij wie in de periode vanaf 1 juli 2021 tot 1 augustus 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021
Bedrag per kVA omvormer €0 €3,75 €6,93 €8,06 €6,92 €3,25 €0 €0 €0 €0 €0 €0
7° voor de netgebruikers bij wie in de periode vanaf 1 augustus 2021 tot 1 september 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021
Bedrag per kVA omvormer €0 €3,11 €4,24 €3,10 €0 €0 €0 €0 €0 €0 €0 €0
8° voor de netgebruikers bij wie in de periode vanaf 1 september 2021 tot 1 oktober 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021
Bedrag per kVA omvormer €0 €1,01 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0
9° voor de netgebruikers bij wie in de periode vanaf 1 oktober 2021 tot 1 november 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0
10° voor de netgebruikers bij wie in de periode vanaf 1 november 2021 tot 1 december 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021 Okt. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0,01 €1,15
11° voor de netgebruikers bij wie in de periode vanaf 1 december 2021 tot 1 januari 2022 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021 Okt. 2021 Nov. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0,51 €3,73 €4,88 €3,72
```

### flemish-dabm-decree-1995 p-6a702f06902d2b58e7f37fa6 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
ART. 3.1.2. (vanaf 2026-11-03)
De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9°;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1°;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8°;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4°;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.
```

### flemish-dabm-decree-1995 p-499ac9397219a75b8466f424 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
ART. 3.2.1. (vanaf 2026-11-03)
```

### flemish-dabm-decree-1995 p-b9009d272fb4fd9b48083387 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
```

### flemish-dabm-decree-1995 p-673d574fc6a45ed59149b7e0 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
```

### flemish-dabm-decree-1995 p-8396367cbb4965c960513e53 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de
milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
```

### flemish-dabm-decree-1995 p-7f75a1dcf9d75403cb114c4e (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-dabm-decree-1995 p-41c7498fd8f9f15c46b534e6 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.
```

### flemish-dabm-amendment-decree-2026-07-10 p-ed5d33457c8a4da5b98b54c7 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 22. In artikel 2, eerste lid, 1°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de zinsnede "die zich voor milieubescherming inzetten," vervangen door de zinsnede "die zich inzetten voor de bescherming van de menselijke gezondheid of milieubescherming,".
HOOFDSTUK 4. - Slotbepaling
```

### flemish-dabm-amendment-decree-2026-07-10 p-4b8541450932728292c2c06f (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1617ea96699932cd15cd39db (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Parlementaire werkzaamheden
Zitting 2025-2026 Documenten: - Ontwerp van decreet : 876 - Nr. 1 - Amendementen : 876 - Nr. 2 - Verslag : 876 - Nr. 3 - Tekst aangenomen door de plenaire vergadering : 876 - Nr. 4 Handelingen - Bespreking en aanneming: Vergadering van 8 juli 2026.
```

### flemish-dabm-amendment-decree-2026-07-10 p-b03b1fd714e1b5e4a69bbc08 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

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
Dossiernummer : 2026071013
Naar boven
Naar boven
```

### flemish-dabm-amendment-decree-2026-07-10 p-2eb49c51635a1563937dfca9 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Titel
2026006084
10 JULI 2026. - Decreet tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie
Bron: Vlaamse Overheid
Publicatie: 13 augustus 2026
Nummer: 2026006084
bladzijde: 43798
Dossiernummer: 2026-07-10/13
Inwerkingtreding : 3 november 2026
Deze tekst heeft de volgende teksten gewijzigd:
1995035716 2014036510
1 uitvoeringbesluit
```

### flemish-dabm-amendment-decree-2026-07-10 p-2073aaaddb336c361efe1d0b (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### flemish-dabm-amendment-decree-2026-07-10 p-1e61df1bab9a97b678c2c249 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 4. Artikel 3.1.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 18 december 2002, 21 december 2007 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.1.2. De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9° ;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1° ;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8° ;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4° ;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-b56c7a9d9ec2c19527654f9a (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:
"Art. 3.2.1. § 1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
§ 2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
§ 3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
§ 4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
§ 5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-8d406cff1cdef8f3bbb9c89b (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 6. Artikel 3.2.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2011 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.2.2. De aanstelling van een milieucoördinator heeft onder meer als doel:
1° te waken over de naleving van de milieuwetgeving binnen de ingedeelde inrichting of activiteit en eventuele vastgestelde tekortkomingen te rapporteren aan de exploitant en voorstellen te doen om deze te verhelpen;
2° bij te dragen aan de ontwikkeling, uitvoering en evaluatie van het milieubeleid van de ingedeelde inrichting of activiteit;
3° advies te verlenen aan de exploitant over milieuaspecten en de impact ervan op de milieuprestaties van de ingedeelde inrichting of activiteit;
4° aan de exploitant te adviseren en te rapporteren over de milieueffecten van de ingedeelde inrichting of activiteit;
5° bij te dragen aan de interne en externe communicatie van het milieubeleid en het beheer van de milieuaspecten van de ingedeelde inrichting of activiteit;
6° medewerking te verlenen aan evaluaties door de overheid in het kader van milieu.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot de opdracht van de milieucoördinator om de doelen, vermeld in het eerste lid, te vervullen.".
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1239c96f970cc886ab040ce7 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177/3. [1 De behandeling van de aanvragen van verkavelingsvergunningen is onderworpen aan hierna vernoemde bijkomende formaliteiten :
1° de aanvraag is onderworpen aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7;
2° de gemeenteraad neemt kennis van het resultaat van het onderzoek en delibereert over de zaak van de wegen vooraleer de vergunnende overheid over de vergunningsaanvraag een beslissing neemt.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling IV. [1 - Beslissing van de gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 155, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-575aaf4277002fbabb4d47c7 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 178.§ 1. De beslissing van de gemachtigde ambtenaar tot verlening of weigering van de vergunning wordt gelijktijdig aan de aanvrager en aan de gemeente bij een ter post aangetekende brief ter kennis gebracht.
§ 2. [2 Onder voorbehoud van de in artikel 176/1 bedoelde procedures betreffende de gemengde projecten, geschiedt deze]2 kennisgeving [2 ...]2 binnen volgende termijnen te rekenen vanaf de datum [1 de verzending van]1 van het ontvangstbewijs [2 voorzien in artikel 176, derde lid, of bij ontstentenis vanaf het verstrijken van de termijn voor verzending die is voorzien in deze bepaling]2 :
1° vijfenzeventig dagen indien de aanvraag de speciale regelen van openbaarmaking bedoeld [2 in artikel 188/7]2 niet vereist;
2° [2 honderdzestig]2 dagen indien de aanvraag dergelijke regelen vereist [2 ;]2
[2 3° vierhonderdvijftig dagen indien de aanvraag moet worden onderworpen aan een effectenstudie. Een uitzondering op dit beginsel geldt wanneer :
a) de aanvrager onderworpen is aan de verplichting om de regelgeving op de overheidsopdrachten te respecteren om de opdrachthouder te kiezen; deze termijn wordt gerekend vanaf de datum waarop het begeleidingscomité of de Regering de keuze van de opdrachthouder goedkeurt of, indien de Regering geen uitspraak doet binnen de in artikel 175/6 gestelde termijn, vanaf de vervaldag van deze termijn;
b) het begeleidingscomité of de Regering vanwege uitzonderlijke omstandigheden een realisatieduur van de studie vaststelt van meer dan zes maanden, wordt de onder dit streepje bedoelde termijn verlengd met evenveel dagen of maanden als het begeleidingscomité of de Regering heeft toegestaan als bijkomende termijn voor de studie.]2
[2 De gemachtigde ambtenaar kan beslissen om deze termijn van dertig dagen te verlengen, mits kennisgeving van deze beslissing aan de aanvrager binnen de overeenkomstig het eerste lid berekende termijn :
1° wanneer deze termijn verstrijkt tijdens de zomervakantie;
2° wanneer volgens de bepalingen van het Wetboek de speciale regelen van openbaarmaking moeten worden uitgesteld vanwege de zomervakantie.]2
[2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
Wanneer de Koninklijke Commissie voor Monumenten en Landschappen [2 of Brussel Mobiliteit]2 heeft besloten om [2 de in artikel 177, § 3, tweede lid bedoelde bijkomende studie]2 te laten uitvoeren, worden de termijnen bedoeld [2 in § 2]2 verlengd met zestig dagen.
§ 5. De Regering [2 kan]2 de nadere regels voor de uitvoering van dit artikel [2 vaststellen]2. (374)
----------
(1)<ORD 2009-05-14/09, art. 86, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 156, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1dc573ce51b71ec29ed9e547 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 178/1. [1 Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen de in artikel 178 gestelde termijnen, wordt de vergunning geacht geweigerd te zijn.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 157, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-88193af7aefeb47a68f4c0d8 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 178/2. [1 § 1. In afwijking van de artikelen 178 en 178/1 en onder voorbehoud van de volgende paragrafen, betekent de gemachtigde ambtenaar, wanneer hij automatisch conform artikel 156/1 met het dossier belast wordt, gelijktijdig aan de aanvrager en aan het college van burgemeester en schepenen zijn beslissing over de toekenning of de weigering van de vergunning binnen vijfenveertig dagen te rekenen vanaf de datum van aanhangigmaking.
Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen deze termijn, wordt de vergunning geacht geweigerd te zijn.
§ 2. Indien de gemachtigde ambtenaar vaststelt dat het college van burgemeester en schepenen :
1° niettegenstaande dat verplicht is, de aanvraag niet ter advies voorgelegd heeft aan besturen en instanties, vraagt hij zelf deze adviezen en brengt hij het college en de aanvrager hiervan op de hoogte;
2° de aanvraag niet aan de vereiste speciale regelen van openbaarmaking onderworpen heeft, verzoekt hij het college deze maatregelen binnen de tien dagen na zijn vraag te nemen.
Indien de gemachtigde ambtenaar overgaat tot de ene en/of andere maatregel, bedoeld in het eerste lid, wordt de termijn van vijfenveertig dagen voorzien in § 1, met dertig dagen verlengd.
Aanvullend bij het tweede lid, indien de gemachtigde ambtenaar overgaat tot de maatregel, bedoeld in het eerste lid, 2°, en het onderzoek van de speciale regelen van openbaarmaking tijdens de schoolvakantie valt, wordt de termijn die in § 1 voorzien wordt, bovendien verlengd met :
- tien dagen voor de paas- of kerstvakantie;
- vijfenveertig dagen voor de zomervakantie.
§ 3. Aanvullend bij de algemene bepalingen die op alle procedures van toepassing zijn, zijn van toepassing in de procedure die in dit artikel bedoeld wordt :
1° artikel 177/1, onder voorbehoud van de verwijzingen die erin gemaakt worden naar artikel 178, die hier vervangen worden door verwijzingen naar dit artikel;
2° artikel 188.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 158, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-005e7a01954ee91d154b0028 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-cdbf8898f370633049a6a5f7 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177/1.[1 § 1. Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 176, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
§ 2. De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
§ 3. Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
§ 4 Binnen dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de gemachtigde ambtenaar na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan onderzoekshandelingen, gelet op de voorwaarden bedoeld in § 5, en stuurt hij de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt hij hem op dezelfde wijze mee dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen dertig dagen na de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving van het feit dat het dossier onvolledig is, geen enkel van de ontbrekende documenten of inlichtingen aflevert, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn.
§ 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126, § 11 uit de aanvraag willen schrappen, dan neemt de gemachtigde ambtenaar een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in § 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in.
§ 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de in § 5 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de gemachtigde ambtenaar zelf bepaalt.
In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 154, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling III [1 - Bijzondere bepalingen van de verkavelingsvergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b75e7fefba4b6b17fe10bf37 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177/2. [1 Indien de inhoud van de aanvraag om verkavelingsvergunning strijdig is met door 's mensen toedoen gevestigde erfdienstbaarheden of met bij overeenkomst vastgestelde verplichtingen met betrekking tot het grondgebruik, wordt het bestaan hiervan in de aanvraag vermeld.
In dit geval wordt de aanvraag onderworpen aan de speciale regelen van openbaarmaking bedoeld [1 in artikel 188/7]1. De eigenaars van de goederen waarop de vermelde erfdienstbaarheden of verplichtingen betrekking hebben, worden door de aanvrager per aangetekende brief op de hoogte gesteld van de indiening van de aanvraag. Deze kennisgeving geschiedt voor de indiening van het dossier. De afgiftebewijzen van de aangetekende brieven worden bij het dossier van de aanvraag gevoegd. De bezwaren worden, schriftelijk en binnen dertig dagen na de datum van de ter post aangetekende brieven, bij het college van burgemeester en schepenen, ingediend.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-97783544200de0c7451cd269 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 190/1. [1 § 1. Voor de toepassing van dit artikel moet worden verstaan onder:
1° "wettige activiteit": de uitbating van de inrichting die geluidsoverlast veroorzaakt conform de bestemming ervan in de zin van artikel 98, § 1, 5°, a);
2° "beoogde inrichting die geluidsoverlast veroorzaakt": de discotheken, muziekhallen, feestzalen en concertzalen, waar zich clubbing-activiteiten kunnen voordoen, zoals bedoeld in de rubrieken 135A en 135B van de bijlage bij het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, en de inrichtingen waar zich clubbing-activiteiten kunnen voordoen bedoeld in de rubriek 135C van dezelfde bijlage, met uitzondering van tijdelijke inrichtingen en evenementen buiten.
Met clubbing wordt de nachtelijke praktijk bedoeld, meestal tussen 22.00 uur en 8.00 uur, van het uitgaan naar een publiek toegankelijke inrichting om zich te amuseren, collectief naar muziek te luisteren, te dansen en te interageren met andere mensen. Om clubbing mogelijk te maken, zijn een dansvloer en een muzikale programmering met versterkt geluid onontbeerlijk;
3° "straal van twintig meter": de straal van twintig meter wordt berekend tussen de perimeters van de kadastrale planpercelen van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt;
De Regering is gemachtigd om de straal van twintig meter geval per geval op nauwkeurige en gemotiveerde wijze uit te breiden vanwege de bijzondere ligging van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt.
§ 2. Elke aanvraag voor een stedenbouwkundige vergunning voor handelingen en werken die ertoe strekken een beoogde inrichting die geluidsoverlast veroorzaakt te bouwen of grondig te renoveren, bevat afdoende maatregelen om de geluidsoverlast die het project zou kunnen veroorzaken voor naburige wettige activiteiten binnen een straal van twintig meter errond te voorkomen of te verminderen, met inachtneming van de toepasselijke normen inzake versterkt geluid en buurtlawaai.
De normen inzake versterkt geluid zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 26 januari 2017 tot vaststelling van de voorwaarden voor het verspreiden van versterkt geluid in voor publiek toegankelijke inrichtingen.
De normen inzake buurtlawaai zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen buurtlawaai en het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen de geluids- en trillingenhinder voortgebracht door de ingedeelde inrichtingen.
§ 3. Elke aanvraag voor een stedenbouwkundige vergunning voor een volledige of gedeeltelijke woon- en/of hotelbestemming die betrekking heeft op een project voor bouw, afbraak-wederopbouw of grondige renovatie voorziet in aangepaste en effectieve maatregelen om de geluidsoverlast van naburige wettige activiteiten van de beoogde inrichtingen die geluidsoverlast veroorzaken in een straal van twintig meter rond het project te voorkomen of te beperken, om de toekomstige bewoners ertegen te beschermen met inachtneming van de toepasselijke geluidsnormen voor buurtlawaai.
Onder "grondige renovatie" wordt verstaan een substantiële wijziging van een gebouw waarvan enkel de structuur of het geraamte behouden blijft.
§ 4. De Regering kan de handelingen en werken preciseren die binnen het toepassingsgebied van de paragrafen 2 en 3 vallen en/of de handelingen en werken bepalen die wegens hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de desbetreffende handelingen en werken, niet binnen het toepassingsgebied van de paragrafen 2 en 3 vallen.]1
----------
(1)<Ingevoegd bij ORD 2026-06-18/03, art. 3, 031; Inwerkingtreding : 06-07-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e30bc7d353ac0c5c8c47970d (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 191.[1 § 1. De vergunnende overheid kan voorwaarden opleggen die wijzigingen aan de vergunningsaanvraag impliceren.
De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen.
§ 2. De aanvrager stelt de vergunnende overheid in kennis van de gewijzigde aanvraag, binnen de zes maanden gerekend vanaf de verzending van het in § 1, tweede lid bedoelde verzoek. Bij ontstentenis, mag de vergunnende overheid een beslissing nemen over de aanvraag in haar ongewijzigde vorm.
§ 3. Binnen de dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de vergunnende overheid na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet onderworpen worden aan onderzoekshandelingen, volgens de voorwaarden bedoeld in § 4 en stuurt ze de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval, laat ze aan de aanvrager onder dezelfde voorwaarden weten dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de vergunnende overheid levert het ontvangstbewijs af binnen dertig dagen vanaf de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na kennisgeving van het onvolledige karakter van het dossier, geen enkel van de ontbrekende documenten of inlichtingen meedeelt, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien het ontvangstbewijs niet is verzonden of de onvolledigheid van het dossier niet is meegedeeld binnen de in het eerste lid bedoelde termijnen, wordt de in § 1, tweede lid bedoelde opschorting opgeheven en begint de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 opnieuw te lopen vanaf de dag volgend op het verstrijken van de in het eerste lid bedoelde termijn.
§ 4. Wanneer de wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126 § 11 uit de aanvraag willen schrappen, dan neemt de vergunnende overheid een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 1, tweede lid bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in § 3, en de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 begint opnieuw te lopen.
§ 5. Wanneer de wijzigingen die in het project werden aangebracht op initiatief van het college van burgemeester en schepenen of de gemachtigde ambtenaar niet voldoen aan de in § 4 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de vergunnende overheid bepaalt.
In dat geval, vervalt de in § 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 3.
§ 6. In afwijking van de voorgaande paragrafen, wanneer de Regering de aanvrager wenst te verzoeken om in de vergunningsaanvraag wijzigingen aan te brengen die niet voldoen aan de in § 4 bedoelde voorwaarden, weigert zij de vergunning en verzoekt ze de aanvrager om een nieuwe vergunningsaanvraag in te dienen bij de in eerste instantie bevoegde vergunnende overheid.]1
----------
(1)<ORD 2017-11-30/19, art. 168, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c1401d4044114cd1543b979d (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financiële waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financiële waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan één van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-41733b30e5c20a4b6b4e1de6 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/12.
<Opgeheven bij ORD 2017-11-30/19, art. 178, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-959439758e86bbbca794651b (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/13.[§ 1. In afwijking van artikel 178, § 2, eerste lid, wordt de beslissing van de gemachtigde ambtenaar tot het verlenen of weigeren van de vergunning betekend binnen de volgende termijnen, te rekenen vanaf de verzending van het ontvangstbewijs van volledig dossier :
1° 50 dagen indien de aanvraag geen openbaar onderzoek vereist en niet overeenkomt met een van de gevallen waarop de Regering de termijn van 60 dagen toepasbaar gemaakt heeft binnen dewelke de Dienst voor Brandweer en Dringende Medische Hulp zijn advies dient uit te brengen ;
2° 80 dagen indien de aanvraag geen openbaar onderzoek vereist, maar overeenkomt met een van de gevallen waarop de Regering de termijn van 60 dagen toepasbaar gemaakt heeft binnen dewelke de Dienst voor Brandweer en Dringende Medische Hulp zijn advies dient uit te brengen als dit advies vereist is ;
3° 95 dagen in de andere gevallen.
§ 2. Artikel 178/1 is niet van toepassing]1.
----------
(1)<ORD 2021-01-28/26, art. 10, 028; Inwerkingtreding : 13-05-2021>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3cc37f2952f12d6d2b3a73a2 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/14.
<Opgeheven bij ORD 2021-01-28/26, art. 11, 028; Inwerkingtreding : 13-05-2021>
Afdeling III. - [1 Beroep bij de Regering]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-7e72fceb7ccf284087bf1937 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197.
<Opgeheven bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK IIIbis. - [1 Speciale regelen voor de indiening en behandeling van [3 bepaalde aanvragen tot stedenbouwkundige vergunning en van de bijhorende beroepen]3]2]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
(2)<ORD 2017-11-30/19, art. 174, 025; Inwerkingtreding : 01-09-2019>
(3)<ORD 2021-01-28/26, art. 2, 028; Inwerkingtreding : 13-05-2021>
Afdeling I. - [1 Strekking van hoofdstuk IIIbis]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-392d59bfce48ec35df9dbe03 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/1.[1 De bepalingen van hoofdstuk IIIbis zijn van toepassing :
1° op aanvragen voor stedenbouwkundige vergunningen ingediend tussen de datum van inwerkingtreding van de ordonnantie van 28 januari 2021 tot wijziging van hoofdstuk IIIbis van Titel IV van het Brussels Wetboek van Ruimtelijke Ordening en 30 juni 2025 betreffende handelingen en werken bedoeld om de opvangcapaciteit van een schoolvoorziening, d.w.z. een inrichting van het kleuter-, basis- en/of middelbaar onderwijs, met inbegrip van het bijzonder onderwijs, te creëren of te vergroten ;
2° op aanvragen voor stedenbouwkundige vergunningen ingediend tussen de datum van inwerkingtreding van de ordonnantie van 28 januari 2021 tot wijziging van hoofdstuk IIIbis van Titel IV van het Brussels Wetboek van Ruimtelijke Ordening en 30 juni 2025 betreffende handelingen en werken bedoeld om een vloeroppervlakte sociale woningen te creëren die overeenkomt met minstens 25 % van de totale vloer oppervlakte van de aanvraag. De sociale woning wordt gedefinieerd in artikel 2, § 1, 20°, van de Brusselse Huisvestingscod.]1
[1 De bepalingen van hoofdstuk III van deze titel zijn van toepassing op deze vergunningsaanvragen voor wat niet uitdrukkelijk door dit hoofdstuk geregeld wordt]1
----------
(1)<ORD 2021-01-28/26, art. 2, 028; Inwerkingtreding : 13-05-2021>
Afdeling Ibis. [1 Het advies van de Bouwmeester ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 4, 028; Inwerkingtreding : 13-05-2021>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b922d172c2962a9d4457bac2 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/1bis [1 In de gevallen bedoeld in artikel 11/1, wordt de termijn bedoeld in paragraaf 3 van deze bepaling, tot dertig dagen herleid ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 4, 028; Inwerkingtreding : 13-05-2021>
Afdeling II. - [1 Indiening en behandeling van de vergunningsaanvraag]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5c92ce64cef171a2218f6d86 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9749a58b754ce73a6f3aaa39 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-87e2dd8f98c214a041c34b22 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-00c87efe94cce066d7d86daf (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 194.§ 1. [2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering weigeren de vergunning wanneer de aanvraag niet conform de voorwaarden is van een besluit van de Regering tot weigering van het instellen van de beschermingsprocedure of van een besluit van de Regering tot weigering van de bescherming van een goed dat het voorwerp uitmaakt van de aanvraag.]2
[2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering]2 kunnen de vergunning weigeren met name :
1° wanneer de Regering beslist heeft het gewestelijk bestemmingsplan [2 of het richtplan van aanleg]2 te wijzigen door, indien nodig, af te wijken van de bepalingen die men beslist heeft te wijzigen en er, voor het grondgebied waarop het goed gelegen is, geen geldend bijzonder bestemmingsplan of niet-vervallen verkavelingsvergunning bestaat;
2° wanneer zij van mening zijn dat de in de vergunningsaanvraag voorziene werken van die aard zijn dat ze de goede plaatselijke ordening in het gedrang brengen, van zodra [2 de gemeenteraad]2 beslist heeft het bijzonder bestemmingsplan te wijzigen of een bijzonder bestemmingsplan op te maken met als gevolg dat de op de vergunningsaanvraag toepasselijke verkavelingsvergunning gewijzigd of vernietigd wordt.
§ 2. De op de voorgaande motieven gebaseerde weigering van vergunning vervalt :
1° [2 ...]2
2° [2 ...]2
3° in het geval bedoeld in 1° van het tweede lid van de eerste paragraaf, wanneer het nieuw plan niet in werking is getreden binnen de twee jaar vanaf de inwerkingtreding van het besluit van de Regering houdende beslissing tot wijziging ervan;
4° [2 in het geval bedoeld in het 2° van het tweede lid van de eerste paragraaf, wanneer het plan niet in werking is getreden binnen drie jaar na de beslissing van de gemeenteraad tot opmaak of wijziging van een bijzonder bestemmingsplan.]2
In dat geval is het oorspronkelijk verzoek, op aanvraag van de verzoeker, het voorwerp van een nieuwe beslissing die, in het geval van een weigering, niet meer op voormeld motief gegrond kan worden. (406)
----------
(1)<ORD 2009-05-14/09, art. 95, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 169, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6db9c6b5ae3836e0926f7c10 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 194/1.[1 § 1. Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten. Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222, § 5.
Wanneer bij de Regering, met toepassing van afdeling III van dit hoofdstuk, reeds beroep is aangetekend op het moment waarop de ontvangst bevestigd is van het volledig dossier van een voorstel of aanvraag tot bescherming, dan worden het onderzoek van de aanvraag en de in de vernoemde afdeling III gestelde termijnen geschorst vanaf de kennisgeving van dit ontvangstbewijs tot de kennisgeving van de beslissing van de Regering om wel of niet de beschermingsprocedure te starten of tot het moment waarop de procedure van rechtswege nietig is met toepassing van artikel 222, § 5. Hetzelfde geldt wanneer de ontvangst van het volledige dossier wordt bevestigd tijdens de termijn geopend om het beroep bij de Regering aan te tekenen.
§ 2. Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.
De opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd.]1
----------
(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f10391c172b243652dedd857 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 194/2.[1 Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, vóór de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan.
Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht.
De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6338035900330658213df422 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 198. Het stedebouwkundig attest is een document dat mag aangevraagd worden vóór de stedenbouwkundige vergunning of vóór de verkavelingsvergunning en dat niet tot vrijstelling van het verkrijgen van deze vergunningen leidt. (414)
Afdeling II. - Afgifteprocedure.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d0eba18ae3ff0f073948c471 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1° moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2° is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3° [1 elk van de in artikel 177, § 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4° de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5° de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van één effectenverslag of van één voorbereidende nota op de effectenstudie, [1 ...]1 en één effectenstudie]1;
6° de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7° [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8° [1 ...]1
[1 9° wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10° de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2°, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-29201f2b12cd9975d529ee4f (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177.[1 § 1. Op hetzelfde moment dat het bewijs van ontvangst van het volledige dossier wordt verzonden, stuurt de gemachtigde ambtenaar een adviesaanvraag naar de besturen en de instellingen waarvan het advies vereist is met toepassing van het Wetboek of de toepassingsbesluiten ervan en hij voegt er een kopie van het aanvraagdossier bij.
§ 2. Onder voorbehoud van § 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :
1° de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;
2° de Koninklijke Commissie voor Monumenten en Landschappen, indien de aanvraag betrekking heeft op handelingen en werken betreffende de beschermde delen van een goed dat op de bewaarlijst ingeschreven is of beschermd is, of waarvoor de inschrijvings- of beschermingsprocedure geopend is; dit advies is in zoverre eensluidend voor de gemachtigd ambtenaar;
3° Brussel Mobiliteit, indien de aanvraag handelingen en werken aan wegen en openbare ruimten betreft zoals bedoeld in artikel 189/1. Het advies gaat over de overeenstemming van de aanvraag met het gewestelijke en het gemeentelijke mobiliteitsplan;
4° het Brussels Instituut voor Milieubeheer, indien de aanvraag :
a) betrekking heeft op een onroerend goed dat gelegen is in een gebied waar inrichtingen gevestigd kunnen worden die een hoog risico vormen voor personen, goederen of het leefmilieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of nabij een dergelijke inrichting, of betrekking heeft op een dergelijke inrichting;
b) werd onderworpen aan een passende beoordeling van de effecten ervan in overeenstemming met de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
5° het college van burgemeester en schepenen. In afwijking van § 1, als de aanvraag is onderworpen aan een openbaar onderzoek, brengt het college van burgemeester en schepenen op eigen initiatief zijn advies uit na de afsluiting van dit onderzoek.
Indien de aanvraag aan een effectenstudie onderworpen werd en het project werd gewijzigd om rekening te houden met de aanbevelingen van deze studie, dan vraagt de gemachtigde ambtenaar een nieuw advies aan de besturen en de instellingen die voor de oorspronkelijke aanvraag werden geraadpleegd.
§ 3. Indien, onder voorbehoud van de veronderstellingen bedoeld in het tweede lid, het geraadpleegde bestuur of instelling niet binnen de dertig dagen na ontvangst van de adviesaanvraag zijn advies naar de gemachtigde ambtenaar heeft verzonden of, in de hypothese bedoeld in § 2, 5°, indien het college van burgemeester en schepenen niet binnen vijfenveertig dagen na afsluiting van het openbaar onderzoek zijn advies naar de gemachtigde ambtenaar heeft verzonden, dan wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht, in aanmerking moet worden genomen.
In afwijking van het eerste lid :
a) kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;
b) kunnen de Koninklijke Commissie voor Monumenten en Landschappen en Brussel Mobiliteit, elk voor wat hen betreft, binnen de in het eerste lid bedoelde termijn beslissen om een aanvullende studie te laten uitvoeren. In dat geval wordt hun een bijkomende termijn van zestig dagen gegeven om hun advies op te sturen. Indien deze termijn niet wordt gerespecteerd, wordt de procedure voortgezet zonder dat een laattijdig uitgebracht advies nog in aanmerking moet worden genomen.
§ 4. De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies.
§ 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.]1
----------
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b9d64b0f4581d5906ce4d5b8 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1° of 2°, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-64f96c328452505fd58f69a2 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/19. [1 § 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;
4° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°.
§ 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in § 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
§ 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovoltaïsche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0e606b3cfe7f234ee518b7 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 123/1. [1 Behalve in de veronderstellingen waar het Wetboek deze bevoegdheid overdraagt aan een andere overheid, levert het college van burgemeester en schepenen de stedenbouwkundige vergunning af.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. [1 - De gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ed8679f4b90e192ed02150e1 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 123/2.[1 § 1. In de volgende gevallen levert de gemachtigde ambtenaar de stedenbouwkundige vergunning af :
1° wanneer zij volledig of gedeeltelijk wordt aangevraagd door een door de Regering aangewezen publiekrechtelijk rechtspersoon, op voorwaarde dat de handelingen en werken in rechtstreeks verband staan met de uitoefening van zijn opdrachten;
2° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op handelingen en werken van openbaar nut, bepaald door de Regering;
3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming. In deze veronderstelling wordt de vergunningsaanvraag onderzocht en is ze het voorwerp van een beslissing genomen door de gemachtigde ambtenaar voor het erfgoed, beoogd in artikel 5, lid 1;
4° wanneer zij in totaliteit of voor een gedeelte een in de inventaris opgenomen niet-uitgebate bedrijfsruimte betreft;
5° wanneer zij betrekking heeft op handelingen en werken die onderworpen zijn aan de effectenbeoordeling volgens dit Wetboek, of die deel uitmaken van een gemengd project overeenkomstig artikel 176/1[2 ;]2
[2 6° wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2
§ 2. De gemachtigde ambtenaar levert de verkavelingsvergunning af.
§ 3. Indien het college van burgemeester en schepenen, dat bevoegd is krachtens artikel 123/1, geen uitspraak doet binnen de aan dat college toegekende termijn, geeft de gemachtigde ambtenaar de vergunning af in uitvoering van artikel 156/1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 2, 032; Inwerkingtreding : 20-08-2026>
Afdeling III. [1 - De Regering.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e1c912297a0209db010d0f21 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 123/3. [1 De Regering is bevoegd om de stedenbouwkundige en de verkavelingsvergunningen af te leveren in beroep.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK III. - Indiening en behandeling van de vergunningsaanvragen en beroepen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-0cae5599ca4090f82e80d280 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/11. (oud artikel 138) [1 De aanvrager wordt geacht zijn aanvraag te behouden tenzij hij, binnen vijftien dagen na de bekendmaking van de beslissing van het begeleidingscomité, of bij ontstentenis de Regering om de studie te sluiten, het [1 bestuur balast met stedenbouw]1 op de hoogte brengt van zijn beslissing :
1° hetzij om zijn aanvraag in te trekken;
2° hetzij om ze te wijzigen zodat het project verenigbaar is met de besluiten van de effectenstudie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 120, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-197bb3f6cd0b9fa0383cb3a4 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/12. (oud artikel 139) [1 § 1. In het geval bedoeld in artikel [1 175/11, 2°]1, maakt de aanvrager, in het gevraagde aantal exemplaren, de wijzigingen in de aanvraag van attest of vergunning binnen de zes maanden na de in artikel [1 175/10]1 bedoelde kennisgeving van de sluiting van de effectenstudie over aan het [1 bestuur belast met stedenbouw]1.
Indien de aanvrager de wijzigingen in zijn aanvraag om [1 ...]1 vergunning niet binnen de in het eerste lid bepaalde termijn [1 vervalt de vergunningsaanvraag]1.
[1 De termijn voor de aflevering van de vergunning wordt opgeschort vanaf de datum waarop de aanvrager zijn voornemen om zijn aanvraag te wijzigen ter kennis brengt tot de datum van indiening van de wijzigingen.]1
§ 2. Binnen de vijf dagen hetzij na het verstrijken van de in artikel [1 175/11]1 bedoelde termijn van vijftien dagen, hetzij na de ontvangst van de wijzigingen die overeenkomstig artikel [1 § 1, eerste lid van van dit artikel]1 door de aanvrager zijn overgemaakt, verzoekt het [1 bestuur belast met stedenbouw]1 het college van burgemeester en schepenen van iedere gemeente waarvoor het project gevolgen inhoudt, de bijzondere regelen van openbaarmaking te treffen en, in het geval bedoeld in artikel [1 175/11]1, zendt het de door de aanvrager voorgestelde wijzigingen over. Het Bestuur bezorgt tevens aan het begeleidingscomité en aan de leden van het overlegcomité de exemplaren van de wijzigingen die hen toekomen.]1
[1 § 3. Wanneer de aanvrager aanvullende elementen bij de effectenstudie laat realiseren die betrekking hebben op het geheel of een deel van de in artikel 175/11, 2° bedoelde wijzigingen, worden deze aanvullende elementen gerealiseerd door de opdrachthouder die de effectenstudie heeft uitgevoerd en maken ze wezenlijk deel uit van de overgemaakte wijzigingen. Deze aanvullende elementen moeten niet worden voorgelegd aan het begeleidingscomité.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 121, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-95eaf73d4cfb1e1a98ce9dcb (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/13. (oud artikel 140) [1 Het aan het openbaar onderzoek onderworpen dossier moet bestaan uit :
1° [1 de aanvankelijke vergunningsaanvraag]1;
2° [1 het typebestek van de effectenstudie, vastgesteld door de Regering]1;
[1 2° /1 de in artikel 175/5, § 1 bedoelde beslissing van het begeleidingscomité of, in voorkomend geval, de in artikel 175/6 bedoelde beslissing van de Regering;]1
3° de effectenstudie;
4° de beslissing tot afsluiting van de effectenstudie;
5° in voorkomend geval, de beslissing van de aanvrager om de aanvraag om [1 ...]1 vergunning te bevestigen of te wijzigen of de vaststelling dat de in artikel [1 175/11]1 bedoelde termijn van vijftien dagen overschreden is;
6° [1 de in artikel [1 175/12]1 aangehaalde eventuele wijzigingen aan de aanvraag om [1 ...]1 vergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 122, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c3631077d49c41d3b74941e1 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/10. (oud artikel 137) [1 Wanneer het begeleidingscomité van oordeel is dat de effectenstudie volledig is, moet het binnen dertig dagen na ontvangst van bedoelde studie :
1° de effectenstudie sluiten :
2° [1 de lijst vastleggen van de gemeenten van het Gewest betrokken bij de gevolgen van het project]1 en waarin het openbaar onderzoek moet plaatshebben;
3° zijn beslissing aan de aanvrager ter kennis brengen met opgave van het aantal exemplaren van het in artikel [1 175/13]1, bedoelde dossier die aan het [1 bestuur belast met stedenbouw]1 geleverd moeten worden met het oog op het openbaar onderzoek.
Indien het begeleidingscomité beslist dat de effectenstudie niet in overeenstemming is met het bestek, deelt het binnen dezelfde termijn aan de aanvrager mede welke aanvullende elementen bestudeerd moeten worden of welke wijzigingen in de studie moeten worden aangebracht en verantwoordt het zijn beslissing. In dit geval deelt het aan de aanvrager [1 de termijn mee binnen dewelke deze overgemaakt moeten worden]1.
Indien het begeleidingscomité de termijn bedoeld in het eerste en in het tweede lid niet in acht neemt, kan de aanvrager zijn dossier bij de Regering aanhangig maken. Hij kan dit eveneens wanneer de beslissing van het begeleidingscomité de effectenstudie onvolledig verklaart. De Regering treedt in de plaats van het begeleidingscomité. De Regering deelt haar beslissing mede binnen dertig dagen na de aanhangigmaking.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 119, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f00488dae282b22f62f09f76 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/6. (oud artikel133) [1 [1 Indien het begeleidingscomité zijn beslissing niet heeft medegedeeld binnen de termijn bedoeld in artikel 175/5, en evenmin de maximale onderzoeksduur heeft verlengd wegens uitzonderlijke omstandigheden overeenkomstig artikel 175/5, § 1, tweede lid, 3°, kan de aanvrager het dossier aanhangig maken bij de Regering.]1
Binnen zestig dagen te rekenen vanaf de aanhangigmaking spreekt de Regering zich uit [1 ...]1 en brengt zij haar beslissing ter kennis van de aanvrager.
Wanneer de Regering de keuze van de opdrachthouder niet goedkeurt, verzoekt zij de aanvrager haar nieuwe voorstellen te laten geworden. De Regering beslist over de keuze van opdrachthouder en maakt haar beslissing kenbaar aan de aanvrager binnen vijftien dagen na de ontvangst van de nieuwe voorstellen.
Wanneer de Regering haar beslissing niet kenbaar maakt binnen de termijnen, kan de aanvrager, per aangetekend schrijven, een rappelbrief richten aan de Regering. [1 Wanneer er opnieuw dertig dagen verstreken zijn na het indienen bij de post van de aangetekend te verzenden rappelbrief en]1, dan [1 wordt de door de aanvrager voorgestelde opdrachthouder van de studie geacht benoemd te zijn en komt het aan hem toe de kenmerken van de studie te bepalen, zoals bedoeld in artikel 175/5, § 1, tweede lid, 1° en 2°]1 De termijn binnen dewelke de effectenstudie moet uitgevoerd worden, bedraagt maximum zes maanden.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 115, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c6dada2869b25d7df4ba84df (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/7. (oud artikel 134) [1 In de overeenkomst tussen de aanvrager en de opdrachthouder moeten de beslissingen die overeenkomstig artikel [1 175/5]1, of artikel [1 175/6]1, zijn genomen, worden nageleefd.
De kosten van de effectenstudie komen ten laste van de aanvrager.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 116, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9cf84f0e196c86d1cb10fcee (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/8. [1 De effectenstudie moet minstens de volgende elementen bevatten :
1° een beschrijving van het project en van zijn doelstellingen, met informatie over de site, de conceptie, de afmetingen en andere relevante kenmerken van het project en van het bouwterrein, met inbegrip van het tijdschema voor de uitvoering;
2° een beschrijving van de vermoedelijke aanzienlijke milieueffecten van het project en van het bouwterrein, met inbegrip van de beschrijving van de elementen en van het geografische gebied die effecten kunnen ondervinden;
3° een beschrijving van de kenmerken van het project en/of de geplande maatregelen om de vermoedelijke aanzienlijke negatieve milieueffecten van het project en van het bouwterrein te vermijden, te voorkomen of te beperken en indien mogelijk te compenseren, met inbegrip van de beoordeling van de doeltreffendheid van deze maatregelen, meer bepaald tegenover de bestaande normen;
4° een beschrijving van de redelijke alternatieve oplossingen die de aanvrager heeft onderzocht met het oog op het project en zijn specifieke kenmerken, en een indicatie van de voornaamste redenen voor zijn keuze, gelet op de milieueffecten van het project en van het bouwterrein, met inbegrip, in voorkomend geval, van de verzaking aan het project;
5° wanneer deze vereist is, de gepaste effectenbeoordeling, opgelegd door de gewestelijke wetgeving aangaande het natuurbehoud;
6° alle aanvullende informatie, verduidelijkt in bijlage F van het Wetboek, afhankelijk van de specifieke kenmerken van het project of projecttype en van de milieuelementen die effecten zouden kunnen ondervinden. De bevoegde overheden kunnen deze aanvullende informatie eisen tijdens de behandeling van de vergunningsaanvraag indien zij van oordeel zijn dat deze informatie rechtstreeks nuttig is voor de beoordeling van de aanzienlijke milieueffecten van het projet;
7° de opgave van de voltooide prestaties, de vermelding van de gebruikte analysemethodes en de beschrijving van de ondervonden moeilijkheden met inbegrip van de gegevens gevraagd door de opdrachthouder van de studie en die de aanvrager, zonder rechtvaardiging, niet heeft meegedeeld;
8° een niet-technische samenvatting van de bovenvermelde elementen;
De Regering kan de elementen bedoeld in het eerste lid nader bepalen en aanvullen. Zij kan ook de modaliteiten voor de presentatie van de effectenstudie bepalen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 117, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3e695e24fd2478a02ea3febe (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
2° mogen de ontwerpers van voorafgaande milieueffectenrapporten zich niet verzetten tegen het hergebruik, in het raam van later volgende voorafgaande milieueffectenrapporten, van de informatie in de voorafgaande milieueffectenrapporten waarvan zij de ontwerpers zijn en die aan een vergunningsaanvraag werden toegevoegd.
De Regering kan de modaliteiten voor de aanwending van deze paragraaf uitvaardigen.
§ 6. De voorafgaande effectenbeoordeling in het kader van een vergunningsaanvraag is beperkt tot de specifieke aspecten van de aanvraag die niet al in aanmerking werden genomen wanneer de hierna volgende omstandigheden zich voordeden :
1° het beschouwde project situeert zich binnen de perimeter van een planologisch instrument of een stedenbouwkundige verordening die was onderworpen aan een milieueffectenrapport of binnen de perimeter van een verkavelingsvergunning die was onderworpen aan de voorafgaande effectenbeoordeling;
2° het beschouwde project is conform dit planologisch instrument, deze verordening of deze verkavelingsvergunning;
3° dit planologisch instrument of deze verordening is in werking getreden, of deze verkavelingsvergunning werd afgeleverd, minder dan vijf jaar vóór de indiening van de vergunningsaanvraag voor het beschouwde project.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 109, 025; Inwerkingtreding : 01-09-2019>
Onderonderafdeling 1.2. [1 - Aanvragen onderworpen aan een effectenstudie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b30b4a2b7a457310c52c1338 (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/2. (oud artikel 128) [1 § 1. Voor de projecten vermeld in bijlage A van dit Wetboek is een effectenstudie vereist.
[1 De lijst van de projecten hernomen in bijlage A wordt vastgelegd rekening houdend met hun aard, hun afmetingen of hun ligging, evenals met de selectiecriteria opgesomd in bijlage E.]1
§ 2. [1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 110, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2d0658cf287a25b0f33b3d66 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/3. (oud artikel 129) [1 § 1. [1 Bij de vergunningsaanvraag voor een in bijlage A van dit Wetboek vermeld project, wordt een voorbereidende nota voor de effectenstudie gevoegd, die ten minste uit de volgende elementen bestaat :
1° een beschrijving van het project en van zijn doelstellingen, met informatie over de site, de conceptie, de afmetingen en andere relevante kenmerken van het project en van het bouwterrein, met inbegrip van het tijdschema voor de uitvoering;
2° de beschrijving van de bestaande toestand, dat wil zeggen de elementen en het geografische gebied waarvoor het project gevolgen kan hebben;
3° een eerste inventaris van de vermoedelijke aanzienlijke milieueffecten van het project en van het bouwterrein;
4° een beschrijving van de kenmerken van het project en/of de geplande maatregelen om de vermoedelijke aanzienlijke negatieve milieueffecten van het project en van het bouwterrein te vermijden, te voorkomen of te beperken en indien mogelijk te compenseren;
5° een beschrijving van de redelijke alternatieven die de aanvrager heeft onderzocht met het oog op het project en zijn specifieke kenmerken, en een indicatie van de voornaamste redenen voor zijn keuze, gelet op de milieueffecten van het project en het bouwterrein;
6° het EPB-voorstel dat eventueel wordt geëist krachtens de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
7° alle aanvullende informatie, verduidelijkt in bijlage F van het Wetboek, afhankelijk van de specifieke kenmerken van het project of projecttype en van de milieuelementen die effecten zouden kunnen ondergaan. De bevoegde overheden kunnen deze aanvullende informatie eisen tijdens de behandeling van de vergunningsaanvraag indien zij van oordeel zijn dat deze informatie rechtstreeks nuttig is voor de beoordeling van de aanzienlijke milieueffecten van het project;
8° een niet-technische samenvatting van de bovenvermelde elementen;
9° het typebestek voor de effectenstudie, uitgevaardigd door de Regering, dat toepasselijk is op het project;
10° de identiteit en de gegevens van de voorgestelde opdrachthouder voor de realisatie van de effectenstudie.]1
De Regering kan de in het eerste lid bedoelde elementen nader bepalen en aanvullen; ze kan tevens de voorstellingsmodaliteiten van de voorbereidende nota bepalen.
De aanvrager kan, voorafgaandelijk aan de indiening van de aanvraag [1 ...]1 vergunning, de bevoegde overheid om advies vragen over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen. Daartoe raadpleegt de bevoegde overheid het bestuur over de aard en de omvang van de vereiste inlichtingen. Het bestuur maakt zijn advies over aan de aanvrager en aan de bevoegde overheid binnen dertig dagen na de overdracht van de aanvraag en de bevoegde overheid brengt haar advies uit binnen vijfenveertig dagen van de aanvraag. Bij ontstentenis van een advies van de bevoegde overheid binnen de toegestane termijn, baseert de aanvrager zich op het advies van het bestuur.
Het feit dat de bevoegde overheid een advies heeft uitgebracht over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen, belet de bevoegde overheid of de bestuursorganen die in de effectenevaluatieprocedure tussenbeide komen niet om de bouwheer later te vragen bijkomende inlichtingen voor te leggen.
§ 2. De [1 vergunningsaanvraag]1 wordt samen met de voorbereidende nota ingediend overeenkomstig de bepalingen [1 an artikel 176, onder voorbehoud van de bijzondere bepalingen die volgen]1.
[1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 111, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-8ba0fad6d088164a6ff2e6ee (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/20. (oud artikel 147) [1 § 1. Het college van burgemeester en schepenen van elke betrokken gemeente onderwerpt het dossier aan de speciale regelen van openbaarmaking binnen vijftien dagen na de ontvangst van het dossier.
Het openbaar onderzoek wordt in elke gemeente gehouden en duurt [1 dertig]1 dagen.
Het [1 bestuur belast met stedenbouw]1 bepaalt de datum waarop de verschillende openbare onderzoeken uiterlijk moeten gesloten worden.
§ 2. Het college van burgemeester en schepenen van de gemeente op wier grondgebied het belangrijkste gedeelte van het project moet worden uitgevoerd, maakt binnen vijftien dagen na de sluiting van het openbaar onderzoek het dossier aanhangig bij [1 de overlegcommissie die uitgebreid wordt met de vertegenwoordigers]1 van elke gemeente die betrokken is bij de effecten van het project.
De overlegcommissie brengt haar advies uit [1 ...]1 binnen [1 vijfenveertig]1 dagen na het beëindigen van het openbaar onderzoek.
[1 Wanneer de overlegcommissie haar advies niet kenbaar heeft gemaakt binnen de in het voorgaande lid voorziene termijn van vijfenveertig dagen, wordt de procedure voortgezet zonder dat rekening moet worden gehouden met het advies uitgebracht na deze termijn.]1
[1 De gemeente bezorgt de gemachtigde ambtenaar een afschrift van het advies van de overlegcommissie en publiceert dit advies tegelijkertijd op haar website.]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 129, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e2935b3554a9df53d7a722a2 (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/21. (oud artikel 148) [1 § 1. In uitzonderlijke omstandigheden kan de overlegcommissie in een bijzonder met redenen omkleed advies, de Regering aanbevelen een effectenstudie te laten verrichten.
[1 Onder uitzonderlijke omstandigheden moet worden begrepen elk aanzienlijk negatief effect dat een project, opgenomen in bijlage B, kan hebben op een of meer van de factoren, opgenomen in artikel 175/1, § 2, en waarvan de vermoedelijke omvang van dien aard is dat het gerechtvaardigd is om een effectenbeoordeling van het project te laten opmaken door een erkende opdrachthouder voor effectenstudies, onder toezicht van een begeleidingscomité]1
§ 2. Wanneer de Regering van mening is dat een effectenstudie dient te worden verricht, brengt ze haar beslissing ter kennis van de aanvrager [1 en van de gemachtigde ambtenaar]1 binnen dertig dagen vanaf de ontvangst van het dossier.
[1 In dit geval wordt de procedure voortgezet overeenkomstig artikelen 175/5 en volgende.]1
§ 2/1. Wanneer de Regering een dergelijke studie niet geschikt acht, omkleedt zij haar beslissing met redenen en zendt zij het dossier binnen de in het eerste lid van § 2 bedoelde termijn aan de uitreikende overheid.
§ 3. Het stilzwijgen van de Regering na het verstrijken van de in § 2 bedoelde termijn geldt als een weigering om de effectenstudie te laten uitvoeren.
§ 4. Wanneer de effectenstudie is uitgevoerd, moet het dossier dat overeenkomstig artikel [1 175/13]1, aan het openbaar onderzoek wordt onderworpen, bovendien volgende gegevens bevatten :
1° de bezwaren en de opmerkingen die in het kader van het in artikelen [1 175/19 en 175/20]1, bedoelde openbaar onderzoek aan het college van burgemeester en schepenen werden gericht, alsmede het proces-verbaal van sluiting van dit onderzoek;
2° de notulen van de overlegcommissie;
3° het in § 1 bedoeld advies van de overlegcommissie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 130, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling II. [1 - Indiening en behandeling van de aanvragen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 151, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f5d0b3e9d4f25844c48c4934 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 176.[1 De vergunningsaanvraag alsmede een volledig dossier overeenkomstig artikel 124, worden bij aangetekende brief aan de gemachtigde ambtenaar toegezonden of ter attentie van de gemachtigde ambtenaar afgegeven bij zijn administratie. In het laatste geval wordt hiervoor onmiddellijk een afgiftebewijs afgeleverd.
Wanneer de aanvraag niet van rechtswege is onderworpen aan een milieueffectstudie zoals bedoeld in het Wetboek, gaat de gemachtigde ambtenaar vooraleer hij het ontvangstbewijs voor de vergunningsaanvraag aflevert, volgens de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, na of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt hij de aanvrager een passende beoordeling uit te voeren. Hiertoe kan hij het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is. Is dat niet het geval, dan stelt hij hem op dezelfde wijze in kennis dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na ontvangst van de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen indient, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn het derde lid en dit lid opnieuw van toepassing.
In de hypothese dat het dossier moet worden onderworpen aan een openbaar onderzoek overeenkomstig artikel 188/8, stuurt de gemachtigde ambtenaar de uitnodiging tot organisatie van het openbaar onderzoek naar het (de) betrokken college(s) van burgemeester en schepenen tegelijk met de verzending van het ontvangstbewijs van het volledige dossier.]1
----------
(1)<ORD 2017-11-30/19, art. 152, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-eec2b77c66db91a1f9068101 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 204. § 1. Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering.
§ 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.
Het afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.
De in § 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen. (426)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1a6ac01a69d6f69ae2216960 (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 205.[1 § 1.]1 Wanneer de aanvraag om een stedenbouwkundig attest aan speciale regelen van openbaarmaking is onderworpen, is de vergunningsaanvraag daarvan vrijgesteld, op voorwaarde dat er geen nieuwe redenen die dergelijke maatregelen zouden rechtvaardigen, zijn ontstaan. Het advies van de overlegcommissie blijft evenwel vereist indien dat wordt voorgeschreven door een in een plan, of in een stedenbouwkundige verordening opgenomen bepaling.
[1 § 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling.
Wanneer de wijzigingen die in het project werden aangebracht tussen de afgifte van het attest en de indiening van de in het voorgaande lid bedoelde vergunningsaanvraag, vallen onder het toepassingsgebied van :
- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;
- bijlage B van onderhavig Wetboek, moet bij de vergunningsaanvraag een effectenrapport worden gevoegd overeenkomstig de artikelen 175/15 en volgende.]1
----------
(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0ac2d0ea1e2ae21bcc8af8 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

### flemish-vlarem-ii-1995 p-2adbd23d3881a754c05b052d (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
1° meer dan 10 ton in een lokaal | 2 | T
2° meer dan 100 ton in openlucht | 2 | T
Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
47. | ...
...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
a) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 2 | | | | A
b) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | | A | M2 | A
2° | overige opslagplaatsen voor IMDG-goederen | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | 3
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-9fc061322dd01a0afa67f13e (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd.
```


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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 }
]
```

## lk-ddfde067-30f6-47a8-97f0-52e021e78750

- inputSha256: `9a0dbc981e70f686cc09de9517780063bd2d2a103070165883889900f6b5a635`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-4d01e2ec2d3a5e6ade5bffef (context), procurement-execution-rules-2013/p-fe3a368e6f1b061079d04b62 (cited), procurement-execution-rules-2013/p-86d335975f20a00cea1ccdf0 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddfde067-30f6-47a8-97f0-52e021e78750","kind":"obligation","title":"Royal decree of 14 January 2013, art. 16: the contractor's staff on a public contract must be sufficient in number and each competent in their trade to ensure regular progress and proper performance, and the contractor immediately replaces every staff member the contracting authority has designated in writing as an obstacle to proper performance because of incompetence, ill will or generally known misconduct","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"Het door de opdrachtnemer ingezet personeel moet voldoende in aantal zijn en moet, ieder in zijn vak, de vereiste bekwaamheid bezitten om de regelmatige vooruitgang en de goede uitvoering van de opdracht te waarborgen."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"De opdrachtnemer vervangt onmiddellijk al de personeelsleden die de aanbesteder schriftelijk heeft aangewezen als een bezwaar voor die goede uitvoering, wegens hun onbekwaamheid, hun slechte wil of hun algemeen gekend wangedrag."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"<KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"}],"actor":{"text":"Contractor (opdrachtnemer) performing a public contract within the decree's scope.","evidenceIds":["e1","e2"]},"action":{"text":"Deploys staff sufficient in number and each with the required competence in their trade to ensure regular progress and proper performance; immediately replaces every staff member the contracting authority has designated in writing as an obstacle to proper performance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Replacement is owed only for staff the contracting authority designated in writing, on the grounds of incompetence, ill will or generally known misconduct.","evidenceIds":["e2"]}],"timing":[{"text":"Replacement is immediate. The article in this wording was replaced by the royal decree of 22 June 2017, art. 15, in force 30 June 2017.","evidenceIds":["e2","e3"]}],"limitations":["Split from lk-2f04c432-546c-4041-abd5-fb5e0024858a (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 16 only (staff).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: Flie does not judge staff competence; a replacement request is an office matter.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f04c432-546c-4041-abd5-fb5e0024858a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 16 only (contractor's staff and replacement on the authority's written designation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e4","e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 16. An earlier wording may have applied before this date. First application, unverified: the amending royal decree of 22 June 2017 is not archived. Art. 161 and Art. 161/1 extend only Art. 38/1, Art. 38/2 and Art. 38/19 to contracts published, or for which tenders were invited, before 30 June 2017. This suggests that this wording applies only to contracts published or put out to tender from that date, and that older contracts keep the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f

- inputSha256: `7f2efccf50782af0ac5646ae558e29939e2330ce8a20987ef29f619d05f267b1`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-c0c73a3fc3b838cfec5c04fe (context), procurement-execution-rules-2013/p-2321aedffdbf42a43692c929 (cited), procurement-execution-rules-2013/p-303342de4410c2021ee7d6a8 (context), procurement-execution-rules-2013/p-bf0dde166c587516efb2c62b (context), procurement-execution-rules-2013/p-081bf695a782c16c38659bec (cited), procurement-execution-rules-2013/p-a7080302f5b36cc869bd9aa0 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f","kind":"prohibition","title":"Royal decree of 14 January 2013, art. 13: the contractor may not entrust all or part of the contract to a contractor, supplier or service provider in one of the cases of art. 62, first paragraph, 2° to 4°, to a contractor excluded under the recognition legislation, or (for contracts under title 2 of the Act, and under title 3 where the contracting entity is also a contracting authority) to one in a case of art. 67 of the Act unless it shows under art. 70 that it has taken sufficient measures to demonstrate its reliability, or (defence and security) to one in a case of art. 63 of that royal decree; nor let these persons take part in directing or supervising the contract; any breach can lead to an ex officio measure","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"Het is de opdrachtnemer verboden het geheel of een gedeelte van de opdracht toe te vertrouwen:"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bedoeld in artikel 62, eerste lid,"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"aan een aannemer die werd uit gesloten bij toepassing van de bepalingen van de wetgeving houdende regeling van de er ken ning van aannemers van werken;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"wanneer het een opdracht betreft die onder de toepassing valt van titel 2 van de wet, aan een aan-nemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in artikel 67 van de wet"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"wanneer het een opdracht betreft die onder de toepassing valt van titel 3 van de wet, en voor zover de aanbesteder tevens een aanbestedende overheid is"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"tenzij in het geval waarbij de betreffende aannemer, leverancier of dienstverlener, overeenkomstig artikel 70 van de wet, ten aanzien van de aanbesteder aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"wanneer het een opdracht betreft die onder de toepassing valt van de wet defensie en veiligheid, aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in van artikel 63 van het koninklijk besluit defensie en veiligheid."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"Het is de opdrachtnemer bovendien verboden deze personen te laten deelnemen aan de leiding van of aan het toezicht op het geheel of een deel van de opdracht."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"Elke inbreuk van dit verbod kan aanleiding geven tot de toepassing van een ambtshalve maatregel."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"(1)<KB 2017-06-22/01, art. 14, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-081bf695a782c16c38659bec","quote":"onder bijstandstelling wegens verkwisting;"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-081bf695a782c16c38659bec","quote":"onbekwaamverklaring, voorlopige onderbewindstelling of onder voogdijstelling wegens zwakzinnigheid;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-081bf695a782c16c38659bec","quote":"in observatiestelling of internering bij toepassing van de wetgeving betreffende de bescherming van de maatschappij;"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"<KB 2017-06-22/01, art. 14, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"}],"actor":{"text":"The contractor of a public contract.","evidenceIds":["e1"]},"action":{"text":"The contractor may not entrust all or part of the contract to the persons listed in art. 13, and may not let those persons take part in directing or supervising all or part of the contract.","evidenceIds":["e1","e8"]},"conditions":[{"text":"The listed persons are: (1°) a contractor, supplier or service provider in one of the cases of art. 62, first paragraph, 2° to 4°; (2°) a contractor excluded under the legislation on the recognition of works contractors; (3°) for a contract under title 2 of the Act, a contractor, supplier or service provider in one of the cases of art. 67 of the Act; (4°) for a contract under title 3 of the Act, and only where the contracting entity is also a contracting authority, a contractor, supplier or service provider in one of the cases of art. 67 of the Act; (5°) for a contract under the defence and security Act, one in one of the cases of art. 63 of the royal decree on defence and security.","evidenceIds":["e2","e3","e4","e5","e7"]},{"text":"Read as art. 62 of the same decree (art. 13 names no other instrument), the cases of art. 62, first paragraph, 2° to 4° are: (2°) placed under guardianship for prodigality ('onder bijstandstelling wegens verkwisting'); (3°) declared incapable, under provisional administration or under guardianship for mental deficiency; (4°) under observation or internment under the legislation on the protection of society. Point 1° of art. 62 (the exclusion grounds) is not referred to.","evidenceIds":["e2","e11","e12","e13"]},{"text":"Points 3° and 4° refer only to the cases of art. 67 of the Act, not to the exclusion grounds of arts. 68 and 69.","evidenceIds":["e4","e5"]},{"text":"Any breach of the ban can lead to an ex officio measure.","evidenceIds":["e9"]}],"exceptions":[{"text":"Under 3° and 4°, the ban does not apply where the contractor, supplier or service provider concerned shows the contracting entity, in accordance with art. 70 of the Act, that it has taken sufficient measures to demonstrate its reliability.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 13 in its current wording was set by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-10: the cases of art. 62, first paragraph, 2° to 4° are now stated from art. 62 of the same decree (passage p-081bf695a782c16c38659bec).","Split from lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2 (LR5 improvement 2026-12-10, review package lp-788601829000ddb756548a6a). The original record held arts. 12/2, 12/3 and 13 of the royal decree of 14 January 2013 as one bundle with different actors and consequences; it stays as history and its earlier review binds only that original. This record states art. 13 (the contractor's ban on entrusting work to excluded persons) only.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The ex officio measures themselves are not stated here. Art. 13, 1° refers to 'artikel 62, eerste lid, 2° tot 4°' without naming the instrument; it is read as art. 62 of the same decree. Those cases use the decree's own terms for incapacity regimes; how they map to the current Civil Code regimes of protected persons was not checked. Arts. 67 and 70 of the Public Procurement Act of 17 June 2016 are not in this bundle and were not read, so the content of the art. 67 cases and of the art. 70 measures is not stated.","For Flie: Flie does not check exclusion situations; it may show the company's own recorded subcontractor relationships per site.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2","evidenceIds":["e1","e3","e8"],"note":"Atomic successor: art. 13 only (contractor's ban on entrusting work to excluded persons)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 13, Art. 62. An earlier wording may have applied before this date. First application, unverified: the amending royal decree of 22 June 2017 is not archived. Art. 161 and Art. 161/1 extend only Art. 38/1, Art. 38/2 and Art. 38/19 to contracts published, or for which tenders were invited, before 30 June 2017. This suggests that this wording applies only to contracts published or put out to tender from that date, and that older contracts keep the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a

- inputSha256: `ab56fd6d84072fa66d0ce1bc696eac39814d2f8757ef4aa80785f180072934e2`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (context), procurement-execution-rules-2013/p-94cd42a1a71ea52b01e0aabf (cited), procurement-execution-rules-2013/p-7395662c4aeb2fd583ec1204 (cited), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-595fd861f69752e3d9d379a7 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (cited), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), social-penal-code-2010/p-ca8ab964f76e25f7b00311ac (context), social-penal-code-2010/p-cb5d25fba466333dc76c201f (cited), social-penal-code-2010/p-7ef1d5d5bb39d0117b6ed12a (cited), social-penal-code-2010/p-5722fff3851f343155f22b92 (cited), social-penal-code-2010/p-6e733b3694634c28b98fb2bd (context), procurement-execution-rules-2013/p-c0c73a3fc3b838cfec5c04fe (context), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a","kind":"prohibition","title":"Royal decree of 14 January 2013, art. 12/3: a subcontractor may not subcontract the whole of its share or keep only the coordination; in fraud-sensitive contracts placed by contracting authorities the subcontracting chain is limited to three levels (works classified in a category), two levels (works classified in a subcategory) or two levels (fraud-sensitive services), with one extra level for unforeseeable circumstances notified in writing within thirty days or with the authority's prior written agreement; members of a combination without legal personality, pure suppliers, inspection or certification bodies and temporary-work agencies do not count as subcontractors; any breach gives rise to a daily contractual penalty imposed on the contractor of 0.2 percent of the initial contract amount, capped at EUR 5,000 or EUR 10,000 per day; since 21 July 2024 a subcontractor (or its appointee or agent) that passes on the whole share, keeps only the coordination or subcontracts beyond the chain limits also risks a level 4 criminal sanction under art. 184/1/3 of the Social Penal Code","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Het is verboden voor een onderaannemer om het geheel van de opdracht dat hem werd toegewezen in onderaanneming te geven aan een andere onderaannemer."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Het is eveneens verboden voor een onderaannemer om alleen de co"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"wordt de keten van onderaanneming voor de opdrachten in een fraudegevoelige sector die worden geplaatst door aanbestedende overheden als volgt beperkt:"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"die volgens zijn aard in een categorie wordt ingedeeld overeenkomstig artikel 4 van het koninklijk besluit van 26 september 1991"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"die volgens zijn aard in een ondercategorie wordt ingedeeld"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"als het een opdracht voor diensten betreft in een fraudegevoelige sector mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Onverminderd artikel 78/1 is in de volgende gevallen echter"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"voor zover deze omstandigheden schriftelijk kenbaar gemaakt worden aan de aanbestedende overheid binnen de dertig dagen nadat ze zich hebben voorgedaan; of"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"mits voorafgaandelijk schriftelijk akkoord van de aanbestedende overheid."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"voegt hij een attest toe waaruit blijkt dat de betreffende onderaannemer over de erkenning beschikt."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Worden niet beschouwd als onderaannemer voor de toepassing van dit artikel"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke handelsvennootschap;"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"leveranciers van goederen, zonder bijkomende plaatsings- of installatiewerken;"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"de organismen of instellingen die controle of certificatie uitvoeren;"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"uitzendkantoren in de zin van wet van 24 juli 1987"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"het oorspronkelijke opdrachtbedrag"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"gelijk is aan of hoger is dan 10.000.000 euro."},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"loopt tot en met de dag waarop aan de inbreuk een einde is gesteld."},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht in een fraudegevoelige sector:"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e27","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e28","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e29","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten"},{"id":"e30","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"mag niet worden afgeweken van de bepalingen van"},{"id":"e31","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de artikelen 12/1, 12/3, 37 tot 38/6"},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-cb5d25fba466333dc76c201f","quote":"Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber"},{"id":"e33","sourceId":"social-penal-code-2010","passageId":"p-cb5d25fba466333dc76c201f","quote":"in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie"},{"id":"e34","sourceId":"social-penal-code-2010","passageId":"p-7ef1d5d5bb39d0117b6ed12a","quote":"Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer"},{"id":"e35","sourceId":"social-penal-code-2010","passageId":"p-7ef1d5d5bb39d0117b6ed12a","quote":"buiten de door de Koning toegestane situaties"},{"id":"e36","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het tweede niveau, elke"},{"id":"e37","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"Ingevoegd bij W 2024-05-15/19, art. 176, 068; Inwerkingtreding : 21-07-2024"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"W 2026-03-16/16, art. 48, 073; Inwerkingtreding : 11-04-2026"},{"id":"e40","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"de artikelen 106 en 107 uitspreken."},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-7ef1d5d5bb39d0117b6ed12a","quote":"2, 1°, van het voormelde koninklijk besluit, bedoelde werken, toegewezen door de aanbestedende overheid aan"},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"niveau, de in artikel 12/3, § 2, 2° of 3°, van het voormelde koninklijk besluit, bedoelde werken of diensten,"},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"<W 2026-03-16/16, art. 48, 073; Inwerkingtreding : 11-04-2026>"},{"id":"e44","sourceId":"procurement-execution-rules-2013","passageId":"p-7395662c4aeb2fd583ec1204","quote":"<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e45","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e46","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e47","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-5722fff3851f343155f22b92","quote":"<Ingevoegd bij W 2024-05-15/19, art. 176, 068; Inwerkingtreding : 21-07-2024>"},{"id":"e49","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e50","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"}],"actor":{"text":"Subcontractors in public contracts (ban on passing on the whole share or keeping only coordination); contractors and subcontractors in fraud-sensitive contracts placed by contracting authorities (chain limits). The decree's daily penalty is imposed on the contractor (opdrachtnemer); the criminal sanction of art. 184/1/3 of the Social Penal Code targets the subcontractor concerned, its appointee or its agent.","evidenceIds":["e1","e3","e29","e32"]},"action":{"text":"A subcontractor may not subcontract the whole of the share of the contract assigned to it to another subcontractor, nor keep only the coordination of the contract. In fraud-sensitive contracts placed by contracting authorities, the subcontracting chain may not exceed the levels set by the article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chain limits: works classified by nature in a category under art. 4 of the royal decree of 26 September 1991: at most three levels (the contractor's direct subcontractor, the second-level and the third-level subcontractor); works classified in a subcategory: at most two levels; services in a fraud-sensitive sector: at most two levels.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"For a works contract, a contractor that asks the authority's prior written agreement to an extra level adds a certificate showing that the subcontractor concerned holds the recognition, or else a copy of the decision that it meets the recognition conditions or the equivalence requirements; the authority checks it.","evidenceIds":["e12"]},{"text":"For applying this article, the following do not count as subcontractors: the parties in a combination without legal personality, including a temporary trading company; suppliers of goods without additional placing or installation work; bodies or institutions that carry out inspection or certification; and temporary-work agencies within the meaning of the Act of 24 July 1987.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"A contract in a fraud-sensitive sector is defined in art. 2, 25° of the same decree as (a) a works contract, or (b) a services contract for the activities referred to in art. 35/1 of the Act of 12 April 1965 on the protection of wages that fall within the joint and several liability for wage debts; every public works contract is therefore one in a fraud-sensitive sector. Art. 2, 25° was inserted by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e25","e26","e27","e28"]},{"text":"Where the decree applies under arts. 5, 6, §§ 1 to 3, and 7, the contract documents may not derogate from art. 12/3 (art. 9, § 1, first paragraph, 2° of the same decree).","evidenceIds":["e30","e31"]}],"exceptions":[{"text":"Without prejudice to art. 78/1, one extra subcontracting level is possible where circumstances arise that were reasonably unforeseeable when the offer was submitted, could not be avoided and whose consequences could not be remedied, provided they are notified in writing to the contracting authority within thirty days after they occurred; or with the contracting authority's prior written agreement.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The daily penalty runs from the fifteenth day after the date of the registered sending, or of an electronic sending that equally guarantees the exact date, referred to in art. 44, up to and including the day the breach ends.","evidenceIds":["e20","e24"]},{"text":"Art. 12/3 was inserted by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e23"]}],"quantities":[{"text":"Without prejudice to ex officio measures, any non-compliance with art. 12/3 gives rise to a daily penalty (straf) of 0.2 percent of the initial contract amount, capped at EUR 5,000 per day for a contract whose initial amount is below EUR 10,000,000 and at EUR 10,000 per day for one of EUR 10,000,000 or more. Under art. 2, 12° of the same decree a straf is a financial sanction against the contractor (opdrachtnemer), so this penalty is imposed on the contractor in the public contract, also where the breach is committed further down the chain.","evidenceIds":["e18","e19","e21","e22","e29"]},{"text":"Separately, art. 184/1/3 of the Social Penal Code (inserted by the Act of 15 May 2024, art. 176, in force 21 July 2024) punishes with a level 4 sanction: (§ 1) the subcontractor, its appointee or its agent that, contrary to the royal decree of 14 January 2013, subcontracts the whole of the execution of its contract with its own co-contractor to another subcontractor or keeps only the coordination of that execution; (§ 2) the third-level subcontractor, any later subcontractor in the chain, their appointee or agent that subcontracts the works referred to in art. 12/3, § 2, 1° (works classified in a category) outside the situations the King allows; (§ 3) the second-level subcontractor, any later subcontractor, their appointee or agent that subcontracts the works or services referred to in art. 12/3, § 2, 2° or 3° outside those situations. A § 4, added by the Act of 16 March 2026 (art. 48, in force 11 April 2026), lets the court also impose the penalties of arts. 106 and 107 for the offences of 'paragraphs 2, 3 and 4' (as the archived text reads; it does not name § 1). The amounts of a level 4 sanction (art. 101) and the content of arts. 106 and 107 are not stated here.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42"]}],"limitations":["LR5 improvement 2026-12-15: stated that the daily penalty (straf) is a financial sanction against the contractor (art. 2, 12°), and added the separate level 4 criminal sanction of art. 184/1/3 of the Social Penal Code (archived consolidated PDF, page 104) against the subcontractor, its appointee or its agent, in force 21 July 2024, with the § 4 added in force 11 April 2026. No existing proposition states art. 184/1/3, so no relationship was added; the 'situations the King allows' in §§ 2 and 3 are read as the extra-level exceptions of art. 12/3 but this link is not stated in the Code.","LR5 improvement 2026-12-15: art. 12/3 cannot be derogated from in the contract documents: art. 9, § 1, first paragraph, 2° of the same decree (passage p-5c2d4a798845aba6825096cd) lists art. 12/3 among the provisions from which no derogation is allowed, where the decree applies under arts. 5, 6, §§ 1 to 3, and 7. The general remark below that many provisions may be derogated from under art. 9 does not apply to this article.","LR5 improvement 2026-12-10: added the definition of a contract in a fraud-sensitive sector from art. 2, 25° of the same decree (passage p-4189327186275384cdffaeff) as a condition: any works contract, or a services contract for the activities of art. 35/1 of the Act of 12 April 1965.","Split from lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2 (LR5 improvement 2026-12-10, review package lp-788601829000ddb756548a6a). The original record held arts. 12/2, 12/3 and 13 of the royal decree of 14 January 2013 as one bundle with different actors and consequences; it stays as history and its earlier review binds only that original. This record states art. 12/3 (ban on passing on the whole share, chain limits and the penalty for non-compliance) only.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The chain limits apply without prejudice to art. 2 § 3bis of the Act of 10 April 1990 on private and special security (not read). Art. 78/1, to which the extra level is subject, and the royal decree of 26 September 1991 classifying works into categories and subcategories are not in this bundle and were not read. The activities of art. 35/1 of the Act of 12 April 1965 that the definition of art. 2, 25°, b) refers to are not stated here. The base of the penalty in the archived text was amended by royal decree of 15 April 2018 (the bracketed 'het oorspronkelijke opdrachtbedrag'); the footnote giving that amendment's date lies outside this passage.","For Flie: Flie does not count subcontracting levels; it may show the company's own recorded subcontractor relationships per site.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2","evidenceIds":["e1","e5","e8","e10","e11","e12"],"note":"Atomic successor: art. 12/3 only (whole-share ban, chain limits, non-subcontractors and the daily penalty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-11","evidenceIds":["e43","e44","e45","e46","e47","e48","e49","e50"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 184/1/3, Art. 12/3, Art. 2, Art. 9. Only § 4 of Art. 184/1/3 starts on 11 April 2026. The other parts are older: the ban and the chain limits of Art. 12/3 start on 30 June 2017, the present basis of the daily penalty on 28 April 2018, and the criminal sanction of Art. 184/1/3, §§ 1 to 3, on 21 July 2024. First application, unverified: the amending royal decree of 22 June 2017 is not archived. Art. 161 and Art. 161/1 extend only Art. 38/1, Art. 38/2 and Art. 38/19 to contracts published, or for which tenders were invited, before 30 June 2017. This suggests that the 2017 rules, including Art. 12/3, apply only to contracts published or put out to tender from that date, and that older contracts keep the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62

- inputSha256: `ddbe78258602b3f2fc416f9f5078a3e6cf3ff44bbe82e6fc29aff79095e9db1d`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-331119b4c763d37c1ad1606e (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (cited), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (context), procurement-execution-rules-2013/p-b07fee028369b1d79dd3ff01 (context), procurement-execution-rules-2013/p-7d8d94b8db659348fe40e5df (cited), procurement-execution-rules-2013/p-09f377fdc4b252bf4071ff07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62","kind":"deadline","title":"Public services contracts, payment (royal decree of 14 January 2013, art. 160 as replaced from 1 January 2025, with the Report to the King): the contracting authority checks and pays the amount due to the service provider within a processing period of thirty days from the establishment of full or partial completion of the services, provided it holds the regular invoice, the list of services performed and any other required documents; sixty days for contracts placed by recognised healthcare contracting authorities; the period is suspended while the provider exceeds its invoicing period after a verification and while the authority awaits the provider's answer on its social or tax debts","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke be"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-7d8d94b8db659348fe40e5df","quote":"Overeenkomstig Richtlijn 2011/7/EU wordt nu voorzien in een termijn van dertig dagen voor het uitvoeren van de betaling."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het be"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het be"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contracting authority of a public services contract, towards the service provider.","evidenceIds":["e1"]},"action":{"text":"Checks and pays the amount due within a thirty-day processing period from the establishment of full or partial completion of the services, established as the contract documents provide (Report to the King on the 2013 version: thirty days for payment in line with Directive 2011/7/EU).","evidenceIds":["e1","e6"]},"conditions":[{"text":"Payment requires the regular invoice, the list of services performed and any other required documents.","evidenceIds":["e2"]}],"exceptions":[{"text":"Sixty days for contracts placed by contracting authorities that provide healthcare and are specifically recognised for that purpose, only for the services linked to that activity.","evidenceIds":["e3"]},{"text":"If the invoice's receipt date is uncertain, or the authority receives the invoice before the services have ended, the thirty days run from the end of the services.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Suspension for days the provider exceeds its invoicing period when the authority verifies first and invoices follow verification, and for days needed to obtain the provider's answer about its social or tax debts.","evidenceIds":["e4","e5"]}],"limitations":["Research packages rq-89213361ec6854197cf4e1fb20537799 (P1-075; assigned passage p-7d8d94b8db659348fe40e5df, Report to the King) and rq-bfd15adc2612b0bf343344553e770ab6 (P1-074; operative article p-687e9c41fa71a29389a3f9d3). P1-074 proposed art. 160 together with arts. 147-158 in lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2; on 2026-12-09 its art. 160 part was merged into this proposition so that the article is stated once.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions, and under art. 6 § 4 art. 160 does not apply to contracts placed by public enterprises in the special sectors). Under art. 9 § 2 the contract documents may not derogate from the period of art. 160, except for a longer processing period that is expressly provided, objectively justified by the nature of the contract, never longer than sixty days and not manifestly unfair to the service provider; art. 9 § 3/1 has a separate regime for recognised healthcare authorities. Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Art. 160 was replaced with effect from 1 January 2025; the Report to the King explains the 2013 version. Art. 156 (verification of services, p-2f8a6662101a1606299bc905, read as context) ties the verification to the same processing period. The Council of State remark on arts. 156 and 160 (p-e4adaf0267b74e1d776e5877) concerned the draft. The quotes ending 'be' are cut at a damaged character (beëindiging, beëindigen); the full sentences were read.","For Flie: for field-service companies with maintenance or service contracts for public bodies, a completed work order with its list of services performed could be prepared from Flie's approved work orders and time entries as an office export for the invoice; Flie does not invoice or decide acceptance, and payment follow-up stays in accounting.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The Report to the King explains the 2013 version of art. 160; its statement that the last paragraph set the maximum payment period where no verification was provided does not describe art. 160 as replaced from 1 January 2025, whose last paragraph is the suspension rule, and is not used as a claim here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 160. An earlier wording may have applied before this date. First application, unverified: the amending royal decree of 12 August 2024 is not archived. According to a law-firm article that cites its art. 15, the new wording applies only to contracts published from 1 January 2025 or, where no prior notice is required, for which tenders are invited from that date. An earlier contract may therefore still follow the earlier Art. 160, so check when the contract was published."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-12c0618a-796c-41e1-ab13-be9ff7674e12

- inputSha256: `509c5f0fe3036e05fe5cd39da3d02995d2a7d2007b86bd9ffa1ea1e589e252af`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12c0618a-796c-41e1-ab13-be9ff7674e12","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 16: pregnant women and breastfeeding mothers must have the opportunity to lie down and rest under suitable conditions","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"te gaan liggen om uit te rusten."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give pregnant women and breastfeeding mothers the opportunity to lie down and rest under suitable conditions.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","The passage states no further trigger or place for item 16; the Codex rules on maternity protection were not read.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1

- inputSha256: `a889840c9be614bf35478fdbf485b76e4b19004cd4901081394bfec897079da8`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 15 a to c and e: where safety or health requires it, in particular because of the nature of the work, the number of workers or the remoteness of the site, workers have easily reachable rest rooms and/or accommodation with enough tables and chairs, otherwise other facilities for breaks, and measures protect non-smokers in them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"rokers te beschermen tegen de door tabaksrook veroorzaakte overlast."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers easily reachable rest rooms and/or accommodation, large enough and equipped with enough tables and chairs with backrests for the number of workers, and take measures in them to protect non-smokers from tobacco smoke.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the safety or health of workers requires it, in particular (met name) because of the nature of the work, the number of workers or the remoteness of the site (15 a); the stated reasons are examples, not a closed list.","evidenceIds":["e7","e8"]},{"text":"Where such rooms are absent, workers must have other facilities where they can stay during work breaks (15 c).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3932c7a5-d9c7-4c44-833d-94abe386af3b

- inputSha256: `accf69b29cb7c8e9153378de05afe97f8b3f3e9b1e5260ea15c54fe7bc9fc57a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (cited), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (cited), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3932c7a5-d9c7-4c44-833d-94abe386af3b","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 a: where workers must wear special work clothing and cannot reasonably be asked to change elsewhere they have suitable changing rooms (accessible, spacious, with seats, equipped to dry and lock away clothes, separate or separately used by men and women); otherwise each worker has a lockable place for own clothes and belongings","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"slot en grendel kunnen opbergen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"hen geschikte kleedruimten beschikbaar gesteld te worden."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Provide suitable changing rooms, equipped so workers can dry their work clothes and own clothes and lock away their own clothes and belongings, with separate rooms for men and women or separate use.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies if workers must wear special work clothing and, for health or decency reasons, cannot be asked to change in another room (14 a 1°); the rooms must be easily accessible, large enough and have seats.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Where circumstances require it (hazardous substances, damp, dirt), work clothes and own clothes and belongings must be kept separately (14 a 2°).","evidenceIds":["e9"]},{"text":"Where no changing rooms are needed under 14 a 1°, each worker must have a place to keep own clothes and personal belongings under lock (14 a 4°).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8

- inputSha256: `478d978ce4ea327fd183ae09bd1c55917e11b426aede13289c9508aad897f73a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (cited), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 13: the employer ensures qualified first-aid staff are present at all times and measures exist to transport injured or suddenly ill workers; first-aid rooms where the size of the site or the nature of the works requires, first-aid material where working conditions require, and the address and phone number of the local first-aid post clearly shown","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The employer (item 13 a names the employer); contractors apply annex III through art. 50.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure qualified personnel are present at all times to give first aid and that measures are taken to transport workers involved in an accident or suddenly taken ill for medical care.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where the size of the site or the nature of the works requires it, one or more rooms for first aid must be available (13 b); such rooms are equipped with what is absolutely necessary for first aid, easily accessible with stretchers and marked as safety and health signs (13 c).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"On all places where working conditions require it, first-aid material must be present, suitably marked and easily reachable (13 d).","evidenceIds":["e9","e10"]},{"text":"The address and telephone number of the local first-aid post must be clearly displayed (13 d).","evidenceIds":["e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e2"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","For Flie: the address and telephone number of the nearest first-aid post could be an optional site field shown on the site detail, off by default on worker screens; who is a trained first-aider could be a qualification record. These are physical site conditions; Flie must not present a completed checklist as compliance.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part A, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed

- inputSha256: `a9b9fede8b43f70eb8b50d1e859ff0951952826ea658b0ac5c74ee6a56267ce3`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 b: workers must be able to have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Ensure workers can have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c

- inputSha256: `bb53515a94808a2a66a5867436abc82e847901f350c6245c8b87239eb8644d6f`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-b8ea87726c4f20cd0f5d49b5 (cited), royal-decree-2001-01-25/p-ebbae33986fe27251a586b60 (cited), royal-decree-2001-01-25/p-54e4f87b862630a24c939b9b (cited), royal-decree-2001-01-25/p-b06044e98c13158106d3f079 (cited), royal-decree-2001-01-25/p-396facc136866264919b5af9 (context), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (context), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (cited), royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (cited), royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), royal-decree-2001-01-25/p-e8cb313977550c4d27c88053 (context), royal-decree-2001-01-25/p-812995b097f33e6cce53d502 (cited), royal-decree-2001-01-25/p-dd0c419931ba278b48d23e00 (cited), royal-decree-2001-01-25/p-88f22802df89078f9b211037 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c","kind":"deadline","title":"Royal decree of 25 January 2001 arts. 45 to 47 and annex II: the execution management gives prior notice to the labour-safety official at least 15 calendar days before works start on sites with art. 26 § 1 works lasting more than five working days or of art. 26 § 2 size, and posts a copy visibly on site at least 10 calendar days before; for unforeseen urgent works or too short a lead time, a communication by suitable means at the latest on the start day replaces it, also posted that day","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-54e4f87b862630a24c939b9b","quote":"Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"10. Vermoedelijk maximumaantal werknemers op de bouwplaats"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"11. Gepland aantal ondernemingen en zelfstandigen op de"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"12. Identificatie van de reeds geselecteerde ondernemingen"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"8. Vermoedelijke datum van aanvang der werkzaamheden op de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-812995b097f33e6cce53d502","quote":"2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"Execution management (bouwdirectie belast met de uitvoering); with several, each one that first carries out activities on the site.","evidenceIds":["e1","e4"]},"action":{"text":"Gives prior notice before the site opens for every site where art. 26 § 1 works are carried out with a total duration of more than five working days, and every site whose presumed size meets art. 26 § 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The notice goes to the official responsible for supervising labour safety and contains at least the annex II data, including the presumed start date, duration, maximum number of workers, planned number of undertakings and self-employed persons, and the undertakings already selected.","evidenceIds":["e6","e16","e13","e14","e15"]}],"exceptions":[{"text":"For unforeseen and urgent works, or where the time between receiving the order and starting does not allow the 15-day term, a communication to the same official by a suitable means, at the latest on the day works start, replaces the prior notice; it has the same annex II data and a copy is posted on site at the latest that day.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"At least 15 calendar days before the works start on site; a copy posted visibly at a place easily accessible to staff at least 10 calendar days before the works start.","evidenceIds":["e5","e7"]}],"quantities":[{"text":"More than 5 working days (art. 26 § 1 works); 15 and 10 calendar days.","evidenceIds":["e2","e5","e7"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned (annex II items 11-12 in the second package, the rest in the first) passages p-ebbae33986fe27251a586b60 (art. 46) and p-b06044e98c13158106d3f079 (art. 47, second part); context passages p-b8ea87726c4f20cd0f5d49b5 (art. 45), p-54e4f87b862630a24c939b9b (art. 47, start) and p-e6cbc79bc1407d213b786a00 (annex II items 1 to 10). Assigned passage p-e0d77b090b8c33697bdc9024 (annex II items 11-12, with the start of annex III) is cited for those items.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","How the prior notice is filed today was not verified here. Existing propositions describe the plan to merge it into the art. 30bis declaration of works (lk-9b7519fb-0ca3-4803-9a2d-834b0406800b, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-267340fe-3146-4f8f-91cf-41c97bdad85f); this decree text still words a separate notice. Settle the filing route with the regulatory register before any feature.","For Flie: from planned start date, duration and crew size, Flie could show the office a reminder of the 15- and 10-day dates; it must not claim that a notice was filed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e17","e18","e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 45, Art. 46, Art. 47, annex II. Art. 26, §§ 1 and 2, to which Art. 45 refers for the sites concerned, has parts that were reworded from 27 January 2005."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6414e384-75f4-46dc-bf49-b9036741f44e

- inputSha256: `2d69f8dcb66971db354753dfed29991da7a8f3f7b5dccb43c3a5621b65e9d72a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6414e384-75f4-46dc-bf49-b9036741f44e","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 17: in the layout of workplaces, where applicable, account must be taken of disabled workers, in particular for doors, routes, stairs, showers, washbasins, toilets and workplaces they use or work at","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Take account of disabled workers in the layout of workplaces, in particular for doors, traffic routes, stairs, showers, washbasins, toilets and the workplaces they use and where they work directly.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies where applicable (in voorkomend geval), that is, where disabled workers are concerned.","evidenceIds":["e2"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","The passage does not say how account is to be taken; no specific measure is stated.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-92450aa4-8507-4947-b844-562054873c27

- inputSha256: `f6c08f232d9f0252032421b19cf4a7f419e2a45d4210e1c6ecdf2c4aaa665e62`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92450aa4-8507-4947-b844-562054873c27","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 c: workers can use, near their workplace, special rooms with enough toilets and washbasins, separate for men and women or separately used","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Provide, near the workplace, special rooms with enough toilets and washbasins, with separate toilets for men and women or separate use.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Item 14 c has no stated trigger other than proximity to the workplace; the text lists rest rooms, changing rooms and shower or washing rooms in the same sentence, which are the subject of other records.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bf478044-7b14-4bab-8cff-9b3541f0a269

- inputSha256: `5f31816ed52bca11cdbe7ee04560c090dc2d5690c14ce5c4d566f94ec4892cb8`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf478044-7b14-4bab-8cff-9b3541f0a269","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 a: the surroundings and perimeter of the site must be marked and surrounded by barriers so that they are clearly visible and recognisable as such","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Mark the surroundings and perimeter of the construction site and surround them with barriers so that they are clearly visible and recognisable as such.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0

- inputSha256: `6052614f3f9d682ad2dd38c6dad978b2547a0694088f77770a51fb58038bf278`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 15 d: fixed accommodation includes enough sanitary facilities, a dining room and a recreation room, unless used only exceptionally, and is equipped with beds, cupboards, tables and chairs with backrests, taking account of the number of workers and of workers of both sexes","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Equip fixed accommodation with enough sanitary facilities, a dining room and a recreation room, and with beds, cupboards, tables and chairs with backrests for the number of workers, taking into account the possible presence of workers of both sexes in the allocation.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies to fixed accommodation (vaste onderkomens); the sanitary, dining and recreation facilities are not required if the accommodation is used only exceptionally.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Whether and when accommodation is a fixed accommodation is not defined in the passage; unknown.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d9ff6e24-f63a-4850-932c-370ca3669a23

- inputSha256: `673b37818ff64bd71e71b1730910b7b1f6034b2162addfd2187ebc6683fab3b4`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9ff6e24-f63a-4850-932c-370ca3669a23","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 c: workers must have facilities to eat their meals under satisfactory conditions and, where necessary, facilities to prepare them under satisfactory conditions","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers facilities to eat their meals under satisfactory conditions and, where necessary, facilities to prepare their meals under satisfactory conditions.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The facilities for preparing meals are required only where necessary (zo nodig).","evidenceIds":["e3"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### procurement-execution-rules-2013 p-4d01e2ec2d3a5e6ade5bffef (context by lk-ddfde067-30f6-47a8-97f0-52e021e78750)

```text
Art. 15.De opdrachtnemer die een beroep doet op een onderaannemer deelt de op de opdracht toepasselijke betalingsvoorwaarden mee aan deze onderaannemer bij het sluiten van de overeenkomst met deze laatste. De onderaannemer heeft het recht om zich ten aanzien van de opdrachtnemer op die betalingsvoorwaarden te beroepen om van hem de betaling te vorderen van de sommen, verschuldigd voor de werken, leveringen en diensten ter uitvoering van de opdracht.
Voor de toepassing van het eerste lid wordt de onderaannemer als opdrachtnemer en de opdrachtnemer als [1 aanbesteder]1 beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Arbeidskrachten
```

### procurement-execution-rules-2013 p-fe3a368e6f1b061079d04b62 (cited by lk-ddfde067-30f6-47a8-97f0-52e021e78750)

```text
Art. 16.[1 Het door de opdrachtnemer ingezet personeel moet voldoende in aantal zijn en moet, ieder in zijn vak, de vereiste bekwaamheid bezitten om de regelmatige vooruitgang en de goede uitvoering van de opdracht te waarborgen. De opdrachtnemer vervangt onmiddellijk al de personeelsleden die de aanbesteder schriftelijk heeft aangewezen als een bezwaar voor die goede uitvoering, wegens hun onbekwaamheid, hun slechte wil of hun algemeen gekend wangedrag.]1
----------
(1)<KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017>
Afzonderlijke opdrachten
```

### procurement-execution-rules-2013 p-86d335975f20a00cea1ccdf0 (context by lk-ddfde067-30f6-47a8-97f0-52e021e78750)

```text
Art. 17.§ 1. Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten.
De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen. De [1 aanbesteder]1 kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten.
§ 2. Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertrouwelijkheid
```

### procurement-execution-rules-2013 p-687e9c41fa71a29389a3f9d3 (cited by lk-ddfde067-30f6-47a8-97f0-52e021e78750, lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a, lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 160.[1 De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke beëindiging van de diensten, waarvan de modaliteiten zijn vastgelegd in de opdrachtdocumenten. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingsstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het beëindigen van de diensten;
- indien de aanbesteder de factuur vóór het beëindigen van de diensten ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het beëindigen van de diensten.
De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;
2° dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 7. - Slotbepalingen
```

### procurement-execution-rules-2013 p-626479b47b613f99a8d9c3cc (cited by lk-ddfde067-30f6-47a8-97f0-52e021e78750, lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a, lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 161.[1 De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 13, 005; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-c267095f6bf096c5a4676eed (cited by lk-ddfde067-30f6-47a8-97f0-52e021e78750, lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 161/1. [1 Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<Ingevoegd bij KB 2018-04-15/01, art. 14, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-df08a8fb5b48dfc2a54f97dc (context by lk-ddfde067-30f6-47a8-97f0-52e021e78750, lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 162. De Eerste Minister is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. [1 Bijlage 1. - Lijst van de in artikel 38/7, §1, bedoelde diensten.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 27-06-2017, p. 68375)
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 45, 004; Inwerkingtreding : 30-06-2017>
Art. N2.[1 Bijlage 2.
Inlichtingen die in de aankondiging van een wijziging als bedoeld in artikel 38/19, voor de wijzigingen zoals bepaald in de artikelen 38/1 en 38/2 aan een opdracht waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking bereikt, moeten worden opgenomen
1. Naam, identificatienummer, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de aanbesteder en, indien het een andere dienst betreft, van de dienst waar nadere inlichtingen kunnen worden verkregen.
2. CPV-codes.
3. NUTS-code voor de hoofdlocatie van de werken in het geval van opdrachten voor werken of NUTS-code voor de hoofdplaats van levering of uitvoering voor opdrachten voor leveringen en diensten.
4. Omschrijving van de overheidsopdracht voor en na de wijziging: aard en omvang van de werken, aard en hoeveelheid of waarde van leveringen, aard en omvang van diensten.
5. Indien van toepassing, prijsstijging als gevolg van de wijziging.
6. Omschrijving van de omstandigheden die de wijziging noodzakelijk maakten.
7. Datum van de gunningbeslissing.
8. Indien van toepassing, naam, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de nieuwe opdrachtnemer(s).
9. Vermelding of de opdracht betrekking heeft op een project en/of programma dat met middelen van de Europese Unie wordt gefinancierd.
10. Naam en adres van de toezichtsinstantie en de verhaalinstantie en eventueel de instantie bevoegd voor bemiddelingsprocedures. Preciseringen betreffende de termijn voor beroepsprocedures of, in voorkomend geval, naam, adres, telefoonnummer, fax en e-mailadres van de dienst waar deze inlichtingen kunnen worden verkregen.
11. Datum of data van en verwijzing(en) naar eerdere bekendmakingen in in het Bulletin der Aanbestedingen en/ of het Publicatieblad van de Europese Unie ten aanzien van de opdracht(en) waar deze aankondiging betrekking op heeft.
12. Datum van verzending van de aankondiging.
```

### procurement-execution-rules-2013 p-c0c73a3fc3b838cfec5c04fe (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 12/4. [1 De aanbesteder kan eisen dat de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de minimumeisen inzake technische en beroepsbekwaamheid die door de opdrachtdocumenten zijn opgelegd. Dit doet geen afbreuk aan de in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2321aedffdbf42a43692c929 (cited by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 13.[1 Het is de opdrachtnemer verboden het geheel of een gedeelte van de opdracht toe te vertrouwen:
1° aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bedoeld in artikel 62, eerste lid, 2° tot 4° bevindt ;
2° aan een aannemer die werd uit gesloten bij toepassing van de bepalingen van de wetgeving houdende regeling van de er ken ning van aannemers van werken;
3° wanneer het een opdracht betreft die onder de toepassing valt van titel 2 van de wet, aan een aan-nemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in artikel 67 van de wet, tenzij in het geval waarbij de betreffende aannemer, leverancier of dienstverlener, overeenkomstig artikel 70 van de wet, ten aanzien van de aanbesteder aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen;
4° wanneer het een opdracht betreft die onder de toepassing valt van titel 3 van de wet, en voor zover de aanbesteder tevens een aanbestedende overheid is, aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in artikel 67 van de wet, tenzij in het geval waarbij de betreffende aannemer, leverancier of dienstverlener, overeenkomstig artikel 70 van de wet, ten aanzien van de aanbesteder aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen;
5° wanneer het een opdracht betreft die onder de toepassing valt van de wet defensie en veiligheid, aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in van artikel 63 van het koninklijk besluit defensie en veiligheid.]1
Het is de opdrachtnemer bovendien verboden deze personen te laten deelnemen aan de leiding van of aan het toezicht op het geheel of een deel van de opdracht.
Elke inbreuk van dit verbod kan aanleiding geven tot de toepassing van een ambtshalve maatregel.
----------
(1)<KB 2017-06-22/01, art. 14, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-303342de4410c2021ee7d6a8 (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 14.§ 1. Wanneer de opdracht een prijsherzieningsclausule bevat, bevat het onderaannemingscontract eveneens een herzieningsformule of wordt het onderaannemingscontract daartoe aangepast indien :
1° het bedrag van het onderaannemingscontract groter is dan 30.000 euro, of;
2° de tijdspanne tussen de datum waarop het onderaannemingscontract wordt gesloten en de aanvangsdatum van de uitvoering van het in onderaanneming gegeven gedeelte van de opdracht, meer dan negentig dagen bedraagt.
§ 2. De herzieningsformule van het onderaannemingscontract is gebaseerd op de referentiewaarden die gelden bij het sluiten van dat contract.
De [1 aanbesteder]1 draagt geen enkele verantwoordelijkheid voor de samenstelling van de herzieningsformule die in het onderaannemingscontract is vermeld.
§ 3. Zonder dat hieruit enig recht voor de onderaannemers ten aanzien van de [1 aanbesteder]1 kan ontstaan, kan deze laatste van de opdrachtnemer de overlegging vorderen van verklaringen waarin zijn onderaannemers bevestigen dat een prijsherziening overeenkomstig deze bepalingen wordt toegepast. Bij ontstentenis van een verklaring kan de opdrachtnemer een relevant uittreksel overleggen van het onderaannemingscontract waaruit blijkt dat voldaan is aan de verplichtingen inzake prijsherziening van de in onderaanneming gegeven opdrachten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-bf0dde166c587516efb2c62b (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 61.§ 1. Wanneer de opdracht met één enkele natuurlijke persoon is gesloten en zo die persoon overlijdt, geven de rechthebbenden binnen dertig dagen na het overlijden aan de [1 aanbesteder]1 schriftelijk kennis van het overlijden en van hun wil de opdracht al dan niet voort te zetten. De [1 aanbesteder]1 beschikt over een termijn van dertig dagen vanaf de datum van ontvangst van dit voorstel om kennis te geven van haar beslissing dat de opdracht al dan niet door de rechthebbenden mag worden voortgezet. Zo niet wordt de opdracht van rechtswege verbroken.
§ 2. Wanneer de opdracht met meerdere natuurlijke personen is gesloten en zo één of meer van die personen overlijden :
1° lichten de overlevenden de [1 aanbesteder]1 binnen dertig dagen na het overlijden schriftelijk in over het overlijden;
2° geven de rechthebbenden van de overledenen binnen dertig dagen na het overlijden schriftelijk kennis van het overlijden en van hun wil om de opdracht al dan niet voort te zetten.
De [1 aanbesteder]1 oordeelt op basis van een tegensprekelijk opgemaakte stand van de opdracht binnen de dertig dagen of de opdracht dient te worden verbroken of dat de overlevenden en/of de rechthebbenden van de overledenen in staat zijn deze overeenkomstig hun verbintenis voort te zetten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-081bf695a782c16c38659bec (cited by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 62.Onverminderd de toepassing van een ambtshalve maatregel, kan de [1 aanbesteder]1 de opdracht verbreken ingeval de opdrachtnemer zich bevindt in een situatie van :
1° [2 één van de uitsluitingsgronden als bedoeld in de artikelen 67 tot 69 van de wet, de artikelen 61 tot 63 van het koninklijk besluit klassieke sectoren, de artikelen 67 en 68 van het koninklijk besluit speciale sectoren of artikel 63 van het koninklijk besluit defensie en veiligheid, al naargelang, uitgezonderd in geval van toepassing van de wetgeving betreffende de continuïteit van de ondernemingen, alsook met uitzondering van de facultatieve uitsluitingsgrond omtrent belangenconflicten ;]2
2° onder bijstandstelling wegens verkwisting;
3° onbekwaamverklaring, voorlopige onderbewindstelling of onder voogdijstelling wegens zwakzinnigheid;
4° in observatiestelling of internering bij toepassing van de wetgeving betreffende de bescherming van de maatschappij;
5° [2 ...]2
[2 De in het eerste lid, 1°, bedoelde mogelijkheid tot verbreking is eveneens van toepassing wanneer de opdrachtnemer zich in een verplichte uitsluitingsgrond als bedoeld in artikel 67 van de wet bevond op het moment van de gunning, en derhalve uitgesloten had moeten worden. Deze mogelijkheid tot verbreking doet echter geen afbreuk aan de mogelijkheid voor de opdrachtnemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond. Deze corrigerende maatregelen mogen nog in de loop van de in artikel 44, § 2, bedoelde termijn worden aangebracht door de opdrachtnemer.
De opdrachtnemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen, mogelijkheid waarvan in de loop van de uitvoering slechts één maal gebruik mag worden gemaakt.
De tweede en derde leden zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 29, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-a7080302f5b36cc869bd9aa0 (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 62/1. [1 Onverminderd de toepassing van een ambtshalve maatregel, kan de aanbesteder de opdracht verbreken in onderstaande gevallen:
1° wanneer de opdracht wezenlijk is gewijzigd waardoor een nieuwe plaatsingsprocedure zou vereist geweest zijn op grond van de artikelen 37 tot 38/19;
2° wanneer de opdracht niet aan de opdrachtnemer had mogen worden gegund wegens een ernstige inbreuk op de verplichtingen uit hoofde van de Europese Verdragen, de wet en zijn uitvoeringsbesluiten, welke inbreuk door het Hof van Justitie van de Europese Unie als zodanig is aangemerkt in een procedure overeenkomstig artikel 258 van het Verdrag betreffende de Werking van de Europese Unie.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 30, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 12/2.[1 § 1. De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn als bedoeld in de artikelen 67 tot 69 van de wet of in artikel 63 van het koninklijk besluit defensie en veiligheid. De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden.
In afwijking van het eerste lid, wanneer het een opdracht in een fraudegevoelige sector betreft waarvan de geraamde waarde gelijk is aan of over hoger dan de drempels voor de Europese bekendmaking, is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd. De in de derde paragraaf bedoelde corrigerende maatregelen mogen eveneens nog worden aangebracht in de loop van de voormelde termijn van vijftien dagen, tenzij de opdrachtdocumenten opleggen dat de gegevens omtrent de onderaannemers worden verstrekt onder de vorm van het UEA overeenkomstig artikel 12/1, vierde lid, in welk geval de corrigerende maatregelen reeds in het UEA worden aangebracht.
De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44, § 2, derde lid.
§ 2. De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn als bedoeld in de eerste paragraaf, eerste lid. De aanbestedende overheid verzoekt dat de opdrachtnemer de nodige maatregelen neemt teneinde in de vervanging te voorzien van de onderaannemer over wie in het onderzoek een uitsluitingsgrond als bedoeld als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid, aan het licht is gekomen of hierin te laten voorzien. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer tot hetzelfde gehouden.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld, dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende de voormelde termijn van vijftien dagen mogen de in de derde paragraaf bedoelde corrigerende maatregelen nog worden aangebracht en mag het bewijs nog worden geleverd dat de fiscale en sociale schulden werden geregulariseerd.
§ 3. Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond.
De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen. In de loop van de uitvoering mag slechts één keer van deze mogelijkheid gebruik gemaakt worden.
De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.
§ 4. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-94cd42a1a71ea52b01e0aabf (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 12/3.[1 § 1. Het is verboden voor een onderaannemer om het geheel van de opdracht dat hem werd toegewezen in onderaanneming te geven aan een andere onderaannemer. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de opdracht te behouden.
§ 2. Onverminderd artikel 2, § 3bis, van de wet van 10 april 1990 tot regeling van de private en bijzondere veiligheid, wordt de keten van onderaanneming voor de opdrachten in een fraudegevoelige sector die worden geplaatst door aanbestedende overheden als volgt beperkt:
1° als het een opdracht voor werken betreft die volgens zijn aard in een categorie wordt ingedeeld overeenkomstig artikel 4 van het koninklijk besluit van 26 september 1991 tot vaststelling van bepaalde toepassingsmaatregelen van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken, mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer, de onderaannemer van het tweede niveau en de onderaannemer van het derde niveau;
2° als het een opdracht voor werken betreft die volgens zijn aard in een ondercategorie wordt ingedeeld overeenkomstig artikel 4 van het voormelde koninklijk besluit van 26 september 1991, mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau;
3° als het een opdracht voor diensten betreft in een fraudegevoelige sector mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau.
Onverminderd artikel 78/1 is in de volgende gevallen echter één bijkomend niveau van onderaanneming mogelijk:
1° wanneer zich omstandigheden voordoen die redelijkerwijze niet voorzienbaar waren bij de indiening van de offerte, die niet konden worden ontweken en waarvan de gevolgen niet konden worden verholpen door de ondernemers, niettegenstaande al het nodige daartoe werd gedaan en voor zover deze omstandigheden schriftelijk kenbaar gemaakt worden aan de aanbestedende overheid binnen de dertig dagen nadat ze zich hebben voorgedaan; of
2° mits voorafgaandelijk schriftelijk akkoord van de aanbestedende overheid.
Wanneer het een opdracht van werken betreft en de opdrachtnemer om het in tweede lid, 2°, bedoelde akkoord van de aanbestedende overheid verzoekt, voegt hij een attest toe waaruit blijkt dat de betreffende onderaannemer over de erkenning beschikt. Zoniet verschaft hij een kopij van de in artikel 6 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde beslissing dat, in hoofde van de betreffende onderaannemer, voldaan is aan de erkenningsvoorwaarden, dan wel aan de vereisten inzake gelijkwaardigheid van een erkenning. De aanbestedende overheid ziet dit attest of deze beslissing na.
Worden niet beschouwd als onderaannemer voor de toepassing van dit artikel :
1° de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke handelsvennootschap;
2° leveranciers van goederen, zonder bijkomende plaatsings- of installatiewerken;
3° de organismen of instellingen die controle of certificatie uitvoeren;
4° uitzendkantoren in de zin van wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
§ 3. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-7395662c4aeb2fd583ec1204 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-595fd861f69752e3d9d379a7 (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 8.Wanneer [1 ...]1 door het in aanmerking nemen van een [1 variante of optie]1 een opdracht voor leveringen een opdracht voor diensten is geworden of omgekeerd, blijven de volgens de opdrachtdocumenten geldende uitvoeringsbepalingen in principe toepasselijk op de opdracht. Evenwel, in de mate dat de toepassing van één of meer van die bepalingen hierdoor onmogelijk zou worden, kan dit aanleiding geven tot wijzigingen die desgevallend in een bijakte worden opgenomen.
----------
(1)<KB 2017-06-22/01, art. 8, 004; Inwerkingtreding : 30-06-2017>
Afwijkingen en onbillijke bedingen
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### social-penal-code-2010 p-ca8ab964f76e25f7b00311ac (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 184/1/3.[1 De organisatie van de onderaanneming in het kader van overheidsopdrachten
```

### social-penal-code-2010 p-cb5d25fba466333dc76c201f (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in
strijd met het koninklijk besluit van 14 januari 2013 tot bepaling van de algemene uitvoeringsregels van de
overheidsopdrachten, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen
medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie
van de uitvoering van deze overeenkomst heeft behouden.
```

### social-penal-code-2010 p-7ef1d5d5bb39d0117b6ed12a (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer
in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber,
die, in strijd met het koninklijk besluit van 14 januari 2013 tot bepaling van de algemene uitvoeringsregels van de
overheidsopdrachten, in strijd met het verbod op onderaanneming op een bijkomend niveau, de in artikel 12/3, §
2, 1°, van het voormelde koninklijk besluit, bedoelde werken, toegewezen door de aanbestedende overheid aan
de aanbesteder, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.
```

### social-penal-code-2010 p-5722fff3851f343155f22b92 (cited by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
§ 3. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het tweede niveau, elke
onderaannemer in de onderaannemingsketen na de onderaannemer van het tweede niveau, hun aangestelde of
hun lasthebber, die, in strijd met het koninklijk besluit van 14 januari 2013 tot bepaling van de algemene
uitvoeringsregels van de overheidsopdrachten, in strijd met het verbod op onderaanneming op een bijkomend
niveau, de in artikel 12/3, § 2, 2° of 3°, van het voormelde koninklijk besluit, bedoelde werken of diensten,
toegewezen door de aanbestedende overheid aan de aanbesteder, in onderaanneming hebben gegeven, buiten
de door de Koning toegestane situaties.]1
[2 § 4. Voor de in de paragrafen 2, 3 en 4 bedoelde inbreuken kan de rechter bovendien de straffen bepaald in
de artikelen 106 en 107 uitspreken.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 176, 068; Inwerkingtreding : 21-07-2024>
(2)<W 2026-03-16/16, art. 48, 073; Inwerkingtreding : 11-04-2026>
```

### social-penal-code-2010 p-6e733b3694634c28b98fb2bd (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 184/1/4.[1 De organisatie van de onderaanneming in het kader van concessieovereenkomsten
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-331119b4c763d37c1ad1606e (context by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 159.De prijs van de prestaties die tijdens een aan de dienstverlener te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8857)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de opdrachtnemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-b07fee028369b1d79dd3ff01 (context by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 159. Er wordt verwezen naar de commentaar bij artikel 94.
Betalingen
```

### procurement-execution-rules-2013 p-7d8d94b8db659348fe40e5df (cited by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 160. Dit artikel neemt de inhoud over van artikel 15, § 2, 2°, van de Algemene aannemingsvoorwaarden, betreffende de regels voor de betaling van de diensten.
Overeenkomstig Richtlijn 2011/7/EU wordt nu voorzien in een termijn van dertig dagen voor het uitvoeren van de betaling.
Overeenkomstig artikel 4, § 4, van Richtlijn 2011/7/EU bedraagt de betalingstermijn maximaal zestig dagen voor de aanbestedende overheden die gezondheidszorg verstrekken, zij het enkel voor de diensten verbonden aan die specifieke activiteit. Voor de rechtvaardiging van deze uitzondering wordt verwezen naar de commentaar bij artikel 95.
Het laatste lid bepaalt de maximale betalingstermijn ingeval niet in een verificatie is voorzien.
HOOFDSTUK 7. - Slotbepalingen
De artikelen 161 en 162 bevatten de slotbepalingen. De aandacht wordt erop gevestigd dat de datum van inwerkingtreding van dit besluit later door de Koning zal worden bepaald. Voor wat de wet van 15 juni 2006 betreft zou deze datum moeten samenvallen met de datum van inwerkingtreding van de andere uitvoeringsbesluiten van deze wet.
Ik heb de eer te zijn,
Sire,
van Uwe Majesteit,
de zeer eerbiedige
en zeer getrouwe dienaar,
De Eerste Minister,
E. DI RUPO
Advies 51.586/1/V van 2 augustus 2012 van de afdeling Wetgeving van de Raad van State
De Raad van State, afdeling Wetgeving, eerste vakantiekamer, op 22 juni 2012 door de Eerste Minister verzocht hem, binnen een termijn van dertig dagen, verlengd tot 10 augustus 2012, van advies te dienen over een ontwerp van koninklijk besluit 'tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten en van de concessies voor openbare werken', heeft het volgende advies gegeven :
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
Strekking van het ontwerp
2. Het om advies voorgelegde ontwerp van koninklijk besluit strekt ertoe de algemene uitvoeringsregels van overheidsopdrachten en van concessies voor openbare werken te bepalen. De ontworpen regeling is niet op alle overheidsopdrachten en concessies voor openbare werken van toepassing, doch enkel op welbepaalde categorieën ervan en bovendien is de toepassing van de ontworpen regeling in bepaalde gevallen afhankelijk van het geraamde bedrag van de opdracht.
2.1. De overheidsopdrachten in de zogeheten " klassieke sectoren " en in de zogeheten " speciale sectoren ", bedoeld in respectievelijk de titels II en III van de wet van 15 juni 2006 'overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten' vallen in beginsel onder de toepassing van de ontworpen regeling. Dat is ook het geval voor de overheidsopdrachten, bedoeld in titel 2 van de wet van 13 augustus 2011 'inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied'. (1)
Opdrachten, zoals die welke worden bedoeld in titel IV van de wet van 15 juni 2006 (2) en in titel 3 van de wet van 13 augustus 2011 (3) vallen daarentegen niet onder toepassing van de ontworpen regeling.
```

### procurement-execution-rules-2013 p-09f377fdc4b252bf4071ff07 (context by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62; excerpt; retrieve the complete passage with source.passages)

```text
2.2. Het ontworpen koninklijk besluit is luidens artikel 5, § 2, van het ontwerp " in zijn geheel toepasselijk op de opdrachten waarvan het geraamde bedrag groter is dan 30.000 euro ". Voor de opdrachten waarvan het geraamde bedrag ligt tussen 8.500 en 30.000 euro, en voor de opdrachten die binnen het toepassingsgebied van titel III van de wet van 15 juni 2006 vallen en waarvan het geraamde bedrag tussen 17.000 en 30.000 euro is gesitueerd, is het ontwerp niet in zijn geheel van toepassing, maar zijn enkel welbepaalde artikelen ervan van toepassing. (4) Het ontworpen besluit is niet toepasselijk op de opdrachten waarvan het geraamde bedrag kleiner is dan 8.500 euro, welk bedrag tot 17.000 euro wordt opgetrokken voor de opdrachten die onder het toepassingsgebied van titel III van de wet van 15 juni 2006 vallen. (5)
3. Benevens algemene uitvoeringsregels bevat het ontwerp een aantal toepassingsregels die, ongeacht het geraamde bedrag van de opdracht, gelden voor specifieke types van overheidsopdracht. (6)
4. Het ontwerp bevat bepalingen die verplicht van toepassing zijn, benevens bepalingen die dat niet zijn. In het laatste geval kunnen de bepalingen waarvan niet op verplichte wijze toepassing moet worden gemaakt, door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht. (7)
5. Het ontworpen besluit is bestemd om - mettertijd en in de hiervoren beschreven mate - in de plaats te komen van de regeling die momenteel is vervat in het koninklijk besluit van 26 september 1996 'tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten en van de concessies voor openbare werken' dat is tot stand gebracht ter uitvoering van de wet van 24 december 1993 'betreffende de overheidsopdrachten en sommige opdrachten voor aanneming van werken, leveringen en diensten'.
Zoals in het verslag aan de Koning bij het ontwerp wordt verduidelijkt, hebben de stellers van het ontwerp zich bij het bepalen van de uitvoeringsregels in ruime mate laten inspireren door het voornoemde koninklijk besluit, maar hebben zij dat laatste niettemin ook op bepaalde punten herzien op zowel vormelijk als inhoudelijk vlak.
5.1. Vormelijk krijgt de ontworpen tekst een nieuwe structuur waarin de huidige opdeling van het koninklijk besluit van 26 september 1996 wordt verlaten. Het dispositief van het laatstgenoemde koninklijk besluit bevat, enerzijds, de basisbepalingen voor het uitvoeren van overheidsopdrachten in het algemeen en, anderzijds, een aantal aanvullende bepalingen inzake specifieke soorten overheidsopdrachten. Daarnaast bevat het koninklijk besluit een bijlage met " Algemene aannemingsvoorwaarden " waarin de uitvoering van overheidsopdrachten meer in detail wordt geregeld. Anders dan wat in het koninklijk besluit van 26 september 1996 het geval is, krijgt het geheel van de uitvoeringsregels nu een plaats in het dispositief van het ontworpen besluit en wordt niet in een bijlage voorzien.
Het ontwerp bevat zeven hoofdstukken die bestaan uit een aantal algemene bepalingen (hoofdstuk 1), bepalingen toepasselijk op alle opdrachten (hoofdstuk 2), specifieke bepalingen voor opdrachten voor werken (hoofdstuk 3), voor concessies voor openbare werken (hoofdstuk 4), voor opdrachten voor leveringen (hoofdstuk 5) en voor opdrachten voor diensten (hoofdstuk 6), en ook nog uit de slotbepalingen (hoofdstuk 7).
Binnen de nieuwe structuur is ook de ordening van de in het koninklijk besluit van 26 september 1996 voorkomende bepalingen die in het ontwerp worden hernomen, gewijzigd.
5.2. Wat de inhoudelijke aanpassingen betreft, moet worden opgemerkt dat een aantal bepalingen van het koninklijk besluit van 26 september 1996 niet zijn hernomen. In het verslag aan de Koning wordt in dat verband verduidelijkt dat het de bedoeling is om inhoudelijk " enkel de regels over [te nemen] die een algemene draagwijdte hebben in de zin dat ze zonder onderscheid voor alle aan dit ontwerp onderworpen aanbestedende overheden en overheidsbedrijven principieel toepasselijk moeten zijn aangezien ze noodzakelijk worden geacht in het kader van de uitvoering van de overheidsopdrachten en de concessies voor openbare werken ". Tevens is het zo dat sommige bepalingen van het koninklijk besluit van 26 september 1996 niet zijn hernomen in het ontwerp omdat het bepalingen betreft die reeds in acht zijn te nemen vóór de fase van de uitvoering van een overheidsopdracht en deze om die reden al zijn opgenomen in de zogeheten " plaatsingsbesluiten " van 15 juli 2011, 23 januari 2012 en 16 juli 2012. (8)
Andere bepalingen van het koninklijk besluit van 26 september 1996 worden wel overgenomen, zij het in een gewijzigde vorm, of worden aangevuld. De reden daarvoor is onder meer dat met het ontwerp ook de omzetting in het interne recht wordt beoogd van sommige bepalingen van Richtlijnen 2000/35/EG (9) en 2011/7/EU (10) (11).
Het ontwerp bevat tot slot ook een aantal geheel nieuwe bepalingen. (12)
6. Overeenkomstig artikel 161 van het ontwerp zal het ontworpen besluit in werking treden op een door de Koning te bepalen datum. Het verslag aan de Koning doet ervan blijken dat " wat de wet van 15 juni 2006 betreft [Y] deze datum [zou] moeten samenvallen met de datum van inwerkingtreding van de andere uitvoeringsbesluiten van deze wet ".
Rechtsgrond
7.1. Onder voorbehoud van hetgeen onder de volgende nummers zal worden opgemerkt in verband met de rechtsgrond van sommige bepalingen van het ontwerp, kan dit laatste worden geacht rechtsgrond te vinden in de artikelen 39 en 55, eerste lid, van de wet van 15 juni 2006, in de mate overheidsopdrachten worden beoogd die onder de toepassing vallen van de titels II of III van die wet. Artikel 35, eerste lid, van de wet van 13 augustus 2011 biedt rechtsgrond voor de bepalingen van het ontwerp die overheidsopdrachten betreffen als bedoeld in titel 2 van de betrokken wet.
7.2. Sommige bepalingen van het ontwerp vinden rechtsgrond in andere wetsbepalingen dan die welke worden vermeld onder 7.1, afhankelijk van de
[... 397 more characters]
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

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

### royal-decree-2001-01-25 p-1acbc3dbaac192f185b169d8 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0)

```text
14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de
Pagina 30 van 37 Copyright Belgisch S taatsblad 18-04-2023
nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)
water te worden geplaatst.
Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te
worden gebruikt, wanneer de betamelijkheid zulks vereist.
14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten
onderling met elkaar in verbinding te staan.
14. c. Toiletten en wasgelegenheid.
De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,
kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels.
Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te
worden gebruikt.
15. Verpozingsruimten en onderkomens.
15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het
werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de
werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens.
15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een
gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning.
15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere
```

### royal-decree-2001-01-25 p-4bf56afcac5089d123a6d1d7 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden.
15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een
ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt.
Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal
werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van
werknemers van beide seksen.
15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-
rokers te beschermen tegen de door tabaksrook veroorzaakte overlast.
16. Zwangere vrouwen en zogende moeders.
Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden
te gaan liggen om uit te rusten.
17. Gehandicapte werknemers.
Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte
werknemers.
Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die
door gehandicapte werknemers worden gebruikt en werkplekken waar zij rechtstreeks werkzaam zijn.
18. Voorschriften van uiteenlopende aard.
18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door
afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn.
18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de
```

### royal-decree-2001-01-25 p-6fa04e9e4ef69b239f221ec0 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen
beschikken.
18. c. De werknemers dienen :
- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;
- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen
bereiden.
Art. 2N3. Deel B. - Specifieke minimumvoorschriften voor de werkplekken op bouwplaatsen.
Inleidende opmerking.
Indien specifieke omstandigheden zulks vereisen, moet de indeling van de minimumvoorschriften in twee
afdelingen, zoals hierna is gedaan, niet bindend worden geacht.
Afdeling I. - Werkplekken in ruimten op de bouwplaatsen.
1. Stabiliteit en stevigheid.
De ruimten moeten een constructie en een stabiliteit bezitten die aangepast zijn aan de aard van het gebruik dat
ervan wordt gemaakt.
2. Deuren van nooduitgangen.
De deuren van nooduitgangen dienen naar buiten open te gaan.
Deze deuren moeten op zodanige wijze zijn gesloten dat ze gemakkelijk en onmiddellijk kunnen worden geopend
door iedereen die ze in geval van nood moet gebruiken.
Schuif- en draaideuren mogen niet als nooduitgang worden gebruikt.
3. Ventilatie.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-1a299f10fdf08b88d0bd075a (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-92450aa4-8507-4947-b844-562054873c27)

```text
hen geschikte kleedruimten beschikbaar gesteld te worden.
De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn.
14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel
hun werkkleding alsmede hun eigen kleding en persoonlijke eigendommen kunnen laten drogen en deze achter
slot en grendel kunnen opbergen.
Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding
en persoonlijke eigendommen afzonderlijk te kunnen worden bewaard.
14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen
gescheiden te worden gebruikt.
14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke
werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen
achter slot en grendel kan bewaren.
14. b. Douches en wastafels.
14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er
voldoende geschikte douches ter beschikking van de werknemers te worden gesteld.
Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen
gescheiden te worden gebruikt.
14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder
belemmeringen en onder passende hygiënische omstandigheden toilet te maken.
De douchecellen dienen van warm en koud stromend water te zijn voorzien.
```

### royal-decree-2001-01-25 p-8c2eb12451fe3457205a30cb (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om
eerste hulp te verlenen.
Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling
onwel worden, te kunnen vervoeren voor medische verzorging.
13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,
dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp.
13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en
de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te
zijn.
Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en
gezondheidssignalering op het werk.
13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp
aanwezig te zijn.
Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn.
Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn
aangegeven.
14. Sanitaire voorzieningen.
14. a. Kleedkamers en garderobekasten.
14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of
betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor
```

### royal-decree-2001-01-25 p-8056ac40b95752eb359bcd1d (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
Wanneer op deze verkeersroutes vervoermiddelen worden gebruikt, dient voor de andere op de bouwplaats
aanwezige personen een voldoende veiligheidsafstand in acht te worden genomen of dienen passende
beschermende maatregelen te worden getroffen.
De routes dienen duidelijk te worden gemarkeerd, regelmatig gecontroleerd en onderhouden.
10. c. De voor voertuigen bestemde verkeersroutes dienen op voldoende afstand te zijn gelegen van deuren,
poorten, doorgangen voor voetgangers, gangen en trappen.
10. d. Indien de bouwplaats zones bevat waarvoor een beperkte toegang geldt, dienen deze zones te worden
uitgerust met voorzieningen die verhinderen dat onbevoegde werknemers deze zones betreden.
Er dienen de nodige maatregelen te worden getroffen om werknemers die gevarenzones mogen betreden te
beschermen.
Gevarenzones dienen zeer duidelijk gemarkeerd te worden.
11. Laadplatforms en -hellingen.
11. a. Laadplatforms en -hellingen dienen aangepast te zijn aan de omvang van de te vervoeren lasten.
11. b. Laadplatforms dienen over ten minste één uitgang te beschikken.
11. c. Laadhellingen dienen zo veilig te zijn dat werknemers er niet ten val kunnen komen.
12. Bewegingsruimte op de werkplek.
Het oppervlak van de werkplek moet zodanig zijn ingedeeld dat de werknemers rekening houdend met de
aanwezige noodzakelijke uitrusting of materialen, voldoende bewegingsvrijheid voor hun werkzaamheden
hebben.
13. Eerste hulp.
```

### royal-decree-2001-01-25 p-01f5bedfc59dda7a7a2c1483 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Indien klimaatregelings- of mechanische ventilatie-inrichtingen worden gebruikt moeten deze zodanig
functioneren dat de werknemers niet aan hinderlijke luchtstromen worden blootgesteld.
Stortplaatsen van vuil en verontreinigingen die als gevolg van de vervuiling van de in te ademen lucht een direct
gevaar voor de gezondheid van de werknemers kunnen opleveren, dienen snel te worden verwijderd.
4. Temperatuur.
4. a. De temperatuur van verpozingsruimten, ruimten voor personeelsleden die avond- of nachtdienst hebben,
sanitaire ruimten, kantines en ruimten voor eerste hulp dient op de specifieke bestemming van deze ruimten te
worden afgestemd.
4. b. Ramen, bovenlichten en glazen wanden dienen zodanig te worden geconstrueerd dat, rekening houdende
Pagina 31 van 37 Copyright Belgisch S taatsblad 18-04-2023
met de aard van het werk en het gebruik van de ruimte, een te grote zonsinstraling kan worden voorkomen.
5. Natuurlijke en kunstverlichting.
De werkplaatsen dienen zoveel mogelijk met voldoende natuurlijk licht te worden verlicht en uitgerust te zijn met
voorzieningen voor kunstverlichting die geschikt zijn om de veiligheid en de gezondheid van de werknemers te
beschermen.
6. Vloeren, muren en plafonds van de ruimten.
6. a. De vloeren van de ruimten mogen geen oneffenheden, gaten of gevaarlijke hellingen vertonen; zij moeten
vast, stabiel en niet glad zijn.
6. b. De oppervlakken van vloeren, muren en plafonds in de ruimten moeten gereinigd en afgekrabd kunnen
worden om de juist hygiënische omstandigheden te bereiken.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-b8ea87726c4f20cd0f5d49b5 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de
bouwplaats, wat betreft :
1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,
uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.
2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze
bedoeld in artikel 26, § 2.
Op tijdelijke of mobiele bouwplaatsen waar meerdere bouwdirecties belast met de uitvoering actief zijn, valt de in
het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats
uitvoert.
```

### royal-decree-2001-01-25 p-ebbae33986fe27251a586b60 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken
op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten
minste de in de bijlage II van dit besluit opgesomde gegevens.
Een kopie van de voorafgaande kennisgeving moet zichtbaar op de bouwplaats op een voor het personeel
gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de
werken.
```

### royal-decree-2001-01-25 p-54e4f87b862630a24c939b9b (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de
opdracht en de datum van de effectieve aanvang der werken niet toelaat om de kennisgeving binnen de door
```

### royal-decree-2001-01-25 p-b06044e98c13158106d3f079 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan
de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van
de werken bij wijze van een geschikt middel.
Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel
gemakkelijk toegankelijke plaats, ten laatste de dag zelf van het begin van de werken.
De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit.
Onderafdeling III. - De overdracht, de terbeschikkingstelling en de opvraging van het postinterventiedossier.
```

### royal-decree-2001-01-25 p-396facc136866264919b5af9 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 48. Teneinde de nieuwe eigenaar inzonderheid toe te laten zijn toekomstige verplichtingen als
opdrachtgever van eventuele latere werken aan het bouwwerk uit te oefenen, overhandigt de persoon of
overhandigen de personen, die, bij elke gehele of gedeeltelijke overdracht van het bouwwerk, het bouwwerk
afstaan of overdragen, het postinterventiedossier aan de nieuwe eigenaar.
Deze overhandiging wordt in de akte die de overdracht bevestigt, opgetekend.
(In de gevallen van een overdracht van een bouwwerk of een deel ervan op het ogenblik dat de tijdelijke of
mobiele bouwplaats voor dit bouwwerk nog niet beëindigd is, wordt in de akte die de overdracht bevestigt,
vermeld dat de persoon die het bouwwerk afstaat of overdraagt, zich ertoe verbindt het postinterventiedossier
aan de nieuwe eigenaar te overhandigen, zodra de voorlopige oplevering, of bij ontstentenis, de oplevering van
het bouwwerk heeft plaats gehad.) <KB 2006-03-22/45, art. 5, 006; Inwerkingtreding : 22-04-2006>
Tevens houdt elke eigenaar van het geheel of een gedeelte van het bouwwerk een exemplaar van het
postinterventiedossier ter beschikking van elke persoon die hierin als opdrachtgever van latere werken aan het
bouwwerk mag optreden, inzonderheid, een huurder.
```

### royal-decree-2001-01-25 p-8fe690d4d0eedaf156ac250f (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de identificatie van de gebruikte materialen.
Deel D.
Samenstelling van de coördinatiestructuur gedefinieerd in artikel 3, 9°.
De coördinatiestructuur is samengesteld uit :
1° de opdrachtgever of zijn vertegenwoordiger;
2° de coordinator-verwezenlijking;
3° de aanwezige aannemers of hun vertegenwoordigers;
4° de bouwdirectie belast met de uitvoering;
5° de bouwdirectie belast met de controle op de uitvoering;
6° een vertegenwoordiger van elk comité voor preventie en bescherming op het werk, of bij ontstentenis, van
elke syndicale afvaardiging van de op de bouwplaats aanwezige aannemers;
7° indien nodig, de preventieadviseurs van de opdrachtgever en van de op de bouwplaats aanwezige
aannemers;
8° twee vertegenwoordigers van het comité voor Preventie en Bescherming op het werk van de onderneming
van de opdrachtgever, wanneer de tijdelijke of mobiele bouwplaats gelegen is in een instelling of een site waar de
opdrachtgever personeel tewerkstelt en waarvoor hij zulk comité heeft opgericht;
9° iedere andere persoon die door de opdrachtgever wordt uitgenodigd.
```

### royal-decree-2001-01-25 p-e6cbc79bc1407d213b786a00 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
----------
(1)<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>
Art. N2. Bijlage II. - Voorafgaande kennisgeving bedoeld in artikel 45.
1. Datum van de mededeling : ............................................
2. Volledig adres van de bouwplaats : ...................................
3. Opdrachtgever(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
4. Aard van het bouwwerk : ..............................................
5. Bouwdirectie(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
6. Coordinator(en) inzake veiligheid en gezondheid tijdens de
uitwerkingsfase van het ontwerp van het bouwwerk [naam/namen,
adres(sen) en telefoon- en faxnummer(s)] : ...........................
7. Coordinator(en) inzake veiligheid en gezondheid tijdens de
verwezenlijkingsfase van het bouwwerk [naam/namen, adres(sen)
en telefoon- en faxnummer(s)] : ......................................
8. Vermoedelijke datum van aanvang der werkzaamheden op de
bouwplaats : .........................................................
9. Vermoedelijke duur van de werkzaamheden op de bouwplaats : ...........
10. Vermoedelijk maximumaantal werknemers op de bouwplaats : ............
```

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-2ac04420af2993712dc95de3 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
3. Vluchtroutes en nooduitgangen.
3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een
veiligheidszone te voeren.
Pagina 28 van 37 Copyright Belgisch S taatsblad 18-04-2023
3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden
geëvacueerd.
3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de
bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal
personen dat zich aldaar kan ophouden.
3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de
bepalingen betreffende de veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden
aangebracht.
3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen
vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt.
3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een
veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit.
4. Brandmelding en -bestrijding.
4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de
aanwezige uitrusting, de fysische en chemische eigenschappen van de aanwezige stoffen of materialen alsmede
```

### royal-decree-2001-01-25 p-e8cb313977550c4d27c88053 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 26. § 1. Ongeacht de voorziene preventiemaatregelen, is het opstellen en bijhouden van een veiligheids- en
gezondheidsplan steeds verplicht voor de tijdelijke of mobiele bouwplaatsen (waarvoor een coördinator-ontwerp
of een coördinator-verwezenlijking moet worden aangesteld en) waar één of meer van de volgende
werkzaamheden uitgevoerd worden : <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
1° werkzaamheden, zoals bedoeld in het tweede lid, die de werknemers aan gevaren van bedelving, wegzinken
of vallen blootstellen, gevaren die bijzonder vergroot worden door de aard van de werkzaamheden of van de
toegepaste procédés of door de omgeving van de arbeidsplaats of de werken;
2° werkzaamheden die de werknemers blootstellen aan chemische of biologische agentia die een bijzonder
risico voor de gezondheid en de veiligheid van de werknemers inhouden;
3° elk werk met ioniserende stralingen waarvoor de aanwijzing van gecontroleerde of bewaakte zones zoals
bepaald in artikel 2 van het koninklijk besluit van 28 februari 1963 houdende algemeen reglement op de
bescherming van de bevolking en van de werknemers tegen het gevaar van de ioniserende stralingen, vereist is;
4° werkzaamheden in de nabijheid van elektrische hoogspanningslijnen of -kabels (of van leidingen onder een
inwendige druk van 15 bar of meer); <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
5° werkzaamheden die de werknemers blootstellen aan een risico op verdrinking;
6° ondergrondse werken en tunnelwerken;
7° werkzaamheden met duikuitrusting;
8° werkzaamheden onder overdruk;
9° werkzaamheden waarbij springstoffen worden gebruikt;
10° werkzaamheden in verband met de montage of demontage van (zware) geprefabriceerde elementen. <KB
```

### royal-decree-2001-01-25 p-812995b097f33e6cce53d502 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
Voor de toepassing van het eerste lid, 1° worden inzonderheid als bijzonder vergrote gevaren beschouwd :
a) het graven van sleuven of putten van meer dan 1,20 m diepte en het werken aan of in deze putten;
b) het werken in de onmiddellijke nabijheid van materialen zoals drijfzand of slib;
c) het werken met een valgevaar van een hoogte van 5 m of meer.
```

### royal-decree-2001-01-25 p-dd0c419931ba278b48d23e00 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
§ 2. (Voor de tijdelijke of mobiele bouwplaatsen waarvoor een coördinator-ontwerp of een coördinator-
verwezenlijking moet worden aangesteld, is het opstellen en het bijhouden van een veiligheids- en
gezondheidsplan bovendien verplicht wanneer de omvang van de bouwplaats van aard is dat :
1° hetzij, de vermoedelijke duur van de werkzaamheden langer is dan dertig werkdagen en waar op één of meer
ogenblikken meer dan twintig werknemers tegelijkertijd aan het werk zijn;
2° hetzij, het vermoedelijke werkvolume groter is dan 500 mandagen.) <KB 2005-01-19/31, art. 20, 004;
Inwerkingtreding : 27-01-2005>
Voor de bepaling van de omvang van tijdelijke of mobiele bouwplaatsen die het voorwerp uitmaken van een
Pagina 11 van 37 Copyright Belgisch S taatsblad 18-04-2023
continue opdracht of van een pakket opdrachten zonder onderling verband, wordt het geheel van de werken die
een onderling verband hebben, als een afzonderlijke tijdelijke of mobiele bouwplaats beschouwd.
```

### royal-decree-2001-01-25 p-88f22802df89078f9b211037 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
§ 3. (Voor de andere tijdelijke of mobiele bouwplaatsen dan deze bedoeld in § 1 en § 2 en waarvoor een
coördinator-ontwerp of een coördinator-verwezenlijking moet worden aangesteld, is het opstellen en bijhouden
van een veiligheids- en gezondheidsplan of een schriftelijke overeenkomst verplicht overeenkomstig de
bepalingen van artikel 27, § 2, respectievelijk artikel 29.) <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-
01-2005>
```


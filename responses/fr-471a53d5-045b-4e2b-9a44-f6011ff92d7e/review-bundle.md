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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-05d437e1-cc45-4f66-b178-1580205c754c

- inputSha256: `34d8b23003d7105570bd6042d00c855505f2398b6ac5296a7abd5c6a72fe742c`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-6c3a5a796689cd9026f09878 (context), vat-royal-decrees-fisconet-collection-2026-02/p-b4d9c72d026feba0b73018b2 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a80914146890347bdb8b39e7 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f32d216ce5d18a35607c7f36 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-81b4393afa584d062d51658b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a522126a276668ca13d2bfa2 (context), vat-royal-decrees-fisconet-collection-2026-02/p-26e3d923dbdf881764266403 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a06b51c28954ff75ffe09610 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05d437e1-cc45-4f66-b178-1580205c754c","kind":"deadline","title":"Royal decree no. 3 arts. 3-4 (art. 3 text from 1 January 2026): to deduct, the taxable person must hold a compliant invoice (or for reverse-charge operations an invoice or the art. 9 self-document, and report the tax due); deduction is exercised globally per return period, and when formalities are completed late (for example a late invoice) in the return for that period or a later return filed before the end of the third calendar year after the tax became chargeable","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b4d9c72d026feba0b73018b2","quote":"Texte à partir du 01.01.2026"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a80914146890347bdb8b39e7","quote":"1° pour la taxe grevant les biens et les services qui lui ont été fournis, détenir une facture émise"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a80914146890347bdb8b39e7","quote":"conformément aux articles 53, § 2 ou § 2bis et 53decies, § 2, du Code, et contenant les mentions visées à"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f32d216ce5d18a35607c7f36","quote":"7° pour la taxe grevant les opérations pour lesquelles il est tenu, par application de l’article 51, § 2, alinéa 1er,"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f32d216ce5d18a35607c7f36","quote":"le document visé à l’article 9, § 1er, de l’arrêté royal n° 1 relatif aux mesures tendant à assurer le paiement"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-81b4393afa584d062d51658b","quote":"§ 2. Par dérogation au § 1er, dans les cas visés à l'article 13 de l'arrêté royal n° 1 relatif aux mesures tendant"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-26e3d923dbdf881764266403","quote":"L'assujetti exerce globalement son droit à déduction en imputant sur le total des taxes dues pour une période"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-26e3d923dbdf881764266403","quote":"subséquente, déposée avant l'expiration de la troisième année civile qui suit celle durant laquelle la taxe à"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-26e3d923dbdf881764266403","quote":"4, § 1er, de l'arrêté royal n° 1, du 29 décembre 1992, ce droit est exercé dans la déclaration relative à la"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-26e3d923dbdf881764266403","quote":"(Le texte, uniquement en français, de l’AR n° 3, art. 4, alinéa 2, est modifié à partir du 01.01.2013"}],"actor":{"text":"Taxable person exercising its right to deduct.","evidenceIds":["e2"]},"action":{"text":"Holds the required invoice or document and exercises deduction globally in the return.","evidenceIds":["e2","e3","e7"]},"conditions":[{"text":"For reverse-charge operations under VAT Code art. 51, § 2 etc.: an invoice or, failing one, the art. 9 self-document, and the tax due reported in the return.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"For simplified invoices (royal decree no. 1 art. 13) deduction follows ministerial conditions.","evidenceIds":["e6"]}],"timing":[{"text":"Late formalities, especially an invoice issued after the art. 4, § 1 deadline: deduction in the return of the period the formalities are met or a later return filed before the end of the third calendar year after the tax became chargeable.","evidenceIds":["e9","e8"]},{"text":"Art. 3 text from 1 January 2026 according to the publisher.","evidenceIds":["e1"]}],"limitations":["Research package rq-37851277a9be88ea7fa0ac5834dbc17d.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Whether the art. 20 construction reverse charge is covered by the art. 51, § 2 reference in 7° was not established; the art. 9 document of royal decree no. 1 explicitly covers art. 20.","For Flie: a late invoice delays the customer's deduction; this supports reminders to invoice on time, without blocking.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e10"],"note":"Art. 3 of royal decree no. 3 is printed in its text from 1 January 2026, the latest start among the quoted articles; the note on art. 4 gives 1 January 2013. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496

- inputSha256: `7b28bb0ba2c850d10aad50f2ac1d972fa40af166716cf2a7f04f0c601d867016`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-318c3bbddf21c2cd19625114 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-438615809ea8189c9384fcc4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-690f76a43af3372e175fc2a9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-e95179e4daab693c0d3daa62 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-49b5abd89cb1a18285cb9e9e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-3592ac0a84f548cd6022d226 (context), vat-royal-decrees-fisconet-collection-2026-02/p-9a31d85bce4f133c1f2f3614 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-7db1baaa279066044fc67f10 (context), vat-royal-decrees-fisconet-collection-2026-02/p-f52833e3e663e87424465544 (context), vat-royal-decrees-fisconet-collection-2026-02/p-49920c5381e52abb68ac4a9a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d2383cd38fa26357f05ac868 (context), vat-royal-decrees-fisconet-collection-2026-02/p-85df159a46fefb2d4568ddee (context), vat-royal-decrees-fisconet-collection-2026-02/p-5a6eb3f4f433569347d7f6d7 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-674da04b5cd044c355157305 (context), vat-royal-decrees-fisconet-collection-2026-02/p-5b557e5c7378437665ed2893 (context), vat-royal-decrees-fisconet-collection-2026-02/p-ad1d51391d5175782e3d1810 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f080fa8c8dc37d549af57322 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496","kind":"financial","title":"Royal decree no. 7 on imports, arts. 5, 7 and 45 (unofficial FisconetPlus coordination): import VAT is normally paid at customs clearance, but a business filing periodic VAT returns may obtain a written authorisation (decided within one month) to report it instead as VAT due in the return for the period of import, if it imports or will import, filed and paid all returns of the previous four calendar quarters and has no certain VAT debt from infringements; customs or the VAT administration may require a cash deposit","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-438615809ea8189c9384fcc4","quote":"La taxe due à l'importation est payée au moment de la déclaration pour la consommation"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e95179e4daab693c0d3daa62","quote":"une autorisation leur permettant de ne pas payer au moment de la déclaration pour\nla consommation la taxe exigible en raison de l'importation, pour autant que cette taxe soit comprise à titre\nde taxe due dans les déclarations périodiques susvisées."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e95179e4daab693c0d3daa62","quote":"Le titulaire d'une autorisation visée aux alinéas 1er et 2 ne peut plus acquitter la taxe due à l'importation de\nla manière prévue aux paragraphes 1er et 2."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-49b5abd89cb1a18285cb9e9e","quote":"les assujettis doivent avoir effectué une importation ou doivent pouvoir justifier d'une telle opération\nà l'avenir"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-49b5abd89cb1a18285cb9e9e","quote":"relatives aux opérations qu'ils ont effectuées depuis les quatre trimestres civils qui précèdent la\ndemande d'autorisation et ont acquitté la taxe dont ces déclarations constatent l'exigibilité"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-49b5abd89cb1a18285cb9e9e","quote":"ils ne sont pas redevables d'une dette d'impôt résultant d'infractions en matière de taxe sur la valeur\najoutée qui constitue une créance certaine, liquide et exigible"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9a31d85bce4f133c1f2f3614","quote":"L'autorisation visée au paragraphe 3 doit être demandée par écrit. Dans un délai d'un mois à compter\nde la date de la demande, l'autorisation est accordée si les conditions de son octroi sont réunies, ou la\ndemande est rejetée par une décision motivée."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-49920c5381e52abb68ac4a9a","quote":"la taxe due à l'importation doit être inscrite comme taxe due\ndans la déclaration périodique relative à la période au cours de laquelle l'importation a eu lieu."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5a6eb3f4f433569347d7f6d7","quote":"peuvent exiger un\ncautionnement en espèces, dont elles fixent le montant, dans les cas suivants"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5a6eb3f4f433569347d7f6d7","quote":"lorsque la taxe ne doit pas être payée au moment de la déclaration des biens"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ad1d51391d5175782e3d1810","quote":"(Le texte de l’AR n° 7, article 7, § 1er, § 1er, alinéa 1er, 1er tiret, est modifié (Art. 2, AR 06.11.2025, M.B. 19.11.2025, p. 88235, Numac\n2025008677) à partir du 01.12.2025"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-318c3bbddf21c2cd19625114","quote":"(Le texte de l’AR n° 7, article 5, § 1er, est modifié à partir du 01.07.2021"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5a6eb3f4f433569347d7f6d7","quote":"(Le texte de l’AR n° 7, article 45, alinéa 1er, phrase liminaire, est modifié à partir du 16.05.2014"}],"actor":{"text":"VAT taxable person that files periodic VAT returns and imports goods from outside the EU (for example tools or materials), other than one that must act through an approved representative.","evidenceIds":["e2"]},"action":{"text":"May ask in writing for an authorisation not to pay import VAT at customs clearance; with it, import VAT is entered as tax due in the periodic return for the period of the import and can no longer be paid at clearance.","evidenceIds":["e2","e3","e7","e8"]},"conditions":[{"text":"Without authorisation, import VAT is paid at the time of the customs declaration for free circulation (art. 5, § 1, context passage).","evidenceIds":["e1"]},{"text":"Conditions: it has imported or can justify a future import; it filed all periodic returns for the four calendar quarters before the request and paid the VAT due; it owes no certain, liquid and payable VAT debt from infringements.","evidenceIds":["e4","e5","e6"]},{"text":"Customs and the VAT administration may require a cash deposit of an amount they set, among others when the VAT is not paid at the time of the customs declaration.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The administration decides within one month of the request, granting it or rejecting it by reasoned decision.","evidenceIds":["e7"]}],"limitations":["Research package rq-021122226132fb24795c5e261b6b1554 (batch P1-069). Assigned passages p-e95179e4daab693c0d3daa62, p-49b5abd89cb1a18285cb9e9e, p-9a31d85bce4f133c1f2f3614, p-49920c5381e52abb68ac4a9a; art. 45 (p-5a6eb3f4f433569347d7f6d7) is in package rq-256f8c101dedc7772213d41aacf408aa; art. 5 § 1 (p-438615809ea8189c9384fcc4) was read as context.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports (coordination no. 9, last amended from 1 December 2025); art. 5 § 1 is marked as amended from 1 July 2021. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","The authorisation is commonly known by a form number; that name is not in the passages and is not used here. The parallel authorisation for approved representatives of non-established taxpayers (art. 5, § 3, second paragraph and § 4, second paragraph) is not restated.","For Flie: background only; Flie does not handle customs or VAT returns.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e11","e12","e13"],"note":"Art. 7 of royal decree no. 7 was last amended from 1 December 2025 (its § 1; the quoted § 2 may be older). Art. 5 was last amended from 1 July 2021 and art. 45 from 16 May 2014. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1047a272-376a-499f-8d51-6bd4d2dc9235

- inputSha256: `64954a84b5d56ef448780e658df18a041f47988655bedccdf22a92fe4994a9f1`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-f64f791b73d7098f91e37e86 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-3a188ce5641f9866f023146a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-8b2428f0edff55728a43f562 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f2155df82c96cc6c66329206 (context), vat-royal-decrees-fisconet-collection-2026-02/p-1c556d50e3e3e8ddfbb290de (context), vat-royal-decrees-fisconet-collection-2026-02/p-8e8c4ad337125be5a0cf0861 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-53e15c94525a8e2f85026b45 (context), vat-royal-decrees-fisconet-collection-2026-02/p-2dcf479a63bfc06b9638b523 (context), vat-royal-decrees-fisconet-collection-2026-02/p-a12d6a8ccbb8932b0bdee247 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-27fedc935397f5f955433953 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-aa002979271ad281f5ccb8f9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-e44a3123e3631afb13bbbb40 (context), vat-royal-decrees-fisconet-collection-2026-02/p-81db1d0359b655e9aa2cd765 (context), vat-royal-decrees-fisconet-collection-2026-02/p-e34ad3b039afca59c7b70466 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-befa5963b606e185aa395c9a (context), vat-royal-decrees-fisconet-collection-2026-02/p-e868aaadc8be0eb66e83cd45 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1047a272-376a-499f-8d51-6bd4d2dc9235","kind":"obligation","title":"French wording of the mandatory 6% VAT rate statement on invoices for renovation of dwellings over ten years old (table A rubric XXXI § 1, 5°) and for works on dwellings adapted for disabled persons (rubric XXXII § 1, 4°) and housing complexes for disabled persons (rubric XXXIII § 1, 3°) of royal decree no. 20: 'Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître que ...'","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"5° la facture émise par le prestataire de services, et le double qu'il conserve, constatent l'existence"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"des divers éléments justificatifs de l'application du taux réduit et portent la mention suivante :"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"\" Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à un"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"bâtiment d'habitation dont la première occupation a eu lieu au cours d'une année civile qui"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"précède d'au moins dix ans la date de la première facture relative à ces travaux, (2) qu'après"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"l'exécution de ces travaux, l'habitation est utilisée, soit exclusivement soit à titre principal"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"comme logement privé et (3) que ces travaux sont fournis et facturés à un consommateur final."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3a188ce5641f9866f023146a","quote":"Si au moins une de ces conditions n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8b2428f0edff55728a43f562","quote":"applicable et le client endossera, par rapport à ces conditions, la responsabilité quant au"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8b2428f0edff55728a43f562","quote":"paiement de la taxe, des intérêts et des amendes dus.\"."},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8e8c4ad337125be5a0cf0861","quote":"bâtiment d'habitation qui, après l'exécution de ces travaux, est spécialement adapté au"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8e8c4ad337125be5a0cf0861","quote":"logement privé d'une personne handicapée, (2) que ce bâtiment d'habitation est destiné à être"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a12d6a8ccbb8932b0bdee247","quote":"\" Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a12d6a8ccbb8932b0bdee247","quote":"complexes d'habitation destinés à être utilisés pour l'hébergement des personnes handicapées"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27fedc935397f5f955433953","quote":"conformément à l'alinéa 1er, 3°, décharge la responsabilité du prestataire de services par rapport aux"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8b2428f0edff55728a43f562","quote":"conformément à l'alinéa 1er, 5°, décharge la responsabilité du prestataire de services par rapport aux"},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8e8c4ad337125be5a0cf0861","quote":"conformément à l'alinéa 1er, 4°, décharge la responsabilité du prestataire de services par rapport aux"},{"id":"e19","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f64f791b73d7098f91e37e86","quote":"(Le texte de l’AR n° 20, Tableau A, rubrique XXXI, § 4, 3°, est inséré (Art. 52, L 18.07.2025, M.B. 29.07.2025, p. 63555, Numac :\n2025005578) à partir du 29.07.2025 (Art. 55, L 18.07.2025))"},{"id":"e20","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e34ad3b039afca59c7b70466","quote":"(Le texte de l’AR n° 20, Tableau A, Rubrique XXXII, § 1, 1°, c, et 3°, est modifié (Art. 18, L 27.12.2021, M.B. 31.12.2021 - Ed. 2, p. 127779,\nNumac: 2021034489. Errata, M.B. 10.02.2022, p. 9775) à partir du 01.01.2022 (Art. 19"},{"id":"e21","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e868aaadc8be0eb66e83cd45","quote":"(Le texte de l’AR n° 20, Tableau A, Rubrique XXXIII, § 1er, est modifié (Art. 31, L 23.11.2023, M.B. 01.12.2023, p. 111953, Numac :\n2023047474) à partir du 01.01.2024"}],"actor":{"text":"The service provider (contractor) applying the 6% rate under rubric XXXI, XXXII or XXXIII.","evidenceIds":["e1"]},"action":{"text":"States on the invoice and on the copy it keeps the elements justifying the reduced rate and the prescribed statement, which in French begins 'Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de la facture, le client est présumé reconnaître que ...' and ends with the 21% fallback and the client's liability for tax, interest and fines.","evidenceIds":["e1","e2","e3","e9","e10","e11"]},"conditions":[{"text":"Rubric XXXI text continues: '(1) les travaux sont effectués à un bâtiment d'habitation dont la première occupation a eu lieu au cours d'une année civile qui précède d'au moins dix ans la date de la première facture relative à ces travaux, (2) qu'après l'exécution de ces travaux, l'habitation est utilisée, soit exclusivement soit à titre principal comme logement privé et (3) que ces travaux sont fournis et facturés à un consommateur final.'","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Rubric XXXII statement names a dwelling specially adapted after the works to the private housing of a disabled person, intended to be let by a listed body; rubric XXXIII names housing complexes for disabled persons invoiced to the manager of the institution.","evidenceIds":["e12","e13","e14","e15"]}],"exceptions":[{"text":"Without collusion, the client's failure to contest the invoice in writing relieves the contractor of liability for the rate conditions (second paragraph of § 1 of rubrics XXXI, XXXII and XXXIII).","evidenceIds":["e17","e18","e16"]}],"timing":[{"text":"The client's contest period is one month from receipt of the invoice.","evidenceIds":["e3","e14"]}],"limitations":["Research package rq-61a08d1b53c0b884b17cc76695e72074 (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-3a188ce5641f9866f023146a, p-8b2428f0edff55728a43f562, p-8e8c4ad337125be5a0cf0861, p-a12d6a8ccbb8932b0bdee247, p-27fedc935397f5f955433953.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","Substance duplicates the Dutch-language propositions from the coordinated royal decree no. 20 (lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997 for rubric XXXI, lk-b4477854 for XXXII, lk-8769c1df for XXXIII); this proposition only records the French wording for French-language invoices.","The XXXII and XXXIII statements are quoted in part; the full French text is in the cited passages. The extraction keeps straight quotation marks; check punctuation against the Official Gazette before using the text as a fixed invoice phrase.","For Flie: if Flie ever produces invoices, the statement must come from a versioned template per language and rubric, chosen by the office; Flie must not choose the rate itself.","LR5 improvement 2026-12-11: the discharge clause of rubric XXXII, § 1, second paragraph (passage p-8e8c4ad337125be5a0cf0861) added to the exception, which named rubrics XXXI and XXXIII only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e19","e20","e21"],"note":"Latest start that the notes above the three rubrics of table A of royal decree no. 20 show: rubric XXXI was last amended from 29 July 2025 (only § 4, 3°, which is not quoted here), rubric XXXII from 1 January 2022 and rubric XXXIII, § 1, from 1 January 2024. The quoted invoice statement itself is probably older: the Dutch text dates it in rubric XXXI from 1 January 2022. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a03bbd5-2088-4173-8b97-1de00f8663f1

- inputSha256: `f9198cf629450f8cfabeff4729bdfaaf763a98dfbdc68167eb58f1d882b0625a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-dadccee36c77188614aa7084 (context), vat-royal-decrees-fisconet-collection-2026-02/p-8034927e497771840db3bb3c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d25aa88322c644cc7617833d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-b91e61049310f3d04325f324 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-c4e67538d675d6755c3383f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a03bbd5-2088-4173-8b97-1de00f8663f1","kind":"definition","title":"Royal decree no. 3 arts. 6-8 (art. 6 text from 20 February 2026): capital goods are goods, real rights and services used durably as working tools or means of operation whose deduction is subject to revision under VAT Code art. 48, § 2, excluding packaging, small equipment, small tools and office supplies meeting ministerial criteria; tax on repair, maintenance, spare parts and rental of capital goods is not subject to revision","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8034927e497771840db3bb3c","quote":"Texte à partir du 20.02.2026"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8034927e497771840db3bb3c","quote":"Sont visés à l'alinéa 1er, les biens corporels, les droits réels visés à l'article 9, alinéa 2, 2°, du Code et les"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8034927e497771840db3bb3c","quote":"services destinés à être utilisés d'une manière durable comme instruments de travail ou moyens"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8034927e497771840db3bb3c","quote":"Ne sont pas visés à l'alinéa 1er, les emballages, le petit matériel, le petit outillage et les fournitures de bureau,"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8034927e497771840db3bb3c","quote":"lorsque ces biens répondent aux critères fixés par le ministre des Finances."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d25aa88322c644cc7617833d","quote":"1° les taxes qui ont grevé la réparation ou l'entretien de biens d'investissement ainsi que l'achat,"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d25aa88322c644cc7617833d","quote":"2° les taxes qui ont grevé la location de biens d'investissement, et plus généralement la cession ou la"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b91e61049310f3d04325f324","quote":"L'assujetti procède à la Révision de la déduction initialement opérée pour des biens d'investissement:"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d25aa88322c644cc7617833d","quote":"concourent à la constitution, la transformation ou l'amélioration des biens d'investissement visés à l'article 6,"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d25aa88322c644cc7617833d","quote":"(Le texte de l’AR n° 3, art. 7, est applicable à partir du 18.05.2007"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b91e61049310f3d04325f324","quote":"(Le texte de l’AR n° 3, art. 8, alinéa 1er, 2°, est applicable à partir du 01.01.2011"}],"actor":{"text":"Taxable person acquiring goods or services for its business.","evidenceIds":["e2"]},"action":{"text":"Treats goods, real rights and services used durably as working tools or means of operation as capital goods with revisable deduction.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Revisable tax covers the purchase, acquisition, import or works for the construction, transformation or improvement of capital goods; art. 8 requires revision of an initial deduction on capital goods that was too high or too low.","evidenceIds":["e9","e8"]}],"exceptions":[{"text":"Packaging, small equipment, small tools and office supplies meeting ministerial criteria are not capital goods.","evidenceIds":["e4","e5"]},{"text":"Tax on repair, maintenance, spare parts and rental of capital goods is not subject to revision.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Art. 6 text from 20 February 2026 according to the publisher.","evidenceIds":["e1"]}],"limitations":["Research package rq-37851277a9be88ea7fa0ac5834dbc17d.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Related existing proposition on art. 6/9 as changed by the Act of 10 February 2026: lk-dab51813-7748-4a65-8d75-0f5f42be934a. The ministerial criteria for small tools were not read.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e1","e10","e11"],"note":"Art. 6 of royal decree no. 3 is printed in its text from 20 February 2026, the latest start among the quoted articles; arts. 7 and 8 are older (18 May 2007 and 1 January 2011). The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1af2efda-2c47-43b9-ad74-e0cc497d7367

- inputSha256: `bd0ab7fa23f5d3d52284ab4730fad53d20d6ac20cf9c6c4ebc8f30fe8d52f00a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-dc3fd80f846872cb6a417034 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4d47da74da3c79055fb91f3f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2f07d36a767a253068fa105d (context), vat-royal-decrees-fisconet-collection-2026-02/p-f40f4ac7c0c54d7c1fe3402b (context), vat-royal-decrees-fisconet-collection-2026-02/p-cdf610e908a9116c8b785e1b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2a808bf4c20e25aaf271ab99 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a961626093e2bc80300ce0a2 (context), vat-royal-decrees-fisconet-collection-2026-02/p-1028fb8aa26fa375e6698fe5 (context), vat-royal-decrees-fisconet-collection-2026-02/p-dd1dd0ddc0f50a00950dc06c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-90cc1d0dab3d9bc6fcc2bdec (context), vat-royal-decrees-fisconet-collection-2026-02/p-7f193e6e479ea39362c7b560 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1af2efda-2c47-43b9-ad74-e0cc497d7367","kind":"deadline","title":"Royal decree no. 4 on VAT restitutions, arts. 6, 9, 13 and 14 (unofficial FisconetPlus coordination): a person not filing VAT returns asks for restitution, with proof of payment, before the end of the third calendar year after the cause; restitution is forfeited if the formalities are not met and an undue restitution must be repaid; court actions on restitution run until the end of the third calendar year after a rejection or a payment made on the administration's demand","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4d47da74da3c79055fb91f3f","quote":"Lorsqu'il est une personne établie en Belgique, autre qu'un assujetti ou une personne morale non\nassujettie qui, selon le cas, est tenu au dépôt de la déclaration"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4d47da74da3c79055fb91f3f","quote":"La demande doit parvenir à ce\nfonctionnaire, en double exemplaire, avant l'expiration de la troisième année civile qui suit celle durant laquelle\nla cause de restitution est intervenue."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4d47da74da3c79055fb91f3f","quote":"La restitution est subordonnée à la preuve du paiement de la taxe."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-cdf610e908a9116c8b785e1b","quote":"Aucune restitution des taxes, des intérêts de retard et des amendes fiscales ne peut être obtenue valablement\nsi les formalités et conditions déterminées par le présent arrêté ne sont pas observées."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-cdf610e908a9116c8b785e1b","quote":"celui qui a obtenu irrégulièrement une\nrestitution est tenu de reverser à l'Etat le montant restitué abusivement."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2a808bf4c20e25aaf271ab99","quote":"L'action en justice relative à la restitution de la taxe, des intérêts de retard et des amendes fiscales doit être\nintroduite avant l'expiration de la troisième année civile qui suit"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2a808bf4c20e25aaf271ab99","quote":"celle de la notification par lettre\nrecommandée à la poste d'une décision rejetant la demande de restitution présentée à l'administration ou\ncelle du paiement des taxes, des intérêts et des amendes fiscales, acquittés sur réquisition de l'administration."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-dd1dd0ddc0f50a00950dc06c","quote":"ne peut avoir lieu par\nimputation sur le montant des taxes dues par l'assujetti ou la personne morale non assujettie"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-dd1dd0ddc0f50a00950dc06c","quote":"elle doit être introduite devant le tribunal désigné par\nl'article 632 du Code judiciaire"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-dc3fd80f846872cb6a417034","quote":"(Le texte de l’AR n° 4, article 9, § 2, est remplacé et § 3, est rétabli à partir du 01.07.2022"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-dd1dd0ddc0f50a00950dc06c","quote":"(Le texte de l’AR n° 4, article 6, est modifié à partir du 01.04.2019"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-cdf610e908a9116c8b785e1b","quote":"(Le texte de l’AR n° 4, article 13, § 1er, est modifié à partir du 01.04.2019"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2a808bf4c20e25aaf271ab99","quote":"(Le texte de l’AR n° 4, article 14, est modifié à partir du 01.04.2019"}],"actor":{"text":"Person established in Belgium entitled to a VAT restitution that does not file periodic VAT returns (for example a private customer), and any person seeking restitution of VAT, interest or fines.","evidenceIds":["e1","e4"]},"action":{"text":"Files the restitution request with the competent VAT control office, in duplicate and with proof that the tax was paid, before the end of the third calendar year after the year in which the cause of restitution occurred.","evidenceIds":["e2","e3"]},"conditions":[{"text":"No restitution can validly be obtained if the formalities and conditions of the decree are not observed (the minister may relieve this forfeiture in cases he sets); whoever obtained an irregular restitution repays it.","evidenceIds":["e4","e5"]},{"text":"VAT, interest and fines paid on the administration's demand are not restituted by imputation in a return (unless they are amounts shown in a return); their restitution is claimed before the court designated by Judicial Code art. 632.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Court action on restitution must be brought before the end of the third calendar year after the registered-mail notification of a rejection, or after the payment made on the administration's demand.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-9658cf26fdc8b1b4a1331e2cea11747f (batch P1-069). Assigned passages p-dd1dd0ddc0f50a00950dc06c, p-4d47da74da3c79055fb91f3f, p-cdf610e908a9116c8b785e1b, p-2a808bf4c20e25aaf271ab99.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 4 of 29 December 1969 on VAT restitutions; the extraction prints art. 8/1 and 8/3 as 'Art. 81' and 'Art. 83' (mechanical labels are wrong). Arts. 6, 13 and 14 are marked as amended from 1 April 2019, not applicable to a 'contrainte' notified before that date. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","The minister's relief from forfeiture (art. 13, second paragraph) and VAT Code arts. 70, 73 and 91 referred to by art. 13 were not read.","For Flie: background only. If a customer was charged too much VAT, correcting it goes through the supplier's rectifying document (see the art. 4 proposition), not through Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10","e11","e12","e13"],"note":"Art. 9 of royal decree no. 4 was last amended from 1 July 2022 (§§ 2 and 3; the quoted § 1 may be older). Arts. 6, 13 and 14 were last amended from 1 April 2019. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339

- inputSha256: `ff9f014bb0956294c048ef3980068be8054b90c321c0940ea854f355db0fa434`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-356fc8a60f945f949721fe48 (context), vat-royal-decrees-fisconet-collection-2026-02/p-b39ac10f935bbe31eccbdbdd (cited), vat-royal-decrees-fisconet-collection-2026-02/p-218ab7d96c20f307e1509ece (cited), vat-royal-decrees-fisconet-collection-2026-02/p-76dba0e00e4a99ee3ccddb86 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-cc9023f6ded618ada551c22a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-ad5b376242fb0b5116ac3ab4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-6e1b693d6fa0fe71ae6dbd3a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-1478ea7b84df41c2221b92bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339","kind":"obligation","title":"Royal decree no. 1 art. 12 (text from 1 January 2026): an invoice or listed document that must be corrected after issue is corrected by a corrective document referring to the original (or by a corrective statement from the customer where VAT Code art. 53 allows); the issuer keeps a copy; the Minister of Finance regulates how","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b39ac10f935bbe31eccbdbdd","quote":"Texte à partir du 01.01.2026"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-218ab7d96c20f307e1509ece","quote":"§ 1er. Un document rectificatif au sens de l'article 53, § 2, alinéa 3 ou § 2bis, alinéa 3, du Code, doit être émis"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-218ab7d96c20f307e1509ece","quote":"ou établi lorsque, après leur émission ou établissement, la facture ou un des documents visés à l'article 53, §"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-218ab7d96c20f307e1509ece","quote":"ce document peut être"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-218ab7d96c20f307e1509ece","quote":"remplacé par un décompte rectificatif émis par le cocontractant."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-76dba0e00e4a99ee3ccddb86","quote":"§ 2. Les assujettis et les personnes morales non assujetties établissent un document rectificatif lorsqu'un des"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-cc9023f6ded618ada551c22a","quote":"§ 3. Le document rectificatif visé aux paragraphes 1er et 2 porte une référence à la facture ou au document à"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-cc9023f6ded618ada551c22a","quote":"Le Ministre des Finances règle la manière dont le document rectificatif doit être émis ou établi."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ad5b376242fb0b5116ac3ab4","quote":"§ 4. Les assujettis établissent une copie des documents rectificatifs visés au paragraphe 1er."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e1b693d6fa0fe71ae6dbd3a","quote":"le document rectificatif et sa copie doivent être signés,"}],"actor":{"text":"Taxable person (and, for § 2, non-taxable legal person) that issued an invoice or listed document needing correction.","evidenceIds":["e2","e6"]},"action":{"text":"Issues a corrective document referring to the invoice or document to be corrected, and keeps a copy.","evidenceIds":["e2","e3","e7","e9"]},"conditions":[{"text":"§ 2: documents of arts. 3, 9, 10 and 11 need a corrective document once entered in the art. 14 register.","evidenceIds":["e6"]}],"exceptions":[{"text":"Under the conditions of VAT Code art. 53, a corrective statement issued by the customer may replace it.","evidenceIds":["e4","e5"]},{"text":"For art. 10 documents the corrective document and its copy are signed by both parties.","evidenceIds":["e10"]}],"timing":[{"text":"Text from 1 January 2026 according to the publisher.","evidenceIds":["e1"]},{"text":"The Minister of Finance regulates how the corrective document is issued.","evidenceIds":["e8"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd. Passage p-6e1b693d6fa0fe71ae6dbd3a belongs to package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","The ministerial rules on corrective documents and VAT Code art. 53 were not read.","For Flie: an issued invoice or export should not be edited in place; corrections should be new linked records, consistent with Flie's append-only correction model.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Art. 12 of royal decree no. 1 is printed in its text from 1 January 2026. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00

- inputSha256: `93d439145cbee6986c44357560c987f68335c59311c052e3a87efb155104e6fb`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-8a20c6c79a2692f828fea34e (context), vat-royal-decree-3/p-b07af960c3392cd5c77418c7 (cited), vat-royal-decree-3/p-def6ad8cdfdaa49ee81d8424 (cited), vat-royal-decree-3/p-a7c5a4c45d5e9d88b22bd4dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00","kind":"deadline","title":"Royal decree no. 3 on VAT deductions arts. 15-16 (art. 15 text from 1 January 2024): the provisional general ratio is reported each year in the return for the first quarter or one of the first three months, and the definitive ratio in that return of the next year, justified in a calculation sheet; capital-goods deductions start from the provisional ratio of the year the right arises, are first revised in full by the definitive ratio of the year of first use and then yearly by one fifth, fifteenth or twenty-fifth","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-b07af960c3392cd5c77418c7","quote":"De belastingplichtige deelt jaarlijks het in artikel 46, § 1, tweede lid, van het Wetboek bedoelde voorlopig algemeen verhoudingsgetal mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het lopende kalenderjaar."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-b07af960c3392cd5c77418c7","quote":"De belastingplichtige deelt jaarlijks het in artikel 46, § 1, derde lid, van het Wetboek bedoelde definitieve algemeen verhoudingsgetal mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het kalenderjaar volgend op het kalenderjaar waarop dit definitief algemeen verhoudingsgetal betrekking heeft."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-b07af960c3392cd5c77418c7","quote":"worden verantwoord in een berekeningsblad waarin alle elementen bedoeld in de artikelen 12 en 13, in aanmerking genomen voor het bepalen van dat getal, zijn opgenomen."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-def6ad8cdfdaa49ee81d8424","quote":"wordt de oorspronkelijke aftrek verricht aan de hand van het voorlopig verhoudingsgetal van het jaar waarin het recht op aftrek ontstaat."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-def6ad8cdfdaa49ee81d8424","quote":"De volgende herzieningen hebben jaarlijks betrekking op een vijfde, een vijftiende of een vijfentwintigste"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-b07af960c3392cd5c77418c7","quote":"met betrekking tot het kwartaal waarin de aanvang of de wijziging van zijn activiteit plaatsvindt"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-def6ad8cdfdaa49ee81d8424","quote":"Die aftrek wordt herzien, op de wijze bepaald in artikel 46, § 1, vijfde lid, van het Wetboek, aan de hand van het definitieve verhoudingsgetal van het jaar waarin het bedrijfsmiddel in gebruik werd genomen. Die eerste herziening heeft betrekking op het totaalbedrag van de oorspronkelijk in aftrek gebrachte belasting."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-def6ad8cdfdaa49ee81d8424","quote":"artikel 16, eerste lid, werd gewijzigd met ingang van 03.01.2025"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-b07af960c3392cd5c77418c7","quote":"met ingang van 01.01.2024"}],"actor":{"text":"A taxable person deducting under the general ratio.","evidenceIds":["e1"]},"action":{"text":"Reports the provisional and definitive general ratios in its periodic return and justifies them in a calculation sheet.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Capital goods: initial deduction by the provisional ratio of the year the right arises; first revision of the whole deduction by the definitive ratio of the year of first use; then yearly revisions of one fifth, fifteenth or twenty-fifth against each later year's definitive ratio.","evidenceIds":["e4","e7","e5"]}],"timing":[{"text":"Provisional ratio: return for the first quarter or one of the first three months of the current year (or, on start or change, the return of that quarter or one of the first two months). Definitive ratio: the same return of the following year.","evidenceIds":["e1","e2","e6"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-b07af960c3392cd5c77418c7, p-def6ad8cdfdaa49ee81d8424.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Art. 16, first paragraph changed with effect from 3 January 2025 per FisconetPlus's heading (not quoted).","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-03","evidenceIds":["e8","e9"],"note":"Latest start among the parts: art. 16, first paragraph of royal decree no. 3 was amended with effect from 3 January 2025 (royal decree of 15 December 2024); art. 15 dates from 1 January 2024. The starts are those FisconetPlus shows above the articles. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd

- inputSha256: `80ef332603eec204f4253b9e00d069306cae5e7dd05efa9d94bfcde9435de554`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-3ccd374d0a85ceb5fa1d11d0 (cited), vat-royal-decree-3/p-2c6765130b3fe433306a5fec (cited), vat-royal-decree-3/p-52c1f31e13e0c2695d9172e3 (cited), vat-royal-decree-3/p-a31c7e1581abbd546cd69e2f (context), vat-royal-decree-2025-12-17/p-c4bb6d596aaa40bb947acde1 (context), vat-royal-decree-2025-12-17/p-b90e52e3caeedf4b80665f62 (cited), vat-royal-decree-2025-12-17/p-0a4a4576c251256c16cd56cd (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-3/p-290839df8e4912b3201c878f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd","kind":"obligation","title":"Royal decree no. 3 on VAT deductions art. 3 (with art. 9 of the royal decree of 17 December 2025, from 1 January 2026): to deduct VAT on supplies received, the taxable person must hold an invoice issued under VAT Code art. 53, § 2 or § 2bis (structured e-invoice) with the mentions of royal decree no. 1 art. 5, § 1; under reverse charge (art. 51, § 2) it needs that invoice or, failing it, its own art. 9 document, and must report the VAT in the return; the report to the King adds that a customer who received a non-structured invoice because it could not receive one may be fined but keeps the right to deduct","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-2c6765130b3fe433306a5fec","quote":"in het bezit zijn van een factuur uitgereikt overeenkomstig de artikelen 53, § 2 of § 2bis en 53decies, § 2, van het Wetboek waarop de vermeldingen voorkomen bedoeld in artikel 5, § 1, van het koninklijk besluit nr. 1"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-2c6765130b3fe433306a5fec","quote":"7° ten aanzien van de belasting geheven van de handelingen waarvoor hij, bij toepassing van artikel 51, § 2, eerste lid, 1°, 2°, 5° en 6° of § 4, of van artikel 55, § 6, van het Wetboek, ertoe gehouden is zelf de opeisbare belasting te voldoen"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-2c6765130b3fe433306a5fec","quote":"of, bij gebreke van een dergelijke factuur, van het bedoelde stuk in artikel 9, § 1, van het koninklijk besluit nr. 1"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-2c6765130b3fe433306a5fec","quote":"en de verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-2c6765130b3fe433306a5fec","quote":"het in artikel 3 van het koninklijk besluit nr. 1, met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde stuk opmaken"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-52c1f31e13e0c2695d9172e3","quote":"In afwijking van § 1 kan in de gevallen bedoeld in artikel 13 van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, de aftrek worden verricht met inachtneming van de door of vanwege de Minister van Financiën gestelde voorwaarden."},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-b90e52e3caeedf4b80665f62","quote":"in principe over zo'n gestructureerde elektronische factuur moet beschikken om zijn recht op aftrek te kunnen uitoefenen."},{"id":"e8","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-b90e52e3caeedf4b80665f62","quote":"In die situatie kan aan de klant een administratieve sanctie (niet-evenredige fiscale geldboete) worden opgelegd, zonder dat evenwel zijn recht op aftrek in vraag kan worden gesteld."},{"id":"e9","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-b90e52e3caeedf4b80665f62","quote":"behouden blijven in artikel 3 van koninklijk besluit nr. 3."},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-3ccd374d0a85ceb5fa1d11d0","quote":"Tekst met ingang van 01.01.2026"}],"actor":{"text":"A taxable person exercising its right to deduct.","evidenceIds":["e1"]},"action":{"text":"Holds the required invoice or document and, for reverse-charge operations and self-supplies, reports the VAT due in the return.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Goods and services received: an invoice under VAT Code art. 53, § 2 or § 2bis and 53decies, § 2 carrying the mentions of royal decree no. 1 art. 5, § 1.","evidenceIds":["e1"]},{"text":"Operations where the taxable person owes the VAT itself (VAT Code art. 51, § 2, first paragraph, 1°, 2°, 5°, 6° or § 4, or art. 55, § 6): such an invoice or, failing it, the art. 9, § 1 document, and the VAT reported in the return of the period it becomes chargeable.","evidenceIds":["e2","e3","e4"]},{"text":"Self-supplies (VAT Code arts. 12 and 19): the art. 3 document of royal decree no. 1 and the VAT reported in the return.","evidenceIds":["e5"]}],"exceptions":[{"text":"For simplified invoices (royal decree no. 1 art. 13), deduction follows conditions set by the Minister of Finance.","evidenceIds":["e6"]},{"text":"Report to the King (not law): if the supplier issued a paper or other electronic invoice, notably because the customer cannot receive a structured one, the customer may be fined but its right to deduct is not questioned; the reference to art. 53, § 2 invoices was therefore kept.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The words 'or § 2bis' were inserted by art. 9 of the royal decree of 17 December 2025, in force on 1 January 2026; from then the customer in principle needs the structured e-invoice where one is required.","evidenceIds":["e7","e10"]}],"limitations":["Research package rq-aa87cc65b7b5a29202676bd623aa6042. Assigned passages cited: p-2c6765130b3fe433306a5fec, p-52c1f31e13e0c2695d9172e3. Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-b90e52e3caeedf4b80665f62, p-5d92e9d8e6bb36917069d1f6.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","The statement that a fine does not affect deduction comes from the report to the King, which explains but does not bind; the fine itself is in royal decree no. 44 or the Code, not read here. Existing circular proposition lk-7e4cb249-958d-4de6-be58-09be5efd730f (guidance) covers the same point from circular 2026/C/65.","For Flie: incoming invoices are outside Flie's current scope; the finding matters if Flie ever receives supplier invoices (it would need a structured e-invoice path).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10","e11","e1"],"note":"Art. 3 of royal decree no. 3, with the reference to art. 53, § 2bis (structured e-invoice), applies in this wording from 1 January 2026: art. 9 of the royal decree of 17 December 2025 belongs to chapter 4, which art. 33 brings into force on that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b68e7a09-68b0-43c6-a185-755829fa64f7

- inputSha256: `17cff6913947acb0f856ec77e1a02df2706eec68b8764809eb191bf4c6012808`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-4e113f74759e7e2e57f1a68f (context), vat-royal-decree-3/p-f335057a1d01b2c3a2adc7c7 (cited), vat-royal-decree-3/p-a39ea699d1d6f307a0b8ce63 (context), vat-royal-decree-3/p-7e8204acd40d9c8b529a5714 (cited), vat-royal-decree-3/p-8830166444428cbb674d8c4e (cited), vat-royal-decree-3/p-ecaac85ae3a872b49a845c6c (cited), vat-royal-decree-3/p-15f80c1e3ca89d620df78b63 (context), vat-royal-decree-3/p-e160e49746aaae7caf3eebbc (context), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (cited), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b68e7a09-68b0-43c6-a185-755829fa64f7","kind":"deadline","title":"Royal decree no. 3 art. 18bis §§ 5-7: the VAT administration acknowledges receipt of the notifications that start or end actual-use deduction; it may refuse actual-use deduction by reasoned decision notified at the latest on 31 December of the year after the year in which the notification took effect, with effect from the first day of the return period of the notification; a new notification is possible at the earliest in the following calendar year; taxable persons already deducting by actual use on 31 December 2022 had to notify before 1 July 2023","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-f335057a1d01b2c3a2adc7c7","quote":"Tekst met ingang van 10.01.2026"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-8830166444428cbb674d8c4e","quote":"deelt zij de belastingplichtige via een gemotiveerde beslissing de redenen voor haar weigering mee."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-8830166444428cbb674d8c4e","quote":"De in het eerste lid bedoelde weigeringsbeslissing wordt meegedeeld ten laatste op 31 december van het jaar volgend op het jaar waarin de in paragraaf 1 bedoelde kennisgeving uitwerking heeft gehad en heeft uitwerking voor onbepaalde termijn vanaf de eerste dag van het aangiftetijdvak waarin de in paragraaf 1 bedoelde kennisgeving is verricht."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-8830166444428cbb674d8c4e","quote":"ten vroegste opnieuw een in paragraaf 1 bedoelde kennisgeving doen in het kalenderjaar dat volgt op de in het eerste lid bedoelde kennisgeving."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-8830166444428cbb674d8c4e","quote":"doet geen afbreuk aan de mogelijkheid voor die administratie om de correcte toepassing door de belastingplichtige van de bepalingen van het Wetboek en de uitvoeringsbesluiten daarvan"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-ecaac85ae3a872b49a845c6c","quote":"De belastingplichtige die op 31 december 2022 de aftrek toepast volgens het werkelijk gebruik van de goederen en diensten of een deel ervan, stelt de administratie belast met de belasting over de toegevoegde waarde daarvan in kennis vóór 1 juli 2023"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-8830166444428cbb674d8c4e","quote":"kan zij aan de belastingplichtige desgevallend voorstellen om die aftrekregeling te behouden mits toepassing van andere criteria"},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-7e8204acd40d9c8b529a5714","quote":"De administratie belast met de belasting over de toegevoegde waarde bevestigt de ontvangst van de in de paragrafen 1 en 4 bedoelde kennisgevingen."},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-7e8204acd40d9c8b529a5714","quote":"1° de identificatiegegevens van de belastingplichtige;"},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-7e8204acd40d9c8b529a5714","quote":"2° de datum van aanvang en, in voorkomend geval, de datum van beëindiging van de aftrekregeling volgens het werkelijk gebruik van de goederen en diensten of een deel ervan."},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-60b2fe31ad61302678134aec","quote":"10.01.2026 (art. 14, art. 18bis en art. 18ter)"}],"actor":{"text":"VAT administration, towards a taxable person that notified actual-use deduction.","evidenceIds":["e2"]},"action":{"text":"Acknowledges receipt of the notifications of §§ 1 and 4, and may refuse the actual-use deduction by a reasoned decision, possibly proposing other criteria.","evidenceIds":["e8","e2","e7"]},"conditions":[{"text":"The acknowledgement of receipt (§ 5) covers the notification that starts actual-use deduction (§ 1) and the one that ends it (§ 4), and holds, as the case may be, the taxable person's identification data and the start date and, where applicable, the end date of the actual-use deduction.","evidenceIds":["e8","e9","e10"]},{"text":"The administration considers, on the facts or information gathered, that the actual-use deduction does not or no longer reflects reality.","evidenceIds":["e2"]}],"exceptions":[{"text":"Absence of a refusal decision does not prevent the administration from checking correct application of the Code and its implementing decrees.","evidenceIds":["e5"]}],"timing":[{"text":"Refusal notified at the latest on 31 December of the year after the year in which the notification took effect; effective for an indefinite period from the first day of the return period of the notification.","evidenceIds":["e3"]},{"text":"After a refusal, a new notification is possible at the earliest in the calendar year following the notification (unless the proposed criteria are applied).","evidenceIds":["e4"]},{"text":"Transitional: taxable persons applying actual-use deduction on 31 December 2022 had to notify before 1 July 2023.","evidenceIds":["e6"]},{"text":"Article text in force from 10 January 2026 according to the publisher.","evidenceIds":["e1"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Art. 18bis, § 5 (passage p-7e8204acd40d9c8b529a5714, outside the package) was added on 9 December 2026, when a proposition from batch P1-069 that read arts. 18bis and 18ter in the French secondary collection was merged into the propositions on those articles; it was the only rule not yet recorded from this source. §§ 1-2 are in lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2, §§ 3-4 in lk-c0332389-1c02-4a20-803d-6cf748788e47 and art. 18ter in lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e1","e11"],"note":"Start of the current text of art. 18bis of royal decree no. 3 (royal decree of 17 December 2025). The start is the one FisconetPlus shows above the article. The article was first inserted from 1 January 2023, so an earlier wording of §§ 5 to 7 may have applied before. The transitional notice of § 7 (before 1 July 2023) is past."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf145eca-9b34-403e-9e5f-a8b836a99397

- inputSha256: `deffea95b2660cbb551cbe073927eca2470513e22146ad4674c1aa251db2303f`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-6a17553c9ba56dd27cdbc6eb (context), vat-royal-decree-3/p-3a4ae6293fc8ec3a5e3c8267 (cited), vat-royal-decree-3/p-e27a06c6a7859215e23da0f1 (cited), vat-royal-decree-3/p-07fbe2da04a5fee8cd46a6f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf145eca-9b34-403e-9e5f-a8b836a99397","kind":"definition","title":"Royal decree no. 3 on VAT deductions arts. 6-7 (art. 6 text from 20 February 2026): capital goods are tangible goods, real rights and services meant for durable use as working tools or operating means whose deduction is revised under VAT Code art. 48, § 2, excluding packaging, small equipment, small tools and office supplies meeting ministerial criteria; revisable VAT is VAT on acquiring, creating, transforming or improving them, but not VAT on repair or maintenance (and spare parts for it) or on renting or using them","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-3a4ae6293fc8ec3a5e3c8267","quote":"de lichamelijke goederen, de zakelijke rechten bedoeld in artikel 9, tweede lid, 2°, van het Wetboek en de diensten die bestemd zijn om op een duurzame wijze te worden gebruikt als werkinstrumenten of exploitatiemiddelen."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-3a4ae6293fc8ec3a5e3c8267","quote":"In het eerste lid worden niet bedoeld, verpakkingsmiddelen, klein materieel, klein gereedschap en kantoorbehoeften, wanneer die goederen voldoen aan de door de minister van Financiën gestelde criteria."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-3a4ae6293fc8ec3a5e3c8267","quote":"Tekst met ingang van 20.02.2026"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-e27a06c6a7859215e23da0f1","quote":"de belasting geheven op de aankoop, de intracommunautaire verwerving, de invoer of de handelingen die strekken of bijdragen tot de totstandkoming, het omvormen of het verbeteren van in artikel 6, eerste lid, bedoelde bedrijfsmiddelen."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-e27a06c6a7859215e23da0f1","quote":"1° de belasting die wordt geheven op herstellings- of onderhoudswerk, aan bedrijfsmiddelen, alsmede de belasting die wordt geheven op de aankoop, de intracommunautaire verwerving of de invoer van reserve-onderdelen die voor zulk werk bestemd zijn;"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-e27a06c6a7859215e23da0f1","quote":"2° de belasting die wordt geheven op de huur van bedrijfsmiddelen en, meer algemeen, op de overdracht van het genot van bedrijfsmiddelen of het verlenen van rechten op dat genot."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-3a4ae6293fc8ec3a5e3c8267","quote":"waarvoor de aftrek van belasting onderworpen is aan herziening overeenkomstig artikel 48, § 2, van het Wetboek."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-e27a06c6a7859215e23da0f1","quote":"artikel 7, is van toepassing met ingang van 18.05.2007"}],"actor":{"text":"Taxable persons deducting VAT on capital goods.","evidenceIds":["e1"]},"action":{"text":"Defines capital goods and the VAT whose deduction is subject to revision.","evidenceIds":["e1","e7","e4"]},"exceptions":[{"text":"Packaging, small equipment, small tools and office supplies meeting ministerial criteria are not capital goods.","evidenceIds":["e2"]},{"text":"VAT on repair or maintenance work and spare parts for it, and on renting or using capital goods, is not subject to capital-goods revision.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Art. 6 text applicable from 20 February 2026.","evidenceIds":["e3"]}],"limitations":["Research package rq-aa87cc65b7b5a29202676bd623aa6042. Assigned passages cited: p-3a4ae6293fc8ec3a5e3c8267, p-e27a06c6a7859215e23da0f1.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Existing proposition lk-dab51813-7748-4a65-8d75-0f5f42be934a records the art. 6 change from the amending Act of 10 February 2026; this one records the consolidated decree and art. 7. The ministerial criteria for small equipment were not read.","For Flie: equipment records could carry an office-entered 'capital good' flag and commissioning date for the accountant; Flie does not decide the classification.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e3","e8"],"note":"Latest start among the parts: the current text of art. 6 of royal decree no. 3 (Act of 10 February 2026) applies from 20 February 2026; art. 7 dates from 18 May 2007. The starts are those FisconetPlus shows above the articles. An earlier wording of art. 6 applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c0332389-1c02-4a20-803d-6cf748788e47

- inputSha256: `ee6e0edc95db6f98784f62c6e652da1c02b6bcf40559e8614a1872112eeb3a0a`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-4e113f74759e7e2e57f1a68f (context), vat-royal-decree-3/p-f335057a1d01b2c3a2adc7c7 (cited), vat-royal-decree-3/p-a39ea699d1d6f307a0b8ce63 (cited), vat-royal-decree-3/p-0206eed09bdd7a66095fd298 (context), vat-royal-decree-3/p-9eb900ce133a2644c65ee883 (cited), vat-royal-decree-3/p-e160e49746aaae7caf3eebbc (cited), vat-royal-decree-3/p-7e8204acd40d9c8b529a5714 (context), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (cited), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0332389-1c02-4a20-803d-6cf748788e47","kind":"deadline","title":"Royal decree no. 3 art. 18bis §§ 3-4 (text from 10 January 2026): a taxable person that omits the actual-use notification or the annual data cannot deduct by actual use before 1 January of the next year, after a prior notification; ending actual-use deduction requires the prior notification of art. 14, § 2 and takes effect on 1 January of the following year, except when the activity declaration shows only deductible or only non-deductible operations or cessation","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-f335057a1d01b2c3a2adc7c7","quote":"Tekst met ingang van 10.01.2026"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-9eb900ce133a2644c65ee883","quote":"De belastingplichtige die nalaat de in paragraaf 1 bedoelde kennisgeving of de in paragraaf 2 bedoelde mededeling te doen, kan het recht op aftrek niet uitoefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan vóór 1 januari van het volgende kalenderjaar"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-9eb900ce133a2644c65ee883","quote":"op voorwaarde dat hij vooraf een kennisgeving heeft verstuurd overeenkomstig paragraaf 1, lid 1 en 2."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-e160e49746aaae7caf3eebbc","quote":"die de aftrek volgens het werkelijk gebruik van de goederen en diensten of een deel ervan wenst te beëindigen, stelt de administratie belast met de belasting over de toegevoegde waarde daarvan in kennis door de in artikel 14, § 2, bedoelde voorafgaande kennisgeving te versturen."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-e160e49746aaae7caf3eebbc","quote":"Onverminderd paragraaf 1, vierde lid, gaat de beëindiging in op 1 januari van het jaar dat volgt op deze kennisgeving."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-e160e49746aaae7caf3eebbc","quote":"uitsluitend handelingen verricht die recht op aftrek verlenen op grond van artikel 45 van het Wetboek dan wel uitsluitend handelingen die geen recht op aftrek verlenen;"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-e160e49746aaae7caf3eebbc","quote":"iedere economische activiteit die hem de hoedanigheid van belastingplichtige verleent, heeft beëindigd."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-e160e49746aaae7caf3eebbc","quote":"In de in het tweede lid bedoelde gevallen houdt de belastingplichtige op de aftrek uit te oefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan vanaf de wijziging of stopzetting van zijn activiteit."},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-a39ea699d1d6f307a0b8ce63","quote":"De belastingplichtige kan ten vroegste op 31 december van het derde jaar dat volgt op de datum van uitwerking van die kennisgeving terug zijn recht op aftrek uitoefenen volgens het in artikel 46, § 1, van het Wetboek bedoelde algemeen verhoudingsgetal"},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-60b2fe31ad61302678134aec","quote":"10.01.2026 (art. 14, art. 18bis en art. 18ter)"}],"actor":{"text":"Taxable person with mixed (deductible and non-deductible) operations that deducts, or wants to deduct, input VAT according to the actual use of goods and services (art. 18bis, § 1).","evidenceIds":["e2","e4"]},"action":{"text":"Must make the § 1 notification and the § 2 annual communication to use actual-use deduction, and must send the prior notification of art. 14, § 2 to end it.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Without the notification or annual data, actual-use deduction is not available before 1 January of the next calendar year and only after a prior notification under § 1, first and second paragraphs.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"No ending notification is sent when the activity declaration under royal decree no. 10 shows only deductible or only non-deductible operations, or that all economic activity has ended; actual-use deduction then stops from the change or cessation.","evidenceIds":["e6","e7","e8"]},{"text":"The ending is subject to § 1, fourth paragraph: return to the general pro rata is possible at the earliest on 31 December of the third year after the notification took effect.","evidenceIds":["e5","e9"]}],"timing":[{"text":"Text in force from 10 January 2026 according to the publisher.","evidenceIds":["e1"]},{"text":"Ending takes effect on 1 January of the year after the ending notification.","evidenceIds":["e5"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","Art. 18bis, §§ 1-2 (passages p-a39ea699d1d6f307a0b8ce63 and p-0206eed09bdd7a66095fd298) are outside this package; § 1 is cited only for the three-year minimum. Art. 14, § 2 is in the same source (passage p-bbcef8d964173aa61ffc9366: prior notification to deduct under the general pro rata, effective from 1 January of the following year) and is not cited here; royal decree no. 10 was not read.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e1","e10"],"note":"Start of the current text of art. 18bis of royal decree no. 3 (royal decree of 17 December 2025). The start is the one FisconetPlus shows above the article. The article was first inserted from 1 January 2023, so an earlier wording of §§ 3 and 4 applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2469084-dcf0-4553-b949-e02e568f41a6

- inputSha256: `14f95c939caa30c7f704603fe1b889c2c979e31c14294fe9acf020ea74749156`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-933cb9c3ba62f7088d9522c6 (context), vat-royal-decree-3/p-f6e05fab88fc1d9dded70856 (cited), vat-royal-decree-3/p-ed16a020aecb5a423713e95b (cited), vat-royal-decree-3/p-03e02251a563f83662166220 (cited), vat-royal-decree-3/p-efa6c346355cc68da82a03c9 (context), vat-royal-decree-3/p-71544cfb96ea595e46ca3f3a (context), vat-royal-decree-3/p-b4c7a46c0c15d2d8fd6d2382 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c2469084-dcf0-4553-b949-e02e568f41a6","kind":"obligation","title":"Royal decree no. 3 arts. 19-21: a taxable person deducting by actual use must revise the deduction when goods or services are not used in the sector for which they were intended (repayment when moved to a non-deductible sector, extra deduction in the reverse case); for capital goods the revision applies to a change of use before the end of the 4th, 14th or 24th year after first use, reduced by one fifth, fifteenth or twenty-fifth per elapsed year","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-f6e05fab88fc1d9dded70856","quote":"moet die aftrek herzien wanneer de goederen en diensten niet worden gebruikt in de bedrijfsafdeling waarvoor ze bestemd waren."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-f6e05fab88fc1d9dded70856","quote":"Die herziening heeft de terugstorting tot gevolg van de oorspronkelijk in aftrek gebrachte belasting wanneer de goederen en diensten, geheel of gedeeltelijk, worden overgebracht van een bedrijfsafdeling waarvan de handelingen recht op aftrek geven naar een bedrijfsafdeling waarvan de handelingen geen recht op aftrek geven. Ze heeft een bijkomende aftrek tot gevolg in het tegenovergestelde geval."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-ed16a020aecb5a423713e95b","quote":"wanneer een wijziging in het gebruik van de bedrijfsmiddelen intreedt vóór het verstrijken van het vierde, het veertiende of het vierentwintigste jaar na dat waarin de bedrijfsmiddelen in gebruik werden genomen"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-ed16a020aecb5a423713e95b","quote":"is het terug te storten bedrag gelijk aan de oorspronkelijk in aftrek gebrachte belasting, verminderd met een vijfde, een vijftiende of een vijfentwintigste, volgens hetzelfde onderscheid, per jaar dat verstreken is vóór het jaar waarin de wijziging in het gebruik is ingetreden."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-ed16a020aecb5a423713e95b","quote":"is het bedrag van de aftrek gelijk aan de belasting die oorspronkelijk niet kon worden afgetrokken, verminderd met een vijfde, een vijftiende of een vijfentwintigste"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-ed16a020aecb5a423713e95b","quote":"(De tekst van KB nr. 3, artikel 20, leden 1, 2 en 3, werd gewijzigd met ingang van 02.01.2020 (Art. 6, KB 11.12.2019, B.S. 23.11.2019, pg. 116136))"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-03e02251a563f83662166220","quote":"De toepassing van de artikelen 19 en 20 wordt geregeld door of vanwege de Minister van Financiën."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-03e02251a563f83662166220","quote":"1° wanneer iemand die uitsluitend handelingen verricht die recht op aftrek verlenen, tevens handelingen begint te stellen die geen recht op aftrek verlenen of een gedeelte van zijn economische activiteit stopzet;"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-b4c7a46c0c15d2d8fd6d2382","quote":"Wijzigt met ingang van 01.01.2012:\n- art. 21 (tweede lid, 3°, opgeheven)"}],"actor":{"text":"Taxable person deducting input VAT according to actual use under VAT Code art. 46, § 2.","evidenceIds":["e1"]},"action":{"text":"Revises the deduction when goods or services move between deductible and non-deductible sectors: repayment of the deducted tax in one direction, additional deduction in the other.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For capital goods, revision applies when the change of use occurs before the end of the fourth, fourteenth or twenty-fourth year after the year the goods were put into use, following the art. 9 distinction.","evidenceIds":["e3"]}],"exceptions":[{"text":"The Minister of Finance regulates the application of arts. 19-20, including revision when a fully taxable person starts exempt operations or stops part of its activity.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Art. 20, first to third paragraphs, as amended from 2 January 2020 according to the publisher.","evidenceIds":["e6"]}],"quantities":[{"text":"Repayment or extra deduction equals the original (non-)deducted tax reduced by 1/5, 1/15 or 1/25 per year elapsed before the year of the change.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","The publisher note for art. 20 gives the amending royal decree as dated 11 December 2019 but published on 23 November 2019, which cannot both be right; the dates were not checked against the Official Gazette.","Art. 9 (which goods fall under 5, 15 or 25 years) is not in this package; see the proposition on royal decree no. 3 art. 11 and the earlier proposition on the Act of 10 February 2026.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-02","evidenceIds":["e6","e9"],"note":"Latest start among the parts: art. 20 of royal decree no. 3 was amended with effect from 2 January 2020 (royal decree of 11 December 2019). Art. 19 dates from 1 January 1971 and art. 21 was last changed from 1 January 2012. An earlier wording of art. 20 applied before. FisconetPlus gives inconsistent dates for the 2019 decree and its publication, and that decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54

- inputSha256: `d6367f582bc6e9c95922ed2391716bbb8a01c1bdd95fd0cde2c3f91541b8bd38`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-efa6c346355cc68da82a03c9 (cited), vat-royal-decree-3/p-ec071fd810d3d78b2664b83e (cited), vat-royal-decree-3/p-f028739cbb30f13af5a38456 (cited), vat-royal-decree-3/p-50f82a8698ac2f95bb6c4152 (context), vat-royal-decree-3/p-03e02251a563f83662166220 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54","kind":"financial","title":"Royal decree no. 3 art. 21bis § 1: a taxable person whose VAT-exempt (art. 44) operations without deduction become taxable with deduction may deduct by revision the tax on goods and services not yet used and on capital goods still usable within the art. 48, § 2 period, reduced by one fifth or one fifteenth per year; the revision is made under VAT Code arts. 45-49 and the rules of art. 3","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-ec071fd810d3d78b2664b83e","quote":"Wanneer een belastingplichtige die op grond van artikel 44 van het Wetboek vrijgestelde leveringen van goederen of diensten verricht die geen recht op aftrek geven, voor diezelfde handelingen belastingplichtige wordt met recht op aftrek, kan hij bij wijze van herziening zijn recht op aftrek uitoefenen voor:"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-ec071fd810d3d78b2664b83e","quote":"1° de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt op het tijdstip van de wijziging van de belastingregeling;"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-ec071fd810d3d78b2664b83e","quote":"2° de bedrijfsmiddelen die bij die wijziging nog bestaan, voor zover die goederen nog bruikbaar zijn en de termijn bepaald bij artikel 48, § 2, van het Wetboek nog niet is verstreken."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-ec071fd810d3d78b2664b83e","quote":"Voor bedrijfsmiddelen is het bedrag van de herziening gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-ec071fd810d3d78b2664b83e","quote":"Deze herziening gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-f028739cbb30f13af5a38456","quote":"De herziening is afhankelijk van de indiening bij het controlekantoor van de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-efa6c346355cc68da82a03c9","quote":"artikel 21bis, § 1, tweede lid, werd gewijzigd met ingang van 27.05.2019"}],"actor":{"text":"Taxable person whose operations exempt under VAT Code art. 44 become taxable with a right to deduct.","evidenceIds":["e1"]},"action":{"text":"May deduct, by way of revision, the input VAT on unused goods and services and on capital goods still in existence and usable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Capital goods qualify only while the revision period of VAT Code art. 48, § 2 has not expired.","evidenceIds":["e3"]},{"text":"The revision depends on filing an inventory with the competent VAT office (§ 2, outside this package).","evidenceIds":["e6"]}],"timing":[{"text":"Made under VAT Code arts. 45 to 49 and the rules of art. 3.","evidenceIds":["e5"]}],"quantities":[{"text":"For capital goods: tax not deducted, reduced by one fifth or one fifteenth per year according to art. 9.","evidenceIds":["e4"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","Art. 21bis, §§ 2-4 (inventory, box 71 of the return and ministerial rules) are outside this package; only the inventory condition of § 2 is cited as context. The 1/25 fraction of later texts is not mentioned in this paragraph.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-05-27","evidenceIds":["e7","e4"],"note":"Art. 21bis, § 1, second paragraph of royal decree no. 3 was amended with effect from 27 May 2019 (royal decree of 12 May 2019, art. 5). The start is the one FisconetPlus shows above the article. The article itself was inserted from 1 January 2012, so an earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd078988-1990-40e1-b673-275acc2a4cc0

- inputSha256: `20c0b3ee10231f32b6c79c0cafb1bb6c9bc1e644b9e861e73e739272eaca636a`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-e7ffb5dbd2713ae788cabe24 (cited), vat-royal-decree-3/p-d6a5d0a5941dc6a4bae4b48d (cited), vat-royal-decree-3/p-c5c7d6e582e22a7441163463 (cited), vat-royal-decree-3/p-6a17553c9ba56dd27cdbc6eb (cited), vat-royal-decree-3/p-3a4ae6293fc8ec3a5e3c8267 (context), vat-royal-decree-3/p-9bed6a4138af7f903fe35306 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd078988-1990-40e1-b673-275acc2a4cc0","kind":"obligation","title":"Royal decree no. 3 on VAT deductions art. 5: a taxable person revises a deduction already made when it was higher or lower than allowed when the formalities were completed, in the case of VAT Code art. 79, § 1, second paragraph, when the factors of the calculation change (including starting operations without a right to deduct), when it loses every right to deduct for goods not yet sold and services not yet used, and for services on new buildings later used for taxable operations","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-d6a5d0a5941dc6a4bae4b48d","quote":"De belastingplichtige herziet de oorspronkelijk verrichte aftrek:"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-d6a5d0a5941dc6a4bae4b48d","quote":"1° wanneer die aftrek meer of minder bedraagt dan die welke hij mocht verrichten op het tijdstip waarop de bij artikel 4 bedoelde formaliteiten vervuld waren;"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-d6a5d0a5941dc6a4bae4b48d","quote":"3° wanneer zich wijzigingen voordoen in de factoren die aan de berekening van de gedane aftrek ten grondslag liggen"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-d6a5d0a5941dc6a4bae4b48d","quote":"4° wanneer hij ieder recht op aftrek verliest, wat betreft de nog niet vervreemde lichamelijke roerende goederen en de nog niet-gebruikte diensten op het tijdstip van dat verlies."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-d6a5d0a5941dc6a4bae4b48d","quote":"2° in het geval bedoeld bij artikel 79, § 1, tweede lid, van het Wetboek;"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-c5c7d6e582e22a7441163463","quote":"herziet de belastingplichtige de aftrek wanneer deze diensten nadien worden gebruikt voor het verrichten van handelingen waarvoor aanspraak op aftrek bestaat."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-6a17553c9ba56dd27cdbc6eb","quote":"De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-e7ffb5dbd2713ae788cabe24","quote":"artikel 5, werd vervangen met ingang van 01.01.2011"}],"actor":{"text":"A taxable person that made a deduction (for VAT other than on capital goods).","evidenceIds":["e1"]},"action":{"text":"Revises the deduction originally made.","evidenceIds":["e1"]},"conditions":[{"text":"The deduction was higher or lower than allowed; the case of VAT Code art. 79, § 1, second paragraph; changes in the calculation factors; loss of every right to deduct for movable goods not yet disposed of and services not yet used.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Services on goods of VAT Code art. 1, § 9 (new buildings) that did not give a right to deduct when VAT was due, and are later used for operations giving that right.","evidenceIds":["e6"]}],"timing":[{"text":"Application is regulated by or on behalf of the Minister of Finance.","evidenceIds":["e7"]}],"limitations":["Research package rq-aa87cc65b7b5a29202676bd623aa6042. Assigned passages cited: p-d6a5d0a5941dc6a4bae4b48d, p-c5c7d6e582e22a7441163463, p-6a17553c9ba56dd27cdbc6eb.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","VAT Code art. 79, § 1 (price reductions, cancellations, unpaid invoices) and art. 1, § 9 were not read; the parenthesis '(new buildings)' is a reading of the cross-reference.","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e8","e1"],"note":"Art. 5 of royal decree no. 3 was replaced with effect from 1 January 2011 (royal decree of 19 December 2010, art. 2). The start is the one FisconetPlus shows above the article. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ce77620e-6d5e-4508-b7ea-494cb080cab9

- inputSha256: `1e0d245320d082d5ec06bdba58986e3b7e408be9bccd3b48e494416d9c01ac1e`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-599ea006efc01c22d788d40c (context), vat-royal-decree-3/p-130e82c07914090e3eba3078 (cited), vat-royal-decree-3/p-d1217386f61821d99bac18c8 (cited), vat-royal-decree-3/p-7aa01d120d3d5ec68ca58d4f (cited), vat-royal-decree-3/p-fbf508876d0d8471419a933e (context), vat-royal-decree-3/p-4b2faffdc329d8048e5794e8 (context), vat-royal-decree-3/p-335762c2347866f117593430 (cited), vat-royal-decree-3/p-b759e9d21fd65b3cd5946c95 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (context), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (cited), vat-royal-decree-3/p-e4511c83df1f8a6ae82ab4ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce77620e-6d5e-4508-b7ea-494cb080cab9","kind":"obligation","title":"Royal decree no. 3 on VAT deductions art. 11, §§ 4-5: a taxable person that deducted VAT on immovable capital goods keeps the books, invoices, contracts, bank statements and other documents of VAT Code art. 60, §§ 1 and 4 on the operations of art. 9, § 2 for fifteen years, and twenty-five years for let buildings under art. 9, § 3, counted from 1 January after closing (books), their date (documents) or first use of the good if later; it keeps a table of capital goods, retained for ten years after the end of the revision period","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-130e82c07914090e3eba3078","quote":"De belastingplichtige die de aftrek van de belasting geheven van onroerende bedrijfsmiddelen heeft verricht, is gehouden de boeken, de stukken, de facturen, de contracten, de rekeninguittreksels en de andere stukken, vermeld in artikel 60, §§ 1 en 4, van het Wetboek met betrekking tot de handelingen opgesomd in artikel 9, § 2, tweede lid, gedurende vijftien jaar te bewaren."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-130e82c07914090e3eba3078","quote":"Die termijn bedraagt vijfentwintig jaar voor de boeken, documenten, facturen, contracten, stukken, rekeninguittreksels en andere documenten die betrekking hebben op de handelingen opgesomd in artikel 9, § 3."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-130e82c07914090e3eba3078","quote":"De bewaringstermijnen bedoeld in het eerste en het tweede lid beginnen te lopen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, hun datum wat stukken betreft"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-130e82c07914090e3eba3078","quote":"De bewaringstermijn begint evenwel te lopen vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen, wanneer dat tijdstip valt na die welke worden bepaald in het derde lid."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-d1217386f61821d99bac18c8","quote":"De belastingplichtige houdt een tabel van zijn bedrijfsmiddelen, die het mogelijk maakt de aftrek en de herzieningen die hij heeft verricht te controleren."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-d1217386f61821d99bac18c8","quote":"moet de tabel betreffende een bepaald bedrijfsmiddel worden bewaard gedurende een tijdvak van tien jaren te rekenen vanaf het verstrijken van het in artikel 9 van dit besluit bedoelde herzieningstijdvak."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-7aa01d120d3d5ec68ca58d4f","quote":"De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-335762c2347866f117593430","quote":"artikel 11, § 5, tweede lid, werd gewijzigd"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-335762c2347866f117593430","quote":"met ingang van 01.01.2024"},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-366a776c4664c6d9debe0bb2","quote":"Wijzigt met ingang van 27.05.2019:\n- art. 9 (artikel vervangen)\n- art. 11 (§ 1, vervangen, §§ 2 en 3 gewijzigd en § 4 vervangen)"}],"actor":{"text":"A taxable person that deducted VAT on immovable capital goods (§ 4) and any taxable person with capital goods (§ 5).","evidenceIds":["e1","e5"]},"action":{"text":"Keeps the documents for the retention period and keeps a capital-goods table allowing control of deductions and revisions; application is regulated by or on behalf of the Minister of Finance.","evidenceIds":["e1","e5","e7"]},"timing":[{"text":"Fifteen years for documents on art. 9, § 2 operations; twenty-five years for art. 9, § 3 operations; from 1 January after closing (books) or after their date (documents), or from 1 January of the year of first use if later.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Capital-goods table: ten years after the end of the art. 9 revision period.","evidenceIds":["e6"]}],"quantities":[{"text":"15, 25 and 10 years.","evidenceIds":["e1","e2","e6"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-130e82c07914090e3eba3078, p-d1217386f61821d99bac18c8, p-7aa01d120d3d5ec68ca58d4f.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Application is regulated by the Minister of Finance (art. 11, § 6). The separate source vat-royal-decree-3-art-11 (FisconetPlus, text from 1 January 2024) also covers this retention rule and was not compared here; the regulatory register already records the fifteen-year retention from that source. VAT Code art. 60 (the general retention period) was not read.","For Flie: if Flie stores invoices or contracts for the company's own buildings, retention must not delete them before these periods; Flie's retention settings should let the administrator extend retention for such documents rather than impose a shorter default.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e8","e9","e10"],"note":"Latest start among the parts: the ten-year retention of the table (art. 11, § 5, second paragraph of royal decree no. 3) was amended with effect from 1 January 2024 (royal decree of 17 December 2023). The document retention of § 4 has stood in this wording since 27 May 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e756d723-a00b-47e0-bbfa-98e99aca33d9

- inputSha256: `69ca93d88ffe88886e16ace381daf25308f01ca640a62d4be3176ff08595a999`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-8c1c6dc76e5e99c17b14fd8a (cited), vat-royal-decree-3/p-9c5229b2dca3cb476f6c131a (cited), vat-royal-decree-3/p-bbcef8d964173aa61ffc9366 (cited), vat-royal-decree-3/p-8a20c6c79a2692f828fea34e (cited), vat-royal-decree-3/p-b07af960c3392cd5c77418c7 (context), vat-royal-decree-3/p-4c7776019885b982f6f4598c (context), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (cited), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e756d723-a00b-47e0-bbfa-98e99aca33d9","kind":"deadline","title":"Royal decree no. 3 on VAT deductions art. 14: a mixed taxable person deducting under the general ratio must notify the VAT administration in advance through the royal decree no. 10 activity declaration, by the end of the first return period of its activity or of the change that makes it mixed (persons already using the ratio on 31 December 2023 had until 1 July 2024); the notice is valid indefinitely; ending it needs a prior notice under art. 18bis, except when the person becomes fully taxable, fully exempt or stops its activity","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-9c5229b2dca3cb476f6c131a","quote":"stelt elke belastingplichtige die zijn recht op aftrek uitoefent overeenkomstig het in deze afdeling bedoelde algemeen verhoudingsgetal, de administratie belast met de belasting over de toegevoegde waarde daarvan vooraf in kennis."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-9c5229b2dca3cb476f6c131a","quote":"ten laatste voor het einde van het eerste aangiftetijdvak waarin de aanvang van zijn activiteit plaatsvindt."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-9c5229b2dca3cb476f6c131a","quote":"de in het eerste lid bedoelde kennisgeving op dezelfde wijze vóór het einde van het eerste aangiftetijdvak waarin de wijziging van zijn activiteit plaatsvindt;"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-9c5229b2dca3cb476f6c131a","quote":"die op 31 december 2023 de aftrek verricht overeenkomstig het in deze afdeling bedoelde algemeen verhoudingsgetal, de in het eerste lid bedoelde kennisgeving op dezelfde wijze vóór 1 juli 2024 volgens de procedure bedoeld in het tweede lid."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-9c5229b2dca3cb476f6c131a","quote":"De in het eerste lid bedoelde kennisgeving heeft uitwerking voor een onbepaalde duur vanaf de eerste dag van de aanvang of wijziging van zijn activiteit."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-bbcef8d964173aa61ffc9366","quote":"heeft de in het eerste lid bedoelde kennisgeving voor onbepaalde tijd uitwerking vanaf 1 januari van het jaar volgend op die kennisgeving."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-8a20c6c79a2692f828fea34e","quote":"die de aftrek volgens het algemeen verhoudingsgetal wenst te beëindigen, stelt de administratie belast met de belasting over de toegevoegde waarde daarvan in kennis door middel van de in artikel 18bis, § 1, eerste lid, bedoelde voorafgaande kennisgeving."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-8a20c6c79a2692f828fea34e","quote":"De belastingplichtige doet geen in het eerste lid bedoelde kennisgeving, wanneer:"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-8a20c6c79a2692f828fea34e","quote":"heeft beëindigd."},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-8c1c6dc76e5e99c17b14fd8a","quote":"Tekst met ingang van 10.01.2026"},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-60b2fe31ad61302678134aec","quote":"10.01.2026 (art. 14, art. 18bis en art. 18ter)"}],"actor":{"text":"A taxable person with both deductible and non-deductible operations that deducts under the general ratio.","evidenceIds":["e1"]},"action":{"text":"Notifies the VAT administration in advance, using the declaration of royal decree no. 10.","evidenceIds":["e1"]},"conditions":[{"text":"A taxable person under VAT Code art. 46, § 2 that chooses the general ratio also notifies in advance; that notice takes effect from 1 January of the following year.","evidenceIds":["e6"]},{"text":"Ending deduction under the general ratio requires the prior notice of art. 18bis, § 1.","evidenceIds":["e7"]}],"exceptions":[{"text":"No ending notice when the declaration shows that the person performs only deductible or only non-deductible operations, or has ended all its economic activities.","evidenceIds":["e8","e9"]}],"timing":[{"text":"By the end of the first return period in which the activity starts or the change occurs; transitional deadline 1 July 2024 for persons already using the ratio on 31 December 2023; effect indefinite from the start or change.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-9c5229b2dca3cb476f6c131a, p-bbcef8d964173aa61ffc9366, p-8a20c6c79a2692f828fea34e.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","The title of royal decree no. 10 changed by the royal decree of 17 December 2025; the FisconetPlus text already uses the new title. The 1 July 2024 transition is past.","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10","e11"],"note":"Start of the current text of art. 14 of royal decree no. 3 (royal decree of 17 December 2025). The start is the one FisconetPlus shows above the article. The notification duty itself was restored from 1 January 2024 in an earlier wording. The transitional deadline of 1 July 2024 is past."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec7e2a54-22ad-477b-b32c-25b671c25430

- inputSha256: `f39430bd2d141c03661769ddec3b05d0a49823cc3b37b270bea816a603252687`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-e27a06c6a7859215e23da0f1 (context), vat-royal-decree-3/p-07fbe2da04a5fee8cd46a6f0 (cited), vat-royal-decree-3/p-7ddbe09acc8c7ed1f0d867e2 (cited), vat-royal-decree-3/p-4877b1eacf1f90c821de6c99 (cited), vat-royal-decree-3/p-db337d65d26a0b09a8da8b24 (cited), vat-royal-decree-3/p-9ab068acc0109526a21a1709 (cited), vat-royal-decree-3/p-96e5c53838d8badc82bf7844 (cited), vat-royal-decree-3/p-3f2d4a351db405ca734254d5 (context), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (cited), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (context), vat-revisions-royal-decree-2019-05-12/p-20d17cb868755a1af80b38ac (context), vat-revisions-royal-decree-2019-05-12/p-a5b2eea4771183055b2031ea (cited), vat-revisions-royal-decree-2019-05-12/p-52d8c04a67113936adb40c8c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec7e2a54-22ad-477b-b32c-25b671c25430","kind":"deadline","title":"Royal decree no. 3 on VAT deductions arts. 8-9: deduction on capital goods is revised when it was wrong or in the case of VAT Code art. 79, § 1, second paragraph, and remains subject to revision for five years from 1 January of the year the goods were first used, fifteen years for immovable capital goods and twenty-five years for buildings let under VAT Code art. 44, § 3, 2°, d), including immovable works with a new-building lifespan; once let that way within fifteen years of first use, the twenty-five-year period applies whatever later use","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-07fbe2da04a5fee8cd46a6f0","quote":"De belastingplichtige herziet de oorspronkelijk verrichte aftrek voor bedrijfsmiddelen:"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-07fbe2da04a5fee8cd46a6f0","quote":"1° wanneer die aftrek meer of minder bedraagt dan die welke hij mocht verrichten op het tijdstip waarop de bij artikel 4, bedoelde formaliteiten vervuld waren;"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-4877b1eacf1f90c821de6c99","quote":"is de aftrek die oorspronkelijk door de belastingplichtige werd verricht onderworpen aan herziening gedurende een tijdvak van vijf jaar overeenkomstig artikel 48, § 2, eerste lid, van het Wetboek, te rekenen vanaf 1 januari van het jaar waarin de bedrijfsmiddelen in gebruik werden genomen."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-9ab068acc0109526a21a1709","quote":"bedraagt het herzieningstijdvak vijfentwintig jaar ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-9ab068acc0109526a21a1709","quote":"die worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), van het Wetboek."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-9ab068acc0109526a21a1709","quote":"4° de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-96e5c53838d8badc82bf7844","quote":"Het tijdvak bedoeld in paragraaf 3 is van toepassing ongeacht eventuele latere wijzigingen in het gebruik van de bedoelde goederen"},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-96e5c53838d8badc82bf7844","quote":"2° na hun eerste ingebruikneming maar binnen een tijdvak van vijftien jaar te rekenen vanaf 1 januari van het jaar van hun eerste ingebruikneming."},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-db337d65d26a0b09a8da8b24","quote":"wordt dit tijdvak evenwel op vijftien jaar gebracht overeenkomstig artikel 48, § 2, tweede lid, van het Wetboek."},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-db337d65d26a0b09a8da8b24","quote":"Ten aanzien van de belasting geheven van onroerende bedrijfsmiddelen en van diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven"},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-db337d65d26a0b09a8da8b24","quote":"1° de handelingen die strekken of bijdragen tot de oprichting van gebouwen of gedeelten van gebouwen;"},{"id":"e12","sourceId":"vat-royal-decree-3","passageId":"p-db337d65d26a0b09a8da8b24","quote":"2° de verkrijging van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;"},{"id":"e13","sourceId":"vat-royal-decree-3","passageId":"p-db337d65d26a0b09a8da8b24","quote":"3° de verkrijging van een in artikel 9, tweede lid, 2°, van het Wetboek bedoeld zakelijk recht op gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;"},{"id":"e14","sourceId":"vat-royal-decree-3","passageId":"p-db337d65d26a0b09a8da8b24","quote":"4° de in artikel 19, § 2, derde lid, van het Wetboek bedoelde werken in onroerende staat op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw."},{"id":"e15","sourceId":"vat-royal-decree-3","passageId":"p-07fbe2da04a5fee8cd46a6f0","quote":"2° in het geval bedoeld bij artikel 79, § 1, tweede lid, van het Wetboek."},{"id":"e16","sourceId":"vat-royal-decree-3","passageId":"p-7ddbe09acc8c7ed1f0d867e2","quote":"Tekst met ingang van 20.02.2026"},{"id":"e17","sourceId":"vat-royal-decree-3","passageId":"p-60b2fe31ad61302678134aec","quote":"Wijzigt met ingang van 20.02.2026:\n-art.6 (volledig)\n-art.9 (§§2,3)"},{"id":"e18","sourceId":"vat-revisions-royal-decree-2019-05-12","passageId":"p-a5b2eea4771183055b2031ea","quote":"is van toepassing op de bedrijfsmiddelen waarvoor het recht op aftrek van de btw geheven van die bedrijfsmiddelen ten vroegste op 1 januari 2019 voor de eerste keer is ontstaan."}],"actor":{"text":"A taxable person that deducted VAT on capital goods.","evidenceIds":["e1"]},"action":{"text":"Revises the deduction when required and keeps it open to revision during the revision period.","evidenceIds":["e1","e2","e3","e15"]},"conditions":[{"text":"Fifteen-year period: VAT on immovable capital goods and on services with comparable characteristics, namely on operations that lead or contribute to the erection of buildings or parts of buildings, on the acquisition of buildings or parts of buildings (with the land, where applicable), on the acquisition of a real right on them, and on immovable works on buildings whose effects have the economic life of a newly built building (art. 9, § 2).","evidenceIds":["e10","e9","e11","e12","e13","e14"]},{"text":"Twenty-five-year period: VAT on buildings or parts of buildings (with land), comparable services, and immovable works with the economic life of a new building, when let under VAT Code art. 44, § 3, 2°, d).","evidenceIds":["e4","e5","e6"]},{"text":"The twenty-five-year period applies regardless of later changes in use when the building is let that way from first use or within fifteen years from 1 January of the year of first use.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Five years from 1 January of the year in which the capital goods were put into use; fifteen years for immovable capital goods and comparable services; twenty-five years for let buildings as above.","evidenceIds":["e3","e9","e4"]}],"quantities":[{"text":"5, 15 or 25 years.","evidenceIds":["e3","e9","e4"]}],"limitations":["Research package rq-aa87cc65b7b5a29202676bd623aa6042. Assigned passages cited: p-07fbe2da04a5fee8cd46a6f0, p-4877b1eacf1f90c821de6c99, p-9ab068acc0109526a21a1709. Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-96e5c53838d8badc82bf7844. Context passages outside the package: p-db337d65d26a0b09a8da8b24 (art. 9, § 2), whose list of fifteen-year operations was added on 9 December 2026 when a proposition from batch P1-069 that read arts. 9 to 11 in the French secondary collection was merged into this one and into the propositions on arts. 10 and 11.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Existing propositions lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4 and lk-493207d0-2fa9-4b50-a465-0839a5c81473 record the same periods from VAT Code art. 48; this proposition adds the decree's start date and the let-building rules. Which lettings VAT Code art. 44, § 3, 2°, d) covers was not read.","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e16","e17","e18"],"note":"Latest start among the parts: art. 9, §§ 2 and 3 of royal decree no. 3 were amended with effect from 20 February 2026 (Act of 10 February 2026); art. 8 is older. Counting from the year of first use (§ 1) covers only capital goods whose right to deduct first arose on or after 1 January 2019; older goods stay under the earlier § 1 (royal decree of 12 May 2019, art. 9), which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f29bf17a-351c-480d-be8d-daf55b620ea2

- inputSha256: `b4aa8d4742e90f2a6b2270889b351a50f7c51e779f1cd80e86b5b9df511ef211`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-fb248562aa689b69141f5ab2 (context), vat-royal-decree-3/p-3580d28231d604597bce8926 (cited), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f29bf17a-351c-480d-be8d-daf55b620ea2","kind":"exception","title":"Royal decree no. 3 art. 21quater (from 27 May 2019): when a taxable person letting a building with VAT under art. 44, § 3, 2°, d) transfers it (or a real right on it) exempt to a taxable person and the lease continues, no revision is made for the transferor; later revisions from changes of use are made only by the transferee","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-3580d28231d604597bce8926","quote":"dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-3580d28231d604597bce8926","quote":"1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-3580d28231d604597bce8926","quote":"uitsluitend verricht in hoofde van de overnemer van dat goed."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-3580d28231d604597bce8926","quote":"werd ingevoegd met ingang van 27.05.2019"}],"actor":{"text":"Taxable person letting a building with VAT under VAT Code art. 44, § 3, 2°, d) that transfers the building or a real right on it.","evidenceIds":["e1"]},"action":{"text":"Makes no deduction revision on the transfer; any later revision for changes of use is made only by the transferee.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transfer is VAT-exempt, to a taxable person, and the existing lease continues.","evidenceIds":["e1"]}],"timing":[{"text":"Inserted from 27 May 2019 according to the publisher.","evidenceIds":["e4"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","Concerns property letting, not construction services; included for completeness.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-05-27","evidenceIds":["e4","e1"],"note":"Art. 21quater of royal decree no. 3 was inserted by the royal decree of 12 May 2019 (art. 7) and applies from its publication on 27 May 2019. The start is the one FisconetPlus shows above the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-royal-decrees-fisconet-collection-2026-02 p-6c3a5a796689cd9026f09878 (context by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
à laquelle cette taxe est exigible en vertu de l'article 9 du même arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b4d9c72d026feba0b73018b2 (cited by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
Article 3
Texte à partir du 01.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a80914146890347bdb8b39e7 (cited by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
§ 1er. Pour pouvoir exercer son droit à déduction, l'assujetti doit :
1° pour la taxe grevant les biens et les services qui lui ont été fournis, détenir une facture émise
conformément aux articles 53, § 2 ou § 2bis et 53decies, § 2, du Code, et contenant les mentions visées à
l'article 5, § 1er, de l'arrêté royal n° 1 relatif aux mesures tendant à assurer le paiement de la taxe sur la valeur
ajoutée;
2° pour la taxe grevant une opération qu'il effectue pour les besoins de son activité économique et qui est
assimilée à une livraison de biens par l'article 12, § 1er, alinéa 1er, 3° et 4°, du Code, ou à une prestation de
services par l'article 19, § 2, 1°, ou § 3, du Code, établir le document prévu à l'article 3 de l'arrêté royal n° 1
relatif aux mesures tendant à assurer le paiement de la taxe et inscrire la taxe due dans la déclaration relative
à la période au cours de laquelle elle est exigible;
3° pour la taxe grevant les importations autres que celles visées au 4°, détenir un document d'importation
qui le désigne comme destinataire et constate le paiement de la taxe;
- AR n° 3 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
4° pour la taxe grevant les importations effectuées sous le régime du report de paiement à l'intérieur du pays,
inscrire la taxe due dans la déclaration relative à la période au cours de laquelle elle est exigible;
5° pour la taxe grevant les acquisitions intracommunautaires de biens, détenir une facture émise
conformément aux dispositions légales en vigueur dans l'Etat membre à partir duquel ces biens sont expédiés
ou transportés, ou, à défaut d'une telle facture, le document visé à l'article 9, § 1er, de l'arrêté royal n° 1 relatif
aux mesures tendant à assurer le paiement de la taxe sur la valeur ajoutée et soit inscrire la taxe due dans la
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f32d216ce5d18a35607c7f36 (cited by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
déclaration relative à la période au cours de laquelle elle est exigible, soit, dans les cas visés aux articles 1er
et 2 de l'arrêté royal n° 46 relatif à la déclaration de l'acquisition intracommunautaire de moyens de transport
et au paiement de la T.V.A. due y afférente, être en possession de la déclaration spéciale visée à l'article 1er
dudit arrêté;
6° pour la taxe grevant une opération que l’assujetti effectue pour les besoins de son activité économique et
qui est assimilée à une acquisition intracommunautaire par l’article 25quater du Code, détenir le document de
transfert établi conformément aux dispositions légales en vigueur dans l’Etat membre à partir duquel ces
biens sont expédiés ou transportés ou, à défaut de ce document, le document visé à l’article 9, § 3, de l’arrêté
royal n° 1 relatif aux mesures tendant à assurer le paiement de la taxe sur la valeur ajoutée, et inscrire la taxe
due dans la déclaration relative à la période au cours de laquelle elle est exigible;
7° pour la taxe grevant les opérations pour lesquelles il est tenu, par application de l’article 51, § 2, alinéa 1er,
1°, 2°, 5° et 6° ou § 4, ou de l’article 55, § 6, du Code, d’acquitter lui-même la taxe exigible, détenir une facture
émise conformément aux articles 53, § 2 ou § 2bis et 53decies, § 2, du Code ou, à défaut d’une telle facture,
le document visé à l’article 9, § 1er, de l’arrêté royal n° 1 relatif aux mesures tendant à assurer le paiement
de la taxe sur la valeur ajoutée ou à l’article 5, § 2, de l’arrêté royal n° 31 du 2 avril 2002 relatif aux modalités
d’application de la taxe sur la valeur ajoutée en ce qui concerne les opérations effectuées par les assujettis qui
ne sont pas établis en Belgique, et inscrire la taxe due dans la déclaration relative à la période au cours de
laquelle elle est exigible.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-81b4393afa584d062d51658b (cited by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
§ 2. Par dérogation au § 1er, dans les cas visés à l'article 13 de l'arrêté royal n° 1 relatif aux mesures tendant
à assurer le paiement de la taxe sur la valeur ajoutée, la déduction de la taxe peut être opérée moyennant
l'observation des conditions fixées par le Ministre des Finances ou son délégué.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a522126a276668ca13d2bfa2 (context by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
§ 3. [...]
```

### vat-royal-decrees-fisconet-collection-2026-02 p-26e3d923dbdf881764266403 (cited by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
Article 4
(Le texte, uniquement en français, de l’AR n° 3, art. 4, alinéa 2, est modifié à partir du 01.01.2013 (Art. 6, AR 30.04.2013, M.B. 08.05.2013))
L'assujetti exerce globalement son droit à déduction en imputant sur le total des taxes dues pour une période
de déclaration, le total des taxes pour lesquelles le droit à déduction a pris naissance au cours de la même
période et peut être exercé en vertu de l'article 3.
Lorsque les formalités auxquelles l'exercice du droit à déduction est subordonné, sont remplies tardivement
et, plus spécialement, lorsque la facture visée à l'article 3, § 1er, 1°, a été émise après le délai fixé par l'article
4, § 1er, de l'arrêté royal n° 1, du 29 décembre 1992, ce droit est exercé dans la déclaration relative à la
période au cours de laquelle les formalités sont remplies ou dans une déclaration relative à une période
subséquente, déposée avant l'expiration de la troisième année civile qui suit celle durant laquelle la taxe à
déduire est devenue exigible.
- AR n° 3 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
Section II
Révision des déductions pour les taxes autres que celles qui ont
grevé les biens d'investissement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a06b51c28954ff75ffe09610 (context by lk-05d437e1-cc45-4f66-b178-1580205c754c)

```text
Article 5
(Le texte de l’AR n° 3, art. 5, est remplacé à partir du 01.01.2011 (Art. 2, AR 19.12.2010, M.B. 24.12.2010))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-318c3bbddf21c2cd19625114 (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
Article 5
(Le texte de l’AR n° 7, article 5, § 1er, est modifié à partir du 01.07.2021 (Art. 2, AR 29.06.2021, M.B. 01.07.2021, p. 66782, Numac :
2021042537))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-438615809ea8189c9384fcc4 (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 1er. La taxe due à l'importation est payée au moment de la déclaration pour la consommation, sous réserve
des dispositions de l'article 58sexies du Code et des paragraphes 2 et 3.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-690f76a43af3372e175fc2a9 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 2. Dans les cas et aux conditions à déterminer par le Ministre des Finances, le paiement peut être différé
jusqu'à l'expiration d'un délai maximum de dix jours à compter de la déclaration.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e95179e4daab693c0d3daa62 (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 3. Le Ministre des Finances ou son délégué peut délivrer aux assujettis qui déposent les déclarations
périodiques visées à l'article 53, § 1er, alinéa 1er, 2°, du Code, à l'exclusion des assujettis visés à l'article
55, § 3, alinéa 2, du Code, une autorisation leur permettant de ne pas payer au moment de la déclaration pour
la consommation la taxe exigible en raison de l'importation, pour autant que cette taxe soit comprise à titre
de taxe due dans les déclarations périodiques susvisées.
Le Ministre des Finances ou son délégué peut toutefois délivrer aux personnes préalablement agréées
conformément à l'article 55, § 3, alinéa 2, du Code, une autorisation permettant aux assujettis non établis en
Belgique que ces personnes représentent de ne pas payer au moment de la déclaration pour la consommation
la taxe exigible en raison de l'importation, pour autant que cette taxe soit comprise à titre de taxe due dans
les déclarations périodiques visées à l'article 53, § 1er, alinéa 1er, 2°, du Code, que ces personnes doivent
déposer pour le compte de ces assujettis.
Le titulaire d'une autorisation visée aux alinéas 1er et 2 ne peut plus acquitter la taxe due à l'importation de
la manière prévue aux paragraphes 1er et 2.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-49b5abd89cb1a18285cb9e9e (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 4. L'autorisation visée au paragraphe 3, alinéa 1er, n'est accordée que lorsque les conditions suivantes
sont réunies :
1° les assujettis doivent avoir effectué une importation ou doivent pouvoir justifier d'une telle opération
à l'avenir;
2° ils ont déposé toutes les déclarations périodiques visées à l'article 53, § 1er, alinéa 1er, 2°, du Code,
relatives aux opérations qu'ils ont effectuées depuis les quatre trimestres civils qui précèdent la
demande d'autorisation et ont acquitté la taxe dont ces déclarations constatent l'exigibilité;
3° ils ne sont pas redevables d'une dette d'impôt résultant d'infractions en matière de taxe sur la valeur
ajoutée qui constitue une créance certaine, liquide et exigible, en tout ou en partie, au profit
l'administration en charge de la taxe sur la valeur ajoutée.
L'autorisation visée au paragraphe 3, alinéa 2, n'est accordée que lorsque les conditions suivantes sont
réunies:
- AR n° 7 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
1° les personnes préalablement agréées ont déposé toutes les déclarations périodiques visées à l'article
53, § 1er, alinéa 1er, 2°, du Code, relatives aux opérations que leurs mandants ont effectuées depuis
les quatre trimestres civils qui précèdent la demande d'autorisation et ont acquitté la taxe dont ces
déclarations constatent l'exigibilité;
2° elles ne sont pas tenues au paiement d'une dette d'impôt avec leurs mandants au sens de l'article 55,
```

### vat-royal-decrees-fisconet-collection-2026-02 p-3592ac0a84f548cd6022d226 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 4, alinéa 2, du Code, résultant d'infractions en matière de taxe sur la valeur ajoutée qui constitue une
créance certaine, liquide et exigible, en tout ou en partie, au profit de l'administration.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-9a31d85bce4f133c1f2f3614 (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 5. L'autorisation visée au paragraphe 3 doit être demandée par écrit. Dans un délai d'un mois à compter
de la date de la demande, l'autorisation est accordée si les conditions de son octroi sont réunies, ou la
demande est rejetée par une décision motivée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7db1baaa279066044fc67f10 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 6. Le Ministre des Finances ou son délégué peut retirer l'autorisation visée au paragraphe 3 lorsque elle
a été obtenue par suite d'une déclaration inexacte ou que le titulaire ne remplit plus les obligations imposées
par l'article 53, § 1er, alinéa 1er, 2° et 3°, du Code et les arrêtés pris pour son exécution.
En cas de retrait conformément à l'alinéa 1er, une nouvelle demande d'autorisation ne pourra être introduite
qu'à l'expiration d'une période de douze mois qui suit le mois au cours duquel la décision de retrait a été
notifiée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f52833e3e663e87424465544 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 1er. Sous réserve des dispositions du § 2, la taxe due à l'importation est payée :
- par versement ou virement au compte financier du bureau unique des douanes et des accises
ou
- par paiement en espèces ou autres moyens de paiement assimilés, à la succursale du bureau unique
désignée par l'Administration générale des douanes et accises.
- AR n° 7 / 5 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
Le paiement de la taxe est constaté sur le document visé à l’article 9 par apposition d’une mention du système
électronique PLDA que l’Administration des douanes et accises utilise pour accepter les déclarations de mise
en consommation.
Dans les situations visées à l'article 58sexies du Code, l'application du régime particulier visé par cette
disposition fait l'objet de l'apposition d'une mention du système électronique de dépôt de déclarations en
douane que l'Administration générale des douanes et accises utilise pour accepter les déclarations de mise
en consommation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-49920c5381e52abb68ac4a9a (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 2. Dans les situations visées à l'article 5, § 3, la taxe due à l'importation doit être inscrite comme taxe due
dans la déclaration périodique relative à la période au cours de laquelle l'importation a eu lieu.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d2383cd38fa26357f05ac868 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
Article 8
(Le texte de l’AR n° 7, article 8, est remplacé à partir du 04.07.2013 (Art. 4, AR 13.06.2013, M.B. 24.06.2013, p. 40184))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-85df159a46fefb2d4568ddee (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 4. Les biens mentionnés au § 3 qui sont contenus dans un petit envoi sans caractère commercial en
quantités excédant celles fixées audit paragraphe sont exclus en totalité du bénéfice de la franchise.
CHAPITRE V
MESURES TENDANT À GARANTIR LE RECOUVREMENT DE LA TAXE.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-5a6eb3f4f433569347d7f6d7 (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
Article 45
(Le texte de l’AR n° 7, article 45, alinéa 1er, phrase liminaire, est modifié à partir du 16.05.2014 (Art. 12, AR 24.01.2015, M.B. 20.02.2015 – Ed.
2, p. 13872))
Pour garantir le recouvrement des taxes et des amendes éventuellement dues, l'Administration générale des
douanes et accises et l'administration en charge de la taxe sur la valeur ajoutée, peuvent exiger un
cautionnement en espèces, dont elles fixent le montant, dans les cas suivants :
1° lorsqu'elles estiment que la perception de la taxe est insuffisante ou que le droit à la franchise n'est
pas suffisamment établi;
2° lorsque la taxe ne doit pas être payée au moment de la déclaration des biens;
3° lorsque la taxe est payée à un taux inférieur au taux le plus élevé qui peut être du pour le bien importé.
Le cautionnement doit être versé au bureau désigné par l'une de ces administrations. Celles-ci peuvent
accepter une autre garantie constituée selon les règles applicables en matière de droits d'entrée.
Si le cautionnement exigé n'est pas fourni pour des biens se trouvant sous la surveillance de la douane, celle-
ci peut retenir les biens ou les refouler en dehors du pays.
CHAPITRE VI
DISPOSITION ABROGATOIRE ET ENTRÉE EN VIGUEUR.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-674da04b5cd044c355157305 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
Article 46
(Le texte de l’AR n° 7, article 46, est applicable à partir du 01.01.1993 (AR 29.12.1992, M.B. 31.12.1992))
Le présent arrêté remplace l'arrêté royal n° 7 du 27 décembre 1977, relatif aux importations de biens pour
l'application de la taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-5b557e5c7378437665ed2893 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
§ 5. Peut encore être destinataire lorsque son cocontractant n'est pas établi en Belgique et n'est identifié
à la T.V.A. conformément à l'article 50, § 1er, alinéa 1er, 3°, du Code, l'assujetti qui dépose des déclarations
périodiques visées à l'article 53, § 1er, alinéa 1er, 2°, du Code, auquel les biens sont envoyés, soit :
1° à vue, à l'essai ou en consignation, pour autant que, s'il ne s'en porte pas acquéreur, il réexporte en
dehors de la Communauté les biens importés;
2° en vue de subir des travaux de réparation, de transformation, d'adaptation, de façon ou d'ouvraison
pour autant qu'il réexporte en dehors de la Communauté les biens, qu'il les détruise ou que ces biens
lui soient cédés.
Le Ministre des Finances ou son délégué détermine les modalités de la régularisation qui doit intervenir
lorsque les conditions prévues par le présent paragraphe ne sont pas remplies.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ad1d51391d5175782e3d1810 (cited by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
Article 7
(Le texte de l’AR n° 7, article 7, § 1er, § 1er, alinéa 1er, 1er tiret, est modifié (Art. 2, AR 06.11.2025, M.B. 19.11.2025, p. 88235, Numac
2025008677) à partir du 01.12.2025 (Art. 6, AR 06.11.2025))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f080fa8c8dc37d549af57322 (context by lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496)

```text
Article 4
(Le texte de l’AR n° 7, article 4 est applicable à partir du 01.01.1996 (Art.16, AR 25.02.1996))
Par premier lieu de destination des biens qui sont importés en Belgique, il faut entendre pour l'application de
l'article 34, § 2, 2°, du Code, le lieu situé à l'intérieur du pays figurant sur la lettre de voiture ou tout autre
document sous couvert duquel les biens entrent en Belgique.
A défaut d'une telle indication, le premier lieu de destination est censé se trouver au lieu de la première rupture
de charge en Belgique.
- AR n° 7 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
Chapitre III
PAIEMENT DE LA TAXE À L'IMPORTATION.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f64f791b73d7098f91e37e86 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
1° Les cessions et concessions de droits d'auteur, à l'exception de celles portant sur des
programmes d'ordinateur.
- AR n° 20 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
2° Les prestations de services ayant pour objet l'exécution d'oeuvres théâtrales, chorégraphiques,
musicales, de spectacles de cirque, de music-hall ou de cabaret artistique et d'activités
similaires, qui relèvent de l'activité normale des acteurs, chefs d'orchestre, musiciens et autres
artistes, même si ces prestations de services sont fournies par une personne morale, une
association de fait ou un groupement.
Sont exclues de cette rubrique les prestations de services relatives à la publicité.
XXX. Hôtels, camping.
Abrogé à partir du 01.03.2026
XXXI. Travaux immobiliers affectés à des logements privés.
(Le texte de l’AR n° 20, Tableau A, rubrique XXXI, § 4, 3°, est inséré (Art. 52, L 18.07.2025, M.B. 29.07.2025, p. 63555, Numac :
2025005578) à partir du 29.07.2025 (Art. 55, L 18.07.2025))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-3a188ce5641f9866f023146a (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 1er. Les travaux immobiliers et autres opérations visés au paragraphe 3 sont soumis au taux réduit
pour autant qu'ils réunissent les conditions suivantes:
1° les opérations doivent avoir pour objet la transformation, la rénovation, la réhabilitation,
l'amélioration, la réparation ou l'entretien, à l'exclusion du nettoyage, de tout ou partie d'un
bâtiment d'habitation;
2° les opérations doivent être affectées à un bâtiment d'habitation qui, après leur exécution, est
effectivement utilisé, soit exclusivement soit à titre principal comme logement privé;
3° les opérations sont effectuées à un bâtiment d'habitation dont la première occupation a eu lieu
au cours d'une année civile qui précède d'au moins dix ans la première facture relative à ces
opérations ;
4° les opérations doivent être fournies et facturées à un consommateur final;
5° la facture émise par le prestataire de services, et le double qu'il conserve, constatent l'existence
des divers éléments justificatifs de l'application du taux réduit et portent la mention suivante :
" Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la
réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à un
bâtiment d'habitation dont la première occupation a eu lieu au cours d'une année civile qui
précède d'au moins dix ans la date de la première facture relative à ces travaux, (2) qu'après
l'exécution de ces travaux, l'habitation est utilisée, soit exclusivement soit à titre principal
comme logement privé et (3) que ces travaux sont fournis et facturés à un consommateur final.
Si au moins une de ces conditions n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8b2428f0edff55728a43f562 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
applicable et le client endossera, par rapport à ces conditions, la responsabilité quant au
paiement de la taxe, des intérêts et des amendes dus.".
Sauf collusion entre les parties, l'absence de contestation par écrit de la facture par le client
conformément à l'alinéa 1er, 5°, décharge la responsabilité du prestataire de services par rapport aux
conditions pour la détermination du taux visées à l'alinéa 1er, 5°.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f2155df82c96cc6c66329206 (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 2. Sont considérés comme consommateurs finals au sens de la présente disposition pour les
travaux immobiliers et autres opérations caractérisés au § 3, qui concernent les logements
effectivement utilisés pour l'hébergement des personnes âgées, des élèves et étudiants, des mineurs
d'âge, des sans-abri, des personnes en difficulté, des personnes souffrant de troubles psychiques, des
- AR n° 20 / 18 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
handicapés mentaux et des patients psychiatriques, les personnes de droit public ou de droit privé qui
gèrent :
1° des établissements d'hébergement pour personnes âgées qui sont reconnus par l'autorité
compétente dans le cadre de la législation en matière de soins des personnes âgées;
2° des internats annexés aux établissements scolaires ou universitaires ou qui en dépendent;
3° des homes de la protection de la jeunesse et des structures résidentielles qui hébergent de
manière durable des mineurs d'âge, en séjour de jour, de nuit ou de jour et de nuit, et qui sont
reconnus par l'autorité compétente dans le cadre de la législation relative à la protection de la
jeunesse ou à l'assistance spéciale à la jeunesse;
4° des maisons d'accueil qui hébergent en séjour de jour, de nuit ou de jour et de nuit des sans-abri
et des personnes en difficulté et qui sont reconnues par l'autorité compétente;
5° des maisons de soins psychiatriques qui hébergent d’une manière durable, en séjour de jour, de
nuit ou de jour et de nuit, des personnes présentant un trouble psychique chronique stabilisé ou
des handicapés mentaux, et qui sont reconnues comme telles par l’autorité compétente;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1c556d50e3e3e8ddfbb290de (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 1er. Le taux réduit est applicable sous les conditions ci-après, aux travaux immobiliers au sens de
l'article 19, § 2, alinéa 3, du Code, à l'exclusion du nettoyage, et aux autres opérations énumérées à la
rubrique XXXI, § 3, 3° à 6°;
1° les opérations doivent être fournies et facturées soit à :
a) à une société régionale de logement ou à une société de logement social reconnue par
elle ou par l'autorité compétente en matière de politique sociale du logement;
b) une province, une société intercommunale, une commune, un centre public
intercommunal d'aide sociale ou un centre public d'aide sociale;
c) une association sans but lucratif, une fondation d'utilité publique ou une société
coopérative agréée comme entreprise sociale conformément à l'article 8:5 du Code des
sociétés et des associations qui, dans le cadre du logement de personnes handicapées
sont reconnues par l'autorité compétente ou par une agence ou un fonds pour personnes
handicapées constitués par cette autorité;
2° les opérations doivent être effectuées à un bâtiment d'habitation qui, en tout cas après leur
exécution, est spécialement adapté au logement privé d'une personne handicapée;
3° les opérations doivent être effectuées à un bâtiment d'habitation destiné à être donné en
location par une institution, une société, une association sans but lucratif, une fondation d'utilité
publique ou une société coopérative agréée comme entreprise sociale conformément à l'article
8:5 du Code des sociétés et des associations visées au 1° à une personne handicapée qui
bénéficie d'une intervention d'un fonds ou d'une agence pour personnes handicapées reconnu
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8e8c4ad337125be5a0cf0861 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
par l'autorité compétente;
- AR n° 20 / 20 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
4° la facture émise par le prestataire de services, et le double qu'il conserve, constatent l'existence
des divers éléments justificatifs de l'application du taux réduit et portent la mention suivante :
" Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la
réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à un
bâtiment d'habitation qui, après l'exécution de ces travaux, est spécialement adapté au
logement privé d'une personne handicapée, (2) que ce bâtiment d'habitation est destiné à être
donné en location par une des personnes visées à la rubrique XXXII, § 1er, 1°, du tableau A de
l'annexe à l'arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée
et déterminant la répartition des biens et des services selon ces taux et (3) que ces travaux sont
fournis et facturés à une des personnes visées à la rubrique XXXII, § 1er, 1°, du tableau A de
l'annexe à l'arrêté royal n° 20, du 20 juillet 1970 précité. Si au moins une de ces conditions n'est
pas remplie, le taux normal de T.V.A. de 21 p.c. sera applicable et le client endossera, par rapport
à ces conditions, la responsabilité quant au paiement de la taxe, des intérêts et des amendes
dus. ".
Sauf collusion entre les parties, l'absence de contestation par écrit de la facture par le client
conformément à l'alinéa 1er, 4°, décharge la responsabilité du prestataire de services par rapport aux
conditions pour la détermination du taux visées à l'alinéa 1er, 4°.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-53e15c94525a8e2f85026b45 (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 2. Le taux réduit n'est en aucune façon applicable
1° aux travaux et autres opérations de nature immobilière, qui ne sont pas affectés au logement
proprement dit, tels que les travaux de culture ou jardinage et les travaux de clôture;
2° aux travaux et autres opérations de nature immobilière, qui ont pour objet tout ou partie des
éléments constitutifs de piscines, saunas, mini-golfs, courts de tennis et installations similaires.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2dcf479a63bfc06b9638b523 (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 1er, du tableau A et dans la rubrique X, § 1er, du tableau B de l'annexe au même arrêté pour lesquelles la taxe est exigible conformément
aux articles 22 et 22bis, § 1er, du Code à partir du 1er janvier 2024 (Art. 33, L 23.11.2023))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a12d6a8ccbb8932b0bdee247 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 1er. Le taux réduit est applicable sous les conditions ci-après aux travaux immobiliers au sens de
l'article 19, § 2, alinéa 3 du code à l'exclusion du nettoyage, et aux autres opérations énumérées à la
rubrique XXXI, § 3, 3° à 6° :
1° les opérations doivent être effectuées aux complexes d'habitation destinés à être utilisés pour
l'hébergement des personnes handicapées;
2° les opérations doivent être fournies et facturées à une personne de droit public ou de droit privé
qui gère une institution qui héberge des personnes handicapées de manière durable, en séjour
de jour, de nuit ou de jour et de nuit et qui bénéficie pour cette raison d'une intervention d'un
fonds ou d'une agence pour personnes handicapées qui est reconnue par cette autorité;
3° la facture émise par le prestataire de services, et le double qu'il conserve, constatent l'existence
des divers éléments justificatifs de l'application du taux réduit et portent la mention suivante :
" Taux de T.V.A.: En l'absence de contestation par écrit, dans un délai d'un mois à compter de la
réception de la facture, le client est présumé reconnaître que (1) les travaux sont effectués à des
complexes d'habitation destinés à être utilisés pour l'hébergement des personnes handicapées
et (2) sont fournis et facturés à une personne de droit public ou de droit privé qui gère une
institution qui héberge des personnes handicapées de manière durable, en séjour de jour, de
nuit ou de jour et de nuit, et qui bénéficie pour cette raison d'une intervention d'un fonds ou
d'une agence pour personnes handicapées qui est reconnue par cette autorité. Si au moins une
de ces conditions n'est pas remplie, le taux normal de T.V.A. de 21 p.c. sera applicable et le client
endossera, par rapport à ces conditions, la responsabilité quant au paiement de la taxe, des
```

### vat-royal-decrees-fisconet-collection-2026-02 p-27fedc935397f5f955433953 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
intérêts et des amendes dus. ".
Sauf collusion entre les parties, l'absence de contestation par écrit de la facture par le client
conformément à l'alinéa 1er, 3°, décharge la responsabilité du prestataire de services par rapport aux
conditions pour la détermination du taux visées à l'alinéa 1er, 3°.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-aa002979271ad281f5ccb8f9 (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 2. Le taux réduit n'est en aucune façon applicable :
1° aux travaux et autres opérations de nature immobilière, qui ne sont pas affectés au logement
proprement dit, tels que les travaux de culture ou de jardinage et les travaux de clôture;
2° aux travaux et autres opérations de nature immobilière, qui ont pour objet tout ou partie des
éléments constitutifs de piscines, saunas, mini-golfs, courts de tennis et installations similaires.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e44a3123e3631afb13bbbb40 (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
Le taux de 6 p.c. est également applicable aux fournitures, pièces détachées et accessoires utilisés pour
l'exécution de ces travaux.
En ce qui concerne les travaux d'entretien et de réparation des voitures automobiles, effectués pour le
compte de personnes désignées à la rubrique XXII, section première, pour les besoins des voitures qui
y sont visées, le bénéfice du taux réduit est subordonné à l’émission d'une facture au client et à la
production, par ce dernier, au fournisseur du service, d'une attestation établie dans les formes prévues
par le Ministre des Finances ou son délégué identifiant le véhicule pour lequel le régime de faveur est
invoqué. En outre, la facture et son double doivent indiquer la date et le numéro de référence de
l'attestation précitée et l'office de contrôle dont cette attestation émane.
XXVII. (abrogé par l’AR du 25.03.1977)
XXVIII. Installations culturelles, sportives ou de divertissement.
(Le texte de l’AR n° 20, Tableau A, XXVIII, est applicable à partir du 01.04.1998 (Art. 1, A et B, AR 25.03.1998; Art. 1, A et B, AR
30.03.1998))
L'octroi du droit d'accéder à des installations culturelles, sportives et de divertissement, et l'octroi du
droit de les utiliser à l'exception :
a) du droit d'utiliser des appareils automatiques de divertissement;
b) de la mise à disposition de biens meubles.
XXIX. Droits d'auteur; exécution de concerts et de spectacles.
(Le texte de l’AR n° 20, Tableau A, XXIX, est applicable à partir du 01.04.1998 (Art. 1, A et B, AR 25.03.1998; Art. 1, A et B, AR
30.03.1998))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-81db1d0359b655e9aa2cd765 (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
f) de volets, persiennes et stores placés à l'extérieur du bâtiment;
4° toute opération, même non visée au 2° ci-avant, comportant à la fois la fourniture et le
placement dans un bâtiment de revêtements de mur ou de sol, qu'il y ait fixation au bâtiment
ou que le placement ne nécessite qu'un simple découpage, sur place, aux dimensions de la
surface à recouvrir;
- AR n° 20 / 19 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
5° les travaux de fixation, de placement, de réparation et d'entretien, à l'exclusion du nettoyage,
des biens visés aux 3° et 4° ci-avant;
6° la mise à disposition de personnel en vue de l'exécution des opérations visées ci-dessus.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e34ad3b039afca59c7b70466 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 4. Le taux réduit n'est en aucune façon applicable:
1° aux travaux et autres opérations de nature immobilière, qui ne sont pas affectés au logement
proprement dit, tels que les travaux de culture ou jardinage et les travaux de clôture;
2° aux travaux et autres opérations de nature immobilière, qui ont pour objet tout ou partie des
éléments constitutifs de piscines, saunas, mini-golfs, courts de tennis et installations similaires.
3° aux opérations comportant à la fois la fourniture et la fixation à un bâtiment de tout ou partie
des éléments constitutifs de la partie spécifique d'une installation de chauffage central
alimentée par des combustibles fossiles, en ce compris les brûleurs et appareils de régulation et
de contrôle reliés à la chaudière.
XXXII. Logements privés pour handicapés.
(Le texte de l’AR n° 20, Tableau A, Rubrique XXXII, § 1, 1°, c, et 3°, est modifié (Art. 18, L 27.12.2021, M.B. 31.12.2021 - Ed. 2, p. 127779,
Numac: 2021034489. Errata, M.B. 10.02.2022, p. 9775) à partir du 01.01.2022 (Art. 19, L 27.12.2021). Et le § 1, 4° est remplacé; le §
1 est complété par un alinéa et les §§ 3 et 4 sont modifiés (Art. 24, L 27.12.2021. Errata, M.B. 10.02.2022, p. 9775) également à partir
du 01.01.2022 (Art. 27, 1er alinéa, L 27.12.2021) - Les assujettis sont autorisés à faire usage jusqu'au 30 juin 2022 des attestations
visées aux rubriques XXXI, XXXII, XXXIII et XXXVIII, dans leur version applicable avant le 1er janvier 2022, en lieu et place de la mention
sur la facture (Art. 27, alinéa 2, L 27.12.2021). Et le § 1er, alinéa 1er, 1°, a), est remplacé (Art. 67, L 21.12.2022, M.B. 29.12.2022, p.
102555, Numac : 2022043130) également à partir du 01.01.2022 (Art. 70, L 21.12.2022))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-befa5963b606e185aa395c9a (context by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 3. Le taux réduit est également applicable aux livraisons de biens visés à l’article 1er, § 9, du Code
ainsi qu’aux constitutions, cessions et rétrocessions de droits réels portant sur de tels biens, qui ne
sont pas exemptées de la taxe conformément à l’article 44, § 3, 1°, du Code, lorsque ces biens :
- sont spécialement adaptés au logement privé d’une personne handicapée;
- sont livrés et facturés à une société ou une institution visées au paragraphe 1er, alinéa 1er, 1°;
- et sont destinés à être donnés en location par cette société ou institution à des handicapés visés
au paragraphe 1er,3°.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e868aaadc8be0eb66e83cd45 (cited by lk-1047a272-376a-499f-8d51-6bd4d2dc9235)

```text
§ 4. Le taux réduit est également applicable à la location-financement d'immeubles ou leasing
immobilier visé à l'article 44, § 3, 2°, b), du Code et à la location immobilière visée à l'article 44, § 3, 2°,
d), du Code, portant sur des bâtiments qui sont spécialement adaptés au logement privé d'une
personne handicapée, lorsque le preneur est une société ou une institution visées au paragraphe 1er,
alinéa 1er, 1°, qui donne ces bâtiments en location à des handicapés visés au paragraphe 1er, alinéa
1er, 3°.
XXXIII. Etablissements pour handicapés.
- AR n° 20 / 21 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
(Le texte de l’AR n° 20, Tableau A, Rubrique XXXIII, § 1er, est modifié (Art. 31, L 23.11.2023, M.B. 01.12.2023, p. 111953, Numac :
2023047474) à partir du 01.01.2024 - (Le présent chapitre est applicable aux opérations visées dans les rubriques XXXI, § 2 et XXXIII,
```

### vat-royal-decrees-fisconet-collection-2026-02 p-dadccee36c77188614aa7084 (context by lk-1a03bbd5-2088-4173-8b97-1de00f8663f1)

```text
§ 3. Le Ministre des Finances ou son délégué règlent les modalités d’application du présent article.
Section III
Révision des déductions pour les taxes ayant grevé
les biens d'investissement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8034927e497771840db3bb3c (cited by lk-1a03bbd5-2088-4173-8b97-1de00f8663f1)

```text
Article 6
Texte à partir du 20.02.2026
Pour l'application du présent arrêté, on entend par biens d'investissement, les biens d'investissement et les
services qui présentent des caractéristiques similaires à celles normalement associées à des biens
d'investissement pour lesquels la déduction des taxes est sujette à révision conformément à l'article 48, § 2,
du Code.
Sont visés à l'alinéa 1er, les biens corporels, les droits réels visés à l'article 9, alinéa 2, 2°, du Code et les
services destinés à être utilisés d'une manière durable comme instruments de travail ou moyens
d'exploitation.
- AR n° 3 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
Ne sont pas visés à l'alinéa 1er, les emballages, le petit matériel, le petit outillage et les fournitures de bureau,
lorsque ces biens répondent aux critères fixés par le ministre des Finances.
Les dispositions visées au présent article valent également pour l'application des articles 12, § 1er, et 19, § 2,
du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d25aa88322c644cc7617833d (cited by lk-1a03bbd5-2088-4173-8b97-1de00f8663f1)

```text
Article 7
(Le texte de l’AR n° 3, art. 7, est applicable à partir du 18.05.2007 (Art. 126, L 27.04.2007) M.B. 08.05.2007))
Par taxes dont la déduction est sujette à révision conformément à l'article 48, § 2, du Code, il faut entendre
les taxes ayant grevé l'achat, l'acquisition intracommunautaire, l'importation ou les opérations qui tendent ou
concourent à la constitution, la transformation ou l'amélioration des biens d'investissement visés à l'article 6,
alinéa 1er.
Pour l'application de l'alinéa précédent, ne sont pas des taxes sujettes à révision :
1° les taxes qui ont grevé la réparation ou l'entretien de biens d'investissement ainsi que l'achat,
l'acquisition intracommunautaire ou l'importation des pièces de rechange destinées à ces opérations;
2° les taxes qui ont grevé la location de biens d'investissement, et plus généralement la cession ou la
concession de la jouissance de ces biens.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b91e61049310f3d04325f324 (cited by lk-1a03bbd5-2088-4173-8b97-1de00f8663f1)

```text
Article 8
(Le texte de l’AR n° 3, art. 8, alinéa 1er, 2°, est applicable à partir du 01.01.2011 (Art. 3, AR 19.12.2010, M.B. 24.12.2010))
L'assujetti procède à la Révision de la déduction initialement opérée pour des biens d'investissement:
1° lorsque cette déduction est supérieure ou inférieure à celle qu'il était en droit d'opérer au moment où
étaient remplies les formalités visées à l'article 4;
2° dans la situation prévue à l'article 79, § 1, alinéa 2, du Code.
Le Ministre des Finances ou son délégué règlent les modalités d'application du présent article.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c4e67538d675d6755c3383f6 (context by lk-1a03bbd5-2088-4173-8b97-1de00f8663f1)

```text
Article 9
Texte à partir du 20.02.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-dc3fd80f846872cb6a417034 (cited by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
Article 9
(Le texte de l’AR n° 4, article 9, § 2, est remplacé et § 3, est rétabli à partir du 01.07.2022 (Art. 2, AR 10.04.2022, M.B. 19.04.2022, p. 36854,
Numac : 2022031696))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4d47da74da3c79055fb91f3f (cited by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
§ 1er. Lorsqu'il est une personne établie en Belgique, autre qu'un assujetti ou une personne morale non
assujettie qui, selon le cas, est tenu au dépôt de la déclaration visée à l'article 53, § 1, alinéa 1er, 2°, ou à
l'article 53ter, 1°, du Code, l'ayant droit à la restitution doit introduire une demande en restitution soit auprès
du chef de l'office de contrôle de la taxe sur la valeur ajoutée dont il relève, s'il est un assujetti ou une personne
morale non assujettie, soit auprès du chef de l'office de contrôle de la taxe sur la valeur ajoutée dans le ressort
duquel il a son domicile ou son siège social, s'il s'agit de toute autre personne. La demande doit parvenir à ce
fonctionnaire, en double exemplaire, avant l'expiration de la troisième année civile qui suit celle durant laquelle
la cause de restitution est intervenue.
La restitution est subordonnée à la preuve du paiement de la taxe.
- AR n° 4 / 7 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 4 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2f07d36a767a253068fa105d (context by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
§ 2. Lorsque l'ayant droit à la restitution est une personne morale non assujettie, qui n'est pas établie en
Belgique et qui n'y effectue aucune opération imposable autre que des acquisitions intracommunautaires de
moyens de transport neufs au sens de l'article 8bis, § 2, du Code, celui-ci doit introduire une demande en
restitution auprès du Centre PME Matières Spécifiques. La demande doit parvenir à ce service, en trois
exemplaires, au plus tard le 30 septembre de l'année civile qui suit la période relative à la demande de
restitution. Il n'est pas donné suite à la demande en restitution qui porte sur une somme inférieure à 50 euros.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f40f4ac7c0c54d7c1fe3402b (context by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
§ 3. (Abrogé)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-cdf610e908a9116c8b785e1b (cited by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
Article 13
- AR n° 4 / 9 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 4 -
(Le texte de l’AR n° 4, article 13, § 1er, est modifié à partir du 01.04.2019 (Art. 6, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du
17.03.2019 n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR
17.03.2019))
Aucune restitution des taxes, des intérêts de retard et des amendes fiscales ne peut être obtenue valablement
si les formalités et conditions déterminées par le présent arrêté ne sont pas observées.
Le Ministre de Finances ou son délégué peuvent toutefois, dans les cas qu'ils déterminent, relever totalement
ou partiellement les ayants droit de cette déchéance.
Sans préjudice de l'application des articles 70, 73 et 91 du Code, celui qui a obtenu irrégulièrement une
restitution est tenu de reverser à l'Etat le montant restitué abusivement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2a808bf4c20e25aaf271ab99 (cited by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
Article 14
(Le texte de l’AR n° 4, article 14, est modifié à partir du 01.04.2019 (Art. 7, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du 17.03.2019
n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR 17.03.2019))
L'action en justice relative à la restitution de la taxe, des intérêts de retard et des amendes fiscales doit être
introduite avant l'expiration de la troisième année civile qui suit, selon le cas, celle de la notification par lettre
recommandée à la poste d'une décision rejetant la demande de restitution présentée à l'administration ou
celle du paiement des taxes, des intérêts et des amendes fiscales, acquittés sur réquisition de l'administration.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a961626093e2bc80300ce0a2 (context by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
Article 15
(Le texte de l’AR n° 4, article 15, est applicable à partir du 01.01.1971 (AR 29.12.1969))
Le présent arrêté entre en vigueur à la même date que la loi du 3 juillet 1969 créant le Code de la taxe sur la
valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1028fb8aa26fa375e6698fe5 (context by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
§ 2. Lorsque l'assujetti ou la personne morale non assujettie n'a pas effectué l'imputation conformément
au § 1er, il peut encore le faire dans une des déclarations déposées avant l'expiration de la troisième année
civile qui suit celle durant laquelle la cause de restitution est intervenue.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-dd1dd0ddc0f50a00950dc06c (cited by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
Article 6
(Le texte de l’AR n° 4, article 6, est modifié à partir du 01.04.2019 (Art. 1, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du 17.03.2019
n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR 17.03.2019))
Par dérogation à l'article 5, § 1er, la restitution des taxes, des intérêts de retard et des amendes fiscales,
acquittés sur réquisition de l'administration en charge de la taxe sur la valeur ajoutée, ne peut avoir lieu par
imputation sur le montant des taxes dues par l'assujetti ou la personne morale non assujettie, pour autant
qu'il ne s'agisse pas de la restitution de sommes à payer constatées dans une déclaration.
La demande en restitution de ces taxes, intérêts de retard et amendes n'est pas subordonnée à
l'accomplissement des formalités prévues à l'article 4; elle doit être introduite devant le tribunal désigné par
l'article 632 du Code judiciaire, par requête contradictoire établie conformément à l'article 1385decies du
même Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-90cc1d0dab3d9bc6fcc2bdec (context by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
Article 7
(Le texte de l’AR n° 4, article 7, est modifié à partir du 01.01.2004 (Art.7, AR 20.02.2004, M.B. 27.02.2004))
Pour l'assujetti tenu au dépôt de la déclaration visée à l'article 53, § 1, alinéa 1er, 2°, du Code, les taxes à
restituer par voie d'imputation en vertu de l'article 5 s'ajoutent aux taxes pour lesquelles le droit à déduction
est exercé conformément à l'article 4 de l'arrêté royal n° 3 relatif aux déductions pour l'application de la taxe
sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7f193e6e479ea39362c7b560 (context by lk-1af2efda-2c47-43b9-ad74-e0cc497d7367)

```text
par les agents de l'administration en charge de la taxe sur la valeur ajoutée au sujet d'un montant restituable
qui résulte de la déclaration visée à l'article 53ter, 1°, du Code et permettant de justifier la réalité de ce
montant, celui-ci est retenu afin de permettre à l'administration de vérifier la réalité de ce montant.
La retenue visée aux alinéas 5 et 6 vaut saisie-arrêt conservatoire jusqu'au moment où la force probante des
procès-verbaux visés à l'alinéa 7 est réfutée, ou jusqu'au moment où les données obtenues conformément
aux procédures prévues par la réglementation établie par l'Union européenne en matière d'échange de
renseignements entre les Etats membres de l'Union, font apparaître la véracité des opérations. La retenue
visée à l'alinéa 8 vaut saisie-arrêt conservatoire jusqu'au moment où l'administration, sur la base des
renseignements fournis par l'assujetti ou sur la base d'autres données, a pu vérifier la réalité de ce montant.
Pour l'application de cette retenue, la condition exigée par l'article 1413 du Code judiciaire est censée être
remplie.
Les règles contenues dans les alinéas 8 à 12 de l'article 8/1, § 3, sont applicables à la retenue du crédit d'impôt
visé aux alinéas 5 à 7, étant entendu que ce qui vaut à l'égard de l'assujetti vaut, suivant le cas, à l'égard de la
personne morale non assujettie.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-356fc8a60f945f949721fe48 (context by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
Article 11
- AR n°1 / 9 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Le texte de l’AR n° 1, article 11, est applicable à partir du 01.01.1993 (AR 29.12.1992))
La cession d'une universalité de biens ou d'une branche d'activité, visée à l'article 11 du Code ainsi que les
opérations visées à l'article 18, § 3, du Code doivent être constatées par un document, rédigé par les parties
à la cession, et dont chaque partie reçoit un exemplaire.
Ce document doit notamment contenir les mentions suivantes :
1° la date de la cession ou des opérations;
2° le nom ou la dénomination sociale et l'adresse des parties intervenues et, le cas échéant, leur numéro
d'identification à la taxe sur la valeur ajoutée, visé à l'article 50 du Code de la T.V.A.;
3° une description détaillée de l'objet de la cession ou de l'opération;
4° le prix.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b39ac10f935bbe31eccbdbdd (cited by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
Article 12
Texte à partir du 01.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-218ab7d96c20f307e1509ece (cited by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
§ 1er. Un document rectificatif au sens de l'article 53, § 2, alinéa 3 ou § 2bis, alinéa 3, du Code, doit être émis
ou établi lorsque, après leur émission ou établissement, la facture ou un des documents visés à l'article 53, §
3, alinéa 1er, du Code, et aux articles 2, 6, 7, § 1er, et 10 doivent être corrigés.
Dans les conditions visées à l'article 53, § 2, alinéa 2 ou § 2bis, alinéa 4, du Code, ce document peut être
remplacé par un décompte rectificatif émis par le cocontractant.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-76dba0e00e4a99ee3ccddb86 (cited by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
§ 2. Les assujettis et les personnes morales non assujetties établissent un document rectificatif lorsqu'un des
documents visés aux articles 3, 9, 10 et 11 doit être corrigé après son inscription dans le facturier ou le registre
prévus par l'article 14. L'assujetti remplit la même obligation lorsque le document visé à l'article 7, § 2, doit
être corrigé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-cc9023f6ded618ada551c22a (cited by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
§ 3. Le document rectificatif visé aux paragraphes 1er et 2 porte une référence à la facture ou au document à
rectifier. Le Ministre des Finances règle la manière dont le document rectificatif doit être émis ou établi.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ad5b376242fb0b5116ac3ab4 (cited by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
§ 4. Les assujettis établissent une copie des documents rectificatifs visés au paragraphe 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6e1b693d6fa0fe71ae6dbd3a (cited by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
§ 5. En ce qui concerne l'application de l'article 10, le document rectificatif et sa copie doivent être signés,
pour accord, par les parties contractantes, avec mention de la qualité des signataires.
Section 5
Factures simplifiées
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1478ea7b84df41c2221b92bf (context by lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339)

```text
Article 13
(Le texte de l’AR n° 1, article 13, alinéa 1er, 4°, est inséré et alinéa 2, 2°, est remplacé (Art. 3, AR 15.12.2024, M.B. 24.12.2024, p. 141348,
Numac : 2024011655) à partir du 01.01.2025 (Art. 16, KB 15.12.2024))
- AR n°1 / 10 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Les assujettis sont autorisés à émettre une facture simplifiée dans les cas suivants :
1° lorsque le montant de la facture n'est pas supérieur à 100 euros, hors taxe sur la valeur ajoutée;
2° lorsque, aux conditions fixées par le Ministre des Finances, les pratiques commerciales ou
administratives du secteur d'activité concerné ou les conditions techniques d'émission de ces factures
rendent difficile le respect de toutes les obligations prévues;
3° lorsque le document ou le message émis est assimilé à une facture conformément à l'article 53, § 2,
alinéa 3, du Code.
4° lorsque l'assujetti bénéficie du régime de la franchise de taxe visé aux articles 56bis à 56undecies du
Code.
En tout état de cause, la facture simplifiée doit contenir les éléments suivants :
1° la date à laquelle elle est émise et un numéro séquentiel, basé sur une ou plusieurs séries, qui identifie
la facture de façon unique, sous lequel elle est inscrite au facturier de sortie du fournisseur ou du
prestataire;
2° le nom ou la dénomination sociale du fournisseur ou du prestataire, l'adresse de son siège administratif
ou social et son numéro d'identification à la T.V.A. visé à l'article 50 du Code ou le numéro individuel qui
```

### vat-royal-decree-3 p-8a20c6c79a2692f828fea34e (cited by lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00, lk-e756d723-a00b-47e0-bbfa-98e99aca33d9)

```text
§ 3. De in de paragraaf 1 bedoelde belastingplichtige die de aftrek volgens het algemeen verhoudingsgetal wenst te beëindigen, stelt de administratie belast met de belasting over de toegevoegde waarde daarvan in kennis door middel van de in artikel 18bis, § 1, eerste lid, bedoelde voorafgaande kennisgeving. Die beëindiging gaat in op de dag waarop die kennisgeving uitwerking heeft overeenkomstig artikel 18bis, § 1, vierde lid.
De belastingplichtige doet geen in het eerste lid bedoelde kennisgeving, wanneer:
1° uit de verklaring bedoeld in artikel 2, eerste lid of 7bis van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde, blijkt dat de belastingplichtige in het kader van zijn economische activiteit uitsluitend handelingen verricht die hetzij recht geven op aftrek op grond van artikel 45 van het Wetboek hetzij geen recht op aftrek geven;
2° uit de verklaring bedoeld in artikel 3 of 7bis van het in 1° vermelde koninklijk besluit blijkt dat de belastingplichtige alle economische activiteiten die hem de hoedanigheid van belastingplichtige verlenen, heeft beëindigd.
[Top]
```

### vat-royal-decree-3 p-b07af960c3392cd5c77418c7 (cited by lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00, lk-e756d723-a00b-47e0-bbfa-98e99aca33d9)

```text
Artikel 15
(De tekst van KB nr. 3, artikel 15, werd vervangen (Art. 13, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329) met ingang van 01.01.2024 (Art. 36, eerste lid, KB 17.12.2023 - Errata B.S. 01.03.2024, pg. 28826, Numac: 2024001948))
[historiek]
De belastingplichtige deelt jaarlijks het in artikel 46, § 1, tweede lid, van het Wetboek bedoelde voorlopig algemeen verhoudingsgetal mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het lopende kalenderjaar.
In afwijking van het eerste lid, deelt de belastingplichtige, in het in artikel 14, paragraaf 1, eerste lid of derde lid, 1°, bedoelde geval, het in artikel 46, § 1, tweede lid, van het Wetboek bedoelde voorlopig algemeen verhoudingsgetal mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het kwartaal waarin de aanvang of de wijziging van zijn activiteit plaatsvindt of, indien hij deze aangifte maandelijks indient, met betrekking tot één van de eerste twee maanden na de aanvang of de wijziging van zijn activiteit.
De belastingplichtige deelt jaarlijks het in artikel 46, § 1, derde lid, van het Wetboek bedoelde definitieve algemeen verhoudingsgetal mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het kalenderjaar volgend op het kalenderjaar waarop dit definitief algemeen verhoudingsgetal betrekking heeft.
De in artikel 46, § 1, tweede en derde lid, van het Wetboek bedoelde algemene verhoudingsgetallen worden verantwoord in een berekeningsblad waarin alle elementen bedoeld in de artikelen 12 en 13, in aanmerking genomen voor het bepalen van dat getal, zijn opgenomen.
[Top]
```

### vat-royal-decree-3 p-def6ad8cdfdaa49ee81d8424 (cited by lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00)

```text
Artikel 16
(De tekst van KB nr. 3, artikel 16, eerste lid, werd gewijzigd met ingang van 03.01.2025 (Art. 12, KB 15.12.2024, B.S. 24.12.2024, pg. 141348, Numac: 2024011655))
[historiek]
Ten aanzien van de belasting geheven van bedrijfsmiddelen, wordt de oorspronkelijke aftrek verricht aan de hand van het voorlopig verhoudingsgetal van het jaar waarin het recht op aftrek ontstaat. Die aftrek wordt herzien, op de wijze bepaald in artikel 46, § 1, vijfde lid, van het Wetboek, aan de hand van het definitieve verhoudingsgetal van het jaar waarin het bedrijfsmiddel in gebruik werd genomen. Die eerste herziening heeft betrekking op het totaalbedrag van de oorspronkelijk in aftrek gebrachte belasting.
De volgende herzieningen hebben jaarlijks betrekking op een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard en het gebruik van het goed, van het bedrag van de overeenkomstig het eerste definitieve verhoudingsgetal in aftrek gebrachte belasting. De belastingplichtige verricht deze herzieningen door dat verhoudingsgetal te vergelijken met het definitieve verhoudingsgetal van ieder van de vier, veertien of vierentwintig in aanmerking te nemen jaren.
[Top]
```

### vat-royal-decree-3 p-a7c5a4c45d5e9d88b22bd4dc (context by lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00)

```text
Artikel 17
(De tekst van KB nr. 3, artikel 17 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
```

### vat-royal-decree-3 p-3ccd374d0a85ceb5fa1d11d0 (cited by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Artikel 3
(Tekst met ingang van 01.01.2026)[historiek]
```

### vat-royal-decree-3 p-2c6765130b3fe433306a5fec (cited by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
§ 1. Om zijn recht op aftrek te kunnen uitoefenen moet de belastingplichtige:
1° ten aanzien van de belasting geheven van de aan hem geleverde goederen en verleende diensten, in het bezit zijn van een factuur uitgereikt overeenkomstig de artikelen 53, § 2 of § 2bis en 53decies, § 2, van het Wetboek waarop de vermeldingen voorkomen bedoeld in artikel 5, § 1, van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2° ten aanzien van de belasting geheven van een handeling die hij verricht voor de behoeften van zijn economische activiteit en die wordt gelijkgesteld met een levering door artikel 12, § 1, eerste lid, 3° en 4° van het Wetboek, of met een dienst door artikel 19, § 2, eerste lid, 1°, of § 3, van het Wetboek, het in artikel 3 van het koninklijk besluit nr. 1, met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde stuk opmaken en de verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt;
3° ten aanzien van de belasting geheven van de andere invoeren dan die bedoeld onder 4°, in het bezit zijn van een invoerdocument dat hem als geadresseerde aanwijst en dat de betaling van de belasting vaststelt;
4° ten aanzien van de belasting geheven van de invoeren gedaan onder het stelsel van de verlegging van de heffing naar het binnenland, de verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt;
5° ten aanzien van de belasting geheven van intracommunautaire verwervingen van goederen, in het bezit zijn van een factuur uitgereikt overeenkomstig de wettelijke bepalingen die van kracht zijn in de lidstaat van waaruit die goederen zijn verzonden of vervoerd, of bij gebreke van een dergelijk factuur, het stuk bedoeld in artikel 9, § 1, van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde en hetzij de verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt, hetzij in de gevallen bedoeld in de artikelen 1 en 2 van het koninklijk besluit nr. 46 tot regeling van de aangifte van de intracommunautaire verwerving van vervoermiddelen en van de betaling van de ter zake verschuldigde BTW in het bezit zijn van de in artikel 1 van genoemd besluit bedoelde bijzondere aangifte;
6° ten aanzien van de belasting geheven van een handeling die de belastingplichtige verricht voor de behoeften van zijn economische activiteit en die met een intracommunautaire verwerving wordt gelijkgesteld door artikel 25quater van het Wetboek, in het bezit zijn van het transfertdocument opgesteld overeenkomstig de wettelijke bepalingen die van kracht zijn in de lidstaat van waaruit deze goederen zijn verzonden of vervoerd of bij gebreke ervan, het in artikel 9, § 3, van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde stuk en de verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt;
7° ten aanzien van de belasting geheven van de handelingen waarvoor hij, bij toepassing van artikel 51, § 2, eerste lid, 1°, 2°, 5° en 6° of § 4, of van artikel 55, § 6, van het Wetboek, ertoe gehouden is zelf de opeisbare belasting te voldoen, in het bezit zijn van een factuur uitgereikt overeenkomstig de artikelen 53, § 2 of § 2bis en 53decies, § 2, van het Wetboek of, bij gebreke van een dergelijke factuur, van het bedoelde stuk in artikel 9, § 1, van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of in artikel 5, § 2, van het koninklijk besluit nr. 31 van 2 april 2002 met betrekking tot de toepassingsmodaliteiten van de belasting over de toegevoegde waarde ten aanzien van de handelingen verricht door niet in België gevestigde belastingplichtigen en de verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin ze opeisbaar wordt.
```

### vat-royal-decree-3 p-52c1f31e13e0c2695d9172e3 (cited by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
§ 2. In afwijking van § 1 kan in de gevallen bedoeld in artikel 13 van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, de aftrek worden verricht met inachtneming van de door of vanwege de Minister van Financiën gestelde voorwaarden.
```

### vat-royal-decree-3 p-a31c7e1581abbd546cd69e2f (context by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
§ 3. [...]
[Top]
```

### vat-royal-decree-2025-12-17 p-c4bb6d596aaa40bb947acde1 (context by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Artikel 53, § 1ter, van het Wetboek voorziet dat, wanneer de belastingplichtige in gebreke is gebleven zijn periodieke btw-aangifte in te dienen, de administratie een voorstel van vervangende btw-aangifte ter kennis brengt. Dat voorstel herneemt, in principe, het hoogste verschuldigde btw-bedrag dat werd opgenomen in een periodieke aangifte die werd ingediend in de loop van de twaalf maanden die het aangiftetijdvak van de niet-ingediende btw-aangifte voorafgaan. Bij gebrek aan dergelijke aangiften, wordt uitgegaan van een op forfaitaire wijze vastgesteld bedrag van 2.100 euro.
De belastingplichtige kan reageren op dat voorstel van vervangende aangifte door uiterlijk een maand na de kennisgeving van dat voorstel, zijn periodieke aangifte in te dienen waarin hij de volgens hem adequate bedragen opneemt (artikel 53, § 1ter, vijfde lid, van het Wetboek). Wanneer dergelijke aangifte niet wordt ingediend, wordt het voorstel van vervangende aangifte definitief en brengt de administratie belast met de belasting over de toegevoegde waarde het aan de belastingplichtige ter kennis (artikel 53, § 1ter, zesde lid, van het Wetboek).
In dat kader voorziet artikel 53, § 1ter, zevende lid, van het Wetboek dat de belastingplichtige aan wie die definitieve vervangende aangifte ter kennis wordt gebracht, "[...] bezwaar [kan] indienen tegen [de definitieve vervangende aangifte], op het elektronisch adres, binnen de termijn en volgens de modaliteiten, zoals bepaald door de Koning.".
Overeenkomstig die machtiging aan de Koning formaliseert artikel 17bis, § 1, van het koninklijk besluit nr. 1 die procedure als volgt:
- het bezwaar moet worden ingediend uiterlijk zes maanden na de kennisgeving van de definitieve vervangende aangifte (eerste lid);
- dat bezwaar omvat minimaal de volgende reeks gegevens: de identificatiegegevens van de belastingplichtige, het betrokken aangiftetijdvak, de bedragen die in de niet-ingediende periodieke btw-aangifte hadden moeten worden opgenomen en een verantwoording van de waarachtigheid van die bedragen (tweede lid);
- de administratie belast met de belasting over de toegevoegde waarde bevestigt de ontvangst van dat bezwaar.
Het blijkt dat dit formalisme van aard is om zowel voor de belastingplichtigen als voor de administratie in het kader van de procedure van de btw-ketting, een te omvangrijke werklast met zich mee te brengen. Artikel 7 van dit besluit beoogt aldus die procedure te vereenvoudigen door erin te voorzien dat de definitieve vervangende btw-aangifte eenvoudigweg langs elektronische weg kan worden betwist en dat enkel de bedragen moeten worden meegedeeld die hadden moeten worden opgenomen in de niet-ingediende periodieke btw-aangifte, zonder enige verdere verantwoording.
In concreto zal de belastingplichtige er zich derhalve kunnen toe beperken de correcte bedragen voor de betrokken periode in te geven via de toepassing INTERVAT, die hij gewoonlijk gebruikt om zijn periodieke btw-aangifte in te dienen krachtens artikel 53, § 1, eerste lid, 2°, van het Wetboek. Het betreft in essentie dezelfde methode als die bij de betwisting door de belastingplichtige van de bedragen opgenomen in het voorstel van vervangende aangifte dat hem door de administratie belast met de belasting over de toegevoegde waarde ter kennis werd gebracht (toepassing van artikel 53, § 1ter, vijfde lid, van het Wetboek).
Die wijze om de definitieve vervangende aangifte te betwisten heeft automatisch tot gevolg dat de identificatiegegevens van de belastingplichtige vermeld zullen worden in het systeem, zodat artikel 17bis, § 1, van het koninklijk besluit nr. 1 die gegevens niet meer expliciet moet vermelden. Tot slot wordt erin voorzien dat de administratie geen specifieke ontvangstmelding meer verstuurt, aangezien het systeem INTERVAT de belastingplichtige toelaat om automatisch vast te stellen dat de door hem ingegeven bedragen wel degelijk door het systeem werden geregistreerd.
HOOFDSTUK 4. - Gestructureerde elektronische facturen
Artikelen 8 en 9
De artikelen 8 en 9 van dit besluit brengen eerder technische wijzigingen aan in, respectievelijk, artikel 12 van het koninklijk besluit nr. 1 en in artikel 3 van het koninklijk besluit nr. 3. Deze wijzigingen zijn noodzakelijk ingevolge de invoering, vanaf 1 januari 2026, van de verplichting voor de meeste belastingplichtigen die in België zijn gevestigd en voor btw-doeleinden zijn geïdentificeerd, om gestructureerde elektronische facturen uit te reiken en te ontvangen.
Deze verplichting vervangt grotendeels de huidige verplichting om een factuur uit te reiken en af te leveren (op papier of in een eenvoudige elektronische vorm mits akkoord van de partijen) voor de handelingen tussen belastingplichtigen.
In die context brengt artikel 8 van dit besluit twee identieke wijzigingen aan in artikel 12, § 1, van koninklijk besluit nr. 1. Dat artikel legt de verplichting vast voor de leverancier of dienstverrichter (of zijn medecontractant, wanneer de partijen hebben gekozen voor het mechanisme van self billing) om een verbeterend document ("creditnota" of "debetnota") uit te reiken wanneer de oorspronkelijke factuur moet worden gewijzigd. Dit principe, dat is erkend in artikel 53, § 2, derde lid, van het Wetboek met betrekking tot facturen, moet worden uitgebreid naar de gestructureerde elektronische facturen en naar de documenten die in dezelfde vorm worden uitgereikt om die te wijzigen krachtens artikel 53, § 2bis, derde lid (verbeterend document uitgereikt door de leverancier of dienstverrichter) of vierde lid (verbeterend document uitgereikt door de medecontractant van de leverancier of dienstverrichter).
```

### vat-royal-decree-2025-12-17 p-b90e52e3caeedf4b80665f62 (cited by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Artikel 9 van dit besluit brengt op zijn beurt twee gelijkaardige wijzigingen aan in artikel 3, § 1, van koninklijk besluit nr. 3. Deze bepaling legt de voorwaarden vast die een belastingplichtige moet in acht nemen om zijn recht op btw-aftrek te kunnen uitoefenen overeenkomstig artikel 45 van het Wetboek.
Een van deze voorwaarden bestaat erin dat hij beschikt over een factuur die is uitgereikt overeenkomstig de artikelen 53, § 2, en 53decies, § 2, van het Wetboek en die de in artikel 5, § 1, van koninklijk besluit nr. 1 bedoelde vermeldingen bevat.
Toegepast in het kader van de verplichting om een gestructureerde elektronische factuur uit te reiken en te ontvangen, houdt die voorwaarde in dat de belastingplichtige klant, wat de handelingen betreft waarvoor een dergelijke gestructureerde elektronische factuur moet worden uitgereikt, in principe over zo'n gestructureerde elektronische factuur moet beschikken om zijn recht op aftrek te kunnen uitoefenen. Die voorwaarde geldt zowel in het geval waarin de leverancier of dienstverrichter schuldenaar is van de belasting (artikel 3, § 1, 1°, van koninklijk besluit nr. 3) als in het geval waarin de medecontractant-belastingplichtige schuldenaar is van die belasting (regeling van de verlegging van heffing - artikel 3, § 1, 7°, van koninklijk besluit nr. 3).
De aangebrachte wijziging maakt het aldus mogelijk voor de belastingplichtige klant om zijn recht op aftrek uit te oefenen wanneer hij beschikt over een gestructureerde elektronische factuur die door zijn leverancier werd uitgereikt, en vermijdt dus de beperking van die formele voorwaarde tot de uitreiking van een factuur (op papier of in een andere elektronische vorm) op basis van artikel 53, § 2, van het Wetboek.
Er moet evenwel rekening worden gehouden met de situatie waarin, ondanks de principiële verplichting om een gestructureerde elektronische factuur uit te reiken en te ontvangen, de leverancier of dienstverrichter toch een factuur in een andere vorm heeft uitgereikt, in het bijzonder omdat zijn medecontractant niet beschikt over de technische middelen om een dergelijke factuur te ontvangen (zie in die zin artikel 53, § 2bis, zesde lid, nieuw, van het Wetboek). In die situatie kan aan de klant een administratieve sanctie (niet-evenredige fiscale geldboete) worden opgelegd, zonder dat evenwel zijn recht op aftrek in vraag kan worden gesteld. In dat geval kan hij zijn recht op aftrek uitoefenen op basis van de factuur die hem door zijn leverancier of dienstverrichter in een andere vorm (op papier of in een andere elektronische vorm) wordt uitgereikt.
Gelet op de rechtspraak van het Hof van Justitie van de Europese Unie en het beginsel "substance over form", kan het niet-naleven door één van de partijen van de verplichting om gestructureerde elektronische facturen uit te reiken en te ontvangen hoe dan ook niet beletten dat de belastingplichtige die beschikt over een (in een andere vorm opgestelde) factuur die alle wettelijk verplichte vermeldingen bevat, zijn recht op aftrek uitoefent, ook al kan zo'n niet-naleving wel aanleiding geven tot bepaalde administratieve sancties.
In die context, en rekening houdend met het feit dat niet alle handelingen noodzakelijkerwijze het voorwerp moeten uitmaken van een gestructureerde elektronische factuur, moet de verwijzing naar het bezit van een factuur "uitgereikt overeenkomstig de artikelen 53, § 2 (...) van het Wetboek" behouden blijven in artikel 3 van koninklijk besluit nr. 3.
Artikelen 10 en 11
De artikelen 10 en 11 van dit besluit wijzigen de in het koninklijk besluit nr. 8 opgenomen afrondingsregels, in zoverre die betrekking hebben op de verschuldigde btw vermeld op de gestructureerde elektronische facturen die moeten worden uitgereikt op grond van artikel 53, § 2bis, van het Wetboek en die derhalve, op grond van artikel 13ter van het koninklijk besluit nr. 1, moeten voldoen aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten (al naargelang de omstandigheden al dan niet geconcretiseerd in het formaat Peppol BIS in de UBL-versie).
```

### vat-royal-decree-2025-12-17 p-0a4a4576c251256c16cd56cd (context by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Artikel 1, eerste lid, van het koninklijk besluit nr. 8 bepaalt vooreerst hoe de afronding moet gebeuren, i.e. op hoeveel decimalen moet worden afgerond: wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, al naargelang de derde decimaal al dan niet vijf bereikt.
Vervolgens bepalen het tweede en het derde lid van artikel 1 van het koninklijk besluit nr. 8 op welk niveau die afronding moet of mag worden uitgevoerd.
```

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-royal-decree-3 p-290839df8e4912b3201c878f (context by lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd)

```text
Artikel 2
(De tekst van KB nr. 3, artikel 2, werd vervangen met ingang van 01.01.2013 (Art. 4, K.B. 30.04.2013, B.S. 08.05.2013))
[historiek]
Het recht op aftrek ontstaat:
1° ten aanzien van de belasting geheven van de aan de belastingplichtige geleverde goederen en verleende diensten, op het tijdstip waarop de belasting opeisbaar wordt krachtens de artikelen 16, § 1, 17, 22, § 1 en 22bis van het Wetboek;
2° ten aanzien van de belasting geheven van een handeling die de belastingplichtige verricht voor de behoeften van zijn economische activiteit en die wordt gelijkgesteld met een levering door artikel 12, § 1, eerste lid, 3° en 4°, van het Wetboek, of met een dienst door artikel 19, § 2, eerste lid, 1°, of § 3, van het Wetboek, op het tijdstip waarop de belasting opeisbaar wordt krachtens de artikelen 16, § 1, 17, 22, § 1 en 22bis van het Wetboek;
3° ten aanzien van de belasting geheven van een invoer, op het tijdstip waarop die belasting opeisbaar wordt krachtens artikel 24 van het Wetboek;
4° ten aanzien van de belasting geheven van een intracommunautaire verwerving, op het tijdstip waarop die belasting opeisbaar wordt krachtens artikel 25sexies van het Wetboek;
5° ten aanzien van de belasting geheven van een handeling die de belastingplichtige verricht voor de behoeften van zijn economische activiteit en die wordt gelijkgesteld met een intracommunautaire verwerving door artikel 25quater van het Wetboek, op het tijdstip waarop de belasting opeisbaar wordt krachtens artikel 25sexies van het Wetboek;
6° ten aanzien van de belasting die verschuldigd is of voldaan wordt in de omstandigheden bedoeld in artikel 58, § 4, 7°, tweede lid, van het Wetboek, op het tijdstip bepaald in artikel 58, § 4, 7°, derde lid, van het Wetboek;
7° ten aanzien van de belasting geheven van een handeling bedoeld in artikel 7, § 3, van het koninklijk besluit nr. 54 met betrekking tot de andere regeling van entrepot dan douane-entrepot bedoeld in artikel 39quater van het Wetboek van de belasting over de toegevoegde waarde, op het tijdstip waarop die belasting opeisbaar wordt krachtens artikel 9 van datzelfde besluit.
[Top]
```

### vat-royal-decree-3 p-4e113f74759e7e2e57f1a68f (context by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
Artikel 18
(De tekst van KB nr. 3, artikel 18, eerste lid is van toepassing met ingang van 01.01.2011 (Art. 6, KB 19.12.2010, B.S. 24.12.2010))
[historiek]
Door of vanwege de Minister van Financiën kan, in de door of namens hem te bepalen gevallen, worden afgeweken van de artikelen 5, § 1, 4°, 10, § 1, 5°, 12 en 15 tot 17.
De wijze van herziening van de aftrek wordt bepaald door of vanwege de Minister van Financiën:
1° Wanneer iemand die uitsluitend handelingen verricht die recht op aftrek verlenen, tevens handelingen begint te stellen die geen recht op aftrek verlenen of een gedeelte van zijn economische activiteit stopzet;
2° wanneer iemand die zowel handelingen verricht die recht op aftrek verlenen als handelingen die geen recht op aftrek verlenen, uitsluitend handelingen begint te stellen die recht op aftrek verlenen;
3° wanneer een persoon die zowel handelingen verricht die recht op aftrek verlenen als handelingen die geen recht of aftrek verlenen, overgaat van de bij de artikelen 19 tot 21 van dit besluit bedoelde regeling waarbij de aftrek geschiedt volgens het werkelijke gebruik van de goederen en diensten, naar de regeling waarbij de aftrek geschiedt volgens het algemeen verhoudingsgetal, en omgekeerd;
[Top]
AFDELING V.
Bepalingen met betrekking tot de aftrek volgens het werkelijk gebruik van de goederen en diensten.
```

### vat-royal-decree-3 p-f335057a1d01b2c3a2adc7c7 (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
Artikel 18bis
(Tekst met ingang van 10.01.2026) [historiek]
```

### vat-royal-decree-3 p-a39ea699d1d6f307a0b8ce63 (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
§ 1. Overeenkomstig artikel 46, § 2, eerste lid, van het Wetboek kan iedere belastingplichtige die in het kader van zijn economische activiteit ook andere handelingen verricht dan handelingen waarvoor op grond van artikel 45 van het Wetboek aanspraak op aftrek bestaat, in afwijking van afdeling IV, op grond van een voorafgaande kennisgeving aan de administratie belast met de belasting over de toegevoegde waarde, het recht op aftrek uitoefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan.
De belastingplichtige verstuurt de in het eerste lid bedoelde kennisgeving uiterlijk vóór het einde van het eerste aangiftetijdvak van het lopende kalenderjaar door middel van de aangifte bedoeld in artikel 1, 2 of 7bis van koninklijk besluit nr. 10 van 29 december 1992, met betrekking tot de uitoefeningsmodaliteiten van de keuzen, de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde.
De belastingplichtige die zijn economische activiteit aanvangt of zodanig wijzigt dat hij tegelijk ook andere handelingen verricht dan handelingen waarvoor op grond van artikel 45 van het Wetboek aanspraak op aftrek bestaat, verstuurt in afwijking van het tweede lid, de in het eerste lid bedoelde kennisgeving volgens dezelfde modaliteiten vóór het einde van het aangiftetijdvak waarin de aanvang of de wijziging van zijn activiteit plaatsvindt.
De in het eerste lid bedoelde kennisgeving heeft uitwerking voor een onbepaalde duur vanaf 1 januari van het betrokken kalenderjaar of, in het in het derde lid bedoelde geval, vanaf de eerste dag van de aanvang of wijziging van zijn activiteit. De belastingplichtige kan ten vroegste op 31 december van het derde jaar dat volgt op de datum van uitwerking van die kennisgeving terug zijn recht op aftrek uitoefenen volgens het in artikel 46, § 1, van het Wetboek bedoelde algemeen verhoudingsgetal, door middel van de in paragraaf 4 bedoelde kennisgeving.
```

### vat-royal-decree-3 p-7e8204acd40d9c8b529a5714 (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
§ 5. De administratie belast met de belasting over de toegevoegde waarde bevestigt de ontvangst van de in de paragrafen 1 en 4 bedoelde kennisgevingen. Deze ontvangstbevestiging bevat, afhankelijk van het geval, de volgende gegevens:
1° de identificatiegegevens van de belastingplichtige;
2° de datum van aanvang en, in voorkomend geval, de datum van beëindiging van de aftrekregeling volgens het werkelijk gebruik van de goederen en diensten of een deel ervan.
```

### vat-royal-decree-3 p-8830166444428cbb674d8c4e (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7)

```text
§ 6. Wanneer de administratie belast met de belasting over de toegevoegde waarde op grond van de haar voorgelegde feiten of de door haar verzamelde informatie van mening is dat de uitoefening door de belastingplichtige van zijn recht op aftrek volgens het werkelijk gebruik van de goederen en diensten of een deel ervan, niet of niet meer met de werkelijkheid overeenstemt, deelt zij de belastingplichtige via een gemotiveerde beslissing de redenen voor haar weigering mee. In dat verband kan zij aan de belastingplichtige desgevallend voorstellen om die aftrekregeling te behouden mits toepassing van andere criteria dan degene die door de belastingplichtige werden gebruikt voor de in paragraaf 1 bedoelde kennisgeving.
De in het eerste lid bedoelde weigeringsbeslissing wordt meegedeeld ten laatste op 31 december van het jaar volgend op het jaar waarin de in paragraaf 1 bedoelde kennisgeving uitwerking heeft gehad en heeft uitwerking voor onbepaalde termijn vanaf de eerste dag van het aangiftetijdvak waarin de in paragraaf 1 bedoelde kennisgeving is verricht.
De belastingplichtige aan wie de in het eerste lid bedoelde weigeringsbeslissing ter kennis werd gebracht, kan, wanneer hij, desgevallend, de door de administratie in haar weigeringsbeslissing voorgestelde criteria niet toepast, ten vroegste opnieuw een in paragraaf 1 bedoelde kennisgeving doen in het kalenderjaar dat volgt op de in het eerste lid bedoelde kennisgeving.
De afwezigheid van enige weigeringsbeslissing van de administratie belast met de belasting over de toegevoegde waarde binnen de in het tweede lid bedoelde termijn doet geen afbreuk aan de mogelijkheid voor die administratie om de correcte toepassing door de belastingplichtige van de bepalingen van het Wetboek en de uitvoeringsbesluiten daarvan, en in het bijzonder de uitoefening door laatstgenoemde van zijn recht op aftrek, te controleren.
```

### vat-royal-decree-3 p-ecaac85ae3a872b49a845c6c (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7)

```text
§ 7. De belastingplichtige die op 31 december 2022 de aftrek toepast volgens het werkelijk gebruik van de goederen en diensten of een deel ervan, stelt de administratie belast met de belasting over de toegevoegde waarde daarvan in kennis vóór 1 juli 2023, overeenkomstig de in paragrafen 1 en 2 bepaalde modaliteiten.
De in het eerste lid bedoelde informatie wordt, voor de toepassing van dit artikel, gelijkgesteld met de in paragraaf 1 bedoelde kennisgeving.
```

### vat-royal-decree-3 p-15f80c1e3ca89d620df78b63 (context by lk-b68e7a09-68b0-43c6-a185-755829fa64f7)

```text
§ 8. Belastingplichtigen die ook werkzaamheden of handelingen verrichten die niet als in artikel 2 van het Wetboek bedoelde handelingen worden aangemerkt, delen de in paragraaf 2 bedoelde inlichtingen eveneens jaarlijks op dezelfde wijze mee.
[Top]
```

### vat-royal-decree-3 p-e160e49746aaae7caf3eebbc (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
§ 4. De in paragraaf 1 bedoelde belastingplichtige die de aftrek volgens het werkelijk gebruik van de goederen en diensten of een deel ervan wenst te beëindigen, stelt de administratie belast met de belasting over de toegevoegde waarde daarvan in kennis door de in artikel 14, § 2, bedoelde voorafgaande kennisgeving te versturen. Onverminderd paragraaf 1, vierde lid, gaat de beëindiging in op 1 januari van het jaar dat volgt op deze kennisgeving.
De kennisgeving bedoeld in het eerste lid wordt niet verstuurd wanneer:
1° uit de verklaring bedoeld in artikel 2, eerste lid of 7bis van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde, blijkt dat de belastingplichtige in de uitoefening van zijn economische activiteit uitsluitend handelingen verricht die recht op aftrek verlenen op grond van artikel 45 van het Wetboek dan wel uitsluitend handelingen die geen recht op aftrek verlenen;
2° uit de in artikel 3 of 7bis van hetzelfde besluit bedoelde aangifte blijkt dat de belastingplichtige iedere economische activiteit die hem de hoedanigheid van belastingplichtige verleent, heeft beëindigd.
In de in het tweede lid bedoelde gevallen houdt de belastingplichtige op de aftrek uit te oefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan vanaf de wijziging of stopzetting van zijn activiteit.
```

### vat-royal-decree-3 p-9297b53f86ef70b63e8403b3 (context by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47, lk-e756d723-a00b-47e0-bbfa-98e99aca33d9, lk-ec7e2a54-22ad-477b-b32c-25b671c25430, lk-f29bf17a-351c-480d-be8d-daf55b620ea2)

```text
Artikel 22
(De tekst van KB nr. 3, artikel 22, is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
Dit besluit treedt in werking op dezelfde datum als de wet van 3 juli 1969 tot invoering van het Wetboek van de belasting over de toegevoegde waarde.
[Top]
```

### vat-royal-decree-3 p-60b2fe31ad61302678134aec (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47, lk-ce77620e-6d5e-4508-b7ea-494cb080cab9, lk-e756d723-a00b-47e0-bbfa-98e99aca33d9, lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Artikel 23
(De tekst van KB nr. 3, artikel 23 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
Onze Minister van Financiën is belast met de uitvoering van dit besluit.
[Top]
Recente wijzigingen
Wet 10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (1) (B.S. 20.02.2026 Numac: 2026001291)
Wijzigt met ingang van 20.02.2026:
-art.6 (volledig)
-art.9 (§§2,3)
KB 17 december 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde, bl. 99208, Numac:2025009888
Wijzigingen met ingang van 01.01.2026 (art.3) en 10.01.2026 (art. 14, art. 18bis en art. 18ter)
* KB 15.12.2024 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 7, 22, 23, 44 en 56 met betrekking tot de belasting over de toegevoegde waarde (B.S. 24.12.2024, pg. 141348, Numac : 2024011655)
Wijzigt met ingang van 03.01.2025:
- art. 14 (§ 2, tweede lid, gewijzigd - enkel de Nederlandstalige tekst)
- art. 16 (eerste lid, gewijzigd)
- art. 18bis (§ 2, eerste lid, 1°, vervangen)
* KB 17.12.2023 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 2bis, 3, 14, 19, 22, 31, 41 en 44 met betrekking tot de belasting over de toegevoegde waarde en tot uitstel van de datum van inwerkingtreding van de wet van 12 maart 2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën (B.S. 22.12.2023, pg. 120969, Numac: 2023048329 - Errata B.S. 01.03.2024, pg. 28826, Numac: 2024001948)
Wijzigt met ingang van 01.01.2024:
- art. 11 (§ 5, tweede lid, gewijzigd)
```

### vat-royal-decree-3 p-366a776c4664c6d9debe0bb2 (cited by lk-b68e7a09-68b0-43c6-a185-755829fa64f7, lk-c0332389-1c02-4a20-803d-6cf748788e47, lk-ce77620e-6d5e-4508-b7ea-494cb080cab9, lk-e756d723-a00b-47e0-bbfa-98e99aca33d9, lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
- art. 14 (artikel hersteld)
- art. 15 (artikel vervangen)
- art. 18bis (§ 1, tweede, derde en vierde lid, gewijzigd; § 2, inleidende zin en § 2, 1°, gewijzigd; § 2, aangevuld; § 4, eerste lid, vervangen; § 8, ingevoegd)
* KB van 26.10.2022 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 10, 19, 22 en 59 met betrekking tot de belasting over de toegevoegde waarde (B.S. 10.11.2022 - Ed. 2, pg. 82151, Numac: 2022042522)
Wijzigt met ingang van 01.01.2023:
- art. 18bis (nieuw artikel ingevoegd)
- art. 18ter (nieuw artikel ingevoegd)
* KB van 11.12.2019 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 3 en 44 met betrekking tot de belasting over de toegevoegde waarde wat de registers in het kader van de regeling inzake voorraad op afroep, de herzieningen inzake onroerende bedrijfsmiddelen en de niet-proportionele fiscale geldboeten met betrekking tot overtredingen inzake de verplichting tot indiening van de btw-opgave van de intracommunautaire handelingen en de lijst van de intracommunautaire leveringen van nieuwe vervoermiddelen, betreft (KB 11.12.2019, B.S. 23.11.2019, pg. 116136)
Wijzigt met ingang van 02.01.2020:
- art. 9 (§ 2, tweede lid, 2° en 3°, gewijzigd)
- art. 20 (leden 1, 2 en 3, gewijzigd)
* KB van 12.05.2019 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 3 en 14 met betrekking tot de belasting over de toegevoegde waarde wat de herzieningen betreft (B.S. 27.05.2019, pg. 50443)
Wijzigt met ingang van 27.05.2019:
- art. 9 (artikel vervangen)
- art. 11 (§ 1, vervangen, §§ 2 en 3 gewijzigd en § 4 vervangen)
- art. 16 (artikel vervangen)
- art. 20 (eerste lid vervangen)
```

### vat-royal-decree-3 p-6a17553c9ba56dd27cdbc6eb (cited by lk-bf145eca-9b34-403e-9e5f-a8b836a99397, lk-cd078988-1990-40e1-b673-275acc2a4cc0)

```text
§ 3. De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën.
[Top]
AFDELING III.
Herziening van de aftrek ten aanzien van belasting geheven van bedrijfsmiddelen.
```

### vat-royal-decree-3 p-3a4ae6293fc8ec3a5e3c8267 (cited by lk-bf145eca-9b34-403e-9e5f-a8b836a99397, lk-cd078988-1990-40e1-b673-275acc2a4cc0)

```text
Artikel 6
Tekst met ingang van 20.02.2026 [historiek]
Voor de toepassing van dit besluit wordt verstaan onder bedrijfsmiddelen, de bedrijfsmiddelen en de diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan bedrijfsmiddelen worden toegeschreven, waarvoor de aftrek van belasting onderworpen is aan herziening overeenkomstig artikel 48, § 2, van het Wetboek.
In het eerste lid worden bedoeld, de lichamelijke goederen, de zakelijke rechten bedoeld in artikel 9, tweede lid, 2°, van het Wetboek en de diensten die bestemd zijn om op een duurzame wijze te worden gebruikt als werkinstrumenten of exploitatiemiddelen.
In het eerste lid worden niet bedoeld, verpakkingsmiddelen, klein materieel, klein gereedschap en kantoorbehoeften, wanneer die goederen voldoen aan de door de minister van Financiën gestelde criteria.
De in dit artikel bedoelde bepalingen gelden eveneens voor de toepassing van de artikelen 12, § 1, en 19, § 2, van het Wetboek.
[Top]
```

### vat-royal-decree-3 p-e27a06c6a7859215e23da0f1 (cited by lk-bf145eca-9b34-403e-9e5f-a8b836a99397, lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Artikel 7
(De tekst van KB nr. 3, artikel 7, is van toepassing met ingang van 18.05.2007 (Art. 126, W 27.04.2007, B.S. 08.05.2007))
[historiek]
Onder de belasting waarvan de aftrek onderworpen is aan herziening overeenkomstig artikel 48, § 2, van het Wetboek, dient te worden verstaan de belasting geheven op de aankoop, de intracommunautaire verwerving, de invoer of de handelingen die strekken of bijdragen tot de totstandkoming, het omvormen of het verbeteren van in artikel 6, eerste lid, bedoelde bedrijfsmiddelen. Voor de toepassing van het vorige lid, is geen belasting waarvan de aftrek onderworpen is aan herziening:
1° de belasting die wordt geheven op herstellings- of onderhoudswerk, aan bedrijfsmiddelen, alsmede de belasting die wordt geheven op de aankoop, de intracommunautaire verwerving of de invoer van reserve-onderdelen die voor zulk werk bestemd zijn;
2° de belasting die wordt geheven op de huur van bedrijfsmiddelen en, meer algemeen, op de overdracht van het genot van bedrijfsmiddelen of het verlenen van rechten op dat genot.
[Top]
```

### vat-royal-decree-3 p-07fbe2da04a5fee8cd46a6f0 (cited by lk-bf145eca-9b34-403e-9e5f-a8b836a99397, lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Artikel 8
(De tekst van KB nr. 3, artikel 8, eerste lid, 2°, is van toepassing met ingang van 01.01.2011 (Art. 3, KB 19.12.2010, B.S. 24.12.2010))
[historiek]
De belastingplichtige herziet de oorspronkelijk verrichte aftrek voor bedrijfsmiddelen:
1° wanneer die aftrek meer of minder bedraagt dan die welke hij mocht verrichten op het tijdstip waarop de bij artikel 4, bedoelde formaliteiten vervuld waren;
2° in het geval bedoeld bij artikel 79, § 1, tweede lid, van het Wetboek.
De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën.
[Top]
```

### vat-royal-decree-3 p-0206eed09bdd7a66095fd298 (context by lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
§ 2. De belastingplichtige die de in paragraaf 1 bedoelde kennisgeving doet, deelt bovendien jaarlijks de volgende gegevens mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het lopende kalenderjaar:
1° in voorkomend geval, het in artikel 46, § 1, derde lid, van het Wetboek bedoelde definitieve algemeen verhoudingsgetal van het voorafgaande kalenderjaar;
2° het aandeel, uitgedrukt in procenten, overeenkomstig de door de belastingplichtige op het moment van de kennisgeving gehanteerde criteria, van de aan de belastingplichtige in rekening gebrachte belasting op de handelingen die:
a) uitsluitend worden gebruikt voor de bedrijfsafdeling of de bedrijfsafdelingen waarvan de handelingen volledig recht op aftrek verlenen;
b) uitsluitend worden gebruikt voor de bedrijfsafdeling of de bedrijfsafdelingen waarvan de handelingen geen recht op aftrek verlenen;
c) tegelijkertijd worden gebruikt voor de onder a) en b) vermelde bedrijfsafdelingen;
3° één of meerdere bijzondere verhoudingsgetallen die van toepassing zijn op de in de bepaling onder 2°, c), bedoelde handelingen en, bij toepassing van meerdere bijzondere verhoudingsgetallen, het globale resultaat van de toepassing van die bijzondere verhoudingsgetallen op de aan de belastingplichtige in rekening gebrachte belasting op de handelingen die tegelijkertijd worden gebruikt voor de onder de bepaling onder 2°, a) en b) vermelde bedrijfsafdelingen.
In afwijking van het eerste lid, deelt de belastingplichtige deze gegevens mee, in het in paragraaf 1, derde lid bedoelde geval, bij de indiening van de aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek met betrekking tot het kwartaal waarin de aanvang of de wijziging van zijn activiteit plaatsvindt of, indien hij deze aangifte maandelijks indient, met betrekking tot een van de eerste twee maanden na de aanvang of de wijziging van zijn activiteit.
```

### vat-royal-decree-3 p-9eb900ce133a2644c65ee883 (cited by lk-c0332389-1c02-4a20-803d-6cf748788e47)

```text
§ 3. De belastingplichtige die nalaat de in paragraaf 1 bedoelde kennisgeving of de in paragraaf 2 bedoelde mededeling te doen, kan het recht op aftrek niet uitoefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan vóór 1 januari van het volgende kalenderjaar en op voorwaarde dat hij vooraf een kennisgeving heeft verstuurd overeenkomstig paragraaf 1, lid 1 en 2.
```

### vat-royal-decree-3 p-933cb9c3ba62f7088d9522c6 (context by lk-c2469084-dcf0-4553-b949-e02e568f41a6)

```text
§ 3. De minister van Financiën is gemachtigd, in de in paragraaf 1 bedoelde gevallen, een bedrijfssector of een bepaalde groep belastingplichtigen door middel van een circulaire te verplichten de aftrek toe te passen volgens het werkelijk gebruik van alle of een deel van de goederen en diensten.
[Top]
```

### vat-royal-decree-3 p-f6e05fab88fc1d9dded70856 (cited by lk-c2469084-dcf0-4553-b949-e02e568f41a6)

```text
Artikel 19
(De tekst van KB nr. 3, artikel 19, is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
De belastingplichtige die de aftrek verricht volgens het werkelijk gebruik van de goederen en diensten, krachtens artikel 46, § 2, van het Wetboek, moet die aftrek herzien wanneer de goederen en diensten niet worden gebruikt in de bedrijfsafdeling waarvoor ze bestemd waren.
Die herziening heeft de terugstorting tot gevolg van de oorspronkelijk in aftrek gebrachte belasting wanneer de goederen en diensten, geheel of gedeeltelijk, worden overgebracht van een bedrijfsafdeling waarvan de handelingen recht op aftrek geven naar een bedrijfsafdeling waarvan de handelingen geen recht op aftrek geven. Ze heeft een bijkomende aftrek tot gevolg in het tegenovergestelde geval. Ten aanzien van de belasting geheven van bedrijfsmiddelen wordt de herziening verricht overeenkomstig artikel 20.
[Top]
```

### vat-royal-decree-3 p-ed16a020aecb5a423713e95b (cited by lk-c2469084-dcf0-4553-b949-e02e568f41a6)

```text
Artikel 20
(De tekst van KB nr. 3, artikel 20, leden 1, 2 en 3, werd gewijzigd met ingang van 02.01.2020 (Art. 6, KB 11.12.2019, B.S. 23.11.2019, pg. 116136))
[historiek]
De in artikel 19 bedoelde herziening wordt verricht wanneer een wijziging in het gebruik van de bedrijfsmiddelen intreedt vóór het verstrijken van het vierde, het veertiende of het vierentwintigste jaar na dat waarin de bedrijfsmiddelen in gebruik werden genomen, volgens het in artikel 9, naargelang de aard of het gebruik van het goed gemaakte onderscheid.
Wanneer het bedrijfsmiddel overgaat van een bedrijfsafdeling waarvan de handelingen recht op aftrek geven naar een bedrijfsafdeling waarvan de handelingen geen recht op aftrek geven, is het terug te storten bedrag gelijk aan de oorspronkelijk in aftrek gebrachte belasting, verminderd met een vijfde, een vijftiende of een vijfentwintigste, volgens hetzelfde onderscheid, per jaar dat verstreken is vóór het jaar waarin de wijziging in het gebruik is ingetreden.
Wanneer het bedrijfsmiddel overgaat van een bedrijfsafdeling waarvan de handelingen geen recht op aftrek geven naar een bedrijfsafdeling waarvan de handelingen wel dat recht geven, is het bedrag van de aftrek gelijk aan de belasting die oorspronkelijk niet kon worden afgetrokken, verminderd met een vijfde, een vijftiende of een vijfentwintigste volgens het hierboven gemaakte onderscheid.
[Top]
```

### vat-royal-decree-3 p-03e02251a563f83662166220 (cited by lk-c2469084-dcf0-4553-b949-e02e568f41a6, lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54)

```text
Artikel 21
(De tekst van KB nr. 3, artikel 21 is van toepassing met ingang van 01.01.1993 (Art.12, KB 29.12.1992))
[historiek]
De toepassing van de artikelen 19 en 20 wordt geregeld door of vanwege de Minister van Financiën.
Door of namens hem wordt onder meer de wijze van herziening van de aftrek bepaald:
1° wanneer iemand die uitsluitend handelingen verricht die recht op aftrek verlenen, tevens handelingen begint te stellen die geen recht op aftrek verlenen of een gedeelte van zijn economische activiteit stopzet;
2° wanneer iemand die zowel handelingen verricht die recht op aftrek verlenen als handelingen die geen recht op aftrek verlenen, uitsluitend handelingen begint te stellen die recht op aftrek verlenen;
3° [opgeheven]
[Top]
Afdeling VI.
Bijzondere bepaling
```

### vat-royal-decree-3 p-efa6c346355cc68da82a03c9 (cited by lk-c2469084-dcf0-4553-b949-e02e568f41a6, lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54)

```text
Artikel 21bis
(De tekst van KB nr. 3, artikel 21bis, § 1, tweede lid, werd gewijzigd met ingang van 27.05.2019 (Art. 5, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443))
[historiek]
```

### vat-royal-decree-3 p-71544cfb96ea595e46ca3f3a (context by lk-c2469084-dcf0-4553-b949-e02e568f41a6)

```text
art. 21ter (nieuw artikel ingevoegd)
```

### vat-royal-decree-3 p-b4c7a46c0c15d2d8fd6d2382 (cited by lk-c2469084-dcf0-4553-b949-e02e568f41a6)

```text
art. 21quater (nieuw artikel ingevoegd)
* KB van 18.12.2015 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 3, 18 en 22 met betrekking tot de belasting over de toegevoegde waarde (B.S. 28.12.2015 – Ed. 2, pg. 79604)
Wijzigt met ingang van 07.01.2016:
- art. 3 (§ 1, 1° en 7°, gewijzigd)
* KB van 24.01.2015 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 7, 9, 10, 11, 15, 19, 23, 24, 27, 31, 46, 47, 48, 50, 54 en 56 met betrekking tot de belasting over de toegevoegde waarde en het koninklijk besluit van 7 juni 2007 tot uitvoering van de artikelen 84quinquies tot 84decies van het wetboek van de belasting over de toegevoegde waarde (B.S. 20.02.2015 - Ed. 2, pg. 13872, erratum B.S. 17.04.2015, pg. 22342)
Wijzigt met ingang van 16.05.2014:
- art. 1 (§ 2, tweede, gewijzigd)
* KB van 30.04.2013 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 7, 10, 13, 14, 18, 19, 20, 22, 23, 24, 31, 39, 46, 48, 51, 53, 54 en 56 met betrekking tot de belasting over de toegevoegde waarde (B.S. 08.05.2013)
Wijzigt met ingang van 01.01.2013:
- art. 2 (artikel vervangen)
- art. 3 (§ 1, 1°, 5° en 7°, gewijzigd) [enkel de Franse tekst]
- art. 4 (tweede lid, gewijzigd) [enkel de Franse tekst]
- art. 11 (§ 4, eerste en tweede lid gewijzigd)
* KB van 09.01.2012 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde (B.S. 23.01.2012)
Wijzigt met ingang van 01.01.2012:
- art. 21 (tweede lid, 3°, opgeheven)
- titel: “Afdeling VI. – Bijzondere bepaling” (ingevoegd)
- art. 21bis (ingevoegd)
[Top]
```

### vat-royal-decree-3 p-ec071fd810d3d78b2664b83e (cited by lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54)

```text
§ 1. Wanneer een belastingplichtige die op grond van artikel 44 van het Wetboek vrijgestelde leveringen van goederen of diensten verricht die geen recht op aftrek geven, voor diezelfde handelingen belastingplichtige wordt met recht op aftrek, kan hij bij wijze van herziening zijn recht op aftrek uitoefenen voor:
1° de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt op het tijdstip van de wijziging van de belastingregeling;
2° de bedrijfsmiddelen die bij die wijziging nog bestaan, voor zover die goederen nog bruikbaar zijn en de termijn bepaald bij artikel 48, § 2, van het Wetboek nog niet is verstreken.
Voor bedrijfsmiddelen is het bedrag van de herziening gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt naargelang de aard van het goed overeenkomstig artikel 9, per jaar vanaf 1 januari van het jaar dat overeenkomstig artikel 2 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de wijziging van belastingregeling zich heeft voorgedaan.
Deze herziening gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
```

### vat-royal-decree-3 p-f028739cbb30f13af5a38456 (cited by lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54)

```text
§ 2. De herziening is afhankelijk van de indiening bij het controlekantoor van de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de op het tijdstip van de wijziging nog niet gebruikte of verbruikte goederen en diensten en van een staat van de op dat tijdstip nog bruikbare bedrijfsmiddelen.
Die stukken worden opgemaakt in twee exemplaren waarvan er één bestemd is voor het controlekantoor van de belasting over de toegevoegde waarde. Ze vermelden op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de herziening, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
```

### vat-royal-decree-3 p-50f82a8698ac2f95bb6c4152 (context by lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54)

```text
§ 3. De herziening wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van vak 71 van deze aangiften.
```

### vat-royal-decree-3 p-e7ffb5dbd2713ae788cabe24 (cited by lk-cd078988-1990-40e1-b673-275acc2a4cc0)

```text
Artikel 5
(De tekst van KB nr. 3, artikel 5, werd vervangen met ingang van 01.01.2011 (Art. 2, KB 19.12.2010, B.S. 24.12.2010))
[historiek]
```

### vat-royal-decree-3 p-d6a5d0a5941dc6a4bae4b48d (cited by lk-cd078988-1990-40e1-b673-275acc2a4cc0)

```text
§ 1. De belastingplichtige herziet de oorspronkelijk verrichte aftrek:
1° wanneer die aftrek meer of minder bedraagt dan die welke hij mocht verrichten op het tijdstip waarop de bij artikel 4 bedoelde formaliteiten vervuld waren;
2° in het geval bedoeld bij artikel 79, § 1, tweede lid, van het Wetboek;
3° wanneer zich wijzigingen voordoen in de factoren die aan de berekening van de gedane aftrek ten grondslag liggen, zoals de wijzigingen bedoeld in de artikelen 15 en 19 of de wijzigingen in het geval dat een belastingplichtige die uitsluitend handelingen verrichtte die recht op aftrek verleenden, vervolgens handelingen verricht waarvoor er geen aanspraak op aftrek is;
4° wanneer hij ieder recht op aftrek verliest, wat betreft de nog niet vervreemde lichamelijke roerende goederen en de nog niet-gebruikte diensten op het tijdstip van dat verlies.
```

### vat-royal-decree-3 p-c5c7d6e582e22a7441163463 (cited by lk-cd078988-1990-40e1-b673-275acc2a4cc0)

```text
§ 2. Ten aanzien van de belasting geheven van de diensten met betrekking tot de goederen bedoeld in artikel 1, § 9, van het Wetboek die geen recht op aftrek verleenden op het tijdstip waarop de belasting verschuldigd was, herziet de belastingplichtige de aftrek wanneer deze diensten nadien worden gebruikt voor het verrichten van handelingen waarvoor aanspraak op aftrek bestaat.
```

### vat-royal-decree-3 p-9bed6a4138af7f903fe35306 (context by lk-cd078988-1990-40e1-b673-275acc2a4cc0)

```text
Artikel 4
(De tekst van KB nr. 3, artikel 4 is van toepassing met ingang van 07.07.2003 (Art. 1, KB 16.06.2003, B.S. 27.06.2003))
[historiek]
De belastingplichtige oefent zijn recht op aftrek globaal uit door op het totaalbedrag van de belasting verschuldigd voor een aangiftetijdvak, het totaalbedrag toe te rekenen van de belasting waarvoor het recht op aftrek tijdens hetzelfde tijdvak is ontstaan en uitgeoefend kan worden krachtens artikel 3.
Wanneer de formaliteiten waaraan het uitoefenen van het recht op aftrek onderworpen is, niet tijdig worden vervuld en, in het bijzonder, wanneer de in artikel 3, § 1, 1°, bedoelde factuur werd uitgereikt na het verstrijken van de termijn voorgeschreven door artikel 4, § 1, van het koninklijk besluit nr. 1 van 29 december 1992, wordt dat recht uitgeoefend in de aangifte met betrekking tot het tijdvak waarin de formaliteiten worden vervuld of in een aangifte betreffende een volgend tijdvak, ingediend vóór het verstrijken van het derde kalenderjaar volgend op dat waarin de af te trekken belasting opeisbaar is geworden.
[Top]
AFDELING II.
Herziening van de aftrek ten aanzien van andere belasting dan die geheven van bedrijfsmiddelen.
```

### vat-royal-decree-3 p-599ea006efc01c22d788d40c (context by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
§ 3. De bij artikel 10, § 1, 3° tot 5° en § 2, bedoelde herziening wordt in eenmaal verricht voor het jaar waarin de oorzaak van de herziening zich heeft voorgedaan en voor de nog te lopen jaren van het herzieningstijdvak tot beloop, volgens het geval, van een vijfde, een vijftiende of een vijfentwintigste per jaar:
1° in de gevallen bedoeld in artikel 10, § 1, 3°, van het bedrag van de belasting welke de in die bepaling bedoelde beperking van de aftrek heeft ondergaan;
2° in de gevallen bedoeld in artikel 10, § 1, 4° en 5° en § 2, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting.
```

### vat-royal-decree-3 p-130e82c07914090e3eba3078 (cited by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
§ 4. De belastingplichtige die de aftrek van de belasting geheven van onroerende bedrijfsmiddelen heeft verricht, is gehouden de boeken, de stukken, de facturen, de contracten, de rekeninguittreksels en de andere stukken, vermeld in artikel 60, §§ 1 en 4, van het Wetboek met betrekking tot de handelingen opgesomd in artikel 9, § 2, tweede lid, gedurende vijftien jaar te bewaren.
Die termijn bedraagt vijfentwintig jaar voor de boeken, documenten, facturen, contracten, stukken, rekeninguittreksels en andere documenten die betrekking hebben op de handelingen opgesomd in artikel 9, § 3.
De bewaringstermijnen bedoeld in het eerste en het tweede lid beginnen te lopen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, hun datum wat stukken betreft of het laatste jaar waarin een geïnformatiseerd systeem als bedoeld in artikel 60, § 4, derde lid, van het Wetboek, wordt gebruikt.
De bewaringstermijn begint evenwel te lopen vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen, wanneer dat tijdstip valt na die welke worden bepaald in het derde lid.
```

### vat-royal-decree-3 p-d1217386f61821d99bac18c8 (cited by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
§ 5. De belastingplichtige houdt een tabel van zijn bedrijfsmiddelen, die het mogelijk maakt de aftrek en de herzieningen die hij heeft verricht te controleren.
Voor de toepassing van artikel 60 van het Wetboek moet de tabel betreffende een bepaald bedrijfsmiddel worden bewaard gedurende een tijdvak van tien jaren te rekenen vanaf het verstrijken van het in artikel 9 van dit besluit bedoelde herzieningstijdvak.
```

### vat-royal-decree-3 p-7aa01d120d3d5ec68ca58d4f (cited by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
§ 6. De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën.
[Top]
AFDELING IV.
Bepalingen met betrekking tot de aftrek volgens het algemeen verhoudingsgetal.
```

### vat-royal-decree-3 p-fbf508876d0d8471419a933e (context by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
Artikel 12
(De tekst van KB nr. 3, artikel 12 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
Het bij artikel 46, § 1, van het Wetboek bedoelde algemeen verhoudingsgetal is een breuk:
1° met als teller, het totaalbedrag, vastgesteld per kalenderjaar, van de handelingen, waarvoor aanspraak op aftrek bestaat;
2° met als noemer, het totaalbedrag, vastgesteld per kalenderjaar, zowel van de handelingen opgenomen in de teller als van de handelingen waarvoor geen aanspraak op aftrek bestaat.
De van de handelingen geheven belasting is niet begrepen in de bedragen bedoeld in 1° en 2°.
Het algemeen verhoudingsgetal wordt uitgedrukt in percenten. De wijze van berekening en afronding ervan wordt bepaald door of vanwege de Minister van Financiën.
[Top]
```

### vat-royal-decree-3 p-4b2faffdc329d8048e5794e8 (context by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
§ 3. In het kader van het stelsel van de BTW-eenheid kunnen de bedragen verschuldigd ingevolge de in § 1, eerste lid, 4° en 5°, bedoelde herzieningen, worden verrekend met het bedrag van de belasting die in aftrek kan worden gebracht overeenkomstig de in § 2 bedoelde herziening.
Deze verrekening vereist de schriftelijke toestemming van het betrokken lid en van de vertegenwoordiger van de BTW-eenheid.
De verrekening moet gebeuren in hoofde van de BTW-eenheid.
Daartoe moet aan de BTW-controlekantoren waaronder de BTW-eenheid en het betrokken lid ressorteren, een inventaris worden verstrekt van de aan herziening onderworpen goederen, waarvan het model is vastgesteld door of vanwege de minister van Financiën, en van een afschrift van de bovenbedoelde toestemming.
[Top]
```

### vat-royal-decree-3 p-335762c2347866f117593430 (cited by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
Artikel 11
(De tekst van KB nr. 3, artikel 11, § 5, tweede lid, werd gewijzigd (Art. 27, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac : 2023048329) met ingang van 01.01.2024 (Art. 36, eerste lid, KB 17.12.2023))
[historiek]
```

### vat-royal-decree-3 p-b759e9d21fd65b3cd5946c95 (context by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
§ 1. De herziening bedoeld in artikel 10, § 1, 1°, die wordt berekend op de wijze bepaald in artikel 1, § 2, wordt verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt.
In het geval bedoeld in artikel 9, § 4, eerste lid, 2°, wordt de herziening bedoeld in het eerste lid voor het tijdvak vanaf 1 januari van het jaar waarin de wijziging in het gebruik zich heeft voorgedaan tot het vijfentwintigste jaar dat volgt op de ingebruikneming van het goed, jaarlijks verricht tot beloop van een bedrag dat het resultaat is van de breuk met:
1° in de teller: het totale bedrag van de in aftrek gebrachte belasting dat nog niet aan herziening werd onderworpen op het moment van de wijziging in het gebruik;
2° in de noemer: het aantal nog niet verlopen jaren van de herzieningstermijn van vijfentwintig jaar op het moment van de wijziging in het gebruik.
Wanneer het bedrijfsmiddel geheel wordt gebruikt voor privédoeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, wordt de herziening in eenmaal verricht, voor het jaar waarin de wijziging in het gebruik intreedt en voor de nog te lopen jaren.
```

### vat-royal-decree-3 p-e4511c83df1f8a6ae82ab4ea (context by lk-ce77620e-6d5e-4508-b7ea-494cb080cab9)

```text
art. 21bis (§ 1, tweede lid, gewijzigd)
```

### vat-royal-decree-3 p-8c1c6dc76e5e99c17b14fd8a (cited by lk-e756d723-a00b-47e0-bbfa-98e99aca33d9)

```text
Artikel 14
(Tekst met ingang van 10.01.2026)[historiek]
```

### vat-royal-decree-3 p-9c5229b2dca3cb476f6c131a (cited by lk-e756d723-a00b-47e0-bbfa-98e99aca33d9)

```text
§ 1. Overeenkomstig artikel 46, § 1, eerste lid, van het Wetboek stelt elke belastingplichtige die zijn recht op aftrek uitoefent overeenkomstig het in deze afdeling bedoelde algemeen verhoudingsgetal, de administratie belast met de belasting over de toegevoegde waarde daarvan vooraf in kennis.
De belastingplichtige doet de in het eerste lid bedoelde kennisgeving door middel van de aangifte bedoeld in artikel 1 of 2 of 7bis van het koninklijk besluit nr. 10 van 29 december 1992, met betrekking tot de uitoefeningsmodaliteiten van de keuzen, de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde, ten laatste voor het einde van het eerste aangiftetijdvak waarin de aanvang van zijn activiteit plaatsvindt.
In afwijking van het tweede lid, doet een belastingplichtige:
1° die zijn activiteit zodanig wijzigt dat hij zowel handelingen verricht die recht geven op aftrek op grond van artikel 45 van het Wetboek als andere handelingen, de in het eerste lid bedoelde kennisgeving op dezelfde wijze vóór het einde van het eerste aangiftetijdvak waarin de wijziging van zijn activiteit plaatsvindt;
2° die op 31 december 2023 de aftrek verricht overeenkomstig het in deze afdeling bedoelde algemeen verhoudingsgetal, de in het eerste lid bedoelde kennisgeving op dezelfde wijze vóór 1 juli 2024 volgens de procedure bedoeld in het tweede lid.
De in het eerste lid bedoelde kennisgeving heeft uitwerking voor een onbepaalde duur vanaf de eerste dag van de aanvang of wijziging van zijn activiteit.
```

### vat-royal-decree-3 p-bbcef8d964173aa61ffc9366 (cited by lk-e756d723-a00b-47e0-bbfa-98e99aca33d9)

```text
§ 2. De in artikel 46, § 2, van het Wetboek bedoelde belastingplichtige die zijn recht op aftrek wenst uit te oefenen overeenkomstig het in deze afdeling bedoelde algemeen verhoudingsgetal, brengt de administratie die belast is met de belasting over de toegevoegde waarde op de hoogte door middel van een voorafgaande kennisgeving overeenkomstig de in paragraaf 1, tweede lid, bedoelde modaliteiten.
Onverminderd artikel 18bis, § 1, vierde lid, heeft de in het eerste lid bedoelde kennisgeving voor onbepaalde tijd uitwerking vanaf 1 januari van het jaar volgend op die kennisgeving.
```

### vat-royal-decree-3 p-4c7776019885b982f6f4598c (context by lk-e756d723-a00b-47e0-bbfa-98e99aca33d9)

```text
Artikel 13
(De tekst van KB nr. 3, artikel 13, lid 1, 2° is van toepassing met ingang van 01.01.1993 (Art.10, KB 29.12.1992))
[historiek]
In afwijking van het vorige artikel worden voor de berekening van het algemeen verhoudingsgetal niet in aanmerking genomen:
1° de opbrengst van het afstoten van bedrijfsmiddelen die door de belastingplichtige in zijn bedrijf werden gebruikt;
2° de opbrengsten van en de inkomsten uit onroerende en uit financiële verrichtingen, tenzij die verrichtingen behoren tot een specifieke economische activiteit van dien aard;
3° het bedrag van de handelingen in het buitenland, wanneer ze worden verricht door een bedrijfszetel die onderscheiden is van de in België gevestigde zetel en de uitgaven met betrekking tot die handelingen niet rechtstreeks door deze laatste zetel worden gedragen.
4° [Opgeheven]
[Top]
```

### vat-royal-decree-3 p-7ddbe09acc8c7ed1f0d867e2 (cited by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Artikel 9
Tekst met ingang van 20.02.2026 [historiek]
```

### vat-royal-decree-3 p-4877b1eacf1f90c821de6c99 (cited by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
§ 1. Ten aanzien van de belasting geheven van bedrijfsmiddelen, is de aftrek die oorspronkelijk door de belastingplichtige werd verricht onderworpen aan herziening gedurende een tijdvak van vijf jaar overeenkomstig artikel 48, § 2, eerste lid, van het Wetboek, te rekenen vanaf 1 januari van het jaar waarin de bedrijfsmiddelen in gebruik werden genomen.
```

### vat-royal-decree-3 p-db337d65d26a0b09a8da8b24 (cited by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
§ 2. Ten aanzien van de belasting geheven van onroerende bedrijfsmiddelen en van diensten die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, wordt dit tijdvak evenwel op vijftien jaar gebracht overeenkomstig artikel 48, § 2, tweede lid, van het Wetboek.
Voor de toepassing van het eerste lid, wordt bedoeld de belasting geheven van:
1° de handelingen die strekken of bijdragen tot de oprichting van gebouwen of gedeelten van gebouwen;
2° de verkrijging van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
3° de verkrijging van een in artikel 9, tweede lid, 2°, van het Wetboek bedoeld zakelijk recht op gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
4° de in artikel 19, § 2, derde lid, van het Wetboek bedoelde werken in onroerende staat op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw.
```

### vat-royal-decree-3 p-9ab068acc0109526a21a1709 (cited by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
§ 3. In afwijking van de paragrafen 1 en 2, bedraagt het herzieningstijdvak vijfentwintig jaar ten aanzien van de belasting geheven van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein en van diensten op die gebouwen of gedeelten van gebouwen die kenmerken hebben die vergelijkbaar zijn met de kenmerken die doorgaans aan onroerende bedrijfsmiddelen worden toegeschreven, die worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), van het Wetboek.
Voor de toepassing van het eerste lid, wordt bedoeld de belasting geheven van:
1° de handelingen die strekken of bijdragen tot de oprichting van een gebouw of gedeelten van gebouwen;
2° de verkrijging van gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
3° de verkrijging van een in artikel 9, tweede lid, 2°, van het Wetboek bedoeld zakelijk recht op gebouwen of gedeelten van gebouwen, desgevallend met het bijhorend terrein;
4° de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek op gebouwen of gedeelten van gebouwen waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw.
```

### vat-royal-decree-3 p-96e5c53838d8badc82bf7844 (cited by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
§ 4. Het tijdvak bedoeld in paragraaf 3 is van toepassing ongeacht eventuele latere wijzigingen in het gebruik van de bedoelde goederen wanneer die goederen het voorwerp hebben uitgemaakt van een verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek:
1° vanaf hun eerste ingebruikneming;
2° na hun eerste ingebruikneming maar binnen een tijdvak van vijftien jaar te rekenen vanaf 1 januari van het jaar van hun eerste ingebruikneming.
In de situatie bedoeld in het eerste lid, 2°, vervangt het tijdvak bedoeld in paragraaf 3 het tijdvak bedoeld in paragraaf 2 vanaf 1 januari van het jaar waarin de bedoelde goederen worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), van het Wetboek. Voor de berekening van het bedrag van de belasting die vanaf dat tijdstip voor herziening vatbaar is, wordt het tijdvak bedoeld in paragraaf 3 geacht een aanvang genomen te hebben vanaf 1 januari van het jaar waarin de betrokken goederen het voorwerp hebben uitgemaakt van de eerste ingebruikneming.
[Top]
```

### vat-royal-decree-3 p-3f2d4a351db405ca734254d5 (context by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Artikel 10
(De tekst van KB nr. 3, artikel 10 is van toepassing met ingang van 01.04.2007 (Art. 103, W 27.04.2007, B.S. 08.05.2007 - Erratum B.S. 23.05.2007))
[historiek]
```

### vat-revisions-royal-decree-2019-05-12 p-20d17cb868755a1af80b38ac (context by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Art. 8. In artikel 4, eerste lid, van het koninklijk besluit nr. 14 van 3 juni 1970 met betrekking tot de vervreemdingen van gebouwen, gedeelten van gebouwen en het bijhorende terrein en de vestigingen, overdrachten en wederoverdrachten van een zakelijk recht in de zin van artikel 9, tweede lid, 2°, van het Wetboek van de belasting over de toegevoegde waarde op zulke goederen, vervangen bij het koninklijk besluit van 19 december 2010, worden de woorden "artikel 9, § 1, derde lid" vervangen door de woorden "artikel 9, § 2, tweede lid".".
```

### vat-revisions-royal-decree-2019-05-12 p-a5b2eea4771183055b2031ea (cited by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Art. 9. Artikel 9, § 1, van het voormeld koninklijk besluit nr. 3, zoals gewijzigd bij artikel 1 van dit besluit, is van toepassing op de bedrijfsmiddelen waarvoor het recht op aftrek van de btw geheven van die bedrijfsmiddelen ten vroegste op 1 januari 2019 voor de eerste keer is ontstaan.
De bedrijfsmiddelen waarvan het recht op aftrek van de btw geheven van die bedrijfsmiddelen is ontstaan vóór 1 januari 2019, blijven onderworpen aan artikel 9, § 1, van het voormeld koninklijk besluit nr. 3 in de versie van kracht vóór de inwerkingtreding van dit besluit.
```

### vat-revisions-royal-decree-2019-05-12 p-52d8c04a67113936adb40c8c (context by lk-ec7e2a54-22ad-477b-b32c-25b671c25430)

```text
Art. 10. Dit besluit treedt in werking op de datum van de bekendmaking in het Belgisch Staatsblad.
```

### vat-royal-decree-3 p-fb248562aa689b69141f5ab2 (context by lk-f29bf17a-351c-480d-be8d-daf55b620ea2)

```text
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.
(*) Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4)
[Top]
```

### vat-royal-decree-3 p-3580d28231d604597bce8926 (cited by lk-f29bf17a-351c-480d-be8d-daf55b620ea2)

```text
Artikel 21quater
(De tekst van artikel 21quater, werd ingevoegd met ingang van 27.05.2019 (Art. 7, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443)
[historiek]
Wanneer een belastingplichtige die een gebouw of een gedeelte van een gebouw verhuurt met toepassing van artikel 44, § 3, 2°, d), van het Wetboek, dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:
1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;
2° worden eventuele herzieningen met betrekking tot de oorspronkelijk in aftrek gebrachte belasting met betrekking tot dat goed die voortvloeien uit gebruikswijzigingen na de overdracht van het goed of na de overdracht of wederoverdracht van een zakelijk recht op dat goed, uitsluitend verricht in hoofde van de overnemer van dat goed.
[Top]
```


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
  "seconds": 17.5,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-0168b515-024a-48a5-bad9-49993df9b7bd

- inputSha256: `ddd1fc59d6a523555cdd8fad18c7a0b57c68603a719f3c022801d4780d68e340`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2a884dec443fa955b5c98bfb (context), constructiv-statutes-cao-2016/p-ca3e5c94aee5faaab252d0cf (cited), constructiv-statutes-cao-2016/p-82448328046340b73b44212b (context), constructiv-statutes-cao-2016/p-ca31ac57a38cf7239689a153 (context), constructiv-statutes-cao-2016/p-76b3c22be7aa27aa9a3d613d (cited), constructiv-statutes-cao-2016/p-8c1fc1ba24df1527eab8839e (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016/p-aa00074e7e0cff7ed9e1fa51 (context), constructiv-statutes-cao-2016/p-7467ca990aaca1a3720079df (cited), constructiv-statutes-cao-2016/p-893b9d2789021a34fb3265f5 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0168b515-024a-48a5-bad9-49993df9b7bd","kind":"definition","title":"Constructiv statutes agreement 2016: scope, entry into force and the single name \"Constructiv\" for the PC 124 subsistence-security fund","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ca3e5c94aee5faaab252d0cf","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ca3e5c94aee5faaab252d0cf","quote":"van toepassing op de werkgevers die ressorteren"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-76b3c22be7aa27aa9a3d613d","quote":"naar het \"Fonds voor Vakopleiding in de"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-76b3c22be7aa27aa9a3d613d","quote":"bouwbedrijf - fbz-fse Constructiv\" waarvan de"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-7467ca990aaca1a3720079df","quote":"§ 2. Vanaf 1 oktober 2016 draagt dit fonds voor"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-7467ca990aaca1a3720079df","quote":"bestaanszekerheid de naam \"Constructiv\"."},{"id":"e9","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e10","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e11","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e14","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e15","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e16","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."}],"actor":{"text":"Employers under the PC 124 joint committee for construction and the manual workers they employ.","evidenceIds":["e1","e2"]},"action":{"text":"In all PC 124 agreements, references to the training fund fvb-ffc Constructiv and the safety committee navb-cnac Constructiv are to be read as references to the subsistence-security fund fbz-fse Constructiv, whose statutes this agreement amends and coordinates; from 1 October 2016 the fund is named \"Constructiv\".","evidenceIds":["e3","e4","e7","e8"]},"timing":[{"text":"Agreement in force 1 October 2016 for an indefinite period (art. 5); new name from 1 October 2016 (statutes art. 1, § 2).","evidenceIds":["e5","e6","e7"]},{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e10","e11","e12","e9"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Passages p-ca3e5c94aee5faaab252d0cf and p-2fdfba92833b0ebbe21c9624 (arts. 1 and 5 of the agreement) were read as neighbouring context; they are not in the package. Art. 6 allows termination only per the fund's founding decision.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 3, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0

- inputSha256: `82d45cb75046b3ca06cad0dad062ca178ed9c4bd25259798502303a3ed08060b`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-ffd5b64ded0b67d5c52ca873 (context), constructiv-statutes-cao-2016/p-4b23c9f0177075da41d696ab (cited), constructiv-statutes-cao-2016/p-5294988411f1501e59beb78a (context), temporary-work-act-1987/p-323d5df780bff8dff53baf94 (context), temporary-work-act-1987/p-684fa00386efa7d123d2bdda (cited), temporary-work-act-1987/p-aca5d929bebbade52331efd4 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0","kind":"obligation","title":"Recognised temporary-work agencies pay the construction contributions for workers placed with construction firms","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"§ 2. Overeenkomstig artikel 12 van de wet van 24"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"juli 1987 betreffende de tijdelijke arbeid,"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"erkende uitzendkantoren die uitzendkrachten ter"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"beschikking stellen van bouwbedrijven ertoe"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"stellen, de bijdragen te betalen die geldig zijn voor"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"Wanneer een uitzendbureau een uitzendkracht ter beschikking stelt van een gebruiker die onderworpen is aan een fonds voor bestaanszekerheid, is het verplicht de aan dat fonds verschuldigde bijdragen te betalen"},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"voor zover een collectieve arbeidsovereenkomst van het paritair"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"waaronder de gebruiker ressorteert, het toepassingsgebied van dat fonds heeft uitgebreid tot de uitzendkrachten, tewerkgesteld door een onderworpen gebruiker."},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-684fa00386efa7d123d2bdda","quote":"Deze verplichting strekt zich evenwel niet uit tot de betaling van bijdragen die betrekking hebben op voordelen welke reeds verleend worden door het fonds voor bestaanszekerheid waaronder het uitzendbureau ressorteert."},{"id":"e10","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e12","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e13","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e16","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e17","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e18","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."}],"actor":{"text":"Recognised temporary-work agencies placing temporary workers with construction undertakings.","evidenceIds":["e3","e4"]},"action":{"text":"Must pay, for the manual workers placed, the contributions applicable to those construction undertakings, under the rule of § 1.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Based on art. 12 of the Act of 24 July 1987 on temporary work.","evidenceIds":["e1","e2"]},{"text":"Under art. 12, first paragraph, of the Act of 24 July 1987 the agency owes the subsistence-security fund's contributions only in so far as a collective agreement of the joint committee of the user has extended the fund's scope to temporary agency workers employed by a user subject to the fund. Art. 27 § 2 of the PC 124 statutes agreement invokes art. 12 for construction users; that agreement was made generally binding by the royal decree of 11 August 2017 (Gazette 7 September 2017).","evidenceIds":["e6","e7","e8","e1","e2","e12","e13"]}],"exceptions":[{"text":"Art. 12, second paragraph, of the Act of 24 July 1987: the duty does not extend to contributions relating to benefits already granted by the subsistence-security fund to which the temporary-work agency itself belongs.","evidenceIds":["e9"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e12","e13","e14","e10"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Superseded by the LR5 improvement of 2026-12-11 (art. 12 of the 1987 Act is now read from temporary-work-act-1987, passage p-684fa00386efa7d123d2bdda); earlier wording kept verbatim: \"The 1987 Act art. 12 is not read here. For Flie: agency workers' sector contributions are the agency's, not the user company's, per this text.\" The binding basis for the agency's duty is art. 12 of the 1987 Act; the statutes agreement's own scope (art. 1) covers PC 124 employers, not agencies. For Flie: agency workers' sector contributions are the agency's, not the user company's, subject to the art. 12 condition and exception.","LR5 improvement 2026-12-11 (package lp-f44988a9ad65d082903ae6de): art. 12 of the Act of 24 July 1987 (temporary-work-act-1987, Justel consolidation, passage p-684fa00386efa7d123d2bdda) added as evidence e6 to e9; its first-paragraph condition (a collective agreement of the user's joint committee has extended the fund to agency workers) added to conditions and its second paragraph (no contributions for benefits already granted by the agency's own fund) added as an exception. The extracted text renders 'comité' with a replacement character, so quote e7 stops before that word. Which benefits the agency-sector fund already grants, and therefore which Constructiv contributions this exception removes, is not read here and stays unknown.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e10","e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; other later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d

- inputSha256: `c2e7a04a1473d02543f2569f75a409490653b5da95ecd2f42a106b60e1b932d2`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-9a1176de3270a5815180f315 (context), chamber-doc-53-3053-001/p-a95a40c2e43dc170499b817a (cited), chamber-doc-53-3053-001/p-d51a88beb71dba4e3345bcbe (context), chamber-doc-53-3053-001/p-45c3ee7d2b490adc58304418 (context), chamber-doc-53-3053-001/p-a7b7c7ea84a23767bbcb13b1 (cited), chamber-doc-53-3053-001/p-6108f2ea032bb01b64d5eabe (cited), chamber-doc-53-3053-001/p-be8e47687972d9cc57b3d89a (context), chamber-doc-53-3053-001/p-89da4db7a0f16d4de349b084 (context), chamber-doc-53-3053-001/p-d8238e8b71a26d3356f27f4c (cited), chamber-doc-53-3053-001/p-140e9d47a03416ebbec2e0e2 (context), chamber-doc-53-3053-001/p-9249fb50f5cc818e5a6c80a8 (context), chamber-doc-53-3053-001/p-2dabd2014ce67df365102a62 (cited), chamber-doc-53-3053-001/p-3b3a16ab485cd2381dbee298 (cited), chamber-doc-53-3053-001/p-5228e9a049f43158f2905aa7 (cited), chamber-doc-53-3053-001/p-8d38269f413a698f5f26ffd9 (context), chamber-doc-53-3053-001/p-c7970daf24bc648ebabe9042 (context), chamber-doc-53-3053-001/p-e6301fd7b46d18a4f5bfae86 (cited), chamber-doc-53-3053-001/p-bb0f785fe868cc05f65fbf28 (context), chamber-doc-53-3053-001/p-8e517766e9dd273a0e18554e (context), chamber-doc-53-3053-001/p-275fb46d182d0b7d0529090a (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d","kind":"amendment","title":"Bill text: withdrawal of the uncommenced 2012 presence-registration provisions and their reinsertion with changes","actor":{"text":"Legislator (bill art. 15).","evidenceIds":["e1"]},"action":{"text":"The bill text withdraws articles 2 to 10 of the Act of 27 December 2012 establishing electronic presence registration on temporary or mobile sites, which had not entered into force, and the bill reinserts the presence-registration provisions with adaptations in the Welfare Act (bill arts. 6 to 14).","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"The memorandum and the Council of State opinion 53.695 explain that the King had never set the commencement date of the 2012 Act, so its provisions had not yet been inserted in the Welfare Act and could not be amended there. According to the opinion it was possible in principle, but inadvisable, to amend the uncommenced provisions in the 2012 Act itself; it recommended new provisions inserting the complete adapted text directly in the Welfare Act and the repeal of the corresponding provisions of the 2012 Act. The bill therefore withdraws and reinserts them.","evidenceIds":["e2","e3","e5","e6","e7","e8","e11","e12"]}],"exceptions":[{"text":"Withdrawing article 2 of the 2012 Act returns the definition of execution manager to 'any natural or legal person', so several execution managers may exist on one site.","evidenceIds":["e9","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Legislative history only; it explains why the 2013 act reintroduced presence registration rather than stating a current duty.","Cross-check 2026-12-08: the welfare-act-1996 title note (passage p-39fcd8bccb18fe1c8f5a7e0f) records that arts. 2 to 10 of the Act of 27 December 2012 were withdrawn by the Act of 8 December 2013, art. 15, with effect from 20 December 2013."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-a95a40c2e43dc170499b817a","quote":"Les articles 2 à 10 de la loi du 27 décembre 2012 éta-"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-a7b7c7ea84a23767bbcb13b1","quote":"Le problème légistique concernant cette section est"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-6108f2ea032bb01b64d5eabe","quote":"à ce problème, le Conseil d’État suggère de retirer les"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-d8238e8b71a26d3356f27f4c","quote":"Cette loi, qui n’est pas encore entrée en"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-2dabd2014ce67df365102a62","quote":"la date d’entrée en vigueur de cette loi, ce qui n’a pas encore"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-5228e9a049f43158f2905aa7","quote":"qu’il abroge les dispositions correspondantes dans la loi"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-3b3a16ab485cd2381dbee298","quote":"déconseillé 3. Par contre, il est recommandé de formuler de"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-e6301fd7b46d18a4f5bfae86","quote":"C’est pourquoi, il est proposé de retirer les disposi-"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-275fb46d182d0b7d0529090a","quote":"pour revenir à la définition initiale de maître d’œuvre"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-275fb46d182d0b7d0529090a","quote":"plusieurs maîtres d’œuvre chargé de l’exécution pour"},{"id":"e11","sourceId":"chamber-doc-53-3053-001","passageId":"p-3b3a16ab485cd2381dbee298","quote":"En principe, il est possible de modifier dans la loi du Het is in beginsel mogelijk de nog niet in werking getreden\n27 décembre 2012 les dispositions modificatives qui ne sont wijzigingsbepalingen in de wet van 27 december 2012 te\npas encore entrées en vigueur. Ce procédé est toutefois wijzigen. Deze werkwijze is evenwel af te raden3. Het ver-\ndéconseillé 3."},{"id":"e12","sourceId":"chamber-doc-53-3053-001","passageId":"p-2dabd2014ce67df365102a62","quote":"Dès lors, les articles 31bis à 31septies n’ont pas encore été De artikelen 31bis tot 31septies zijn bijgevolg nog niet in-\ninsérés dans la loi du 4 août 1996, si bien qu’ils ne peuvent gevoegd in de wet van 4 augustus 1996, zodat ze als zodanig\npas encore être modifiés en tant que tels par le projet soumis niet kunnen worden gewijzigd bij het om advies voorgelegde"}]}
```

## lk-1201a773-339e-4076-a8e2-0f70cb3f609b

- inputSha256: `525ca07cb8a23b02dda651910341c29eb8528bf032f5801d1d226992b9d5db84`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-f5567f74b938d8a9936125d7 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-12fd33bf1777988e6fd3f9db (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-9a24e774e30c38694d6ac4cf (context), circular-2020-c-38-withholding-exemption-construction-teams/p-3328ed2c68172130ffe9ffe3 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1201a773-339e-4076-a8e2-0f70cb3f609b","kind":"reference","title":"Construction team-work withholding exemption: legal basis and stated purpose per circulars 2018/C/73 and 2020/C/38","actor":{"text":"FOD Financien, General Administration of Taxation (personal income tax), as author of the circulars.","evidenceIds":["e1","e3"]},"action":{"text":"Circular 2018/C/73 describes article 74, 4°, of the law of 26.03.2018 as introducing a specific partial exemption from paying over payroll withholding tax for team (shift) work on remuneration of employees performing works in immovable property in teams; circular 2020/C/38 states the extension aims to generalise the existing shift and night work measure and to combat social fraud and social dumping, and gives fuller FAQ commentary on the laws of 26.03.2018 and 28.04.2019.","evidenceIds":["e1","e2","e3"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Circular 2020/C/38 describes 2018/C/73 as a first commentary; where they differ (for example the 2019 clarifications on students and the hourly-wage condition), the later circular reflects the 2019 amendment. Cross-check 2026-12-08: fisconet-commentary-art-275-5-cit92 (FisconetPlus, not law) lists both circulars side by side, 2018/C/73 as 'Eerste commentaar' and 2020/C/38 as 'Commentaar', with no replacement note (p-4ca54800b49053052e431154, p-0fb6adec8637d1c795c7c100); the only later circular on this exemption, circular-2021-c-99-one-third-norm (16.11.2021), supplements 2020/C/38 on the one-third norm and cites it throughout (p-089f2921d45be64da64d31bd). On these archived lists neither circular has been withdrawn or replaced; all three are administrative guidance only.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: fisconet-commentary-art-275-5-cit92 (p-69b9488db2595cacb49b38c4) lists Constitutional Court judgment 74/2026 of 18.06.2026, now archived as constitutional-court-2026-074: on a preliminary question from the Antwerp Court of Appeal about art. 275/5, § 2, 1°, as applicable for assessment year 2018 (classic shift work), it holds that requiring successive teams to follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (dictum, p-db0e40337a33c3a3feff89d4). Searches of the judgment for 'onroerende staat' and 'bouw' found nothing on § 5 construction team work, which in the consolidated text speaks of 'one or more teams' and has no succession requirement. The Antwerp Court of Appeal judgments of 06.05.2025 (2023/AR/1570, 1572 and 1573) on the exemption for works in immovable property remain not archived; their effect on the administrative reading is not established.","Cross-check 2026-12-09: a later amending act is now archived: labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10 amends art. 275/5 WIB 92, which it describes as 'laatstelijk gewijzigd bij de wet van 2 mei 2019' (p-943f579cb25197a054d3a7a0). For § 5 it adds the condition that the works, where they fall within art. 30bis of the Act of 27 June 1969, were declared to RSZ (7°), replaces the agency paragraph with proof and user's-agreement conditions (8°) and adds the paragraph barring another art. 275/5 exemption on the same remuneration (9°) (p-8ee59ea2849ecd2a10535bf0, p-672fc47719ba69b5ba8196ff); art. 11 (p-2f063f58156e46bcdaf8b45b) applies these changes to remuneration paid or granted from 1 April 2022. Circulars 2018/C/73 and 2020/C/38 predate these changes. The 'wet van 2 mei 2019' named there is not the law of 28.04.2019 cited above (see below). Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the 'wet van 2 mei 2019' that the Act of 28 March 2022 names is not the Act of 28 April 2019 but the Act of 2 May 2019 on various tax provisions 2019-I (various-tax-provisions-act-2019-05-02, art. 16, p-f03f8dc0b5c26ac55cb7b962), a French-text correction of § 2, 2°. The legal basis the circulars give for § 5 (art. 74 of the Act of 26 March 2018 and art. 5 of the Act of 28 April 2019) matches the archived acts (p-2a1735492197e926af86c112, p-4fad49bc37918d611a6e22f7). Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-12fd33bf1777988e6fd3f9db","quote":"Artikel 74, 4°, van de wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie voert een nieuwe specifieke maatregel in inzake de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3328ed2c68172130ffe9ffe3","quote":"de tweede doelstelling is om sociale fraude en sociale dumping te bestrijden."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3328ed2c68172130ffe9ffe3","quote":"De huidige circulaire bevat een uitgebreidere commentaar, onder de vorm van FAQ, op de wetten van 26.03.2018 en van 28.04.2019."}]}
```

## lk-18ad57c9-a428-46a0-b930-8283186da39b

- inputSha256: `0a58cace4a074963365463e1c7dd1b4d6c7d839be02786f5584558d21016759b`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-70a7ce9f545d6f1cfdfd9b95 (context), annual-holidays-royal-decree-1967/p-2c9931ca088087dbd3792716 (cited), annual-holidays-royal-decree-1967/p-3c29d8b7ca7f840b0151338a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-18ad57c9-a428-46a0-b930-8283186da39b","kind":"deadline","title":"Royal decree 30 March 1967 art. 23, para. 1: manual worker's holiday pay is paid when the holiday is taken, not before 2 May; employer tells the holiday fund the holiday date at least six weeks before","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"De eventuele uitgiftekosten zijn ten laste van de werknemer."}],"actor":{"text":"The holiday fund (payment) and the employer of a manual worker (notice).","evidenceIds":["e1","e2"]},"action":{"text":"Holiday pay is paid to the manual worker when the holiday (or the main holiday, if split) is taken, by bank transfer unless the worker has asked for another means of payment (see the exceptions); the employer notifies the holiday fund of the holiday or main holiday date.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"At the worker's request, made by ordinary letter, holiday pay can also be paid by circular cheque or any other international means of payment; any issuing costs are borne by the worker (art. 23, § 3).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Payment at the earliest on 2 May of the holiday year.","evidenceIds":["e1"]},{"text":"Employer's notice at least six weeks before the worker goes on holiday.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Whether the six-week employer notice is still applied in practice by the construction holiday fund (which may pay on a fixed date) was not verified; special holiday funds may have their own rules ('Onverminderd de bijzondere regelen' in para. 3). Para. 2 (diamond industry) and para. 4 (payment order wording) are irrelevant to construction. For Flie, approved collective or main holiday dates could inform this notice, but Flie should not send anything to a fund (product inference)."]}
```

## lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce

- inputSha256: `7af4665c21d5d7303675aa0965ec3ead0733fe1162d942356650d02c006e77fc`
- dependencyDigests: `{}`
- passages: act-2025-12-18-various-tax/p-061a7dba723a7892c0049455 (cited), act-2025-12-18-various-tax/p-61e3ead0b2b9e15a5ae5469e (cited), act-2025-12-18-various-tax/p-a75b24105c572df84faf1043 (cited), act-2025-12-18-various-tax/p-c0b89f0149efe48f6ae5f0bd (context), act-2025-12-18-various-tax/p-a5e3e915cc623baad2d5f707 (cited), act-2025-12-18-various-tax/p-accc52ffb5293a03bfac7c3a (context), light-work-royal-decree-2026-04-19/p-2d6ec40896ad684d9c2fb554 (context), light-work-royal-decree-2026-04-19/p-adf9046920cdebdadacfcb51 (cited), light-work-royal-decree-2026-04-19/p-2706d92c379540d2ee9fe751 (context), light-work-royal-decree-2026-04-19/p-e68b83f1692f13b3a3828098 (context), light-work-royal-decree-2026-04-19/p-8a097108aae40bdc02e324af (cited), light-work-royal-decree-2026-04-19/p-4670029369e6c06c148fac5d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce","kind":"threshold","title":"Labour Act art. 7.15 (inserted by the Act of 18 December 2025): light work by 15-year-olds still in full-time compulsory education — 2 h per school day and 12 h per week in school periods, 8 h/40 h in school-free weeks, no overtime, no work 20:00-06:00, no Sundays or public holidays","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt."},{"id":"e2","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt."},{"id":"e3","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden."},{"id":"e4","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;"},{"id":"e5","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"het is verboden om de betrokken minderjarige overwerk te doen verrichten;"},{"id":"e6","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;"},{"id":"e7","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;"},{"id":"e8","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"moet uit ten minste veertien opeenvolgende uren rust bestaan;"},{"id":"e9","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;"},{"id":"e10","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e11","sourceId":"act-2025-12-18-various-tax","passageId":"p-061a7dba723a7892c0049455","quote":"Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht"},{"id":"e12","sourceId":"act-2025-12-18-various-tax","passageId":"p-a75b24105c572df84faf1043","quote":"worden de woorden \"en die niet meer onderworpen zijn aan de voltijdse leerplicht\" opgeheven."},{"id":"e13","sourceId":"act-2025-12-18-various-tax","passageId":"p-a5e3e915cc623baad2d5f707","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber"},{"id":"e14","sourceId":"act-2025-12-18-various-tax","passageId":"p-a5e3e915cc623baad2d5f707","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken minderjarigen."},{"id":"e15","sourceId":"light-work-royal-decree-2026-04-19","passageId":"p-adf9046920cdebdadacfcb51","quote":"Onder lichte arbeid in de zin van artikel 7.15 van de arbeidswet van 16 maart 1971 moet worden verstaan: niet-industriële arbeid van lichte aard. Hiermee worden de volgende werkzaamheden bedoeld die geen specifieke scholing vergen en die niet worden verricht met of aan mechanische arbeidsmiddelen:"},{"id":"e16","sourceId":"light-work-royal-decree-2026-04-19","passageId":"p-8a097108aae40bdc02e324af","quote":"Inwerkingtreding : 14 mei 2026"}],"actor":{"text":"An employer that has light work performed by a minor aged 15 who is still subject to full-time compulsory education (typically under a student contract).","evidenceIds":["e1","e11","e12"]},"action":{"text":"Respects the working and employment conditions of art. 7.15: limited working time, no overtime, no night work between 20:00 and 06:00, breaks, 14 consecutive hours of rest, no Sunday or public-holiday work and an extra rest day adjoining Sunday.","evidenceIds":["e2","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Only work that the King designates as light work may be performed under this derogation. The royal decree of 19 April 2026, in force since 14 May 2026, designates it: non-industrial work of a light nature, limited to the activities listed in its art. 1, § 1, which need no specific training and are not done with or on mechanical work equipment.","evidenceIds":["e1","e15","e16"]},{"text":"Working days and hours with several employers are added together.","evidenceIds":["e4"]}],"timing":[{"text":"During school periods: outside school hours only; during a period of at least one week without school activity the higher daily and weekly limits apply.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"2 hours per school day and 12 hours per week during school periods, never more than 8 hours per day; 8 hours per day and 40 hours per week in school-free weeks.","evidenceIds":["e2","e3"]},{"text":"Break of 30 minutes beyond 4.5 hours of work, 1 hour beyond 6 hours (30 minutes in one go); at least 14 consecutive hours of rest between two working periods.","evidenceIds":["e7","e8"]},{"text":"Breach is a level-2 sanction under Social Penal Code art. 136/3, the fine multiplied by the number of minors concerned.","evidenceIds":["e13","e14"]}],"limitations":["Research package rq-e9d68975f493273cda3f85a6dd049193 (assigned passage: art. 122 of the Act of 18 December 2025, inserting art. 7.15 in the Labour Act of 16 March 1971). Arts. 121, 123 and 124 are context passages; art. 123 opens the student contract (art. 130bis of the Employment Contracts Act) to these minors.","Act of 18 December 2025 on various provisions (published 30 December 2025, Justel header: in force 9 January 2026, erratum of 15 January 2026). Art. 7.15 also stands, with the same wording, in the archived consolidated Labour Act (labour-act-1971, p-a456173ae86363327de67984). The current wording of the other amended acts was not checked.","No specific commencement date for title 4, chapter 1 (arts. 120-124) was found in the archived text of the Act of 18 December 2025. For art. 7.15 the archived consolidated Labour Act gives 9 January 2026 as its start (labour-act-1971, p-a456173ae86363327de67984), the same date as the general Justel header date of the act; for arts. 123 and 124 only that header date is available. The royal decree of 19 April 2026 designating light work (light-work-royal-decree-2026-04-19) was published on 4 May 2026 and is in force since 14 May 2026 according to its Justel header; its list of activities is set out in lk-719ccdda.","Construction work is not on the list of light work in art. 1, § 1, of the royal decree of 19 April 2026 (light-work-royal-decree-2026-04-19, p-adf9046920cdebdadacfcb51), which is limited to non-industrial activities. Whether a listed activity, such as logistic activities or light cleaning, may be done in a construction company depends on the facts; it must in any case not harm the minor's safety, health or development (art. 1, § 2). The prohibitions on dangerous work for young workers (codex welfare at work, book X title 3) were not read.","For Flie: if a company ever records time for such a minor, these limits would be warnings for the office, not a block on the worker; Flie implements no such rule.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-395ebcfb-170c-4284-b31e-ea557031a86b

- inputSha256: `98aa1e2d7fb432a3d4d99db9b7450a76d6a7574f0c472f753e41ea3e36a41497`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-650cfa7ff621856bf6509bde (context), circular-2020-c-38-withholding-exemption-construction-teams/p-afb838c4f27f3aca14778f9c (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-ce097341ea082053a3bf2941 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-02e85e75801debc8b585ae98 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-395ebcfb-170c-4284-b31e-ea557031a86b","kind":"definition","title":"A team may consist of an employee with a company manager or self-employed person; exemption only on employee pay","actor":{"text":"Construction employer whose company manager or self-employed owner works in a team alongside an employee.","evidenceIds":["e1","e2"]},"action":{"text":"A team of at least two persons may consist of a company manager (bedrijfsleider) or a self-employed person working in a team with their employee.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The exemption is calculated only on the employee's remuneration, not on the manager's or self-employed person's income.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Administrative FAQ interpretation of 'at least two persons'.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm para. 13 (guidance, not law; p-089f2921d45be64da64d31bd) repeats the 'at least two persons' team condition but does not address company managers or self-employed team members.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) speaks of teams of at least two 'personen' (not 'werknemers') and limits the exemption to the taxable remuneration of the workers (werknemers) concerned, consistent with the FAQ; it does not mention company managers or self-employed persons expressly.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: 'small' removed from the actor; circular 2020/C/38, FAQ 3 and 4, set no size limit on the employer."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-afb838c4f27f3aca14778f9c","quote":"Bijgevolg kan een ploeg bestaan uit een bedrijfsleider die in teamverband werkt met zijn werknemer."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-ce097341ea082053a3bf2941","quote":"Bijgevolg kan een ploeg bestaan uit een zelfstandige die in teamverband werkt met zijn werknemer."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-afb838c4f27f3aca14778f9c","quote":"De vrijstelling wordt evenwel enkel berekend op de bezoldigingen van de werknemer (zie FAQ 9 en 18)."}]}
```

## lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b

- inputSha256: `fd5449220fb1a5299d2b276eaa9a07c5667a90d7c8cc5e29ad1290adddbb8f8e`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (context), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b","kind":"financial","title":"Royal decree 30 March 1967 art. 46, para. 1: departing white-collar worker receives departure holiday pay of 15.34% of gross earnings of the current (and, if untaken, previous) service year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987"},{"id":"e5","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967"},{"id":"e6","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct."},{"id":"e7","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct."},{"id":"e8","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking."}],"actor":{"text":"The employer of a white-collar worker or apprentice white-collar worker.","evidenceIds":["e1"]},"action":{"text":"On departure, pays 15.34% of the gross salary earned with that employer in the current holiday service year, possibly increased by a fictitious salary for assimilated days; and, if the previous year's holiday was not yet taken, also 15.34% of the gross salary earned with that employer in that service year, likewise possibly increased by a fictitious salary for assimilated days.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Applies when the contract ends, and also when the worker is called to arms or starts a career break or full time-credit; also applies to agency white-collar workers.","evidenceIds":["e1","e3","e4"]},{"text":"For social security, the single departure holiday pay is wages within art. 23 of the Act of 29 June 1981 when it is paid (art. 23bis, § 2), with exceptions listed there (agency workers and certain public-sector contract staff); the full treatment is in lk-b1ae1a11.","evidenceIds":["e8"]}],"timing":[{"text":"At the worker's departure.","evidenceIds":["e1"]}],"quantities":[{"text":"15.34% of gross earnings, possibly increased by a fictitious salary for assimilated days, per holiday service year concerned.","evidenceIds":["e1","e2","e9"]},{"text":"Art. 23bis, § 1, of the Act of 29 June 1981 defines departure holiday pay as the pay under art. 46 of the royal decree of 30 March 1967 and splits it into a single part and a double part of 7.67% each of the salary amounts referred to in art. 46 (together the 15.34%).","evidenceIds":["e5","e6","e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","Para. 1/1 (professional footballers) ignored. The 15.34% figure is from the archived royal decree updated to 18 October 2023; the Act of 29 June 1981 (Justel text updated to 1 June 2026) still splits it into 7.67% single and 7.67% double departure pay. A change to art. 46 after October 2023 was not checked in a newer copy of the royal decree.","Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, text updated to 1 June 2026) was read for the contribution treatment: it confirms the 7.67% + 7.67% split of the 15.34% and that single departure pay is wages for contributions when paid. Detailed rules stay in lk-b1ae1a11 (P1-021 to P1-025, not edited here)."]}
```

## lk-4490edba-5311-43c4-850e-102a492b2f1f

- inputSha256: `f2576dc90942261e9b45a18141cdd0f8fe52198c2a037c7aee4ea8a4b659b1f1`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-2a9119a5c0a42fc353d6778f (context), annual-holidays-royal-decree-1967/p-84b213d8ea46f93aac0dadcf (cited), annual-holidays-royal-decree-1967/p-86ae03a30f4919ad89c83615 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-5def618912b75c0227d1a451 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-72b916c29144fce8866a0fd1 (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-17b6e326d25be2b03f625f9d (context), social-documents-royal-decree-1980-justel-2026-12-09/p-5b0c28523eb570fd9637a451 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-df747e3f5b484d582ef896da (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-a12d2c38de2088a7bc91a091 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-3a0542255d9c3f88498beefe (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-ea8259e6e30475c7a8f416f4 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-9020382b12299dc8f6b69df4 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-16f6336fd88748af33b6cab1 (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-d8f272d4fbaa418ee716ab8f (context), social-documents-royal-decree-1980-justel-2026-12-09/p-11a0feade35936e78276a286 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-0ed3daca79922aabd35902f5 (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-ccd1199fe2f280bf692e7f69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4490edba-5311-43c4-850e-102a492b2f1f","kind":"obligation","title":"Royal decree 30 March 1967 art. 71: social inspectors supervise the annual holidays rules; heads of undertakings must produce holiday documents on request and on site","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-84b213d8ea46f93aac0dadcf","quote":"worden de sociale inspecteurs [1 van de Administratie Toezicht op de Sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]1 belast met het toezicht over de toepassing van de geordende wetten betreffende de jaarlijkse vakantie"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-84b213d8ea46f93aac0dadcf","quote":"De ondernemingshoofden zijn verplicht op hun verzoek en ter plaatse, alle documenten inzake jaarlijkse vakantie voor te leggen waarvan het bijhouden wordt opgelegd door de wetgeving en reglementering inzake de vereenvoudiging van documenten waarvan het bijhouden wordt opgelegd door de sociale wetgeving."},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-72b916c29144fce8866a0fd1","quote":"De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-72b916c29144fce8866a0fd1","quote":"2. de individuele rekening"},{"id":"e5","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-df747e3f5b484d582ef896da","quote":"het nummer van inschrijving bij de Rijksdienst voor jaarlijkse vakantie of bij een bijzonder vakantiefonds en de benaming ervan;"},{"id":"e6","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-3a0542255d9c3f88498beefe","quote":"het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;"},{"id":"e7","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-3a0542255d9c3f88498beefe","quote":"zoals kort verzuim, feestdagen, gewaarborgd week- en maandloon, jaarlijkse vakantie,"},{"id":"e8","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-16f6336fd88748af33b6cab1","quote":"De werkgever bewaart gedurende vijf jaar"},{"id":"e9","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-16f6336fd88748af33b6cab1","quote":"de individuele rekeningen en de bijlagen ervan"},{"id":"e10","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-0ed3daca79922aabd35902f5","quote":"1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;"},{"id":"e11","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-0ed3daca79922aabd35902f5","quote":"3° artikel 16, § 1, 2°, 3°, 4° en 5°, d, op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-0ed3daca79922aabd35902f5","quote":"bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen en dat afschrift of dat document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit."}],"actor":{"text":"Heads of undertakings (employers); social inspectors of the FPS Employment supervision service.","evidenceIds":["e1","e2"]},"action":{"text":"Must produce, at the inspectors' request and on site, all annual-holiday documents whose keeping is required by social-documents legislation.","evidenceIds":["e2"]},"conditions":[{"text":"Under the current social-documents rules the documents to keep are the personnel registers and the individual account (art. 4, § 1, of royal decree no. 5 of 23 October 1978). The individual account of the royal decree of 8 August 1980 holds the holiday-related entries: the employer's registration number with the National Annual Holiday Office or a special holiday fund (art. 14, 3°), per pay period the days not worked that count as or are assimilated to working days with the reason (art. 16, § 1, 3°), and wage components owed for annual holidays (art. 16, § 1, 5°, f). No separate 'holiday document' is named in the archived texts.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"The employer may leave the art. 16, § 1, data out of the individual account if they are stated on the pay slip (art. 19, § 1, 1°), and the days not worked with their reason also if it keeps a table per worker showing for each day the hours worked or the reason for absence (art. 19, § 1, 3°). It must then keep a copy of the pay slip, or the table, together with the individual accounts under the same rules and hold it available to the inspectors (art. 19, § 2), so the holiday entries may be in those documents instead of in the account itself.","evidenceIds":["e10","e11","e12"]},{"text":"The employer keeps the individual accounts and their annexes for five years (art. 25 of the royal decree of 8 August 1980).","evidenceIds":["e8","e9"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Which holiday documents must be kept is read from royal decree no. 5 (art. 4) and the royal decree of 8 August 1980 (arts. 14, 16, 19 and 25), Justel texts as retrieved on 9 December 2026; the earlier copies are identical. Reading art. 71's 'documents inzake jaarlijkse vakantie' as the holiday entries of the individual account, or of the documents that replace them under art. 19, is an interpretation; holiday-fund documents for construction blue-collar workers and penal sanctions were not checked. Flie's export of approved holiday and absence records could help an employer answer such a request, but Flie is not itself the legally required document (product inference).","Follow-up 2026-12-10: the conditions now cite the current social-documents rules (Justel rechecks of 9 December 2026 of royal decree no. 5 and the royal decree of 8 August 1980), which settle the earlier 'not read here' point on which documents hold holiday data and for how long they are kept."]}
```

## lk-4d60d02c-ea56-4d10-9be1-272747582804

- inputSha256: `7e30ecb452b870e11ee4c29af1401a1579b9f6b78a8c27b4825e7bc1425517ea`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-ce097341ea082053a3bf2941 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-02e85e75801debc8b585ae98 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-b67d898f4f815b63f2a0f7e1 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-1e99ee0d9dc452a2e83c011f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d60d02c-ea56-4d10-9be1-272747582804","kind":"definition","title":"Works in immovable property for the construction team-work withholding exemption","actor":{"text":"Employer assessing whether a team's activity qualifies.","evidenceIds":["e3"]},"action":{"text":"Works in immovable property are the works in article 20, para. 2, of VAT Royal Decree no. 1: building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing immovable property by nature (and incorporating movable goods so they become immovable), certain supply-and-fix operations (heating, sanitary, electrical, alarm, kitchen and bathroom fittings, external shutters, wall and floor coverings) and related works, plus making staff available for such works.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Per circular 2020/C/38, the notion is the same as in article 400, first paragraph, 1°, a, WIB 92 (withholding on invoices / registered contractors context), with administrative commentary 400/5 to 19 and 400/22 to 26.","evidenceIds":["e4"]}],"exceptions":[{"text":"Per circular 2020/C/38, FAQ 6 (guidance, not law): intellectual study and control work (architect, surveyor, engineer, estimator, safety coordinator, site or project leader) preparing or coordinating works is not works in immovable property.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Cross-check 2026-12-08: vat-royal-decree-1-art-20 (FisconetPlus, current text from 1 January 2024), § 2 (p-832fa2b5680f41fcc33433a2), refers to all work in immovable property within art. 19, § 2, of the VAT Code and lists the assimilated supply-and-fix operations (heating or air conditioning, sanitary, electrical, bell, fire and burglar alarm and intercom, kitchen and bathroom fittings, external shutters, wall and floor coverings, their attaching, repair, maintenance and cleaning) and the provision of staff for such work, consistent with the circulars. Art. 19, § 2, VAT Code and art. 400 WIB 92 are not archived. Current force not certified.","Exclusion of site and project leaders affects whether supervisors count as team members performing works; verify with the authentic sources.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: fisconet-commentary-art-275-5-cit92 (p-69b9488db2595cacb49b38c4) lists Constitutional Court judgment 74/2026 of 18.06.2026, now archived as constitutional-court-2026-074: on a preliminary question from the Antwerp Court of Appeal about art. 275/5, § 2, 1°, as applicable for assessment year 2018 (classic shift work), it holds that requiring successive teams to follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (dictum, p-db0e40337a33c3a3feff89d4). Searches of the judgment for 'onroerende staat' and 'bouw' found nothing on § 5 construction team work, which in the consolidated text speaks of 'one or more teams' and has no succession requirement. The Antwerp Court of Appeal judgments of 06.05.2025 (2023/AR/1570, 1572 and 1573) on the exemption for works in immovable property remain not archived; their effect on the administrative reading is not established.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; same in the income 2027 version) refers to works within art. 20, § 2, of VAT royal decree no. 1 and adds that, where art. 30bis of the Act of 27 June 1969 applies, the works must have been declared to RSZ under that article. Whether a given site was declared is a fact for the employer; Flie's site records do not establish it. Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page (FOD Financiën FAQ on the overtime withholding exemption for employers carrying out works in immovable property, undated) defines works in immovable property for that overtime measure in the same terms as the circulars and VAT royal decree no. 1, art. 20, § 2 (building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing, plus the assimilated supply-and-fix operations), adds that in a broad sense landscaping, forestry, laying and cleaning sewers, road building and chimney sweeping count, and refers to the VAT rules for a fuller list (p-381566e7501ccbc7225ed527). It concerns the overtime exemption (130 plus 50 hours), not art. 275/5, § 5, and does not mention team work. Current force not certified.","Cross-check 2026-12-09: the declaration condition in the consolidated § 5 noted above was added by labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10, 7° (p-8ee59ea2849ecd2a10535bf0), applicable to remuneration paid or granted from 1 April 2022 (art. 11, p-2f063f58156e46bcdaf8b45b); the act does not change the reference to art. 20, § 2, of VAT royal decree no. 1. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: the exclusion of intellectual study and control work is labelled as circular guidance (FAQ 6); it is not in art. 20, § 2, of VAT royal decree no. 1 as quoted."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-d113a8a680a544027efd127c","quote":"het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed"},{"id":"e2","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-d113a8a680a544027efd127c","quote":"Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van werken in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"Dit zijn de werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"Het begrip 'werken in onroerende staat' zoals opgenomen in artikel 2755, § 5, WIB 92, is hetzelfde als het begrip opgenomen in artikel 400, eerste lid, 1°, a, WIB 92."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b67d898f4f815b63f2a0f7e1","quote":"De studie- en controlewerkzaamheden uitgeoefend door, bijvoorbeeld, een architect, een landmeter, een ingenieur, een calculator, een veiligheidscoördinator, een werf- of projectleider … met het oog op de voorbereiding of de coördinatie van werken in onroerende staat zijn geen 'werken in onroerende staat'."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-02e85e75801debc8b585ae98","quote":"a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:"}]}
```

## lk-51c5407f-502c-4548-b249-c351142e7a03

- inputSha256: `1bfaaeb578c94e8400d940803ae4a227097829d926725a108833f9c9b433ce24`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (context), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (cited), annual-holidays-royal-decree-1967/p-58dd5f4cd45ca801a01a3195 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51c5407f-502c-4548-b249-c351142e7a03","kind":"prohibition","title":"Royal decree 30 March 1967 art. 64, 6°: holiday may not be taken in half days, except listed cases including three days of the fourth week split into half days at the worker's request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"mag de vakantie niet bij halve dagen genomen worden behoudens wat betreft :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de halve dagen vakantie die met een halve dag gewone inactiviteit aangevuld worden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de halve dagen aanvullende vakantie die worden aangevuld ofwel met een halve dag gewone inactiviteit, ofwel met een halve dag gewone vakantie;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de verdeling in halve dagen van drie dagen van de vierde vakantieweek, op aanvraag van de werknemer. De werkgever mag zich echter tegen deze verdeling verzetten, indien dit van aard is om het werk in de onderneming te storen)."}],"actor":{"text":"Employers and workers granting or taking holiday.","evidenceIds":["e1"]},"action":{"text":"Holiday may not be taken in half days.","evidenceIds":["e1"]},"exceptions":[{"text":"Half days completed by a half day of usual inactivity (or of supplementary holiday); half days of supplementary holiday completed by usual inactivity or ordinary holiday.","evidenceIds":["e2","e3"]},{"text":"At the worker's request, three days of the fourth holiday week may be split into half days, unless the employer objects because it would disturb work.","evidenceIds":["e4"]}],"quantities":[{"text":"Up to three days of the fourth week (six half days).","evidenceIds":["e4"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Without prejudice to the one-week and summer-block guarantees of 3° and 4°. For Flie's holiday requests, half-day requests could carry an office warning, not a block (product inference; turning a legal rule into a block needs owner approval). Whether sector agreements (PC 124) allow other splits was not checked."]}
```

## lk-58d28642-49c5-4378-ae0b-07f8f46f1b93

- inputSha256: `20f238f2671220a1f2d20e7687c2b97603b44ab54bff941a0b1b8432b6f58786`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-b2cb9dcfe51c353c66a04502 (context), accidents-at-work-act-1971/p-66c8c3d956ab1004f6d3f45e (cited), accidents-at-work-act-1971/p-5354d0bad1a8ab94ab92a448 (context), accidents-at-work-act-1971/p-3f56eafe75a305ab2cc46c87 (context), accidents-at-work-act-1971/p-ab65cd93185f13e8c9fe7b8a (cited), accidents-at-work-act-1971/p-111f57f2e3a88c47f1481e90 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58d28642-49c5-4378-ae0b-07f8f46f1b93","kind":"obligation","title":"Accidents at Work Act art. 1/1: the Act also covers persons doing work in a training for paid work, and their employers (not trainings organised outside any legal framework); such an employer must register with the National Social Security Office and declare electronically","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"Deze wet vindt eveneens toepassing op de personen die arbeid verrichten in het kader van een opleiding tot betaalde arbeid, en op hun werkgevers."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"In afwijking van het eerste lid is de wet niet van toepassing op de opleidingen die buiten enig wettelijk kader worden ingericht."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"De werkgever moet zich bij de Rijksdienst voor Sociale Zekerheid laten inschrijven en aan deze laatste een aangifte door middel van een door deze Rijksdienst goedgekeurde elektronische techniek verrichten."},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"(1)<Ingevoegd bij W 2018-12-21/49, art. 2, 095; Inwerkingtreding : 01-01-2020>"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"die onder het toepassingsgebied van deze wet vallen."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"van personen die Hij bepaalt, de persoon aanduiden die als werkgever wordt beschouwd."},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"<W 2022-02-28/04, art. 5, 100; Inwerkingtreding : 19-03-2022>"},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-66c8c3d956ab1004f6d3f45e","quote":"De Koning bepaalt de categorieën van getroffenen waarvoor de bijzondere regeling van artikel 86/1 geldt."},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-ab65cd93185f13e8c9fe7b8a","quote":"2° er zijn geen vergoedingen voor tijdelijke arbeidsongeschiktheid verschuldigd;"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-ab65cd93185f13e8c9fe7b8a","quote":"3° de tussenkomst in de kosten van geneeskundige verzorging is beperkt tot het aandeel van de kosten die nodig zijn ingevolge het arbeidsongeval en die ten laste zijn van de getroffene"}],"actor":{"text":"Employer of a person doing work in a training for paid work (for example an apprentice or work-based learner on a construction site).","evidenceIds":["e1"]},"action":{"text":"Treats the trainee as covered by the accident-at-work scheme, registers with the National Social Security Office (RSZ/ONSS) and makes a declaration to it using an electronic technique the Office has approved.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The King may designate, for categories of persons, who is considered the employer; Fedris publishes on its website the list of contract categories covered.","evidenceIds":["e5","e6"]},{"text":"The King determines the categories of victims to whom the special regime of art. 86/1 applies. That regime gives reduced cover: among other things, no compensation is due for temporary incapacity for work, and medical costs are covered only for the share that remains payable by the victim after the statutory health insurance has paid.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"The Act does not apply to trainings organised outside any legal framework.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the law of 21 December 2018, in force 1 January 2020.","evidenceIds":["e4"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881.","The Fedris list of covered contract categories and the RSZ declaration (Dimona/DmfA) details were not read, nor was the royal decree that determines which categories of victims fall under the special regime of art. 86/1. Which training contracts a construction company uses is a fact for the company.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-19","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7914444d-08c2-42bc-9745-c5131d69cde4

- inputSha256: `bdbcf5d7bb6fd0a254bec52c058f522d9f0769289aab1f124a37e7d90241dc6f`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (context), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-89d32cf1a1c6ec516fdee619 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-2a93c42ba04f64b9e369ae16 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7d8792875c46fbe584f8ba55 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-650cfa7ff621856bf6509bde (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-afb838c4f27f3aca14778f9c (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), labour-charges-reduction-act-2022-03-28/p-943f579cb25197a054d3a7a0 (context), labour-charges-reduction-act-2022-03-28/p-8ee59ea2849ecd2a10535bf0 (cited), labour-charges-reduction-act-2022-03-28/p-672fc47719ba69b5ba8196ff (context), labour-charges-reduction-act-2022-03-28/p-2f063f58156e46bcdaf8b45b (cited), labour-charges-reduction-act-2022-03-28/p-5125036e2e6fad014319bce3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7914444d-08c2-42bc-9745-c5131d69cde4","kind":"definition","title":"Definition of an undertaking doing team work for works in immovable property (art. 275/5, para. 5 WIB 92)","actor":{"text":"Employer whose employees perform works in immovable property and who seeks the specific team-work withholding exemption.","evidenceIds":["e3"]},"action":{"text":"As circulars 2018/C/73 and 2020/C/38 describe it (with the statutory condition added from 1 April 2022 that art. 30bis works were declared to RSZ, listed in the conditions), qualifies as an undertaking where team work is performed only if work is done in one or more teams of at least two persons doing the same or complementary work in content and scope, on location (on site), and the work is works in immovable property within article 20, para. 2, of Royal Decree no. 1 (VAT).","evidenceIds":["e1","e3","e4","e7"]},"conditions":[{"text":"According to circular 2020/C/38, all team members must in principle have the same working schedule (uurrooster).","evidenceIds":["e5"]},{"text":"According to circular 2020/C/38, all members of a team must perform works in immovable property.","evidenceIds":["e6"]},{"text":"For remuneration paid or granted from 1 April 2022 (statute: § 5, first paragraph, second indent, as supplemented by the Act of 28 March 2022, art. 10, 7°, applied by art. 11): the works, where they fall within art. 30bis of the Act of 27 June 1969, were declared to the RSZ under that article.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Unlike the classic shift-work definition, teams need not be non-overlapping nor succeed each other without interruption.","evidenceIds":["e2","e8"]}],"timing":[{"text":"The RSZ declaration condition applies to remuneration paid or granted from 1 April 2022.","evidenceIds":["e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The same-schedule and all-members conditions are stated in circular footnotes, not in the quoted statutory text; their legal weight is administrative interpretation. Cross-check 2026-12-08: consolidated § 5, first paragraph (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) contains the teams of at least two persons doing the same or complementary work in content and extent, the works in immovable property and the hourly-wage condition, but not a same-schedule condition.","Team size excludes students and alternating-training learners (see separate proposition); the hourly-wage condition added in 2019 is in a separate proposition.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm para. 13 (guidance, not law; p-089f2921d45be64da64d31bd) restates the same conditions for an undertaking doing team work: work in one or more teams, teams of at least two persons not counting students and alternating-training learners, same or complementary work in content and extent, work on location, works in immovable property, citing 2020/C/38 FAQ 2.","Cross-check 2026-12-08: fisconet-commentary-art-275-5-cit92 (p-69b9488db2595cacb49b38c4) lists Constitutional Court judgment 74/2026 of 18.06.2026, now archived as constitutional-court-2026-074: on a preliminary question from the Antwerp Court of Appeal about art. 275/5, § 2, 1°, as applicable for assessment year 2018 (classic shift work), it holds that requiring successive teams to follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (dictum, p-db0e40337a33c3a3feff89d4). Searches of the judgment for 'onroerende staat' and 'bouw' found nothing on § 5 construction team work, which in the consolidated text speaks of 'one or more teams' and has no succession requirement. The Antwerp Court of Appeal judgments of 06.05.2025 (2023/AR/1570, 1572 and 1573) on the exemption for works in immovable property remain not archived; their effect on the administrative reading is not established.","Contradiction: (later amendment) the consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; administrative publication) adds a condition the claim omits: the works within art. 20, § 2, of VAT royal decree no. 1 must, where they fall within art. 30bis of the Act of 27 June 1969, have been declared to RSZ ('overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld'). The 2020 circular's reproduction of § 5 (circular-2020-c-38-withholding-exemption-construction-teams, p-4378bc5f9a5a0216fceb0c33) has no such words, so this is a later amendment; the amending act and its start date are now archived (Act of 28 March 2022, art. 10, 7°, applied by art. 11 to remuneration paid or granted from 1 April 2022; see the cross-check of 2026-12-09 below and the conditions). This ties the exemption to the declaration of works. Current force not certified.","Cross-check 2026-12-09: this settles the open point in the contradiction above on the amending act and its start date. labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10, 7° (p-8ee59ea2849ecd2a10535bf0) adds to § 5, first paragraph, second dash, the words requiring that the works within art. 20, § 2, of VAT royal decree no. 1, where they fall within art. 30bis of the Act of 27 June 1969, were declared to RSZ under that article; art. 11 (p-2f063f58156e46bcdaf8b45b) applies section 3 of chapter 2 of that act, which holds art. 10, to remuneration paid or granted from 1 April 2022. The 2018 and 2020 circulars predate this condition. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","LR5 improvement 2026-12-10: the statutory RSZ declaration condition for art. 30bis works (remuneration from 1 April 2022) moved from the limitations into the conditions with its start date and statutory evidence; the rest of the definition still follows the circulars' wording.","LR5 improvement 2026-12-10 (round 22): the stale statement in the contradiction line that the amending act and its start date are not archived is replaced by a reference to the archived Act of 28 March 2022, art. 10, 7° and art. 11, which the conditions and timing already cite."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-e3caac336d74bbadc9ab94ee","quote":"de ploegen minstens twee personen omvatten;"},{"id":"e2","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-e3caac336d74bbadc9ab94ee","quote":"Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen ter zake niet van toepassing."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-89d32cf1a1c6ec516fdee619","quote":"de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde"},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-650cfa7ff621856bf6509bde","quote":"(2) Opdat er sprake zou zijn van een 'ploeg', moeten in principe alle leden van die ploeg hetzelfde uurrooster hebben."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-650cfa7ff621856bf6509bde","quote":"(5) Deze voorwaarde houdt in dat alle leden van een ploeg werken in onroerende staat moeten verrichten."},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-650cfa7ff621856bf6509bde","quote":"- de ploegen verrichten het werk op locatie (zie FAQ 12)"},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-650cfa7ff621856bf6509bde","quote":"Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen en elkaar zonder onderbreking moeten opvolgen ter zake niet van toepassing."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld"},{"id":"e10","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-8ee59ea2849ecd2a10535bf0","quote":"paragraaf 5, eerste lid, tweede streepje wordt aangevuld met de woorden"},{"id":"e11","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-2f063f58156e46bcdaf8b45b","quote":"Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022."}]}
```

## lk-7db51bae-ff03-4731-b900-6f2ce2975612

- inputSha256: `88407acd3f76024a9081970a902a613078b436c61223c37991ae5a7935cc458e`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-059090954e39b48ec5ed646a (context), chamber-55-3697-016/p-bd4844c9e4edad93d06c6c83 (cited), chamber-55-3697-016/p-e7f5ea724aa03a6d17323d7a (cited), chamber-55-3697-016/p-a0846ef8020a4e561844be32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7db51bae-ff03-4731-b900-6f2ce2975612","kind":"prohibition","title":"Bill text excludes flexi-job work with the same employer, with an affiliated company of the 4/5 employer, and after a recent full-time history","actor":{"text":"Employer considering engaging a worker as a flexi-job worker (law of 16 November 2015, article 4, paragraph 1, as amended by the bill).","evidenceIds":["e1"]},"action":{"text":"May not employ the person as a flexi-job worker in quarter T if any one of three alternative exclusions applies (each suffices on its own): (a) the person is employed before or in addition under another employment contract or statutory appointment with that same employer; or (b) the person is employed by a company affiliated (article 1.20 Companies and Associations Code) to the company where the person holds the at least 4/5 employment; or (c) the person worked 4/5 of a full-time job of a reference person of the sector in T-3 after working full-time in T-4, in which case no flexi-job may be exercised in T and T+1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Quarter-based reference periods T-4, T-3, T and T+1 as stated in the bill text.","evidenceIds":["e5","e7"]}],"quantities":[{"text":"At least 4/5 of a full-time reference person of the sector.","evidenceIds":["e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 183 (p-9154f1ffffa8fa4dca85ce1d) has the bill's wording, in force 1 January 2024 (art. 194, p-16aab71845c2bb6471a5eab9). Current force not certified.","Cross-check 2026-12-08: art. 4 of the 2015 Act is archived (flexi-job-act-2015-11-16, text updated to 2 July 2026, p-d088062295acde267cf1a236). § 1 requires employment of at least 4/5 of a full-time reference person of the sector with one or more other employers in 'het referentiekwartaal T-3' and states the exclusions for 'het kwartaal T', so T, T-3, T-4 and T+1 are quarters. In quarter T the worker must also not be covered by a termination indemnity paid by the flexi employer, not be in a notice period, and not have an employment contract with the user to whom an agency places him for the flexi-job. § 2 sets what counts toward the 4/5 in T-3 (paid periods and listed suspensions, but not flexi-job work, apprenticeships, the declared 50 student days, art. 5bis workers or occasional agricultural or horeca work); § 3 lifts the 4/5 condition for pensioners in reference quarter T. Construction (PC 124) is within the flexi-job scope from 1 July 2026 on the archived texts (see the companion sector-authorisation proposition), subject to the PC 124 agreement of 15 October 2026, which excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible (pc124-cao-2026-10-15-flexi-jobs arts. 3 and 4, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36). Whether that agreement has been made generally binding was not verified. Current force not certified.","Contradiction: (timing) the Justel notes under programme-act-2023-12-22 art. 194 (p-16aab71845c2bb6471a5eab9) record that Constitutional Court judgment 8/2025 of 30 January 2025 annulled art. 194 insofar as it makes art. 183, 2° (affiliated-company exclusion) apply to flexi-job contracts concluded before the Act's publication in the Belgian Official Gazette (29 December 2023), and judgment 66/2025 of 24 April 2025 did the same for art. 183, 3° (the T-3/T-4 rule). The judgments themselves are not archived.","Contradiction: (later amendment) flexi-job-act-2015-11-16 art. 4, § 1 (p-d088062295acde267cf1a236; amendments marked as from the Act of 28 June 2026 art. 6, in force 1 July 2026, p-f6d788e72396472b37b7e3fc; confirmed by flexi-job-amendment-act-2026-06-28 art. 6, p-15ae8ac41759c97e83b5db08, which also replaces 'T-2' by 'T' in art. 4, § 3) adds two exceptions the bill lacks: the same-employer exclusion does not apply to agency workers as long as the agency does not place them with the same user both as agency worker and as flexi-job worker, and the affiliated-company exclusion does not apply where the worker already has a regular full-time job with that affiliated company or with one or more other companies.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract (p-b8f789237b07cf1cb8cb899f) describes the conditions as amended from 1 July 2026 in the same terms as flexi-job-act-2015-11-16 art. 4: 4/5 employment with one or more other employers in reference quarter T-3 (not required for pensioners, p-7148357db7f06282180cde17); in quarter T no flexi-job with an employer already employing the worker under another contractual or statutory relationship, except agency workers not placed with the same user both as agency worker and as flexi-job worker; no flexi-job in an undertaking affiliated with a company where the worker has a contract of 4/5 or more of a sector reference person, unless the worker is already employed full-time with one or more other undertakings; no flexi-job through an agency with a user where the worker already has an ordinary contract; no notice period or period covered by a termination or dismissal-compensation indemnity paid by the flexi employer; and no flexi-job in quarters T and T+1 after a reduction from full-time in T-4 to 4/5 in T-3. This confirms the later-amendment contradiction above. The page's worked example still speaks of 'toegelaten sectoren' and the third quarter of 2023 and is outdated on scope. rsz-dmfa-flexi-scope (p-370723642dec6a3e1d4aba54) does not list PC 124 among the opt-outs; for PC 124 site work see the PC 124 agreement noted above. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum and Council of State opinion, not law; chamber-doc-56-1526-001-flexi-job-bill p-87fddcd19e273ad6d024676e, p-7a7d65efdf7f72550d1bbf95): the bill's art. 6 has the wording of art. 6 of the Act of 28 June 2026 (agency-worker exception, full-time exception to the affiliated-company exclusion, 'T-2' replaced by 'T'), and amendments 1 and 4 (a new art. 6/1 on persons receiving incapacity benefits) were rejected. The memorandum explains 'reguliere voltijdse tewerkstelling' as employment with one or more other employers at least equal to a full-time job of a reference person of the sector, and says the exception also covers agency workers already placed full-time by the agency. The Council of State advised putting that meaning in the text; the Act did not, so the definition rests on preparatory works only and the term is unsettled in the statute itself. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 6 of the bill to be art. 6 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified.","LR5 improvement 2026-12-11 (Boolean logic): the T-3/T-4 rule ('Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1', as consolidated in flexi-job-act-2015-11-16 p-d088062295acde267cf1a236; bill wording in chamber-55-3697-016 p-e7f5ea724aa03a6d17323d7a, e5 to e7) was filed under conditions, which made the same-employer and affiliated-company exclusions apply only after that history. The bill adds it as a separate sub-paragraph of art. 4, § 1 (bill art. 183, 3°; flexi-job-act-2015-11-16 art. 4, § 1, last sub-paragraph, p-d088062295acde267cf1a236), so it is now the third alternative exclusion in the action (a OR b OR c) and the conditions array is empty. The baseline 4/5 employment in T-3 required for any flexi-job is a separate eligibility condition of art. 4, § 1, recorded in the cross-check line above, not a condition of these exclusions. The record was not split: the three exclusions share one source passage pair and one annulment/amendment history already noted per exclusion."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"“a) n’est pas employé auparavant ou en plus dans le"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"tutaire avec l’employeur pour lequel il exerce le flexi-job;”;"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"“e) n’est pas employé par une entreprise affiliée,"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"de travail pour un emploi d’au moins 4/5e d’un temps de"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-e7f5ea724aa03a6d17323d7a","quote":"“Personen die in T-3 4/5de van een voltijdse job van"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-e7f5ea724aa03a6d17323d7a","quote":"et ont travaillé à temps plein en T-4 ne peuvent pas"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-e7f5ea724aa03a6d17323d7a","quote":"werkten, kunnen geen flexi-job uitoefenen in T en T+1.”."}]}
```

## lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457

- inputSha256: `d9de57d0f2efb959dc4b82796a31a5c7ae7ebcba0f73d5ef3f4de7e095ad5c14`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-84e7a997708db3c0f5b5373e (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (cited), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (context), pc124-wage-scales-cao-binding-2026-09-15/p-9d4962d4f1f47897d048447e (context), pc124-wage-scales-cao-binding-2026-09-15/p-39be859d5fa10df36c3d8d33 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-129446ddbf8be24ffa04c06a (context), pc124-wage-scales-cao-binding-2026-09-15/p-f2ccec3880456e06204156cf (cited), pc124-wage-scales-cao-binding-2026-09-15/p-075400cfd85e849c087911a7 (context), pc124-wage-scales-cao-binding-2026-09-15/p-119270b42376ae94f319fa92 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-2cff09d857b9eee8915077a1 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199089 amending the 2014 sectoral wage-scales agreement from 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen\n- wijziging van overeenkomst nummer 123027 van 12/06/2014\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur\n- registratienummer : 199089/CO/1240000."},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-39be859d5fa10df36c3d8d33","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-f2ccec3880456e06204156cf","quote":"Publicatie van 7 oktober 2026"},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-119270b42376ae94f319fa92","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199089 of 19 March 2026 amending agreement 123027 of 12 June 2014 on sectoral wage scales.","evidenceIds":["e1"]},"timing":[{"text":"Indefinite validity from 1 April 2026.","evidenceIds":["e1"]},{"text":"Generally binding from 1 April 2026: the royal decree of 15 September 2026 (Official Gazette of 7 October 2026) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 April 2026), at most one year before its publication.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the content is in the text annexed to the royal decree of 15 September 2026 (pc124-wage-scales-cao-binding-2026-09-15, numac 2026202196). The agreement adds art. 8/1 to the wage-scales agreement of 12 June 2014 (health surveillance takes place during working time, is paid as working time, and travel costs are borne by the employer; p-02d65746d8bb6bf349f2f645) and replaces its art. 10 (minimum hourly wage of EUR 16.000 for workers under a student contract, indexed each year on 1 July; p-075400cfd85e849c087911a7). It has the same duration and notice rules as the agreement of 12 June 2014 (annex art. 5, p-119270b42376ae94f319fa92). Later amendments and the current applicability are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for this agreement that matters only apart from the general binding force.","The deposit notice itself does not mention the royal decree, which came later, and gives no wage amounts.","No executable rule; empty collections do not imply absence."]}
```

## lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13

- inputSha256: `596a0f58798cb0dfb84e03a1a6dd329ce6a277276eb61789f9994d0a1662b7f8`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (context), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13","kind":"financial","title":"Royal decree 30 March 1967 art. 46, para. 3: when a white-collar worker reduces weekly hours with the same employer, holiday pay is regularised with the December pay of the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen."}],"actor":{"text":"The employer of a white-collar worker who reduces average weekly hours while staying with the same employer.","evidenceIds":["e1"]},"action":{"text":"With the December pay of the holiday year, pays simple holiday pay for untaken days and double holiday pay, each computed as 7.67% of the gross salary earned with this employer in the holiday service year, possibly increased by a fictitious salary for assimilated days, minus the simple or double holiday pay already received, which was calculated on the working regime in which the worker was employed when taking the holiday.","evidenceIds":["e1","e2","e3","e6","e7","e8"]},"exceptions":[{"text":"Fixed year-end bonuses are excluded; the rule does not apply to crisis working-time reductions or reductions under chapter II/1 of title III of the Act of 3 July 1978.","evidenceIds":["e4","e5"]}],"timing":[{"text":"With the payment for December of the holiday year.","evidenceIds":["e1"]}],"quantities":[{"text":"7.67% for simple and 7.67% for double holiday pay, each on the service-year gross salary possibly increased by a fictitious salary for assimilated days.","evidenceIds":["e2","e3","e6","e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds."]}
```

## lk-debdbbd9-636a-471e-990f-5332f03f8214

- inputSha256: `db7f344723f1d0578b8635c4265d6851386e5b63ce89bd6d42d24fafc2051532`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (cited), constructiv-statutes-cao-2016/p-ad198b86d5ec869709fced76 (cited), constructiv-statutes-cao-2016/p-af848962cc9e76066b951561 (context), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), constructiv-statutes-cao-2016/p-20b82b7effd9930b440e4b17 (context), constructiv-statutes-cao-2016/p-40dffca648e5aec42a633ed7 (cited), constructiv-statutes-cao-2016/p-0476b09bcd8887ddf5b60c39 (context), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (context), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), pc124-stamps-cao-binding-2014-04-28/p-4f60a724d88a8bbba4cfa4dc (context), pc124-stamps-cao-binding-2014-04-28/p-f711a89b271cdc6bee447887 (cited), pc124-stamps-cao-binding-2014-04-28/p-1a00101c8c722b916027fc0e (context), pc124-stamps-cao-binding-2014-04-28/p-962d5137c3ab114fce2480c5 (cited), pc124-stamps-cao-binding-2014-04-28/p-cea96cc76c8a7e296a9d3b4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-debdbbd9-636a-471e-990f-5332f03f8214","kind":"deadline","title":"Constructiv contributions of art. 29, 1° (collected under art. 33) are due within the month following the quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"Artikel 34. De bij artikel 33 beoogde bijdragen"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"moeten worden gestort binnen de maand die volgt"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ad198b86d5ec869709fced76","quote":"op het kwartaal waarvoor ze verschuldigd zijn."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-6a63f2ab013b8268ceac5ef5","quote":"bij artikel 12 beoogde instelling verricht voor"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e7","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e9","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e10","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e11","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e12","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"id":"e13","sourceId":"constructiv-statutes-cao-2016","passageId":"p-40dffca648e5aec42a633ed7","quote":"go de weerverletzegels en de getrouwheidszegels; go les timbres-intempéries et les timbres-fidélité;"},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels."},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-f711a89b271cdc6bee447887","quote":"De in de artikelen 2 en 3 bedoelde bijdragen moeten driemaandelijks en uiterlijk op de laatste dag van de maand die volgt op het kwartaal worden gestort bij het in artikel 6 bedoelde inningsorganisme."},{"id":"e18","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-962d5137c3ab114fce2480c5","quote":"De erkende sociale secretariaten van werkgevers beschikken over een termijn van 20 werkdagen vanaf het verstrijken van de in artikel 7, bedoelde termijn om aan het in artikel 6 bedoelde inningsorganisme de bijdragen te laten geworden die zij binnen de termijn van hun aangeslotenen hebben bekomen."},{"id":"e19","sourceId":"constructiv-statutes-cao-2016","passageId":"p-6a63f2ab013b8268ceac5ef5","quote":"vastgesteld bij een afzonderlijke, bij koninklijk convention collective de travail, rendue obligatoire\nbesluit algemeen verbindend verklaarde collectieve par arrêté royal.\narbeidsovereenkomst."}],"actor":{"text":"Employers owing the contributions referred to in art. 33 (collected by the body referred to in art. 12 for Constructiv).","evidenceIds":["e1","e4"]},"action":{"text":"Must pay the contributions within the month following the quarter for which they are due.","evidenceIds":["e2","e3"]},"timing":[{"text":"Within the month after the end of each quarter.","evidenceIds":["e2","e3"]},{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e6","e7","e8","e5"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e9","e10","e11","e12"]},{"text":"The generally binding agreement on the bad-weather and loyalty stamps (the benefits of art. 4, § 1, 9° of the statutes) sets the same limit for the stamp contributions: quarterly and at the latest on the last day of the month after the quarter (agreement of 12 September 2013, art. 7; royal decree of 28 April 2014, Gazette 19 August 2014; in effect from 1 September 2013).","evidenceIds":["e19","e13","e17","e14","e15","e16","e8"]},{"text":"Recognised social secretariats have 20 working days after that limit to pass on to the collecting body the contributions they received in time from their members (agreement of 12 September 2013, art. 9).","evidenceIds":["e18"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Art. 33 (passage p-6a63f2ab013b8268ceac5ef5) entrusts collection of the contributions of art. 29, 1° (financing the benefits of art. 4, § 1, 9°) to the art. 12 body, under a separate generally binding agreement, archived as pc124-stamps-cao-binding-2014-04-28 (agreement of 12 September 2013, 117345/CO/124); the amending agreement of 14 February 2019 (royal decree of 23 June 2019, archived as pc124-stamps-cao-binding-2019-06-23) changes only its art. 1, on foreign employers. The contributions of art. 29, 2° to 6° are collected by RSZ under its own rules (art. 30) and are not covered by art. 34.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 34, Art. 33."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e43c62b9-0e40-4c9a-86ab-810506fca10b

- inputSha256: `2a8f93cde40c9ca60c458a220c6769ad8364e3235034637be4ddc8fab14e3dc6`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-12fd33bf1777988e6fd3f9db (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (context), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7d8792875c46fbe584f8ba55 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-650cfa7ff621856bf6509bde (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d0fe7b2ba960b90ab893cc41 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), circular-2020-c-38-withholding-exemption-construction-teams/p-1e99ee0d9dc452a2e83c011f (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7c4da57482dac34c321a12f2 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (context), labour-charges-reduction-act-2022-03-28/p-943f579cb25197a054d3a7a0 (context), labour-charges-reduction-act-2022-03-28/p-8ee59ea2849ecd2a10535bf0 (cited), labour-charges-reduction-act-2022-03-28/p-672fc47719ba69b5ba8196ff (context), labour-charges-reduction-act-2022-03-28/p-2f063f58156e46bcdaf8b45b (cited), labour-charges-reduction-act-2022-03-28/p-5125036e2e6fad014319bce3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e43c62b9-0e40-4c9a-86ab-810506fca10b","kind":"exception","title":"Employer conditions for the partial exemption from paying over withholding tax for construction team work","actor":{"text":"Employer (withholding tax debtor) whose employees perform works in immovable property in teams on site.","evidenceIds":["e3"]},"action":{"text":"May be exempted from paying over to the Treasury part of the payroll withholding tax (bedrijfsvoorheffing) withheld, instead of paying over the full amount.","evidenceIds":["e5"]},"conditions":[{"text":"Is an undertaking where team work is performed under the construction-specific definition.","evidenceIds":["e3"]},{"text":"Pays or grants the team employees concerned a gross hourly wage, before deduction of the personal social security contribution, of at least the indexed § 5 amount; paying it is deemed payment of the shift premium (§ 5, first paragraph, third indent, and second paragraph). This is a required condition, not an alternative: per circular 2020/C/38, FAQ 8 (guidance), a shift premium on a lower hourly wage does not suffice.","evidenceIds":["e6","e7","e8"]},{"text":"Is, under article 270, first paragraph, 1°, WIB 92, the debtor of the withholding tax on the qualifying taxable remuneration (the 2018 circular says 'on that premium').","evidenceIds":["e9","e1"]},{"text":"Withholds the full withholding tax on the remuneration and premiums concerned.","evidenceIds":["e2","e4","e5"]},{"text":"For remuneration paid or granted from 1 April 2022 (statute): the works, where they fall within art. 30bis of the Act of 27 June 1969, were declared to the RSZ under that article.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"The RSZ declaration condition applies to remuneration paid or granted from 1 April 2022 (Act of 28 March 2022, art. 10, 7° and art. 11).","evidenceIds":["e11","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The 22.8 per cent in paragraph 1 is the classic shift/night work rate; for construction team work paragraph 5 substitutes the percentages in a separate proposition. Cross-check 2026-12-08: the report to the King in withholding-exemption-amendment-royal-decree-2024-12-20 (p-4025ec83925091df3ef7cc7e) still describes art. 95², § 3, c), 7° and 7°/2 KB/WIB 92 as capping the classic benefit at 22.8 or 25 pct. (December 2024). programme-act-2026 art. 34 (p-c413117258a104c27d2b409b) now defines the § 1 shift premium as one that raises hourly pay for shift work by at least 2 pct. and is laid down in a CAO, the work rules or the employment contract (remuneration from 1 June 2026); whether this affects the § 5 deemed premium is not stated. Cross-check 2026-12-08: in income-tax-code-art-275-5-income-2026 the 2 pct. definition applies 'voor de toepassing van deze paragraaf en paragraaf 3' (§ 1, p-54f596b7fda72274795960da), while § 5 deems the minimum hourly wage to be a shift premium 'als bedoeld in § 1, eerste lid' (p-8e67ee0e9ea68f8ac2f18d59); on this wording the 2 pct. test does not govern § 5. Current force not certified.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm para. 12 (guidance, not law; p-089f2921d45be64da64d31bd) restates the employer conditions (undertaking doing team work on location, a minimum gross hourly wage deemed to be the shift premium, debtor of the withholding tax under art. 270, first paragraph, 1°, full withholding), citing 2020/C/38 FAQ 1; it gives no wage amount.","Cross-check 2026-12-09: the employer conditions in the consolidated § 5 include one that the circulars do not state: labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10, 7° (p-8ee59ea2849ecd2a10535bf0) requires that the works, where they fall within art. 30bis of the Act of 27 June 1969, were declared to RSZ under that article, for remuneration paid or granted from 1 April 2022 (art. 11, p-2f063f58156e46bcdaf8b45b). The same act's replacement of § 1 (art. 10, 1°, p-943f579cb25197a054d3a7a0) keeps the 22.8 pct. classic rate. Whether a given site was declared is a fact for the employer; Flie's site records do not establish it. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the 2 pct. test and, for premiums from 1 April 2024, the requirement of a CAO, work rules or employment contract were already in § 1 as replaced by art. 10, 1° of the Act of 28 March 2022 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0); Programme Act 2026 art. 34 rewrites that paragraph and is not their origin. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: the hourly-wage condition is now stated as required (not an alternative to an actual shift premium), the debtor condition follows the consolidated § 5 wording, and the RSZ declaration of art. 30bis works (remuneration from 1 April 2022) is listed as a condition with its start date instead of only in the limitations. The one-third norm (lk-b6fbd989), the hourly-wage amount (lk-3efcbd27) and the on-location restriction are further conditions held in separate propositions."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-4529c306344d95b0fb5d1df8","quote":"3. de werkgever moet schuldenaar van de bedrijfsvoorheffing zijn op die premie overeenkomstig art. 270, 1°, WIB 92 ;"},{"id":"e2","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-4529c306344d95b0fb5d1df8","quote":"4. de werkgever moet de volledige bedrijfsvoorheffing op de betrokken bezoldigingen en ploegenpremies inhouden."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7d8792875c46fbe584f8ba55","quote":"a. de werkgever is een onderneming waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat op locatie verrichten"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7d8792875c46fbe584f8ba55","quote":"d. de werkgever houdt de bedrijfsvoorheffing volledig in op de bezoldigingen van de betrokken werknemers."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-6490e9c4b767e939e1318d64","quote":"worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden."},{"id":"e6","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag)."},{"id":"e7","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7c4da57482dac34c321a12f2","quote":"Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden"},{"id":"e10","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld"},{"id":"e11","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-8ee59ea2849ecd2a10535bf0","quote":"paragraaf 5, eerste lid, tweede streepje wordt aangevuld met de woorden"},{"id":"e12","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-2f063f58156e46bcdaf8b45b","quote":"Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022."}]}
```

## lk-f8e1751c-6f67-4cce-9523-082ce148c825

- inputSha256: `5503c49d8ae8ab2c5be27da00804156ebcfa513910f2b0fa2a4d2c0d5b6673e0`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-58148b924d12bd322ea905a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8e1751c-6f67-4cce-9523-082ce148c825","kind":"definition","title":"Employees covered by the construction team-work exemption; frontier workers excluded","actor":{"text":"Employer claiming the exemption.","evidenceIds":["e1"]},"action":{"text":"May claim the exemption for all employees who perform works in immovable property in a team on location, not limited to category 1 of article 330 of the Programme Law (I) of 24.12.2002; categories 2 and 3 and public-sector statutory and contractual staff also qualify.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Frontier workers do not qualify.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","Administrative FAQ interpretation.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) does not mention frontier workers (search for 'grensarbeider' found nothing); it requires the employer to owe and fully withhold the withholding tax on the remuneration, so the exclusion of frontier workers rests on the FAQ and on whether Belgian withholding tax is due.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### constructiv-statutes-cao-2016 p-2a884dec443fa955b5c98bfb (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Neerlegging-Dépôt: 06/07/2016 I'
Regist.-Enregistr.: 10/08/2016 ~
N°: 134501/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 30 juni 2016 CCT du 30 juin 2016
Wijziging en coördinatie van de Modification et coordination des
statuten van het Fonds voor statuts du Fonds de sécurité
bestaanszekerheid van de d'existence des ouvriers de la
werklieden uit het bouwbedrijf - construction - fbz-fse Constructiv
fbz-fse Constructiv in het kader dans le cadre de l'intégration des
van de integratie van de fonds sectoriels
sectorfondsen
er
```

### constructiv-statutes-cao-2016 p-ca3e5c94aee5faaab252d0cf (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 • La présente convention collective de
van toepassing op de werkgevers die ressorteren travail s'applique aux employeurs ressortissant à la
onder het Paritair Comité voor het bouwbedrijf en de Commission paritaire de la construction et aux
arbeiders die zij tewerkstellen. ouvriers qu'ils occupent.
Onder arbeiders verstaat men arbeiders en On entend par ouvriers, les ouvriers et les ouvrières.
arbeidsters.
```

### constructiv-statutes-cao-2016 p-82448328046340b73b44212b (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 2 § 1. Het Fonds voor Bestaanszekerheid Article 2 § 1. Le Fonds de sécurité d'existence des
van de werklieden uit het bouwbedrijf - fbz-fse ouvriers de la construction - fbz-fse Constructiv, en
Constructiv, afgekort "fbz-fse Constructiv", opgericht abrégé « fbz-fse Constructiv», institué par décision
bij beslissing van 29 september 1960 van het Paritair du 29 septembre 1960 par la Commission paritaire de
Comité voor het Bouwbedrijf, algemeen verbindend la construction, rendue obligatoire par arrêté royal du
verklaard bij koninklijk besluit van 25 oktober 1960, 25 octobre 1960, succède dans les droits et
volgt in rechten en plichten op en neemt het volledige obligations et reprend l'actif et le passif complets (en
actief en passief (met inbegrip van latente passiva) ce compris les passifs latents) du :
over van:
1° "Fonds voor Vakopleiding in de Bouwnijverheid - 10
«Fonds de formation professionnelle de la
fvb-ffc Constructiv", afgekort "fvb-ffc Constructiv" Construction - fvb-ffc Constructiv», en abrégé
opgericht bij beslissing van 1 juli 1965 van het « fvb-ffc Constructiv» institué par décision
Paritair Comité voor het bouwbedrijf, algemeen du 1er juillet 1965 de la Commission paritaire de la
verbindend verklaard bij koninklijk besluit van 3 construction, rendue obligatoire par arrêté royal du
september 1965; 3 septembre 1965; I
2° "Nationaal Actiecomité voor Veiligheid en hygiëne 2° «Comité national d'Action pour la Sécurité et
in het Bouwbedrijf - navb-cnac Constructiv", l'Hygiène dans la construction - navb-cnac
afgekort "navb-cnac Constructiv" opgericht bij de Constructiv», en abrégé « navb-cnac
collectieve arbeidsovereenkomst van 10 maart Constructiv», institué par la convention collective
```

### constructiv-statutes-cao-2016 p-ca31ac57a38cf7239689a153 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
begunstigde zijn van eventuele andere rechten 'en de fvb-ffc Constructiv et navb-cnac Constructiv qui se
activa van fvb-ffc Constructiv en navb-cnac manifesteraient après la clôture de la liquidation de
Constructiv die na de sluiting van de vereffening van fvb-ffc Constructiv et navb-cnac Constructiv.
fvb-ffc Constructiven navb-cnac Constructiv zouden
opduiken.
```

### constructiv-statutes-cao-2016 p-76b3c22be7aa27aa9a3d613d (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 3 § In
1. alle collectieve Article 3 § 1. Dans toutes les conventions collectives
arbeidsovereenkomsten afgesloten in het Paritair de travail conclues au sein de la commission paritaire
Comité voor het bouwbedrijf dienen verwijzingen de la construction qui renvoient vers le « Fonds de
naar het "Fonds voor Vakopleiding in de formation professionnelle de la Construction - fvb-
Bouwnijverheid fvb-ffc Constructiv" en het ffc Constructiv» et vers le « Comité national d'Action
"Nationaal Actiecomité voor Veiligheid en hygiëne in pour la Sécurité et l'Hygiène dans la construction -
het Bouwbedrijf - nave-cnac Constructiv", voortaan navb-cnac Constructiv» il faut désormais lire un
gelezen te worden als verwijzingen naar het "Fonds renvoi vers le « Fonds de Sécurité d'Existence des
voor bestaanszekerheid van de werklieden uit het ouvriers de la construction - fbz-fse Constructiv»
bouwbedrijf - fbz-fse Constructiv" waarvan de dont les statuts sont modifiés et coordonnés par cette
statuten gewijzigd en gecoördineerd worden door convention collective de travail.
deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-8c1fc1ba24df1527eab8839e (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
§ 2. Een lijst van de betreffende collectieve § 2. Une liste des conventions collectives concernées
arbeidsovereenkomsten is aangehecht als bijlage 1 est jointe en annexe 1 à la présente convention
aan deze collectieve arbeidsovereenkomst. collective de travail.
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016 p-aa00074e7e0cff7ed9e1fa51 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 1 § 1. In de bouwnijverheid wordt een fonds Article 1 § 1. II est institué dans l'industrie de la
voor bestaanszekerheid opgericht door beslissing construction un fonds de sécurité d'existence, par
van 29 september 1960 van het Paritair Comité voor décision du 29 septembre 1960 de la Commission
het Bouwbedrijf (koninklijk besluit van 25 oktober paritaire de la construction (arrêté royal
1960, Belgisch Staatsblad van 5 november 1960), du 25 octobre 1960, Moniteur belge
genaamd "Fonds voor bestaanszekerheid van de du 5 novembre 1960), dénommé « Fonds de
werklieden uit het bouwbedrijf', wiens naam op 1 sécurité d'existence des ouvriers de la
januari 2011 werd vervangen door "Fonds voor construction », dont le nom a été remplacé le 1er
bestaanszekerheid van de werklieden uit het janvier 2011 par "Fonds de Sécurité d'Existence
bouwbedrijf- fbz-fse Constructiv". des Ouvriers de la Construction - fbz-fse
Constructiv".
```

### constructiv-statutes-cao-2016 p-7467ca990aaca1a3720079df (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
§ 2. Vanaf 1 oktober 2016 draagt dit fonds voor § 2. A partir du t" octobre 2016, ce fonds porte la
bestaanszekerheid de naam "Constructiv". dénomination « Constructiv».
```

### constructiv-statutes-cao-2016 p-893b9d2789021a34fb3265f5 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd)

```text
Artikel 2. De zetel van Constructiv is gevestigd te Article 2. Le siège de Constructiv est établi à 1000
1000 Brussel, Koningsstraat 132 bus 1. Bruxelles, Rue Royale 132, boîte 1.
Titel II - Doel Titre II - Objet
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2017/200915] [2017/200915]
11 AOUT 2017. — Arrêté royal rendant obligatoire la convention 11 AUGUSTUS 2017. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 30 juin 2016, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, relative à la modification 30 juni 2016, gesloten in het Paritair Comité voor het bouwbedrijf,
et la coordination des statuts du ″Fonds de sécurité d’existence des betreffende de wijziging en de coördinatie van de statuten van het
ouvriers de la construction - fbz-fse Constructiv″ dans le cadre de ″Fonds voor bestaanszekerheid van de werklieden uit het bouw-
l’intégration des fonds sectoriels (1) bedrijf - fbz-fse Constructiv″ in het kader van de integratie van de
sectorfondsen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 DECEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 december 2026.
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
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (Overeenkomst geregistreerd op 8 mei 2026 onder het nummer 199672/CO/124)
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-513fbebe137d3401f59a5072 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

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
Inhoudstafel van 18 december 2026
Numac : 2026202652
2026202652
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-12-18&lg_txt=n&numac_search=2026202652 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 18 december 2026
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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (context by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (cited by lk-0168b515-024a-48a5-bad9-49993df9b7bd, lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0, lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### constructiv-statutes-cao-2016 p-ffd5b64ded0b67d5c52ca873 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Artikel 27 § 1. De werkgevers, die conform het Article 27 § 1. Les employeurs relevant de la
Koninklijk besluit van 4 maart 1975 houdende compétence de la Commission paritaire de la
oprichting, benaming en bevoegdheid van het construction, conformément à l'arrêté royal
Paritair Comité voor het bouwbedrijf, zoals het later du 4 mars 1975 portant institution, dénomination et
werd gewijzigd, onder het Paritair Comité voor het compétence de la Commission paritaire de la
bouwbedrijf ressorteren, zijn ertoe gehouden voor construction tel qu'il a été modifié ultérieurement,
de arbeiders die ze tewerkstellen, de bijdragen te sont tenus de payer pour les ouvriers qu'ils
betalen die zijn vastgesteld voor de categorie occupent les cotisations fixées pour la catégorie
waarin ze zijn gerangschikt, volgens de aard van dans laquelle ils sont classés, suivant la nature de
hun activiteit en het aantal tewerkgestelde leur activité et le nombre de travailleurs occupés.
werknemers.
```

### constructiv-statutes-cao-2016 p-4b23c9f0177075da41d696ab (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
§ 2. Overeenkomstig artikel 12 van de wet van 24 § 2. Conformément à l'article 12 de la loi
juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail
uitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition
werknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui
erkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition
beschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les
gehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les
stellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de
die bouwbedrijven, overeenkomstig de regel construction, conformément à la règle fixée au § t",
vastgesteld onder § 1.
```

### constructiv-statutes-cao-2016 p-5294988411f1501e59beb78a (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Artikel 28 § 1. Het is deze werkgevers niet Article 28 § 1. Ces employeurs ne peuvent, en vue
toegestaan de nietigheid van de d'écarter l'application de l'article 27, se prévaloir de
arbeidsovereenkomst in te roepen om de la nullité du contrat de travail, notamment lorsque
toepassing van artikel 27 te omzeilen, meer bepaald cette nullité provient de la violation, même
wanneer deze nietigheid is ontstaan omdat ze, zelfs involontaire dans leur chef, des lois et des arrêtés
onvrijwillig, de wetten en besluiten betreffende de relatifs à la police et à la réglementation du travail.
arbeidspolitie en -reglementering hebben
overtreden.
```

### temporary-work-act-1987 p-323d5df780bff8dff53baf94 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Art. 11. Het uitzendbureau kan geheel of gedeeltelijk worden vrijgesteld van de verplichtingen inzake het behoud van het normale loon, zoals bepaald in geval van schorsing van de uitvoering der arbeidsovereenkomst, voor zover een collectieve arbeidsovereenkomst, gesloten in het paritair comit� voor de uitzendarbeid en algemeen verbindend verklaard door de Koning die verplichting ten laste heeft gelegd van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### temporary-work-act-1987 p-684fa00386efa7d123d2bdda (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Art. 12.Wanneer een uitzendbureau een uitzendkracht ter beschikking stelt van een gebruiker die onderworpen is aan een fonds voor bestaanszekerheid, is het verplicht de aan dat fonds verschuldigde bijdragen te betalen, voor zover een collectieve arbeidsovereenkomst van het paritair comit� waaronder de gebruiker ressorteert, het toepassingsgebied van dat fonds heeft uitgebreid tot de uitzendkrachten, tewerkgesteld door een onderworpen gebruiker.
Deze verplichting strekt zich evenwel niet uit tot de betaling van bijdragen die betrekking hebben op voordelen welke reeds verleend worden door het fonds voor bestaanszekerheid waaronder het uitzendbureau ressorteert.
```

### temporary-work-act-1987 p-aca5d929bebbade52331efd4 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Art. 13. Voor de toepassing van de bepalingen van de wetten en overeenkomsten die steunen op de anci�nniteit van de werknemer in de onderneming, dient rekening te worden gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau die alleen zijn onderbroken :
1� ofwel door periode van schorsing van de uitvoering der overeenkomst waarvoor de uitzendkracht onderworpen bleef aan de sociale zekerheid, voor zover hij tijdens die periodes niet bij een andere werkgever tewerkgesteld is geweest;
2� ofwel door periodes van inactiviteit van ��n week of minder.
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### chamber-doc-53-3053-001 p-9a1176de3270a5815180f315 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Art. 14 Art. 14
Dans le chapitre V de la même loi, il est inséré, après In hoofdstuk V van dezelfde wet, wordt, na artikel
l’article 31octies inséré par l’article 13, une section 5 qui 31octies, ingevoegd bij artikel 13, een afdeling 5 inge-
comprend l’article 32 et qui est intitulée: voegd, dat artikel 32 omvat, luidende:
“Section 5.- Structure de coordination” “Afdeling 5.- Coördinatiestructuur”.
CHAPITRE IV HOOFDSTUK IV
Disposition de retrait Intrekkingsbepaling
et disposition d’entrée en vigueur en inwerkingtredingsbepaling
```

### chamber-doc-53-3053-001 p-a95a40c2e43dc170499b817a (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Art. 15 Art. 15
Les articles 2 à 10 de la loi du 27 décembre 2012 éta- De artikelen 2 tot 10 van de wet van 27 decem-
blissant l’enregistrement électronique des présences ber 2012 tot invoering van de elektronische registratie
sur les chantiers temporaires ou mobiles sont retirés. van aanwezigheden op tijdelijke of mobiele bouwplaat-
sen worden ingetrokken.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
40 DOC 53 3053/001
```

### chamber-doc-53-3053-001 p-d51a88beb71dba4e3345bcbe (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Art. 16 Art. 16
```

### chamber-doc-53-3053-001 p-45c3ee7d2b490adc58304418 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
6 DOC 53 3053/001
EXPOSÉ DES MOTIFS MEMORIE VAN TOELICHTING
MESDAMES, MESSIEURS, DAMES EN HEREN,
Le présent projet de loi a pour objectif de simpli- Dit ontwerp van wet heeft tot doel de verschillende
fier et d’harmoniser les différentes déclarations qui aangiftes die in toepassing van verschillende wetge-
doivent être effectuées en vertu de différentes légis- vingen (sociale zekerheid en welzijn op het werk), bij
lations (sécurité sociale et bien-être au travail), auprès verschillende instanties (RSZ, algemene directie toe-
d’instances différentes (l’ONSS, la direction générale zicht welzijn op het werk van de FOD Werkgelegenheid,
contrôle du bien-être au travail du SPF Emploi, Travail Arbeid en Sociaal overleg en het Nationaal Actiecomité
et Concertation sociale et le Comité National d’Action voor Veiligheid en hygiëne in het bouwbedrijf) moeten
pour la sécurité et l’hygiène dans la Construction). A cet gebeuren te harmoniseren en te vereenvoudigen.
effet, un certain nombre de modifications sont apportées Hiertoe worden een aantal wijzigingen aangebracht in
dans plusieurs lois. meerdere wetten.
Ce projet a, de plus, pour objectif d’introduire un sys- Dit ontwerp heeft bovendien tot doel een elektronisch
tème électronique d’enregistrement des personnes qui systeem voor de registratie van personen die aanwezig
sont présentes sur les chantiers temporaires ou mobiles. zijn op tijdelijke of mobiele bouwplaatsen in te voeren.
Un pareil système d’enregistrement électronique Een dergelijk systeem van elektronische registra-
des présences a déjà été inséré par la loi du 27 dé- tie van aanwezigheden werd eerder reeds ingevoerd
cembre 2012 établissant l’enregistrement électronique door de wet van 27 december 2012 tot invoering van
des présences sur les chantiers temporaires ou mobiles. de elektronische registratie van aanwezigheden op
```

### chamber-doc-53-3053-001 p-a7b7c7ea84a23767bbcb13b1 (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Cette loi visait l’ajout d’une section 4 dans le chapitre tijdelijke of mobiele bouwplaatsen. Deze wet beoogde
V de la loi bien-être des travailleurs du 4 août 1996. een invoeging van een afdeling 4 in hoofdstuk V van de
welzijnswet werknemers van 4 augustus 1996.
Une modification de plusieurs dispositions concer- Een wijziging van een aantal bepalingen betreffende
nant le système d’enregistrement électronique des pré- het systeem van de elektronische aanwezigheidsregis-
sences est devenue nécessaire en raison de l’objectif tratie is noodzakelijk geworden in functie van de eerst-
premièrement cité. Une modification de cette nouvelle vermelde doelstelling. Een wijziging van deze nieuwe
section 4 semble également aussi nécessaire. afdeling 4 leek dan ook noodzakelijk.
Le problème légistique concernant cette section est Het legistiek probleem met deze afdeling is dat de
que le Roi devait régler l’entrée en vigueur de la loi du Koning de inwerkingtreding van deze wet van 27 de-
27 décembre 2012 (en ce compris donc l’entrée en cember 2012 (met inbegrip dus van afdeling 4 van
vigueur de la section 4 du chapitre V de la loi bien-être hoofdstuk V van de welzijnswet werknemers van 4 au-
des travailleurs du 4 août 1996), par arrêté délibéré en gustus 1996) diende te regelen bij een in Ministerraad
Conseil des ministres, ce qui jusqu’à présent n’a pas overlegd besluit, wat tot op heden nog niet is gebeurd.
encore été fait. La section de législation du Conseil De afdeling wetgeving van de Raad van State heeft in
d’État a, dans son avis n° 53.695 du 8 août 2013, indi- haar advies nr. 53.695 van 8 augustus 2013 gesteld
qué qu’aussi longtemps qu’une disposition modifiant dat zolang een bepaling tot wijziging van een wettekst
un texte de loi n’est pas entrée en vigueur, elle n’a pas niet in werking is getreden, ze nog geen gevolgen heeft
eu d’effet. Le contenu de la disposition de modification gehad. De inhoud van de wijzigingsbepaling (wet van
(loi du 27 décembre 2012) n’est pas encore repris dans 27 december 2012) is dus nog niet in de oorspronkelijke
```

### chamber-doc-53-3053-001 p-6108f2ea032bb01b64d5eabe (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
le texte originel (loi bien-être des travailleurs) et ne tekst (welzijnswet werknemers) opgenomen en kan dus
peut donc pas non plus être modifié. Comme solution ook niet in deze tekst gewijzigd worden. Als oplossing
à ce problème, le Conseil d’État suggère de retirer les voor dit probleem suggereert de Raad van State de be-
dispositions de la loi précitée du 27 décembre 2012 qui palingen in de voormelde wet van 27 december 2012 die
visait à ajouter la section 4 dans le chapitre V de la loi beogen de afdeling 4 in te voegen in hoofdstuk V van
bien-être des travailleurs du 4 août 1996. Ces disposi- de welzijnswet werknemers van 4 augustus 1996 in te
tions retirées sont ensuite, par le présent projet de loi, trekken. De ingetrokken bepalingen worden dan door
à nouveau insérées, dans leur intégralité (y compris les dit onwerp van wet in hun geheel (dus met inbegrip van
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 7
adaptations à la section 4 estimées nécessaires) dans de noodzakelijk geachte aanpassingen aan deze afde-
la loi bien-être des travailleurs du 4 août 1996. ling 4) opnieuw ingevoegd in de welzijnswet werknemers
van 4 augustus 1996.
Les chantiers temporaires ou mobiles sont tous les Tijdelijke of mobiele bouwplaatsen zijn alle plaatsen
lieux où entre autres les activités suivantes sont effec- waar onder meer de volgende werkzaamheden worden
tuées: travaux de terrassement, construction, montage uitgevoerd: grondwerken, bouw, montage en demontage
et démontage d’éléments préfabriqués, aménagement van geprefabriceerde elementen, inrichting of outillage,
ou outillage, travaux de transformation, rénovation, répa- verbouwing, renovatie, reparatie, ontmanteling, sloop,
ration, démantèlement, démolition, préservation, travaux instandhouding, onderhouds-, schilder- en reinigings-
d’entretien, de peinture de nettoyage et réhabilitation. werken en sanering.
```

### chamber-doc-53-3053-001 p-be8e47687972d9cc57b3d89a (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Ces travaux impliquent des risques spécifiques pour Deze werken houden specifieke risico’s in voor de ge-
la santé et la sécurité des travailleurs qui découlent zondheid en de veiligheid van de werknemers die onder
entre autres du matériel utilisé (ciment), du lieu où sont andere voortvloeien uit het gebruikte materiaal (cement),
effectués les travaux (travaux en hauteur), des équi- de plaats waar de werken worden uitgevoerd (werken op
pements de travail (engins de levage) utilisés. Outre hoogte), de gebruikte arbeidsmiddelen (hefwerktuigen).
ces risques intrinsèques à l’activité, apparaissent sur Naast deze risico’s die intrinsiek zijn aan de activiteit,
les chantiers temporaires ou mobiles des risques qui komen er op tijdelijke of mobiele bouwplaatsen risico’s
découlent de l’organisation du travail. Très souvent, des voor die voortvloeien uit de organisatie van het werk.
travailleurs de différents entrepreneurs sont simultané- Heel vaak zijn er op dergelijke bouwplaatsen tegelijker-
ment présents sur de tels chantiers, qui de plus utilisent tijd werknemers van verschillende aannemers aanwezig
le matériel d’un autre entrepreneur plutôt que celui de die dan ook nog gebruik maken van het materiaal van
leur propre employeur. Outre ces travailleurs, on trouve een andere aannemer dan hun eigen werkgever. Ook
souvent aussi des personnes qui en tant qu’indépen- vindt men naast deze werknemers vaak personen terug
dants effectuent certaines activités sur le chantier. De die als zelfstandige bepaalde activiteiten uitvoeren op
plus, les travaux sur un chantier sont souvent effectués de bouwplaats. Daarnaast worden de werken op een
par différents entrepreneurs qui se succèdent dans le bouwplaats vaak uitgeoefend door verschillende aan-
temps. Par exemple, lorsqu’il s’agit de la construction nemers die elkaar opvolgen in de tijd. Wanneer het
d’un immeuble à appartements, un premier entrepre- bijvoorbeeld gaat om het bouwen van een flatgebouw,
neur effectuera les travaux de terrassement, un deu- zal een eerste aannemer de grondwerken uitvoeren,
xième construira le bâtiment, un entrepreneur suivant een tweede zal het gebouw optrekken, een volgende
```

### chamber-doc-53-3053-001 p-89da4db7a0f16d4de349b084 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
il s’agit également de certains autres travaux, tels que als tijdelijke of mobiele bouwplaatsen. Anderzijds
la manipulation d’agents biologiques, qui doivent être gaat het ook om een aantal andere werken, zoals
déclarés en vue de la protection de la sécurité et de werken met biologische agentia, die moeten aange-
la santé des travailleurs. geven worden met het oog op de bescherming van
de veiligheid en de gezondheid van de werknemers.
Les dispositions de la loi du 4 août 1996 sur le bien- De bepalingen van de welzijnswet werknemers van
être des travailleurs y sont alignées en regroupant 4 augustus 1996 worden hierop afgestemd, door alle
toutes les déclarations dans un seul chapitre et en aangiftes in één hoofdstuk samen te brengen en te
renvoyant à l’article 30bis précité. verwijzen naar het voormelde artikel 30bis.
Des mesures d’exécution devront être prises par Er zullen uitvoeringsmaatregelen moeten worden
arrêté royal. genomen bij koninklijk besluit.
2. Ce projet a, de plus, pour objectif d’introduire un 2. Dit ontwerp heeft bovendien tot doel een elek-
système électronique d’enregistrement de personnes tronisch systeem voor de registratie van personen die
qui sont présentes sur les chantiers temporaires aanwezig zijn op tijdelijke of mobiele bouwplaatsen
ou mobiles. in te voeren.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
4 DOC 53 3053/001
Un pareil système d’enregistrement électronique Een dergelijk systeem van elektronische registratie
des présences a déjà été inséré par la loi du 27 dé- van aanwezigheden werd eerder reeds ingevoerd
cembre 2012 établissant l’enregistrement électro- door de wet van 27 december 2012 tot invoering van
```

### chamber-doc-53-3053-001 p-d8238e8b71a26d3356f27f4c (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
nique des présences sur les chantiers temporaires de elektronische registratie van aanwezigheden op
ou mobiles. Cette loi, qui n’est pas encore entrée en tijdelijke of mobiele bouwplaatsen. Deze wet, die nog
vigueur, visait l’ajout d’une section 4 dans le chapitre niet in werking is getreden, beoogde een invoeging
V de la loi bien-être des travailleurs du 4 août 1996. van een afdeling 4 in hoofdstuk V van de welzijnswet
werknemers van 4 augustus 1996.
Le présent projet retire les dispositions qui Het voorliggend ontwerp trekt de bepalingen in die
concernent le système introduit par cette loi de 2012 et betrekking hebben op het door de wet van 2012 in-
les réintroduit, moyennant quelques adaptations, en gevoerde systeem en herintroduceert ze met enkele
tenant compte entre autres du premier objectif de ce aanpassingen, rekening houdend met onder meer de
projet de loi. eerste doelstelling van dit wetsontwerp.
Il s’agit d’un système d’enregistrement des pré- Het gaat om een systeem van registratie van
sences des différentes personnes qui sont présentes aanwezigheid van verschillende personen die aan-
sur un chantier temporaire ou mobile et qui sont énu- wezig zijn op een tijdelijke of mobiele bouwplaats
mérées dans le projet de loi (dont les coordinateurs en en die zijn opgesomd in het wetsontwerp (zoals de
matière de sécurité et de santé et les maîtres d’oeuvre coördinatoren inzake veiligheid en gezondheid en de
chargé du projet ou du contrôle de l’exécution). bouwdirecties belast met het ontwerp of de controle
op de uitvoering).
Cette obligation s’applique aux chantiers où sont Deze verplichting is van toepassing op bouwplaat-
effectués des travaux dont le montant total hors TVA sen waar werken worden uitgevoerd waarvan het
est égal ou supérieur à 800 000 € mais pourra plus totale bedrag exclusief btw gelijk is aan of hoger is
```

### chamber-doc-53-3053-001 p-140e9d47a03416ebbec2e0e2 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
tard être étendue à d’autres chantiers. dan 800 000 €, maar die later kan uitgebreid worden
naar andere bouwplaatsen.
Ce système permet d’avoir une image claire des Dit systeem maakt het mogelijk een duidelijk beeld
personnes qui sont, à un moment donné, présentes sur te krijgen van de personen die op een bepaald mo-
un chantier, si elles travaillent en tant que travailleur ou ment aanwezig zijn op een bouwplaats, of zij werken
indépendant et pour qui elles exécutent des travaux. als werknemer of zelfstandige en voor wie zij werken
Ces données sont reprises dans une base de données. uitvoeren. Deze gegevens worden opgenomen in een
Outre cette base de données, le système d’enregis- gegevensbank. Naast deze gegevensbank bestaat
trement comprend un appareil d’enregistrement et un het registratiesysteem uit een registratieapparaat en
moyen d’enregistrement. een registratiemiddel.
Le maître d’œuvre chargé de l’exécution met De bouwdirectie belast met de uitvoering stelt het
l’appareil d’enregistrement à disposition de l’entre- registratieapparaat ter beschikking van de aannemer
preneur à qui ce maître d’œuvre fait appel. À leur op wie deze bouwdirectie een beroep doet. Op hun
tour, l’entrepreneur et chaque sous-traitant suivant met beurt stellen de aannemer en elke volgende aan-
l’appareil d’enregistrement à disposition de leurs sous- nemer het registratieapparaat ter beschikking van
traitants. De la sorte, l’appareil d’enregistrement est hun eigen onderaannemers op wie ze een beroep
mis à disposition de toute la chaîne de sous-traitance doen. Zo is het registratieapparaat ter beschikking
du maître d’oeuvre chargé de l’exécution. gesteld van de hele onderaannemingsketen van de
bouwdirectie belast met de uitvoering.
Le moyen d’enregistrement permet à chaque per- Het registratiemiddel laat toe dat elke persoon die
```

### chamber-doc-53-3053-001 p-9249fb50f5cc818e5a6c80a8 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
1 1
S ’agissant d ’un avant-projet de loi, on entend par “ fon- Aangezien het om een voorontwerp van wet gaat, wordt on-
dement juridique” la conformité aux normes supérieures. der “rechtsgrond” verstaan de overeenstemming met hogere
rechtsnormen.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
28 DOC 53 3053/001
du SPF Emploi, Travail et Concertation sociale et Comité Arbeid en Sociaal overleg en het Nationaal Actiecomité voor
national d’action pour la sécurité et l’hygiène dans la construc- Veiligheid en hygiëne in het bouwbedrijf) moeten gebeuren,
tion). Pour ce faire, un certain nombre de modifications sont te harmoniseren en te vereenvoudigen. Hiertoe worden een
apportées dans la loi du 27 juin 1969 ‘révisant l’arrêté-loi aantal wijzigingen aangebracht in de wet van 27 juni 1969 ‘tot
du 28 décembre 1944 concernant la sécurité sociale des herziening van de besluitwet van 28 december 1944 betref-
travailleurs’, ainsi que dans la loi du 4 août 1996 ‘relative au fende de maatschappelijke zekerheid der arbeiders’, alsook
bien-être des travailleurs lors de l’exécution de leur travail’. in de wet van 4 augustus 1996 ‘betreffende het welzijn van
de werknemers bij de uitvoering van hun werk’.
FORMALITÉS VORMVEREISTEN
3. Il ressort du dossier administratif que l’avis du Conseil 3. Uit het administratief dossier blijkt dat op 10 juli 2013
national du travail sur le projet de loi a été demandé le 10 juil- aan de Nationale Arbeidsraad om advies werd gevraagd
let 2013, mais que cet avis n’a pas encore été rendu. over het ontwerp van wet, maar dat dit advies nog niet werd
uitgebracht.
Si l’accomplissement de la formalité susmentionnée devait Indien de aan de Raad van State voorgelegde tekst ten
```

### chamber-doc-53-3053-001 p-2dabd2014ce67df365102a62 (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
encore donner lieu à des modifications du texte soumis au gevolge van het vervullen van de voornoemde vormvereiste
Conseil d’État, les dispositions modifiées devraient être à nog wijzigingen zou ondergaan, moeten de gewijzigde bepa-
nouveau soumises à la section de législation, conformément lingen, ter inachtneming van het voorschrift van artikel 3, § 1,
à la prescription de l’article 3, § 1er, alinéa 1er, des lois sur le eerste lid, van de wetten op de Raad van State, nog aan de
Conseil d’État. afdeling Wetgeving worden voorgelegd.
EXAMEN DU TEXTE ONDERZOEK VAN DE TEKST
4. Les articles 6 à 9 du projet de loi modifient les 4. De artikelen 6 tot 9 van het ontwerp van wet wijzigen
articles 31bis, 31ter, 31sexies et 31septies de la loi du de artikelen 31bis, 31ter, 31sexies en 31septies van de wet
4 août 1996. van 4 augustus 1996.
Ces articles sont insérés, respectivement, par les ar- Deze artikelen worden ingevoegd bij respectievelijk de
ticles 4, 5, 8 et 9 de la loi du 27 décembre 2012 2 ‘établissant artikelen 4, 5, 8 en 9 van de wet van 27 december 20122 ‘tot
l’enregistrement électronique des présences sur les chantiers invoering van de elektronische registratie van aanwezighe-
temporaires ou mobiles’. L’article 13 de la loi prescrit que le den op tijdelijke of mobiele bouwplaatsen’. Artikel 13 van de
Roi détermine, par arrêté délibéré en Conseil des ministres, wet schrijft voor dat de Koning, bij een besluit vastgesteld na
la date d’entrée en vigueur de cette loi, ce qui n’a pas encore overleg in de Ministerraad, de datum van inwerkingtreding
été fait à ce jour. van deze wet bepaalt. Dit is tot op heden nog niet gebeurd.
Dès lors, les articles 31bis à 31septies n’ont pas encore été De artikelen 31bis tot 31septies zijn bijgevolg nog niet in-
insérés dans la loi du 4 août 1996, si bien qu’ils ne peuvent gevoegd in de wet van 4 augustus 1996, zodat ze als zodanig
pas encore être modifiés en tant que tels par le projet soumis niet kunnen worden gewijzigd bij het om advies voorgelegde
pour avis. ontwerp.
```

### chamber-doc-53-3053-001 p-3b3a16ab485cd2381dbee298 (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
En principe, il est possible de modifier dans la loi du Het is in beginsel mogelijk de nog niet in werking getreden
27 décembre 2012 les dispositions modificatives qui ne sont wijzigingsbepalingen in de wet van 27 december 2012 te
pas encore entrées en vigueur. Ce procédé est toutefois wijzigen. Deze werkwijze is evenwel af te raden3. Het ver-
déconseillé 3. Par contre, il est recommandé de formuler de dient integendeel aanbeveling nieuwe wijzigingsbepalingen
nouvelles dispositions modificatives insérant directement le te formuleren, waarbij de nieuwe, volledige en aangepaste
nouveau texte complet et adapté des articles à insérer dans tekst van de in te voegen artikelen rechtstreeks in de wet van
la loi du 4 août 1996 4. 4 augustus 1996 wordt ingevoegd4.
2 2
Et non la loi du “27 december 2013”, ainsi qu’il est mentionné Niet de wet van “27 december 2013”, zoals wordt vermeld in de
dans le texte néerlandais de la phrase liminaire de l’article 10 Nederlandse tekst van de inleidende zin van artikel 10 van het
du projet. ontwerp.
3 3
D’autant plus qu’il créerait la confusion quant à la portée de la Te meer omdat daardoor onduidelijkheid zou ontstaan over
délégation prévue à l’article 13 de la loi du 27 décembre 2012. de reikwijdte van de machtiging in artikel 13 van de wet van
27 december 2012.
4 4
Principes de technique législative. Guide de rédaction des textes Beginselen van de wetgevingstechniek. Handleiding voor het
législatifs et réglementaires, Conseil d’État, 2008, recomman- opstellen van wetgevende en reglementaire teksten, Raad van
dations nos 129-130, à consulter sur le site internet du Conseil State, 2008, aanbeveling nrs. 129-130, te raadplegen op de
d’État (www.conseildetat.be). internetsite van de Raad van State (www.raadvanstate.be).
```

### chamber-doc-53-3053-001 p-5228e9a049f43158f2905aa7 (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 29
Le texte du projet devra dès lors être remanié en ce sens De tekst van het ontwerp moet aldus in die zin worden
qu’il abroge les dispositions correspondantes dans la loi herwerkt, dat de overeenkomstige bepalingen in de wet van
du 27 décembre 2012, qu’il insère les articles 31bis, 31ter, 27 december 2012 worden opgeheven, dat de artikelen 31bis,
31sexies et 31septies, adaptés, dans la loi du 4 août 1996, 31ter, 31sexies en 31septies in hun aangepaste vorm worden
et qu’il habilite le Roi à fixer l’entrée en vigueur des articles ingevoegd in de wet van 4 augustus 1996, en dat de Koning
ainsi conçus. gemachtigd wordt om de inwerkingtreding van de aldus ont-
worpen artikelen te bepalen.
Si l’intention des auteurs du projet est de faire entrer en vi- Indien het de bedoeling is van de stellers van het ontwerp
gueur les modifications envisagées conformément aux règles om de voorgenomen wijzigingen overeenkomstig de gebrui-
usuelles 5 (ainsi qu’il pourrait se déduire de l’absence d’une kelijke regels5 in werking te laten treden (zoals afgeleid zou
disposition particulière en la matière dans le projet soumis kunnen worden uit het ontbreken van een bijzondere bepaling
pour avis), cette dernière délégation au Roi doit être omise. ter zake in het om advies voorgelegde ontwerp), moet deze
laatste machtiging aan de Koning niet worden opgenomen.
Le greffier, Le président, De griffier, De voorzitter,
M. VERSCHRAEGHEN M. VAN DAMME M. VERSCHRAEGHEN M. VAN DAMME
5 5
À savoir le dixième jour après celui de leur publication (article 4, Zijnde vanaf de tiende dag na die van hun bekendmaking (artikel
alinéa 2, de la loi du 31 mai 1961 ‘relative à l’emploi des langues 4, tweede lid, van de wet van 31 mei 1961 ‘betreffende het gebruik
```

### chamber-doc-53-3053-001 p-8d38269f413a698f5f26ffd9 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
en matière législative, à la présentation, à la publication et à der talen in wetgevingszaken, het opmaken, bekendmaken en in
l’entrée en vigueur des textes légaux et réglementaires’). werking treden van wetten en verordeningen’).
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
30 DOC 53 3053/001
PROJET DE LOI WETSONTWERP
PHILIPPE, ROI DES BELGES, FILIP, KONING DER BELGEN,
À tous, présents et à venir, Aan allen die nu zijn en hierna wezen zullen,
SALUT. ONZE GROET.
Sur la proposition de la ministre des Affaires sociales Op de voordracht van de minister van Sociale Zaken
et de la ministre de l’Emploi, en de minister van Werk,
NOUS AVONS ARRÊTÉ ET ARRÊTONS: HEBBEN WIJ BESLOTEN EN BESLUITEN WIJ:
La ministre des Affaires sociales et la ministre de De minister van Sociale Zaken en de minister van
l’Emploi sont chargées de présenter en notre nom aux Werk zijn ermee belast het ontwerp van wet, waarvan
Chambres législatives et de déposer à la Chambre des de tekst hierna volgt, in onze naam aan de Wetgevende
représentants le projet de loi dont la teneur suit: Kamers voor te leggen en bij de Kamer van volksverte-
genwoordigers in te dienen:
CHAPITRE I HOOFDSTUK I
Disposition générale Algemene bepaling
```

### chamber-doc-53-3053-001 p-c7970daf24bc648ebabe9042 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
travaux du chantier est parfois impossible par exemple doen op één enkele bouwdirectie belast met de uitvoe-
en raison de l’absence de candidat intéressé, disponible ring voor het geheel van de werken op de bouwwerf,
ou compétent, vu les délais, les spécificités des travaux bijvoorbeeld omdat er geen kandidaat is die hierin
ou d’autres circonstances. geïnteresseerd is of hiervoor beschikbaar is of over de
nodige competenties beschikt, gelet op de termijnen, de
kenmerken van de werken of andere omstandigheden.
Les articles 3 à 9 de la loi du 27 décembre 2012 qui De artikelen 3 tot 9 van de wet van 27 decem-
sont retirés visaient l’ajout d’une section 4 dans le cha- ber 2012 die worden ingetrokken, beoogden een
pitre V de la loi bien-être des travailleurs du 4 août 1996, invoeging van een afdeling 4 in hoofdstuk V van de
qui concernait l’enregistrement de présences sur les welzijnswet werknemers van 4 augustus 1996 die be-
chantiers temporaires ou mobiles. L’article 10 de la loi trekking had op de aanwezigheidsregistratie op tijdelijke
du 27 décembre 2012 qui est retiré visait l’ajout d’une of mobiele bouwplaatsen. Artikel 10 van de wet van
section 5 dans le même chapitre qui concernait la struc- 27 december 2012 dat wordt ingetrokken, beoogde een
ture de coordination. invoeging van een afdeling 5 in hetzelfde hoofdstuk die
betrekking had op de coördinatiestructuur.
Le Roi devait, par arrêté délibéré en Conseil des De Koning diende, bij een besluit vastgesteld na over-
ministres, fixer la date d’entrée en vigueur de la loi du leg in de Ministerraad, de datum van inwerkingtreding
27 décembre 2012. van deze wet van 27 december 2012 te bepalen.
La section législation du Conseil d’État a dans son De afdeling wetgeving van de Raad van State heeft in
avis n° 53.695 du 8 août 2013 relevé que la section 4 du haar advies nr. 53.695 van 8 augustus 2013 opgemerkt
```

### chamber-doc-53-3053-001 p-e6301fd7b46d18a4f5bfae86 (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
chapitre V ne peut pas être modifiée. Cette section n’est dat de afdeling 4 van hoofdstuk V niet gewijzigd kan
pas encore insérée dans la loi bien-être des travailleurs worden. Deze afdeling is nog niet ingevoegd in de wel-
du 4 août 1996, vu que les dispositions ne sont pas zijnswet werknemers van 4 augustus 1996, aangezien
encore entrées en vigueur. de bepalingen nog niet in werking zijn getreden.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
22 DOC 53 3053/001
C’est pourquoi, il est proposé de retirer les disposi- Daarom wordt er voorgesteld om de bepalingen in de
tions de la loi du 27 décembre 2012 et de les ajouter wet van 27 december 2012 in te trekken en opnieuw,
à nouveau, avec quelques adaptations, dans ce projet zij het met enkele aanpassingen, in dit ontwerp (zie de
(voir les articles 6 à 14). artikelen 6 tot 14) in te voegen.
```

### chamber-doc-53-3053-001 p-bb0f785fe868cc05f65fbf28 (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Article 16 Artikel 16
La date de l’entrée en vigueur des dispositions dans De datum van inwerkingtreding van de bepalingen in
le chapitre III sera déterminée par arrêté royal, après hoofdstuk III zal bepaald worden bij koninklijk besluit,
délibération en Conseil des ministres. Ces dispositions na beraad in de Ministerraad. Deze bepalingen zullen
n’entreront en vigueur qu’après que les systèmes pos- pas in werking treden nadat de mogelijke systemen
sibles seront élaborés techniquement. technisch uitgewerkt zijn.
Le chapitre II entre en vigueur le 1er janvier 2014. Hoofdstuk II treedt in werking op 1 januari 2014.
Tel est, mesdames, messieurs, le projet de loi que Dit is, dames en heren, het ontwerp van wet dat de
le gouvernement soumet à vos délibérations et à regering aan uw beraadslaging en beslissing voorlegt.
votre décision.
La ministre des Affaires sociales, De minister van Sociale Zaken,
Laurette ONKELINX Laurette ONKELINX
La ministre de l’Emploi, De minister van Werk,
Monica DE CONINCK Monica DE CONINCK
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 23
AVANT-PROJET DE LOI VOORONTWERP VAN WET
soumis à l’avis du Conseil d’État onderworpen aan het advies van de Raad van State
Avant-projet de loi modifiant l’article 30bis Voorontwerp van wet tot wijziging van artikel 30bis
de la loi du 27 juin 1969 révisant l’arrêté-loi van de wet van 27 juni 1969 tot herziening van de
```

### chamber-doc-53-3053-001 p-8e517766e9dd273a0e18554e (context by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
Article 15 Artikel 15
Cette disposition retire les articles 2 à 10 de la loi du Door deze bepaling worden de artikelen 2 tot 10 van
27 décembre 2012 établissant l’enregistrement élec- de wet van 27 december 2012 tot invoering van de elek-
tronique des présences sur les chantiers temporaires tronische registratie van aanwezigheden op tijdelijke of
ou mobiles. mobiele bouwplaatsen ingetrokken.
L’article 2 de la loi du 27 décembre 2012 qui est retiré Artikel 2 van de wet van 27 december 2012 dat wordt
visait à modifier la définition de maître d’oeuvre chargé ingetrokken, beoogde een wijziging van de definitie van
de l’exécution à l’article 3, § 1er, 9° de la loi bien-être de bouwdirectie belast met de uitvoering in artikel 3,
des travailleurs du 4 août 1996. La modification prévue § 1, 9° van de welzijnswet werknemers van 4 augus-
à l’article 2 de la loi du 27 décembre 2012 consistait à tus 1996. De in artikel 2 van de wet van 27 december
remplacer, dans la définition du maître d’œuvre chargé 2012 voorziene wijziging bestond erin “iedere natuurlijke
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 21
de l’exécution, “toute personne physique ou morale” par of rechtspersoon“te vervangen door “de natuurlijke of
“la personne physique ou morale”, afin qu’une seule rechtspersoon” in de definitie van de bouwdirectie be-
personne puisse avoir cette qualité sur le chantier (et last met de uitvoering, opdat maar één persoon deze
d’exclure en conséquence une pluralité de maîtres hoedanigheid zou hebben op de bouwplaats (en dus
d’œuvre exécution sur un même chantier), pour faciliter om meerdere bouwdirecties belast met de uitvoering
la coordination en matière de sécurité et de santé. op eenzelfde bouwplaats uit te sluiten), dit om de veilig-
heids-en gezondheidscoördinatie te vergemakkelijken.
```

### chamber-doc-53-3053-001 p-275fb46d182d0b7d0529090a (cited by lk-06cf2b14-2d3a-488d-a90b-e5e403a4812d)

```text
L’article 2 de la loi du 27 décembre 2012 est retiré Artikel 2 van de wet van 27 december 2012 is in-
pour revenir à la définition initiale de maître d’œuvre getrokken om naar de oorspronkelijke definitie van de
chargé de l’exécution qui est mentionnée à l’article bouwdirectie belast met de uitvoering terug te keren,
l’article 3, § 1er, 9° de la loi bien-être des travailleurs die in artikel 3, § 1, 9° van de welzijnswet werknemers
du 4 août 1996 et qui est une reprise de la définition van 4 augustus 1996 vermeld is en die een overname
mentionnée dans la directive européenne 92/57/CEE du is van de definitie in de Europese richtlijn 92/57/EEG
24 juin 1992 concernant les prescriptions minimales de van 24 juni 1992 betreffende de minimumvoorschriften
sécurité et de santé à mettre en œuvre sur les chantiers inzake veiligheid en gezondheid voor tijdelijke en mo-
temporaires et mobiles. biele bouwplaatsen.
Le maître d’œuvre exécution est donc “toute per- De bouwdirectie-uitvoering is dus “iedere natuurlijke
sonne physique ou morale chargée de l’exécution of rechtspersoon die voor rekening van de opdrachtge-
de l’ouvrage pour le compte du maître d’ouvrage”. ver zorg draagt voor de uitvoering van het bouwwerk”.
Même s’il est préférable, au niveau de la coordination Ook al is te verkiezen dat er op het niveau van de coör-
des travaux et de la coordination de la sécurité et de dinatie van de werken en de coördinatie van de veilig-
la santé, qu’il y ait un seul maître d’œuvre chargé de heid en de gezondheid slechts één enkele bouwdirectie
l’exécution pour l’ensemble du chantier, la directive belast met de uitvoering zou zijn voor het geheel van
européenne n’interdit toutefois pas la désignation de de bouwwerf, verbiedt de Europese richtlijn nochtans
plusieurs maîtres d’œuvre chargé de l’exécution pour niet dat er voor één en dezelfde bouwwerf meerdere
un seul et même chantier. Le recours à un seul maître bouwdirecties belast met de uitvoering zouden worden
d’œuvre chargé de l’exécution pour l’ensemble des aangeduid. Het is soms onmogelijk om een beroep te
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-f5567f74b938d8a9936125d7 (context by lk-1201a773-339e-4076-a8e2-0f70cb3f609b)

```text
1. Wat verandert er?
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-12fd33bf1777988e6fd3f9db (cited by lk-1201a773-339e-4076-a8e2-0f70cb3f609b, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
Artikel 74, 4°, van de wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie voert een nieuwe specifieke maatregel in inzake de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid, op de bezoldigingen van werknemers die, in ploegen, werken verrichten, beoogd in art. 20, § 2, KB nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde (hierna 'werken in onroerende staat').
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-4529c306344d95b0fb5d1df8 (cited by lk-1201a773-339e-4076-a8e2-0f70cb3f609b, lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
2. Welke werkgevers zijn door de maatregel beoogd?
Om in aanmerking te komen voor de toepassing van de nieuwe steunmaatregel, moeten de werkgevers voldoen aan de volgende voorwaarden:
1. de werkgever moet een onderneming zijn waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat verrichten ;
2. de werkgever moet een ploegenpremie betalen of toekennen. Voor werknemers die werken in onroerende staat uitvoeren is een bruto-uurloon van minstens 13,75 euro (geïndexeerd overeenkomstig artikel 178, § 4, WIB 92) gelijkgesteld met een ploegenpremie ;
3. de werkgever moet schuldenaar van de bedrijfsvoorheffing zijn op die premie overeenkomstig art. 270, 1°, WIB 92 ;
4. de werkgever moet de volledige bedrijfsvoorheffing op de betrokken bezoldigingen en ploegenpremies inhouden.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-9a24e774e30c38694d6ac4cf (context by lk-1201a773-339e-4076-a8e2-0f70cb3f609b)

```text
11. Kan de werkgever deze steunmaatregel toepassen op de studenten en leerlingen in een alternerende opleiding die deel uitmaken van de ploeg?
12. Wanneer verrichten ploegen werken in onroerende staat 'op locatie'?
13. Is de één derde-norm van toepassing op deze steunmaatregel?
14. Mag voor de bepaling van de één derde-norm zowel rekening gehouden worden met de arbeidstijd waarin de werknemer in ploegenarbeid werken in onroerende staat heeft verricht op locatie, als met de arbeidstijd waarin de werknemer in ploegen- en nachtarbeid werd tewerkgesteld overeenkomstig de 'klassieke' definitie van onderneming waar ploegen- of nachtarbeid wordt verricht of in een volcontinu arbeidssysteem werd tewerkgesteld?
15. Is er voor eenzelfde werknemer een cumul mogelijk tussen de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid (22,8 %) of de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem (25 %), en de 'nieuwe' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten?
16. Kunnen de uitzendkantoren deze steunmaatregel toepassen?
17. Hoeveel bedraagt deze vrijstelling van doorstorting van de bedrijfsvoorheffing?
18. Wat wordt er verstaan onder belastbare bezoldigingen voor de toepassing van deze steunmaatregel?
19. Wat met de bedrijfsvoorheffing die betrekking heeft op premies en toeslagen die zijn onderworpen aan de maandelijkse schalen van de bedrijfsvoorheffing?
20. Kan deze steunmaatregel gecombineerd worden met andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing?
21. Hoe moet deze vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
22. Welke bewijsstukken moet de werkgever of het uitzendkantoor kunnen voorleggen?
23. Vanaf wanneer kan deze steunmaatregel worden toegepast?
```

### circular-2020-c-38-withholding-exemption-construction-teams p-3328ed2c68172130ffe9ffe3 (cited by lk-1201a773-339e-4076-a8e2-0f70cb3f609b)

```text
I. Inleiding
De doelstelling van de uitbreiding van de steunmaatregel 'vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid' naar ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten, is tweeledig:
- de eerste doelstelling is om de bestaande steunmaatregel 'vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid' een meer algemeen karakter te geven
- de tweede doelstelling is om sociale fraude en sociale dumping te bestrijden.
De wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie (BS 30.03.2018 – Ed. 2) heeft deze uitbreiding van de steunmaatregel doorgevoerd.
De circulaire 2018/C/73 over de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid – invoering van een specifieke maatregel voor werken in onroerende staat d.d. 11.06.2018 bevatte een eerste commentaar op de wet van 26.03.2018.
De wet van 28.04.2019 houdende diverse fiscale bepalingen en tot wijziging van artikel 1, § 1ter, van de wet van 05.04.1955 (BS 06.05.2019) heeft vervolgens een aantal verduidelijkingen aangebracht.
De huidige circulaire bevat een uitgebreidere commentaar, onder de vorm van FAQ, op de wetten van 26.03.2018 en van 28.04.2019.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8f331ef9ded151e3365c2e05 (context by lk-1201a773-339e-4076-a8e2-0f70cb3f609b, lk-7914444d-08c2-42bc-9745-c5131d69cde4)

```text
II. Wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie (BS 30.03.2018 - Ed. 2)
```

### annual-holidays-royal-decree-1967 p-70a7ce9f545d6f1cfdfd9b95 (context by lk-18ad57c9-a428-46a0-b930-8283186da39b)

```text
Art. 22. Het vakantiegeld wordt uitgekeerd door toedoen van het vakantiefonds waarbij de werkgever is aangesloten voor het betrokken vakantiedienstjaar.
```

### annual-holidays-royal-decree-1967 p-2c9931ca088087dbd3792716 (cited by lk-18ad57c9-a428-46a0-b930-8283186da39b)

```text
Art. 23.<KB 22-6-1979, art. 1> § 1. (Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar.) <KB 1997-04-23/50, art. 1, 021; Inwerkingtreding : 01-01-1997>
De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds.
§ 2. In afwijking van § 1, zal in de ondernemingen die ressorteren onder het Paritair Comité van diamantnijverheid en handel het vakantiegeld ter dekking van de vierde vakantieweek aan de handarbeiders worden uitgekeerd op het tijdstip dat deze vakantie genomen wordt.
§ 3. [1 Onverminderd de bijzondere regelen waarin kan worden voorzien door de organieke besluiten der bijzondere vakantiefondsen, wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald.
In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel.
De eventuele uitgiftekosten zijn ten laste van de werknemer.]1
(§ 4. De verplichte vermeldingen die moeten voorkomen in de mededelingszone van de betalingsorders van de Rijksdienst voor jaarlijkse vakantie en de bijzondere vakantiefondsen zijn de naam en voornaam van de rechthebbende, de aard en de periode waarop de betaling betrekking heeft, evenals het referentienummer.) <KB 1997-11-24/48, art. 1, 022; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>
```

### annual-holidays-royal-decree-1967 p-3c29d8b7ca7f840b0151338a (context by lk-18ad57c9-a428-46a0-b930-8283186da39b)

```text
Art. 24. <KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004> In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :
1° aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
2° aan de kinderen met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
3° aan ieder persoon met wie de arbeider of leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
4° aan de persoon die in de verplegingskosten tussengekomen is, beperkt tot het bedrag van de werkelijk gedragen kosten;
5° aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten.
Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1°, beoogde rechthebbende en, bij ontstentenis van deze, aan de in het eerste lid, 2°, beoogde rechthebbenden uitbetaald. Het bewijs wordt, wat de voorwaarde van samenleving betreft, gehaald uit de informatiegegevens die in het Rijksregister opgenomen en bewaard worden krachtens artikel 3, eerste lid, 5° van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, behoudens de gevallen waarin uit andere hiertoe aangevoerde bewijsmiddelen blijkt dat de in aanmerking te nemen toestand niet of niet langer meer overeenstemt met voornoemde vermeldingen in het Rijksregister.
De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds. De aanvraag, gedateerd en ondertekend, wordt opgemaakt op een formulier conform het door het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie, goedgekeurd model. De burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had of de burgemeester van de gemeente waar de overledene samenleefde met één der in het eerste lid, 3°, bedoelde personen bevestigt de juistheid van de op dit formulier vermelde gegevens en ondertekent dit mede. De personen bedoeld in het eerste lid, 4° en 5°, kunnen de aanvraag laten ondertekenen door de burgemeester van hun hoofdverblijfplaats.
Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van één jaar. Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden.
Wanneer de kennisgeving aan de afzender teruggezonden wordt wegens het overlijden van de gerechtigde, wordt bij ontstentenis van de in het eerste lid, 1° en 2° bedoelde personen, een nieuwe kennisgeving gezonden aan de burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had. De burgemeester bezorgt die kennisgeving aan de persoon die, krachtens het eerste lid, voor de uitbetaling van dit vakantiegeld in aanmerking komt.
Afdeling II- Aanvullende vakantie voor jeugdige arbeiders.
```

### act-2025-12-18-various-tax p-061a7dba723a7892c0049455 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 121. In hoofdstuk II, afdeling 1, van de arbeidswet van 16 maart 1971, wordt een onderafdeling 5 ingevoegd, luidende:
"Onderafdeling 5. Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht".
```

### act-2025-12-18-various-tax p-61e3ead0b2b9e15a5ae5469e (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 122. In onderafdeling 5 van de arbeidswet van 16 maart 1971, ingevoegd bij artikel 121, wordt een artikel 7.15 ingevoegd, luidende:
"Art. 7.15. In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.".
```

### act-2025-12-18-various-tax p-a75b24105c572df84faf1043 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 123. In artikel 130bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij wet van 21 maart 1995, worden de woorden "en die niet meer onderworpen zijn aan de voltijdse leerplicht" opgeheven.
```

### act-2025-12-18-various-tax p-c0b89f0149efe48f6ae5f0bd (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 120. Dit hoofdstuk voorziet in de gedeeltelijke omzetting van Richtlijn 94/33/EG van de Raad van 22 juni 1994 betreffende de bescherming van jongeren op het werk.
```

### act-2025-12-18-various-tax p-a5e3e915cc623baad2d5f707 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 124. In boek 2, hoofdstuk 1, afdeling 4, van het Sociaal Strafwetboek wordt een artikel 136/3 ingevoegd, luidende:
"Art. 136/3. Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, buiten de voorwaarden van de arbeidswet van 16 maart 1971 en zijn uitvoeringsbesluiten, lichte arbeid heeft doen of laten verrichten door een minderjarige van 15 jaar die nog onderworpen is aan de voltijdse leerplicht.
De geldboete wordt vermenigvuldigd met het aantal betrokken minderjarigen.".
HOOFDSTUK 2. - Startbaanverplichting - Wijziging van de wet van 24 december 1999 ter bevordering van de werkgelegenheid
```

### act-2025-12-18-various-tax p-accc52ffb5293a03bfac7c3a (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 125. In titel II, hoofdstuk VIII van de wet van 24 december 1999 ter bevordering van de werkgelegenheid, laatst gewijzigd bij de wet van 12 december 2021, worden opgeheven:
in afdeling 1:
- onderafdeling 3, die de artikelen 39 tot 42 bevat;
- onderafdeling 3/1, die artikel 42/1 bevat;
- onderafdeling 3/2, die artikel 42/2 bevat;
- onderafdeling 5;
- in onderafdeling 7: artikel 47;
- onderafdeling 8, die artikel 48 bevat.
```

### light-work-royal-decree-2026-04-19 p-2d6ec40896ad684d9c2fb554 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Tekst
```

### light-work-royal-decree-2026-04-19 p-adf9046920cdebdadacfcb51 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Artikel 1. § 1. Onder lichte arbeid in de zin van artikel 7.15 van de arbeidswet van 16 maart 1971 moet worden verstaan: niet-industriële arbeid van lichte aard. Hiermee worden de volgende werkzaamheden bedoeld die geen specifieke scholing vergen en die niet worden verricht met of aan mechanische arbeidsmiddelen:
- Hulp aan onthaal en aangestelde in een vestiaire;
- Vakkenvuller;
- Verkoopsassistent in kleinhandelszaken;
- Logistieke activiteiten, zijnde: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten;
- Lichte schoonmaaktaken, zijnde taken die een lage fysieke belasting met zich meebrengen, weinig kracht vereisen en van korte duur zijn waaronder afstoffen, afwassen, stofzuigen of dweilen van kleine ruimtes, prullenbak legen, ramen wassen op handhoogte, sanitair licht reinigen;
- Lichte organisatorische activiteiten in de zorgsector, zijnde: bedelen en afruimen van maaltijden en dranken.
§ 2. De in paragraaf 1 vermelde activiteiten mogen geen afbreuk doen aan de veiligheid, gezondheid of ontwikkeling van de personen bedoeld in artikel 7.15 van de arbeidswet van 16 maart 1971. Daarnaast mogen deze activiteiten hun regelmatig schoolbezoek, hun deelname aan door de bevoegde overheid goedgekeurde programma's voor beroepskeuzevoorlichting of beroepsopleiding, noch hun mogelijkheden om ten volle te profiteren van het verstrekte onderwijs, niet belemmeren.
```

### light-work-royal-decree-2026-04-19 p-2706d92c379540d2ee9fe751 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 16 maart 1971, Belgisch Staatsblad van 30 maart 1971.
```

### light-work-royal-decree-2026-04-19 p-e68b83f1692f13b3a3828098 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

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
Dossiernummer : 2026041903
Naar boven
Naar boven
```

### light-work-royal-decree-2026-04-19 p-8a097108aae40bdc02e324af (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Titel
2026201020
19 APRIL 2026. - Koninklijk besluit tot bepaling van het begrip lichte arbeid als bedoeld in artikel 7.15 van de arbeidswet van 16 maart 1971
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 4 mei 2026
Nummer: 2026201020
bladzijde: 24432
Dossiernummer: 2026-04-19/03
Inwerkingtreding : 14 mei 2026
```

### light-work-royal-decree-2026-04-19 p-4670029369e6c06c148fac5d (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Inhoudstafel
```

### circular-2020-c-38-withholding-exemption-construction-teams p-650cfa7ff621856bf6509bde (cited by lk-395ebcfb-170c-4284-b31e-ea557031a86b, lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
2. Wat wordt er verstaan onder het begrip 'ondernemingen waar ploegenarbeid wordt verricht' wanneer het gaat om werken in onroerende staat?
Voor de toepassing van deze steunmaatregel verstaat men onder het begrip 'ondernemingen waar ploegenarbeid wordt verricht':
- het werk wordt verricht in één of meerdere ploegen (2)
- de ploegen omvatten minstens twee personen zonder rekening te houden met studenten (3) en leerlingen in een alternerende opleiding (4)
- de ploegen doen hetzelfde of complementair werk zowel qua inhoud als qua omvang
- de ploegen verrichten het werk op locatie (zie FAQ 12)
- het gaat om werken in onroerende staat (zie FAQ 5)(5).
(2) Opdat er sprake zou zijn van een 'ploeg', moeten in principe alle leden van die ploeg hetzelfde uurrooster hebben.
(3) Als bedoeld in titel VII van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
(4) Als bedoeld in artikel 1bis van het koninklijk besluit van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
(5) Deze voorwaarde houdt in dat alle leden van een ploeg werken in onroerende staat moeten verrichten.
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten, verschilt dus van die voor andere activiteiten. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen en elkaar zonder onderbreking moeten opvolgen ter zake niet van toepassing.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-afb838c4f27f3aca14778f9c (cited by lk-395ebcfb-170c-4284-b31e-ea557031a86b, lk-7914444d-08c2-42bc-9745-c5131d69cde4)

```text
3. Kan een ploeg bestaan uit één werknemer en één bedrijfsleider?
Ja. De definitie van het begrip 'onderneming waar ploegenarbeid wordt verricht' stelt dat een ploeg bestaat uit minstens twee personen. Bijgevolg kan een ploeg bestaan uit een bedrijfsleider die in teamverband werkt met zijn werknemer.
De vrijstelling wordt evenwel enkel berekend op de bezoldigingen van de werknemer (zie FAQ 9 en 18).
```

### circular-2020-c-38-withholding-exemption-construction-teams p-ce097341ea082053a3bf2941 (cited by lk-395ebcfb-170c-4284-b31e-ea557031a86b, lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
4. Kan een ploeg bestaan uit een zelfstandige en diens werknemer?
Ja. De definitie van het begrip 'onderneming waar ploegenarbeid wordt verricht' stelt dat een ploeg bestaat uit minstens twee personen. Bijgevolg kan een ploeg bestaan uit een zelfstandige die in teamverband werkt met zijn werknemer.
De vrijstelling wordt evenwel enkel berekend op de bezoldigingen van de werknemer (zie FAQ 9 en 18).
```

### circular-2020-c-38-withholding-exemption-construction-teams p-02e85e75801debc8b585ae98 (cited by lk-395ebcfb-170c-4284-b31e-ea557031a86b, lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
5. Wat wordt er verstaan onder het begrip 'werken in onroerende staat'?
Dit zijn de werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:
1. in hoofdzaak de werken in onroerende staat in de zin van artikel 19, § 2, tweede lid van het Btw-Wetboek, zijnde het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt
2. de andere handelingen, opgesomd in art. 20, § 2 van voormeld koninklijk besluit nr. 1, zijnde:
a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
- van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
- van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw geplaatst worden.
b. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte
c. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in a. of b. hierboven.
Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven.
Het gaat dus om alle werken in onroerende staat, zijnde alle werken die betrekking hebben op het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed alsmede elke handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt.
Het begrip 'werken in onroerende staat' zoals opgenomen in artikel 2755, § 5, WIB 92, is hetzelfde als het begrip opgenomen in artikel 400, eerste lid, 1°, a, WIB 92. De administratieve commentaar bij dit artikel (nummers 400/5 tot 19 en 400/22 tot 26) verduidelijkt dit begrip.
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### annual-holidays-royal-decree-1967 p-2a9119a5c0a42fc353d6778f (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 70. <KB 29-5-1973, art. 1> Indien geen overeenkomst wordt bereikt omtrent de datum van de vakantie en de verdeling ervan, wordt het geschil beslecht door de arbeidsrechtbanken.
TITEL V_ CONTROLE EN SANCTIES.
```

### annual-holidays-royal-decree-1967 p-84b213d8ea46f93aac0dadcf (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 71.Onverminderd de plichten van de officieren van gerechtelijke politie, worden de sociale inspecteurs [1 van de Administratie Toezicht op de Sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]1 belast met het toezicht over de toepassing van de geordende wetten betreffende de jaarlijkse vakantie der loonarbeiders en van de krachtens deze wetten genomen besluiten.
De ondernemingshoofden zijn verplicht op hun verzoek en ter plaatse, alle documenten inzake jaarlijkse vakantie voor te leggen waarvan het bijhouden wordt opgelegd door de wetgeving en reglementering inzake de vereenvoudiging van documenten waarvan het bijhouden wordt opgelegd door de sociale wetgeving.
----------
(1)<KB 2017-06-22/02, art. 8, 055; Inwerkingtreding : 01-07-2017>
```

### annual-holidays-royal-decree-1967 p-86ae03a30f4919ad89c83615 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 72. De werkgever is verplicht in zijn arbeidsreglement de benaming van het vakantiefonds waarbij hij aangesloten is te vermelden.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-5def618912b75c0227d1a451 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-72b916c29144fce8866a0fd1 (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 4. § 1. De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:
1. (het algemeen personeelsregister en het speciaal personeelsregister;) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>soneelsregister;
2. de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm " ingevoegd na " rekening). <W 2007-06-03/81, art. 23, 014; Inwerkingtreding : 02-08-2007>
(§ 1bis. De Koning kan de werkgevers, die de gegevens zoals door Hem bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moeten mededelen aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden.) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>
(§ 2. Wordt bovendien beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een in Ministerraad overlegd besluit.
De Koning bepaalt eveneens bij een in Ministerraad overlegd besluit welke personen ertoe gehouden zijn een aanwezigheidsregister bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <W 1999-03-26/30, art. 79, 008; Inwerkingtreding : 01-01-1999>
§ 3. (Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning bepaalt eveneens bij een besluit vastgesteld na overleg in de Ministerraad welke personen ertoe gehouden zijn een register voor werktijdregeling bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <Hersteld bij W 2007-03-01/37, art. 77, 013; Inwerkingtreding : 24-03-2007>
(§ 4. De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden.) <W 1999-04-07/32, art. 26, 009; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-17b6e326d25be2b03f625f9d (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 5. De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard, de plaats waar zij moeten worden opgeborgen en bewaard en elke andere modaliteit voor het bijhouden van deze documenten.
Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd, de gezette tijden waarop en de termijnen waarbinnen dat afschrift moet worden bezorgd.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-5b0c28523eb570fd9637a451 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 13. Het begrip loon wordt voor de toepassing van deze afdeling, bepaald door artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-df747e3f5b484d582ef896da (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 14. De individuele rekening vermeldt voor de werkgever:
1° de naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt;
2° het nummer waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
3° het nummer van inschrijving bij de Rijksdienst voor jaarlijkse vakantie of bij een bijzonder vakantiefonds en de benaming ervan;
4° de benaming van de verzekeringsinstelling waarbij de werkgever tegen arbeidsongevallen verzekerd is, en het nummer van de verzekeringspolis;
5° het nummer van inschrijving bij een kinderbijslagfonds en de benaming ervan;
6° de benaming van het erkend sociaal secretariaat van werkgevers waarbij de werkgever eventueel aangesloten is, en het nummer van aansluiting;
7° de benaming van het bevoegde paritair comité en, eventueel, van het bevoegde paritair subcomité.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-a12d2c38de2088a7bc91a091 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 15. (§ 1.) De individuele rekening vermeldt voor de werknemer: <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
1° de naam en voornaam;
2° de geboortedatum;
3° het geslacht;
4° de woonplaats;
5° de burgerlijke staat;
6° het aantal personen die fiscaal ten laste zijn;
7° het nummer van de individuele pensioenrekening bij de Algemene Spaar- en Lijfrentekas (voor de individuele rekeningen die worden opgesteld voor de prestaties van het jaar 2003 en van de daaropvolgende jaren, wordt dit nummer vervangen door het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het voormeld koninklijk besluit van 18 december 1996;) <KB 2003-02-25/31, art. 7, 009; Inwerkingtreding : 01-01-2003>
8° het nummer van inschrijving in het personeelsregister;
9° de juridische aard van de overeenkomst;
10° het nummer van de leerovereenkomst erkend door de Minister bevoegd voor de voortdurende vorming van de middenstand, of van de leerovereenkomst gesloten onder toezicht van het Paritair Comité voor de diamantnijverheid en -handel;
11° (de functie die hij hoofdzakelijk uitoefent bij de werkgever, evenals de titel, rang, hoedanigheid of categorie van de arbeid van de werknemer, of de beknopte kenmerken of omschrijving van de arbeid;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
12° de beroepskwalificatie die hem door de werkgever wordt toegekend, overeenkomstig de beschikkingen van de collectieve arbeidsovereenkomsten tot vaststelling van de arbeids- en loonsvoorwaarden, of overeenkomstig de bepalingen van de besluiten waarbij forfaitaire lonen worden bepaald voor de toepassing van de wetgeving op de sociale zekerheid;
13° de aanvangsdatum van de tewerkstelling;
14° de datum van de beëindiging van de overeenkomst.
(15° de plaats van het werk; indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats verricht wordt, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(16° het aanvangsbedrag, de overige bestanddelen en de periodiciteit van de betalingen van het loon waarop de werknemer recht heeft.) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(§ 2. In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichting tot het vermelden van de gegevens opgesomd in § 1, 11° en 15°.) <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-3a0542255d9c3f88498beefe (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 16. De individuele rekening vermeldt betreffende de sommen betaald of verschuldigd aan de werknemer:
§ 1. per uitbetalingsperiode:
1° de uitbetalingsperiode;
2° het aantal dagen waarop werkelijk arbeid verricht werd;
3° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
4° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die niet als arbeidsdagen beschouwd noch met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
5° de loonbestanddelen:
a. het bedrag van het basisloon, ongeacht de toegepaste meeteenheid, zoals: uur, dag, week, maand, stuk, prestatie;
b. de toegepaste meeteenheid van het loon en het aantal eenheden;
c. het aantal normale arbeidsuren, namelijk deze waarvoor geen verhoging van het loon verschuldigd is krachtens artikel 29 van de arbeidswet van 16 maart 1971;
d. het aantal arbeidsuren per dag, indien dit aantal nodig is om de verhoging van het loon te berekenen verschuldigd krachtens artikel 29 van de arbeidswet van 16 maart 1971;
e. het aantal uren waarvoor een verhoging van het loon wordt betaald, ingedeeld volgens de toegepaste verhogingspercentages;
(ebis. het aantal uren waarvoor de betaling van het gewone loon uitgesteld wordt krachtens artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.) <KB 1984-01-20/35,art. 1,1°, 002>
f. voor de andere loonbestanddelen, met inbegrip van onder meer voordelen, vergoedingen en premies die als tegenprestaties voor verrichte arbeid verschuldigd zijn: alle elementen die nodig zijn om elk van deze loonbestanddelen te berekenen. Deze bestanddelen moeten vermeld worden ongeacht de reden waarom ze verschuldigd zijn, zoals kort verzuim, feestdagen, gewaarborgd week- en maandloon, jaarlijkse vakantie, of als vergoeding wegens beëindiging van de overeenkomst, dertiende maand, eindejaarspremie, voordelen ter aanvulling van de uitkeringen voor sociale zekerheid en van de vergoedingen inzake arbeidsongevallen en beroepsziekten ,(de sommen betaald op basis van artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers) <KB 1984-01-20/35, art. 1, 2°, 002>;
g. de opsomming van de voordelen in natura die als loon verstrekt worden, alsmede het bedrag waarop ze geraamd worden;
h. de forfaitaire lonen of de dagelijkse minimumlonen die voor de berekening van de bijdragen voor sociale zekerheid in aanmerking genomen zijn;
6° de verschillende sommen die worden verkregen uit elk van de loonbestanddelen of bedragen bedoeld in 5°, met vermelding van de aard ervan;
7° de volgende gegevens voor de berekening van het bedrag van het loon en van elk ander bedrag dat aan de werknemer verschuldigd is:
a. het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
b. het totaal van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-ea8259e6e30475c7a8f416f4 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
c. de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
d. het bedrag van de werknemersbijdrage voor sociale zekerheid;
e. de belastbare bedragen waarop geen bijdragen voor sociale zekerheid moeten berekend worden;
f. het belastbaar bedrag;
g. het bedrag van de bedrijfsvoorheffing;
h. het bedrag van het loon en van elke andere som, na aftrek van de bijdrage voor sociale zekerheid en van de bedrijfsvoorheffing;
i. het bedrag van de raming van de voordelen in natura;
j. de afzonderlijke bedragen van de beslagleggingen, overdrachten en van de andere in mindering gebrachte sommen, alsmede de reden ervan;
k. het bedrag in geld dat aan de werknemer moet betaald worden;
8° de reden en het bedrag van elke betaling die de werkgever aan de werknemer heeft gedaan, hetzij ingevolge zijn dienstbetrekking, zoals de vergoeding voor reis- of verblijfskosten of het sociaal abonnement, hetzij buiten elke wettelijke of contractuele verplichting om, zoals de gratificaties, zelfs indien deze ter gelegenheid van zekere gebeurtenissen verleend werden.
§ 2. per kwartaal:
1° het aantal dagen waarop werkelijk arbeid verricht werd;
2° het aantal dagen van inactiviteit bedoeld in § 1, 3° en 4°, ingedeeld volgens de redenen van de inactiviteit;
3° het totaal van de bedragen en eventueel van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
4° de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
5° het bedrag van de werknemersbijdrage voor sociale zekerheid.
Onder kwartaal, wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in éénzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door één of meer normale rustdagen wordt de rustdag die geen zondag is, mede in aanmerking genomen.
§ 3. jaarlijks:
1° het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
2° de begrensde bedragen voor de berekening van de bijdragen van sociale zekerheid;
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-9020382b12299dc8f6b69df4 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 24. De werkgever mag de sociale documenten in elke reproductievorm bewaren, op voorwaarde dat ze goed leesbaar zijn en dat de gebruikte reproductievorm een doelmatig toezicht toelaat.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-16f6336fd88748af33b6cab1 (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 25.<KB 2002-11-29/36, art. 3, 008; Inwerkingtreding : 01-09-2002> De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan, de overeenkomsten voor tewerkstelling van studenten, de overeenkomsten voor tewerkstelling van huisarbeiders [1 , de overeenkomst over de mobiliteitsvergoeding met toepassing van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, de overeenkomst over het mobiliteitsbudget met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget]1 en de beroepsinlevingsovereenkomsten. <KB 2003-02-25/31, art. 8, 009; Inwerkingtreding : 01-01-2003>
----------
(1)<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK IV. - ALGEMENE EN SLOTBEPALINGEN.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-d8f272d4fbaa418ee716ab8f (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 26. De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-11a0feade35936e78276a286 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 18. De werkgever moet de individuele rekeningen bijhouden ofwel:
1° op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° op één van de plaatsen van het werk;
3° in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, de individuele rekeningen bijhoudt;
4° op de zetel van het erkend sociaal secretariaat van werkgevers waarbij hij aangesloten is.
De werkgever die de individuele rekeningen op één van de in het eerste lid, 2°, 3° of 4° bedoelde plaatsen zal bijhouden of zal doen bijhouden, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten van het Ministerie van Tewerkstelling en Arbeid in wiens district de individuele rekeningen zullen bijgehouden worden.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-0ed3daca79922aabd35902f5 (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 19. § 1. De werkgever moet op de individuele rekening de gegevens niet vermelden bedoeld in:
1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
2° artikel 16, § 1, 5°, d, op voorwaarde dat hij andere, per uitbetalingsperiode samengevoegde documenten bijhoudt waarin alle gegevens vermeld zijn die voor de berekening van de verhoging van het loon nodig zijn;
3° artikel 16, § 1, 2°, 3°, 4° en 5°, d, op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;
4° artikel 16, § 1, 5°, wat de werknemers betreft die worden betaald met commissielonen, aandelen in de winst, per stuk of per prestatie, op voorwaarde dat hij een document bijhoudt waarin alle gegevens voorkomen die voor de berekening van die prestaties nodig zijn, en op voorwaarde dat voor een handelsvertegenwoordiger bedoeld in artikel 4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, deze gegevens overeenstemmen met de vermeldingen die voorkomen op de staten en documenten bedoeld in artikel 97 van voormelde wet van 3 juli 1978.
§ 2. De werkgever kan de bepalingen van § 1 slechts inroepen indien hij een afschrift van het document bedoeld in § 1, 1° of het document bedoeld in § 1, 2°, 3° of 4° bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen en dat afschrift of dat document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-ccd1199fe2f280bf692e7f69 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 20. § 1. Voor de werknemers die op een door hen gekozen plaats grondstoffen of gedeeltelijk afgewerkte produkten bewerken die één of meerdere handelaars hun hebben toevertrouwd en die alleen werken of gewoonlijk ten hoogste vier werknemers tewerkstellen moet de werkgever de gegevens opgesomd in artikel 16, § 1, 5, a tot e en 6° op de individuele rekening niet inschrijven.
Op het ogenblik dat hij een werkbestelling bij de werknemer doet, moet hij evenwel op de individuele rekening de volgende vermeldingen inschrijven:
1° de datum waarop de grondstoffen of produkten aan de werknemer bezorgd zijn;
2° de hoeveelheid en de aard van de stukken;
3° de prijs overeengekomen per eenheid;
4° de vergoeding overeengekomen voor de goederen die de werknemer moet leveren;
5° de vergoeding overeengekomen voor het gebruik van de werkplaats, van het materieel, of om gelijk welke andere reden.
De werkgever overhandigt bij elke werkbestelling aan de werknemer een afschrift van de in het tweede lid opgesomde vermeldingen.
Op het ogenblik dat hem de afgewerkte stukken bezorgd worden vermeldt de werkgever de datum ervan in de individuele rekening.
§ 2. De werkgever die werknemers tewerkstelt bedoeld in § 1, moet de vermeldingen van het tweede en vierde lid van dezelfde paragraaf niet in de individuele rekening inschrijven, indien hij ze op een afzonderlijke document inschrijft en op voorwaarde dat hij:
1° in het document inschrijft, benevens de vermeldingen opgesomd in § 1, tweede lid en vierde lid:
a. zijn naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder hij zich tot het publiek richt;
b. de naam, voornaam en woonplaats van de werknemer;
2° een afschrift van dit document aan de werknemer overhandigt op het ogenblik van elke werkbestelling;
3° het document samen met de individuele rekening bewaart;
4° het document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-e3caac336d74bbadc9ab94ee (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804, lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
3. Wat betekent een 'onderneming waar ploegenarbeid verricht wordt' wanneer het gaat om werken in onroerende staat?
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten verschilt van die voor andere activiteiten en is minder restrictief. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen ter zake niet van toepassing.
Voor wat werken in onroerende staat betreft, zijn 'ondernemingen waar ploegenarbeid wordt verricht' ondernemingen waar:
- het werk wordt verricht in één of meerdere ploegen;
- de ploegen minstens twee personen omvatten;
- de ploegen hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- de ploegen het werk verrichten op locatie, d.w.z. op de werf;
- de ploegen werk in onroerende staat verrichten zoals bedoeld in punt 4.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van die ondernemingen, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid op de belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met die ondernemingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-d113a8a680a544027efd127c (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804, lk-7914444d-08c2-42bc-9745-c5131d69cde4)

```text
4. Wat zijn werken in onroerende staat?
Dit zijn werken zoals beoogd in art. 20, § 2, van het KB nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:
1. in hoofdzaak de werken in onroerende staat in de zin van artikel 19, § 2, tweede lid van het Btw-Wetboek, zijnde het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
2. de andere handelingen, opgesomd in art. 20, § 2 van voormeld KB nr. 1, zijnde:
a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
- van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
- van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw geplaatst worden;
b. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
c. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in a. of b. hierboven.
Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van werken in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-32c278e0d843876193942920 (context by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
5. Wat is de berekeningsgrondslag van de gedeeltelijke vrijstelling van doorstorting van de bedrijfsvoorheffing?
De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:
- premies, andere dan de ploegenpremie;
- het vakantiegeld;
- de eindejaarspremie en
- achterstallige bezoldigingen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b67d898f4f815b63f2a0f7e1 (cited by lk-4d60d02c-ea56-4d10-9be1-272747582804)

```text
6. Worden werkzaamheden van intellectuele aard betreffende werken in onroerende staat beschouwd als 'werken in onroerende staat'?
Neen. De studie- en controlewerkzaamheden uitgeoefend door, bijvoorbeeld, een architect, een landmeter, een ingenieur, een calculator, een veiligheidscoördinator, een werf- of projectleider … met het oog op de voorbereiding of de coördinatie van werken in onroerende staat zijn geen 'werken in onroerende staat'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-1e99ee0d9dc452a2e83c011f (context by lk-4d60d02c-ea56-4d10-9be1-272747582804, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
7. Wat wordt er verstaan onder het begrip 'bruto-uurloon'?
Hieronder wordt verstaan het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdragen.
Hierbij wordt geen rekening gehouden met de eventuele premies en toeslagen die de werkgever zou betalen of toekennen. Ook met de eventuele betaling of toekenning van een overloon wordt geen rekening gehouden voor de bepaling van het bruto-uurloon.
Het bruto-uurloon is een absoluut bedrag en moet niet in relatie gebracht worden tot een weekstelsel.
```

### annual-holidays-royal-decree-1967 p-0fb7dea9cf960da2579317a2 (context by lk-51c5407f-502c-4548-b249-c351142e7a03)

```text
Art. 63. De paritaire comités kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht.
Indien het paritair comité zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers. Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer.
```

### annual-holidays-royal-decree-1967 p-1a6b6819cf7134e8e15dd991 (cited by lk-51c5407f-502c-4548-b249-c351142e7a03)

```text
Art. 64.Navolgende regels zijn van toepassing zowel voor de collectieve maatregelen als voor de individuele akkoorden :
1° de vakantie moet worden toegekend binnen de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
[2 1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;]2
2° wanneer het om gezinshoofden gaat, wordt de vakantie bij voorkeur toegekend tijdens de schoolvakantie;
3° een ononderbroken vakantieperiode van een week moet in elk geval worden gewaarborgd;
4° een ononderbroken periode van drie weken en van twee weken vakantie, moet tussen 1 mei en 31 oktober worden gewaarborgd respectievelijk aan de werknemers die geen 18 jaar oud zijn bij het verstrijken van het vakantiedienstjaar en aan de andere werknemers, behoudens andersluidend verzoek van de betrokkenen;
5° (met betrekking tot de vakantieperiode buiten de eerste twee of drie weken, naargelang de werknemers bij het verstrijken van het vakantiedienstjaar ten minste 18 jaar zijn of jonger, dienen de toekenningsmodaliteiten van dien aard te zijn dat de globale aan de produktie bestede tijd maximaal wordt gevrijwaard; indien mogelijk dienen deze vakantiedagen opgenomen te worden tijdens de periodes van afnemende aktiviteit, of naar aanleiding van gewestelijke, plaatselijke of andere feestdagen;) <KB 9-4-1975, art. 8>
6° (onverminderd de bepalingen bedoeld sub 3° en 4° mag de vakantie niet bij halve dagen genomen worden behoudens wat betreft :
a) de halve dagen vakantie die met een halve dag gewone inactiviteit aangevuld worden [1 of met een halve dag aanvullende vakantie]1;
[1 a/1 de halve dagen aanvullende vakantie die worden aangevuld ofwel met een halve dag gewone inactiviteit, ofwel met een halve dag gewone vakantie;]1
b) de verdeling in halve dagen van drie dagen van de vierde vakantieweek, op aanvraag van de werknemer. De werkgever mag zich echter tegen deze verdeling verzetten, indien dit van aard is om het werk in de onderneming te storen). <KB 17-7-1979, art. 7>
----------
(1)<KB 2013-08-30/31, art. 9, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-58dd5f4cd45ca801a01a3195 (context by lk-51c5407f-502c-4548-b249-c351142e7a03)

```text
Art. 65. Bij ontstentenis van beslissing of van collectief akkoord omtrent de data van de vakantie en de eventuele verdeling ervan, kan de werknemer die 18 jaar oud is bij het verstrijken van het vakantiedienstjaar vragen dat de derde vakantieweek bij de eerste twee wordt gevoegd; de werkgever kan zich hiertegen evenwel verzetten, indien zulks de organisatie van het werk zou kunnen verstoren.
(De vierde week kan op dezelfde wijze bij de andere vakantieweken gevoegd worden, ongeacht de leeftijd van de werknemer.) <KB 9-4-1975, art. 9>
```

### accidents-at-work-act-1971 p-b2cb9dcfe51c353c66a04502 (context by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Artikel 1. Deze wet vindt toepassing op alle personen die als werkgever, werknemer of daarmee gelijkgestelde, geheel of gedeeltelijk vallen onder:
1° de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944, betreffende de maatschappelijke zekerheid der arbeiders;
2° (opgeheven) <W 2002-12-24/31, art. 162, 043; Inwerkingtreding : 01-01-2003>
3° de besluitwet van 7 februari 1945, betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
```

### accidents-at-work-act-1971 p-66c8c3d956ab1004f6d3f45e (cited by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 1/1.[1 Deze wet vindt eveneens toepassing op de personen die arbeid verrichten in het kader van een opleiding tot betaalde arbeid, en op hun werkgevers.
In afwijking van het eerste lid is de wet niet van toepassing op de opleidingen die buiten enig wettelijk kader worden ingericht.
De Koning kan, voor de categorieën van personen die Hij bepaalt, de persoon aanduiden die als werkgever wordt beschouwd.
De Koning bepaalt de categorieën van getroffenen waarvoor de bijzondere regeling van artikel 86/1 geldt.
Op advies van het beheerscomité voor de arbeidsongevallen [2 publiceert Fedris op haar website de lijst van de categorieën van contracten]2 die onder het toepassingsgebied van deze wet vallen.
De werkgever moet zich bij de Rijksdienst voor Sociale Zekerheid laten inschrijven en aan deze laatste een aangifte door middel van een door deze Rijksdienst goedgekeurde elektronische techniek verrichten.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 2, 095; Inwerkingtreding : 01-01-2020>
(2)<W 2022-02-28/04, art. 5, 100; Inwerkingtreding : 19-03-2022>
```

### accidents-at-work-act-1971 p-5354d0bad1a8ab94ab92a448 (context by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 1/2.[1 Deze wet vindt eveneens toepassing op de personen die een samenlevingsdienst uitvoeren in de zin van de wet van 15 mei 2024 tot invoering van de Samenlevingsdienst.]1
(NOTA : bij arrest nr. 135/2025 van 23-10-2025 (2025-10-23/29, B.St. 14-11-2025, p. 87860), heeft het Grondwettelijk Hof deze wijziging)
----------
(1)<Ingevoegd bij W 2024-05-15/08, art. 29, 105; Inwerkingtreding : 31-05-2024>
```

### accidents-at-work-act-1971 p-3f56eafe75a305ab2cc46c87 (context by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 86.<opnieuw opgenomen bij W 1996-04-29/32, art. 20, 023; Inwerkingtreding : 01-01-1972> De werkgever, bedoeld in artikel 85, § 2, die geen verzekering heeft afgesloten overeenkomstig artikel 49, is ambtshalve verzekerd bij [2 Fedris]2. De ambtshalve verzekering begint ten vroegste op 1 januari 1972 en eindigt op 31 december 1995. De ambtshalve aansluiting van de werkgever bij [2 Fedris]2 stuit evenwel de verjaring van de rechtsvordering tot betaling van de verzekeringspremies.
De Koning bepaalt het bedrag van de premies die aan [3 Fedris]3 verschuldigd zijn, alsmede de grondslag waarop die premies worden berekend en de wijze waarop zij wordt geïnd.
[1 Fedris]1 kan, onder de door de Koning bepaalde voorwaarden, geheel of gedeeltelijk van de invordering van de premies verzaken.
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 102, 090; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 103, 090; Inwerkingtreding : 01-01-2017>
Afdeling 4. [1 Bijzondere regeling voor de categorieën van getroffenen, bepaald door de Koning in uitvoering van artikel 1/1, vierde lid.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 10, 095; Inwerkingtreding : 01-01-2020>
```

### accidents-at-work-act-1971 p-ab65cd93185f13e8c9fe7b8a (cited by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 86/1.[1 De bijzondere regeling, bedoeld in artikel 1/1, vierde lid, wijkt als volgt af van de algemene regeling :
1° uitsluitend het gedeelte van de opleidingsovereenkomst waarbij arbeidsprestaties worden verricht wordt gelijkgesteld met de uitvoering van de arbeidsovereenkomst;
2° er zijn geen vergoedingen voor tijdelijke arbeidsongeschiktheid verschuldigd;
3° de tussenkomst in de kosten van geneeskundige verzorging is beperkt tot het aandeel van de kosten die nodig zijn ingevolge het arbeidsongeval en die ten laste zijn van de getroffene, na de op grond van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, verleende tussenkomst;
4° het basisloon voor de berekening van de vergoedingen wegens een blijvende arbeidsongeschiktheid of het overlijden van de getroffene wordt vastgesteld op 12 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 10, 095; Inwerkingtreding : 01-01-2020>
(2)<W 2024-03-21/22, art. 11, 104; Inwerkingtreding : 01-04-2022>
HOOFDSTUK V_ Toezicht en strafbepalingen.
Afdeling I_ Toezicht.
```

### accidents-at-work-act-1971 p-111f57f2e3a88c47f1481e90 (context by lk-58d28642-49c5-4378-ae0b-07f8f46f1b93)

```text
Art. 87.<W 1996-04-29/32, art. 22, 023; Inwerkingtreding : 10-05-1996> [Onverminderd de plichten van de officieren van gerechtelijke politie [2 en van de sociaal inspecteurs van de Algemene Directie Toezicht op het Welzijn op het Werk van de Federale Overheidsdienst Werkgele-genheid, Arbeid en Sociaal overleg, op grond van het Sociaal Strafwetboek]2, houden uitsluitend de sociaal inspecteurs en de sociaal controleurs van [4 Fedris]4 toezicht op de toepassing van deze wet en van de ter uitvoering ervan genomen besluiten en verordeningen, alsmede op de verrichtingen van de verzekeringsondernemingen in verband met de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector en de uitvoeringsbesluiten van deze wet.] <W 2001-08-10/54, art. 27, 040; Inwerkingtreding : 17-09-2001>
[1 De inbreuken op de bepalingen van deze wet en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de bevoegdheden bedoeld in de artikelen 23 tot 39 van het Sociaal Strafwetboek wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
Voor de medische controle kan [3 Fedris]3 ook een beroep doen op geneesheren onder de voorwaarden en volgens de modaliteiten bepaald door de Koning.
[De geneesheren-inspecteurs van de algemene directie toezicht op het welzijn op het werk van de federale overheidsdienst Arbeid, Werk en Sociaal Overleg oefenen het toezicht uit op de in artikel 29 bedoelde erkende medische diensten.] <W 2006-07-13/68, art. 64, 052; Inwerkingtreding : 01-09-2006>
----------
(1)<W 2010-06-06/06, art. 56, 068; Inwerkingtreding : 01-07-2011>
(2)<W 2017-09-30/01, art. 18, 089; Inwerkingtreding : 01-07-2017>
(3)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
(4)<KB 2017-11-23/22, art. 102, 090; Inwerkingtreding : 01-01-2017>
```

### circular-2020-c-38-withholding-exemption-construction-teams p-89d32cf1a1c6ec516fdee619 (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4)

```text
Artikel 74
In artikel 2755, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 december 2015, worden de volgende wijzigingen aangebracht:
1° …
2° …
3° …
4° het artikel wordt aangevuld met een paragraaf 5 luidende:
'§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
Voor de ondernemingen bedoeld in het eerste lid, wordt een bruto-uurloon van minstens 13,75 euro gelijkgesteld met een ploegenpremie als bedoeld in § 1, eerste lid.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het bedrag bedoeld in het tweede lid wordt jaarlijks geïndexeerd overeenkomstig artikel 178, § 4.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-2a93c42ba04f64b9e369ae16 (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4)

```text
Artikel 75
Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 pct. van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-78e3f990d86dfb99d9e909a6 (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
V. Commentaar
```

### circular-2020-c-38-withholding-exemption-construction-teams p-7d8792875c46fbe584f8ba55 (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
1. Welke werkgevers komen in aanmerking voor deze steunmaatregel?
Om in aanmerking te komen voor deze steunmaatregel, moet de werkgever aan de volgende voorwaarden voldoen:
a. de werkgever is een onderneming waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat op locatie verrichten
b. de werkgever betaalt of kent aan de werknemers van de ploeg een bruto-uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage van minstens 13,75 euro toe (1); in dat geval wordt hij geacht aan de vereiste een ploegenpremie betaald of toegekend te hebben, te voldoen
c. de werkgever is schuldenaar van de bedrijfsvoorheffing op die premie krachtens artikel 270, eerste lid, 1°, WIB 92.
d. de werkgever houdt de bedrijfsvoorheffing volledig in op de bezoldigingen van de betrokken werknemers.
(1) Bedrag van toepassing voor 2018.
Dit bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24.12.1993 ter uitvoering van de wet van 06.01.1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30.03.1994 houdende sociale bepalingen voor de maand september 2017 (103,42).
Het geïndexeerd bedrag voor 2019 bedraagt 13,99 euro en voor 2020 14,19 euro.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; excerpt; retrieve the complete passage with source.passages)

```text
§ 5. Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aa
[... 3185 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### labour-charges-reduction-act-2022-03-28 p-943f579cb25197a054d3a7a0 (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; excerpt; retrieve the complete passage with source.passages)

```text
Art. 10. In artikel 2755 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen als volgt:
" § 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid of nachtarbeid en die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegen- of nachtarbeid gepresteerd uur ten minste 2 pct. doet toenemen. Een premie die vanaf 1 april 2024 wordt betaald of toegekend, kan bovendien voor de toepassing van deze paragraaf enkel als ploegenpremie worden aangemerkt indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel
[... 991 more characters]
```

### labour-charges-reduction-act-2022-03-28 p-8ee59ea2849ecd2a10535bf0 (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; excerpt; retrieve the complete passage with source.passages)

```text
[... 4519 characters before]
mie ontvangen";
4° paragraaf 3 wordt aangevuld met een lid, luidende:
"Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.";
5° paragraaf 4, zesde lid, wordt vervangen als volgt:
"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.";
6° paragraaf 4 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.";
7° paragraaf 5, eerste lid, tweede streepje wordt aangevuld met de woorden "die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;";
8° paragraaf 5, zesde lid, wordt vervangen als volgt:
"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.";
```

### labour-charges-reduction-act-2022-03-28 p-672fc47719ba69b5ba8196ff (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
9° paragraaf 5 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.".
```

### labour-charges-reduction-act-2022-03-28 p-2f063f58156e46bcdaf8b45b (cited by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
Art. 11. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022.
Afdeling 4. - Wijzigingen aan de overige vrijstellingsstelsels van doorstorting
```

### labour-charges-reduction-act-2022-03-28 p-5125036e2e6fad014319bce3 (context by lk-7914444d-08c2-42bc-9745-c5131d69cde4, lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
Art. 12. Artikel 2753, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"De in dit artikel bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is, wordt ingehouden.".
```

### chamber-55-3697-016 p-059090954e39b48ec5ed646a (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
pondantes seront incluses dans l’arrêté royal et entreront op 1 januari van het volgende kalenderjaar;
en vigueur le 1er janvier de l’année civile suivante;
3° un arrêté royal regroupe plusieurs autorisations et 3° het koninklijk besluit groepeert alle toelatingen en
exclusions qui entrent en vigueur l’année civile suivante.”. uitsluitingen die het volgende kalenderjaar in werking
treden.”.
```

### chamber-55-3697-016 p-bd4844c9e4edad93d06c6c83 (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 183 (ancien art. 180) Art. 183 (vroeger art. 180)
À l’article 4, § 1er, de la même loi, modifié en dernier In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd
lieu par la loi du 1er avril 2022, les modifications suivantes door de wet van 1 april 2022, worden de volgende wij-
sont apportées: zigingen aangebracht:
1° le a) est remplacé par ce qui suit: 1° de bepaling onder a) wordt vervangen als volgt:
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 125
“a) n’est pas employé auparavant ou en plus dans le “a) niet voorafgaandelijk, noch bijkomend is tewerk-
cadre d’un autre contrat de travail ou une affectation sta- gesteld onder een andere arbeidsovereenkomst of
tutaire avec l’employeur pour lequel il exerce le flexi-job;”; statutaire aanstelling bij de werkgever bij wie hij de
flexi-job uitoefent;”;
2° il est complété par le e), rédigé comme suit: 2° er wordt aangevuld met de bepaling onder e),
luidende:
“e) n’est pas employé par une entreprise affiliée, “e) niet is tewerkgesteld bij een onderneming die
au sens de l’article 1.20 du Code des sociétés et des verbonden is, zoals gedefinieerd in artikel 1.20 van het
associations, à l’entreprise avec laquelle il a un contrat Wetboek van Vennootschappen en Verenigingen, aan
de travail pour un emploi d’au moins 4/5e d’un temps de onderneming waarbij men een arbeidsovereenkomst
plein d’une personne de référence du secteur.”; heeft voor een tewerkstelling van minimaal 4/5e van een
voltijdse job van een referentiepersoon van de sector.”;
3° Le paragraphe 1er est complété par un alinéa rédigé 3° Paragraaf 1 wordt aangevuld met één lid, luidende:
```

### chamber-55-3697-016 p-e7f5ea724aa03a6d17323d7a (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
comme suit:
“Les personnes qui ont occupé les 4/5es d’un emploi “Personen die in T-3 4/5de van een voltijdse job van
à temps plein en T-3 d’une personne de référence du een referentiepersoon van de sector waarin de 4/5de te-
secteur dans lequel sont effectués les 4/5es de l’emploi werkstelling wordt gepresteerd werkten en in T-4 voltijds
et ont travaillé à temps plein en T-4 ne peuvent pas werkten, kunnen geen flexi-job uitoefenen in T en T+1.”.
exercer un flexi-job en T et T+1.”.
```

### chamber-55-3697-016 p-a0846ef8020a4e561844be32 (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 184 (ancien art. 181) Art. 184 (vroeger art. 181)
À l’article 5 de la même loi, modifié en dernier lieu par In artikel 5 van dezelfde wet, laatstelijk gewijzigd
la loi du 16 octobre 2023, les modifications suivantes bij de wet van 16 oktober 2023, worden de volgende
sont apportées: wijzigingen aangebracht:
1° le paragraphe 1er est complété par la phrase suivante: 1° paragraaf 1 wordt aangevuld met de volgende zin:
“Il ne peut excéder 150 pourcents du salaire minimum “Het mag niet meer bedragen dan 150 procent van
de base visé au paragraphe 2, sauf si un plafond différent het minimale basisloon zoals bepaald in paragraaf 2,
est fixé par une convention collective de travail rendue tenzij een ander maximum is vastgesteld bij een door
obligatoire par le Roi.”; de Koning algemeen verbindend verklaarde collectieve
arbeidsovereenkomst.”;
2° le paragraphe 2 est remplacé par ce qui suit: 2° paragraaf 2 wordt vervangen als volgt:
“§ 2. Le salaire de base visé à l’article 3, 2°, est au “§ 2. Het basisloon als bedoeld in artikel 3, 2°, is
moins égal au salaire horaire déterminé sur base du minimaal gelijk aan het uurloon bepaald op basis van
salaire barémique applicable à la fonction exercée par le het baremieke loon dat geldt voor de door de flexi-
travailleur exerçant un flexi-job et fixé par une convention jobwerknemer uitgeoefende functie en dat is bepaald
collective de travail. door een collectieve arbeidsovereenkomst.
Pour les travailleurs exerçant un flexi-job qui ne sont Voor de flexi-jobwerknemers die niet onderworpen zijn
pas soumis à la loi du 5 décembre 1968 sur les conven- aan de wet van 5 december 1968 betreffende de col-
tions collectives de travail et les commissions paritaires, lectieve arbeidsovereenkomsten en de paritaire comités
le salaire de base est au moins égal au salaire horaire is het basisloon minimaal gelijk aan het uurloon bepaald
```

### cao-deposit-notice-2026-04-23 p-84e7a997708db3c0f5b5373e (context by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 199084/CO/1020600.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders en arbeidsters met uitzondering van de studenten aangegeven onder de werknemerscode 840, behorende tot het niet-rijdend personeel, met inbegrip van het garagepersoneel
- onderwerp : Invoering en verhoging van een maaltijdcheque en omzetting van de ecocheques
- vervanging van overeenkomst nummer 171618 van 20/01/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199085/CO/1400300.
PARITAIR SUBCOMITE VOOR DE VERHUIZING
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sectorale invoering of verhoging van de maaltijdcheque
- vervanging van overeenkomst nummer 197104 van 18/12/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199086/CO/1400500.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Aanvullende vergoeding ten laste van Constructiv bij een landingsbaan met 1/5de tijdskrediet
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (cited by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (context by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### pc124-wage-scales-cao-binding-2026-09-15 p-9d4962d4f1f47897d048447e (context by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2026-09-15 p-39be859d5fa10df36c3d8d33 (cited by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-129446ddbf8be24ffa04c06a (context by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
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
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199089/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2026-09-15 p-f2ccec3880456e06204156cf (cited by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202196
Publicatie van 7 oktober 2026
2026202196
```

### pc124-wage-scales-cao-binding-2026-09-15 p-075400cfd85e849c087911a7 (context by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :
"Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling.
Dit uurloon wordt ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "Basisbedrag" : het bedrag geldig op 1 april 2026;
- "Het nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- "Het aanvangsindexcijfer" : 98,935 (basisjaar 2025 = 100).".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2026-09-15 p-119270b42376ae94f319fa92 (cited by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-wage-scales-cao-binding-2026-09-15 p-2cff09d857b9eee8915077a1 (context by lk-88d4d8b6-8a11-4971-bbbc-9d3778da5457)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-10-07&lg_txt=N&numac_search=2026202196 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2026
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

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### constructiv-statutes-cao-2016 p-6a63f2ab013b8268ceac5ef5 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 33. De inning en de invordering van de Article 33. La perception et le recouvrement des
bijdragen bedoeld in artikel 29, 1 worden door de
0
cotisations visées à l'article 29, 1 sont effectuées
0
bij artikel 12 beoogde instelling verricht voor par l'organisme visé à l'article 12 pour le compte de
rekening van Constructiv, volgens de modaliteiten Constructiv, selon les modalités fixées par une
vastgesteld bij een afzonderlijke, bij koninklijk convention collective de travail, rendue obligatoire
besluit algemeen verbindend verklaarde collectieve par arrêté royal.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-ad198b86d5ec869709fced76 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 34. De bij artikel 33 beoogde bijdragen Article 34. Les cotisations visées à l'article 33
moeten worden gestort binnen de maand die volgt doivent être versées dans le mois qui suit le
op het kwartaal waarvoor ze verschuldigd zijn. trimestre pour lequel elles sont dues.
```

### constructiv-statutes-cao-2016 p-af848962cc9e76066b951561 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 35. Op de bijdragen die niet werden betaald Article 35. Les cotisations non payées dans le délai
binnen de bij artikel 34 vastgestelde termijnen dient fixé par l'article 34 donnent lieu au paiement par
de werkgever een bijdrageverhoging van 10% van l'employeur d'une majoration de cotisation de 10%
dit bedrag te betalen, alsook een verwijlintrest du montant dû et d'un intérêt de retard dont le taux
waarvan het percentage overeenstemt met het est celui prévu pour les cotisations de sécurité
voorziene percentage voor de sociale sociale en application de la loi du 27 juin 1969
zekerheidsbijdragen in toepassing van de wet van révisant l'arrêté-loi du 28 décembre 1944,
27 juni 1969 tot herziening van de besluitwet van 28 concernant la sécurité sociale des travailleurs.
december 1944 betreffende de sociale zekerheid L'intérêt de retard est dû à partir de l'expiration des
van de werknemers. De verwijlintrest is délais fixés à l'article 34 jusqu'au jour du paiement
verschuldigd vanaf het verstrijken van de bij artikel des cotisations.
34 vastgestelde termijnen tot op de dag waarop de
bijdragen worden betaald.
Titel VI - Controle Titre VI - Contrôle
```

### constructiv-statutes-cao-2016 p-e5a147b874f611703a4082a7 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la
bedoeld in artikel 29, 6 wordt verricht volgens de
0
cotisation visée à l'article 29, 6 est effectuée selon
0
modaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective
algemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant
arbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 21/23
forfaitaire bijdrage aan het Fonds voor d'existence des ouvriers de la construction.
bestaanszekerheid van de werklieden uit het
bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-20b82b7effd9930b440e4b17 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
§ 1. De financiering, toekenning en uitbetaling van § 1. Le financement, l'octroi et la liquidation des
de volgende sectorale voordelen: avantages sectoriels suivants:
1° aanvullende werkloosheidsuitkeringen; 1° les allocations complémentaires de chômage;
2° een bijzondere aanvullende vergoeding die 2° une indemnité complémentaire spéciale
wordt toegekend aan de arbeiders die werkloos octroyée aux ouvriers qui ont été mis en
werden gesteld wegens vorst of blijvende chômage pour cause de gel ou de neige
sneeuw; persistante;
3° een vakantiegeld aan sommige invalide 3° un pécule de vacances à certains ouvriers
arbeiders; invalides;
4° een financiële tegemoetkoming in geval van 4° une intervention financière en cas d'accidents
arbeidsongevallen met ernstige of dodelijke de travail graves ou mortels, de maladie
afloop, beroepsziekte en gewone ziekte of een professionnelle et de maladie ordinaire ou
ongeval van gemeen recht; d'accident de droit commun;
5° een promotievergoeding-bouw; 5° une indemnité de promotion à la construction;
6° een aanvullende uitkering aan de bejaarde 6° une indemnité complémentaire aux ouvriers
arbeiders (werkloosheid met bedrijfstoeslag); âgés (chômage avec complément
d'entreprise);
T' een aanvullende sociale uitkering aan de T" Une allocation sociale complémentaire aux
bejaarde arbeiders die inactief blijven; ouvriers âgés restant en inactivité;
8° de compensatie aan sommige werkgevers van 8° la compensation à certains employeurs du
```

### constructiv-statutes-cao-2016 p-40dffca648e5aec42a633ed7 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
het gewaarborgd loon dat verschuldigd is aan salaire garanti da aux ouvriers en cas
de arbeiders in geval van d'incapacité de travail résultant d'une maladie
arbeidsongeschiktheid die het gevolg is van ou d'un accident de droit commun;
ziekte of een ongeval van gemeen recht;
go de weerverletzegels en de getrouwheidszegels; go les timbres-intempéries et les timbres-fidélité;
10° een forfaitaire bezoldiging voor de rustdagen 10° une rémunération forfaitaire pour les jours de
die worden toegekend in uitvoering van de repos octroyés en exécution de la réduction
arbeidsduurvermindering; de la durée du travail;
11° een jaarlijkse pensioenrente en voordelen voor 11° une rente annuelle de pension et d'avantages
de weduwen in het kader van de pour les veuves dans le cadre du régime
overgangsregeling inzake pensioen ten transitoire en matière de pension en faveur
voordele van de arbeiders van de bouwsector; des ouvriers de la construction;
12° een sociaal voordeel aan de arbeiders 12° un avantage social aux ouvriers affiliés à l'une
aangesloten bij één van de in het Paritair des organisations syndicales représentées au
Comité voor het bouwbedrijf vertegenwoordigde sein de la Commission paritaire de la
werknemersorganisaties; construction;
13° een medisch plan ten voordele van de actieve 13° un plan médical en faveur des ouvriers actifs
arbeiders van de bouwsector; de la construction;
14° een hospitalisatieverzekering ten voordele van: 14° une assurance hospitalisation en faveur:
a) de gezinsleden van de actieve arbeiders in a) des membres de la famille des travailleurs
```

### constructiv-statutes-cao-2016 p-0476b09bcd8887ddf5b60c39 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
de bouwsector; actifs du secteur de la construction;
b) de arbeiders van de bouwsector die een b) des ouvriers du secteur de la construction
stelsel van werkloosheid met bedrijfstoeslag qui bénéficient d'un régime de chômage
of een pensioen genieten en hun avec complément d'entreprise ou d'une
gezinsleden. pension et des membres de leur famille.
15° de financiële voordelen aan werkgevers en 15° les avantages financiers octroyés aux
arbeiders in het kader van vorming, opleiding, employeurs et aux ouvriers dans le cadre de
aanpassing, bij- en omscholing. la formation, l'adaptation, la spécialisation et
le recyclage.
Constructiv_statuten_30.06.2016 Constructiv _ statuts _ 30.06.2016 7/23
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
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
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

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

### pc124-stamps-cao-binding-2014-04-28 p-4f60a724d88a8bbba4cfa4dc (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 6. Conform artikel 20 van zijn statuten, belast het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" de vereniging zonder winstbejag "Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels" (afgekort PDOK) waarvan sprake in artikel 23 van bovengenoemde statuten, met de inning en invordering van de bij de artikelen 2 en 3 beoogde bijdragen.
```

### pc124-stamps-cao-binding-2014-04-28 p-f711a89b271cdc6bee447887 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 7. De in de artikelen 2 en 3 bedoelde bijdragen moeten driemaandelijks en uiterlijk op de laatste dag van de maand die volgt op het kwartaal worden gestort bij het in artikel 6 bedoelde inningsorganisme.
De betaling van de bijdragen mag uitsluitend geschieden via storting of overschrijving op het credit van de financiële rekening van het inningsorganisme, waarbij gebruik moet worden gemaakt van het overschrijvingsformulier dat het inningsorganisme in de loop van de 3e maand van elk kwartaal aan de in artikel 1 bedoelde werkgevers toestuurt. De datum van inschrijving op de rekening van het inningsorganisme geldt als betalingsdatum.
```

### pc124-stamps-cao-binding-2014-04-28 p-1a00101c8c722b916027fc0e (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 8. De bijdragen die niet werden betaald binnen de door artikel 7 vastgestelde termijn geven aanleiding tot de betaling door de werkgever van een bijdrageverhoging met 10 pct. van het verschuldigde bedrag en een verwijlintrest waarvan het percentage overeenstemt met wat is bepaald voor de sociale zekerheidsbijdragen in toepassing van de wet van 27 juni 1969 houdende herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. De verwijlintrest is verschuldigd vanaf het verstrijken van de door artikel 7 vastgestelde termijn, tot op de dag waarop de bijdragen werden betaald.
De bijdrageverhogingen en de verwijlintresten worden door het in artikel 6 bedoelde inningsorganisme geïnd voor rekening van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf".
```

### pc124-stamps-cao-binding-2014-04-28 p-962d5137c3ab114fce2480c5 (cited by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 9. De erkende sociale secretariaten van werkgevers beschikken over een termijn van 20 werkdagen vanaf het verstrijken van de in artikel 7, bedoelde termijn om aan het in artikel 6 bedoelde inningsorganisme de bijdragen te laten geworden die zij binnen de termijn van hun aangeslotenen hebben bekomen.
HOOFDSTUK IV. - Administratieve bepalingen
```

### pc124-stamps-cao-binding-2014-04-28 p-cea96cc76c8a7e296a9d3b4d (context by lk-debdbbd9-636a-471e-990f-5332f03f8214)

```text
Art. 10. Het in artikel 6 bedoelde inningsorganisme is belast met het vervaardigen van de documenten met de zegels die aan de arbeiders toekomen en waarvoor hun werkgever de bijdragen heeft gestort die hij in toepassing van hoofdstuk II van deze overeenkomst verschuldigd is voor alle kwartalen van het betrokken dienstjaar. Het maakt een document op per werkgever waarbij de arbeider in dienst geweest is in de loop van het betrokken dienstjaar. Voor ieder dienstjaar wordt een andere kleur gebruikt op het document.
De zegels vertegenwoordigen, conform de artikelen 2 en 3, 9 pct. van de bezoldiging voor de toekenning van getrouwheidszegels en 2 pct. van de bezoldiging voor de toekenning van weerverletzegels.
Het voormelde inningsorganisme is tevens belast met het opmaken van een document bestemd voor de werkgever dat een overzicht bevat van de uitgegeven zegels voor de arbeiders die bij hem in dienst waren tijdens het dienstjaar.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d0fe7b2ba960b90ab893cc41 (context by lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
Artikel 2755, WIB 92
```

### circular-2020-c-38-withholding-exemption-construction-teams p-7c4da57482dac34c321a12f2 (cited by lk-e43c62b9-0e40-4c9a-86ab-810506fca10b)

```text
8. Indien het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minder is dan 13,75 euro, maar de werkgever betaalt een ploegenpremie, kan deze dan aanspraak maken op deze steunmaatregel?
Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-c4bf7784f5dbe85ee5e355b7 (context by lk-e43c62b9-0e40-4c9a-86ab-810506fca10b, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
9. Moet het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro zijn?
Neen. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage hoeft niet voor elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro (voor indexering) te zijn. De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een werknemer C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A, B en C een ploeg van minstens 2 personen.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt enkel voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van werknemer C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d8e185b8e10a58ba4ad6e96a (cited by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
10. Voor welke werknemers kan de werkgever aanspraak maken op deze steunmaatregel?
De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie.
Het begrip 'werknemer' is hier niet beperkt tot de werknemers behorende tot categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002. Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking.
Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-58148b924d12bd322ea905a8 (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
11. Kan de werkgever deze steunmaatregel toepassen op de studenten en leerlingen in een alternerende opleiding die deel uitmaken van de ploeg?
Wanneer de werkgever aan een student (6) of leerling in een alternerende opleiding (7) een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van minstens 13,75 euro (voor indexering) betaalt of toekent, kan hij de steunmaatregel op hun bezoldigingen toepassen voor zover ze deel uitmaken van een ploeg van minstens twee andere personen die geen studenten of leerlingen in een alternerende opleiding zijn.
(6) Als bedoeld in titel VII van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
(7) Als bedoeld in artikel 1bis van het koninklijk besluit van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
Concreet betekent dit dat er in twee stappen gewerkt wordt. In de eerste stap wordt nagegaan of er sprake is van een ploeg van minstens twee personen zonder rekening te houden met studenten en leerlingen in een alternerende opleiding.
Indien er sprake is van een ploeg, kan overgegaan worden naar de tweede stap: op wie mag deze steunmaatregel worden toegepast. De steunmaatregel mag toegepast worden op alle werknemers van de ploeg, met inbegrip van de studenten en leerlingen in een alternerende opleiding van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld 1
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een student C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A en B een ploeg van minstens 2 personen. Student C wordt buiten beschouwing gelaten, alhoewel hij tot de ploeg behoort.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van student C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
Voorbeeld 2
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een student C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 14,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A en B een ploeg van minstens 2 personen. Student C wordt buiten beschouwing gelaten, alhoewel hij tot de ploeg behoort.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt zowel voor de bezoldigingen van de werknemers A en B als voor de bezoldigingen van student C. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, bedraagt zowel de werknemers A en B als de student C immers minstens 13,75 euro.
Voorbeeld 3
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, en een student B met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 14,00 euro. De ploeg verricht werken in onroerende staat op locatie.
Aangezien de ploeg slechts bestaat uit één werknemer is niet voldaan aan één van de voorwaarden om te kunnen spreken van een onderneming waarin ploegenarbeid wordt verricht.
Bijgevolg kan de werkgever deze vrijstelling van doorstorting van de bedrijfsvoorheffing niet toepassen, noch op de bezoldigingen van werknemer A, noch op de bezoldigingen van student B.
```


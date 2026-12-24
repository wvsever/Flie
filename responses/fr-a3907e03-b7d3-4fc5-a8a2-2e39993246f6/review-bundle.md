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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-2546ea74-f07b-4fe1-9372-66e6d8712618

- inputSha256: `191aed7b3ff2407eee7182797e64776523248c5a1d6c88041d374fde51e6a28f`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3-art-11/p-12381e6771dbaefc175b402f (context), vat-royal-decree-3-art-11/p-4c030a206dff641513de81f4 (cited), vat-royal-decree-3-art-11/p-1126ccfce99954f069aca971 (cited), vat-royal-decree-3-art-11/p-47caf992bb131045c1887ba3 (context), vat-royal-decree-3-art-11/p-91c6198c794d868d8019a709 (cited), vat-royal-decree-3-art-11/p-d41f1ff5f934c7ade74cc0d8 (context), vat-royal-decree-3-art-11/p-98c91985ee25e255f4eaa374 (context), vat-royal-decree-3-art-11/p-192eafa64b7d7e5070365f5f (cited), vat-royal-decree-3-art-11/p-bc16b79389ec2e5d31836c82 (cited), vat-royal-decree-3-art-11/p-5c6405b870dba364e244d001 (context), vat-royal-decrees-fisconet-collection-2026-02/p-826264454d782fa2f5efc149 (context), vat-royal-decrees-fisconet-collection-2026-02/p-a4be06d38c64d7130fcc279e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-345ce01aefb74d5328c96345 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-67cebad436c0141ae6b6ff48 (context), vat-royal-decrees-fisconet-collection-2026-02/p-b91e61049310f3d04325f324 (context), vat-royal-decrees-fisconet-collection-2026-02/p-c4e67538d675d6755c3383f6 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2546ea74-f07b-4fe1-9372-66e6d8712618","kind":"obligation","title":"Royal decree no. 3 art. 11 §§ 4-5 (current text from 1 January 2024): a taxable person that deducted VAT on immovable capital goods keeps the books, invoices, contracts, bank statements and other documents of VAT Code art. 60, §§ 1 and 4 on the art. 9, § 2 operations for 15 years and on the art. 9, § 3 operations for 25 years, and keeps a capital-goods table for each asset until 10 years after its revision period ends","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3-art-11","passageId":"p-4c030a206dff641513de81f4","quote":"is gehouden de boeken, de stukken, de facturen, de contracten, de rekeninguittreksels en de andere stukken, vermeld in artikel 60, §§ 1 en 4, van het Wetboek met betrekking tot de handelingen opgesomd in artikel 9, § 2, tweede lid, gedurende vijftien jaar te bewaren."},{"id":"e2","sourceId":"vat-royal-decree-3-art-11","passageId":"p-4c030a206dff641513de81f4","quote":"Die termijn bedraagt vijfentwintig jaar voor de boeken, documenten, facturen, contracten, stukken, rekeninguittreksels en andere documenten die betrekking hebben op de handelingen opgesomd in artikel 9, § 3."},{"id":"e3","sourceId":"vat-royal-decree-3-art-11","passageId":"p-4c030a206dff641513de81f4","quote":"beginnen te lopen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, hun datum wat stukken betreft of het laatste jaar waarin een geïnformatiseerd systeem als bedoeld in artikel 60, § 4, derde lid, van het Wetboek, wordt gebruikt."},{"id":"e4","sourceId":"vat-royal-decree-3-art-11","passageId":"p-4c030a206dff641513de81f4","quote":"De bewaringstermijn begint evenwel te lopen vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen, wanneer dat tijdstip valt na die welke worden bepaald in het derde lid."},{"id":"e5","sourceId":"vat-royal-decree-3-art-11","passageId":"p-1126ccfce99954f069aca971","quote":"De belastingplichtige houdt een tabel van zijn bedrijfsmiddelen, die het mogelijk maakt de aftrek en de herzieningen die hij heeft verricht te controleren."},{"id":"e6","sourceId":"vat-royal-decree-3-art-11","passageId":"p-1126ccfce99954f069aca971","quote":"moet de tabel betreffende een bepaald bedrijfsmiddel worden bewaard gedurende een tijdvak van tien jaar te rekenen vanaf het verstrijken van het in artikel 9 van dit besluit bedoelde herzieningstijdvak."},{"id":"e7","sourceId":"vat-royal-decree-3-art-11","passageId":"p-91c6198c794d868d8019a709","quote":"Art. 11, met ingang van 01.01.2024 (actuele versie) [§ 5, tweede lid, werd gewijzigd (Art. 27, KB 17.12.2023"},{"id":"e8","sourceId":"vat-royal-decree-3-art-11","passageId":"p-192eafa64b7d7e5070365f5f","quote":"Die termijn bedraagt vijfentwintig jaar"},{"id":"e9","sourceId":"vat-royal-decree-3-art-11","passageId":"p-bc16b79389ec2e5d31836c82","quote":"gedurende een tijdvak van tien jaar te rekenen vanaf het verstrijken"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a4be06d38c64d7130fcc279e","quote":"1° les opérations qui tendent ou concourent à l'érection de bâtiments ou fractions de bâtiments ;"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-345ce01aefb74d5328c96345","quote":"conditions de l'article 44, § 3, 2°, d), du Code."},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c4e67538d675d6755c3383f6","quote":"Article 9\nTexte à partir du 20.02.2026"}],"actor":{"text":"Taxable person that deducted VAT on immovable capital goods; and every taxable person with capital goods for the table.","evidenceIds":["e1","e5"]},"action":{"text":"Keeps the art. 60 documents for 15 or 25 years and keeps a capital-goods table allowing control of deductions and revisions.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"15 years for documents on the operations listed in art. 9, § 2, second paragraph (in the 2026 text of art. 9 these include operations leading to the erection of buildings); 25 years for those listed in art. 9, § 3 (in the 2026 text of art. 9, buildings let under VAT Code art. 44, § 3, 2°, d)).","evidenceIds":["e1","e2","e10","e11"]}],"timing":[{"text":"Retention runs from 1 January of the year after closure (books), the document date (documents) or the last year an electronic system is used; or from 1 January of the year the capital good was put into use if later.","evidenceIds":["e3","e4"]},{"text":"The capital-goods table for an asset is kept 10 years from the end of its art. 9 revision period.","evidenceIds":["e6","e9"]},{"text":"Current text from 1 January 2024 (§ 5, second paragraph, amended by the royal decree of 17 December 2023).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"15 years; 25 years; table: revision period plus 10 years.","evidenceIds":["e1","e2","e6"]}],"limitations":["Research package rq-8f5cd8b55620de417bf4c55438189a9c.","Source: royal decree no. 3, art. 11, as published on FisconetPlus in Dutch with its version history (vat-royal-decree-3-art-11). The passages have no version ID; dates are the publisher's version notes, not verified against the Belgian Official Gazette.","The art. 9 lists are read from the French unofficial collection (art. 9 text from 20 February 2026, passages p-a4be06d38c64d7130fcc279e and p-345ce01aefb74d5328c96345 outside this package); whether the art. 11, § 4 references fit that new numbering was not verified. VAT Code art. 60 (general retention period) was not read in this batch. Passages p-192eafa64b7d7e5070365f5f and p-bc16b79389ec2e5d31836c82 repeat the current text.","For Flie: if Flie ever stores purchase invoices or contracts for a company building, retention may be far longer than the general period; Flie should let the company set retention, not decide it. Flie keeps no capital-goods table.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e12"],"note":"Royal decree no. 3: art. 11 §§ 4-5 is the text from 1 January 2024, but the record also relies on art. 9 in the text from 20 February 2026. The later date is taken; the rule applied before with an earlier art. 9. The art. 9 date comes from a secondary copy of the FisconetPlus text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-578ec010-1571-452a-9805-6a8fc1669490

- inputSha256: `46eb98ab274bf0aeb377cb899c5bf331c0e639e7a38e196c98acb9dd672ada07`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3-art-11/p-6547d7263a68886c0ae294bd (cited), vat-royal-decree-3-art-11/p-a0d77632d5f05072552e37c8 (cited), vat-royal-decree-3-art-11/p-1acb7de00f5537b2c2db499c (cited), vat-royal-decree-3-art-11/p-12381e6771dbaefc175b402f (cited), vat-royal-decree-3-art-11/p-4c030a206dff641513de81f4 (context), vat-royal-decree-3-art-11/p-3b13ab2f2ede16e991c33759 (context), vat-royal-decree-3-art-11/p-6060ee94b0e4b29c03b2b0bd (cited), vat-royal-decree-3-art-11/p-646a31d4fdecff5ad062d0ee (cited), vat-royal-decree-3-art-11/p-1c8d81632ff01df9cfb20557 (cited), vat-royal-decree-3-art-11/p-98c91985ee25e255f4eaa374 (cited), vat-royal-decree-3-art-11/p-192eafa64b7d7e5070365f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-578ec010-1571-452a-9805-6a8fc1669490","kind":"obligation","title":"Royal decree no. 3 art. 11 §§ 1-3 (current text from 1 January 2024): revision of deductions on capital goods is made at one fifth, one fifteenth or one twenty-fifth of the deducted tax for each year with a change of use, with a remaining-tax/remaining-years fraction in the art. 9, § 4 case and in one go for the remaining years when the good is fully used privately or for non-deductible operations","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3-art-11","passageId":"p-6547d7263a68886c0ae294bd","quote":"(Actuele tekst, met ingang van 01.01.2024)"},{"id":"e2","sourceId":"vat-royal-decree-3-art-11","passageId":"p-a0d77632d5f05072552e37c8","quote":"wordt verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt."},{"id":"e3","sourceId":"vat-royal-decree-3-art-11","passageId":"p-a0d77632d5f05072552e37c8","quote":"1° in de teller: het totale bedrag van de in aftrek gebrachte belasting dat nog niet aan herziening werd onderworpen op het moment van de wijziging in het gebruik;"},{"id":"e4","sourceId":"vat-royal-decree-3-art-11","passageId":"p-a0d77632d5f05072552e37c8","quote":"2° in de noemer: het aantal nog niet verlopen jaren van de herzieningstermijn van vijfentwintig jaar op het moment van de wijziging in het gebruik."},{"id":"e5","sourceId":"vat-royal-decree-3-art-11","passageId":"p-a0d77632d5f05072552e37c8","quote":"Wanneer het bedrijfsmiddel geheel wordt gebruikt voor privédoeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, wordt de herziening in eenmaal verricht, voor het jaar waarin de wijziging in het gebruik intreedt en voor de nog te lopen jaren."},{"id":"e6","sourceId":"vat-royal-decree-3-art-11","passageId":"p-1acb7de00f5537b2c2db499c","quote":"wordt ieder jaar verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste volgens het geval, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, overeenkomstig de regelen gegeven door of ter uitvoering van de artikelen 12 tot 21 van dit besluit."},{"id":"e7","sourceId":"vat-royal-decree-3-art-11","passageId":"p-12381e6771dbaefc175b402f","quote":"wordt in eenmaal verricht voor het jaar waarin de oorzaak van de herziening zich heeft voorgedaan en voor de nog te lopen jaren van het herzieningstijdvak"},{"id":"e8","sourceId":"vat-royal-decree-3-art-11","passageId":"p-6060ee94b0e4b29c03b2b0bd","quote":"Artikel 11 (actuele versie)"},{"id":"e9","sourceId":"vat-royal-decree-3-art-11","passageId":"p-646a31d4fdecff5ad062d0ee","quote":"van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt."},{"id":"e10","sourceId":"vat-royal-decree-3-art-11","passageId":"p-1c8d81632ff01df9cfb20557","quote":"wordt ieder jaar verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste volgens het geval"},{"id":"e11","sourceId":"vat-royal-decree-3-art-11","passageId":"p-98c91985ee25e255f4eaa374","quote":"tot beloop, volgens het geval, van een vijfde, een vijftiende of een vijfentwintigste per jaar"}],"actor":{"text":"Taxable person that deducted VAT on capital goods (for example machinery, vehicles or buildings of a construction company).","evidenceIds":["e2"]},"action":{"text":"Revises the deduction in the cases of art. 10 by the fractions and methods of art. 11, §§ 1-3.","evidenceIds":["e2","e6","e7"]},"conditions":[{"text":"§ 1 applies to revisions under art. 10, § 1, 1° (change of use); § 2 to art. 10, § 1, 2° (pro rata changes, under arts. 12-21); § 3 to art. 10, § 1, 3° to 5° and § 2 (one-off revision).","evidenceIds":["e2","e6","e7"]}],"exceptions":[{"text":"In the art. 9, § 4, first paragraph, 2° case, the yearly revision equals the not-yet-revised tax divided by the remaining years of the 25-year period.","evidenceIds":["e3","e4"]},{"text":"If the capital good is used entirely for private purposes or non-deductible operations, the revision is made once for the year of the change and the remaining years.","evidenceIds":["e5"]}],"timing":[{"text":"Current text from 1 January 2024 according to the publisher; the source repeats the same §§ 1-3 under an \"actuele versie\" heading.","evidenceIds":["e1","e8","e9","e10","e11"]}],"quantities":[{"text":"1/5, 1/15 or 1/25 of the originally deducted tax per year, according to art. 9.","evidenceIds":["e2","e6","e11"]}],"limitations":["Research package rq-8f5cd8b55620de417bf4c55438189a9c.","Source: royal decree no. 3, art. 11, as published on FisconetPlus in Dutch with its version history (vat-royal-decree-3-art-11). The passages have no version ID; dates are the publisher's version notes, not verified against the Belgian Official Gazette.","Art. 10 (the revision cases) and art. 9 (which goods fall under 5, 15 or 25 years) are not part of this source; art. 9 as replaced from 20 February 2026 is covered by an earlier proposition on the Act of 10 February 2026. Passages p-646a31d4fdecff5ad062d0ee, p-1c8d81632ff01df9cfb20557 and p-98c91985ee25e255f4eaa374 repeat the current text.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e8"],"note":"Royal decree no. 3, art. 11: current text from 1 January 2024. Later than necessary: the archived history shows the wording of §§ 1-3 already from 27 May 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7150f264-36d1-46d6-8c2c-81ca3895f62b

- inputSha256: `ce249595501e7714e6e6c24259099e6ac9adea3399ed1cfd35482f0e636b00c2`
- dependencyDigests: `{}`
- passages: vat-royal-decree-8-art-1/p-00cdf85b4d72557923b5a90c (cited), vat-royal-decree-8-art-1/p-2c0af8c9ef0f8b6980a2dbcc (context), vat-royal-decree-8-art-1/p-5b4641c6302fd41791fb60a5 (context), vat-royal-decree-8-art-1/p-47ac64b366d7b02552d679c2 (cited), vat-royal-decree-8-art-1/p-bc7543e226cfb12a6c5be447 (context), vat-royal-decrees-fisconet-collection-2026-02/p-cd4fa8a25a78bf993ff5275b (context), vat-royal-decrees-fisconet-collection-2026-02/p-03cae56a61cb76b21432187a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2261853efaba55d4d8a53076 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7150f264-36d1-46d6-8c2c-81ca3895f62b","kind":"obligation","title":"Royal decree no. 8 art. 1 (text from 1 January 2026): VAT due with more than two decimals is rounded to the nearest cent (up when the third decimal is 5 or more); rounding is done per document on invoices and other Code documents and in the books, and per box in returns; for accounting reasons it may be done per item, per rate or otherwise; structured electronic invoices under VAT Code art. 53, § 2bis follow the rounding rules of the standards referred to in royal decree no. 1, art. 13ter","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"(Tekst met ingang van 01.01.2026)"},{"id":"e2","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"Wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, naargelang de derde decimaal 5 bereikt of 5 niet bereikt."},{"id":"e3","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"1° per stuk, telkens wanneer het bedrag van de belasting moet worden vermeld ofwel op een factuur of een ander stuk dat is opgemaakt ter uitvoering van het Wetboek, ofwel in één van de boeken bedoeld in artikel 14 van het koninklijk besluit nr. 1"},{"id":"e4","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"2° per vak naargelang van het geval in de artikelen 53, § 1, eerste lid, 2°, 53ter, 1°, en 53nonies, § 1, van het Wetboek bedoelde aangiften."},{"id":"e5","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"Om redenen van boekhoudorganisatie mag echter worden afgerond per goed of dienst, per tarief of anderzins, mits dat gebeurt conform het eerste lid."},{"id":"e6","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992"},{"id":"e7","sourceId":"vat-royal-decree-8-art-1","passageId":"p-47ac64b366d7b02552d679c2","quote":"Art. 1, met ingang van 01.01.2026 (Art.10 , KB 17.12.2025, B.S. 31.12.2025, pg. 99228, Numac: 2025009888)"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"de la directive 2014/55/UE telles que concrétisées dans le format Peppol BIS dans la version UBL ;"}],"actor":{"text":"Taxable person stating VAT on invoices, other documents, books or returns.","evidenceIds":["e3"]},"action":{"text":"Rounds VAT amounts with more than two decimals to the cent: up when the third decimal reaches 5, down otherwise.","evidenceIds":["e2"]},"conditions":[{"text":"Rounding level: per document on invoices and other Code documents and in the books of royal decree no. 1 art. 14; per box in the returns.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For accounting reasons, rounding per good or service, per rate or otherwise is allowed if done with the same rule.","evidenceIds":["e5"]},{"text":"Structured electronic invoices issued under VAT Code art. 53, § 2bis follow the rounding rules of the standards referred to in royal decree no. 1 art. 13ter (the European standard as implemented in Peppol BIS UBL) instead of the first to third paragraphs.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Text from 1 January 2026, inserted by art. 10 of the royal decree of 17 December 2025 (Official Gazette 31 December 2025) according to the publisher.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"Two decimals; threshold digit 5 at the third decimal.","evidenceIds":["e2"]}],"limitations":["Research package rq-60fe64a258a3ab3804725ddb873bfd96.","Source: royal decree no. 8 of 12 March 1970, art. 1, as published on FisconetPlus in Dutch with its version history (vat-royal-decree-8-art-1). The passages have no version ID; dates are the publisher's version notes, not verified against the Belgian Official Gazette.","Evidence e8 (royal decree no. 1 art. 13ter, French unofficial collection) is outside this package and only resolves the reference. The Peppol BIS rounding rules themselves are covered by Peppol propositions (technical specification, not law). The guidance proposition on circular 2026/C/65 (lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068) reads the same change; it is guidance, not law.","For Flie: invoice VAT for display and exports should round per invoice (or per line or rate if the company chooses) half-up to the cent; structured e-invoices must follow the Peppol BIS calculation. Flie must not claim its file is a valid structured e-invoice without validation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e7"],"note":"Royal decree no. 8, art. 1: text from 1 January 2026, set by the royal decree of 17 December 2025, art. 10. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23

- inputSha256: `70a1a95e4ab9afa6b1144657fd99050004407137ad86273b972627c07794c630`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (context), wage-protection-act-1965/p-babc0833fd791adb135df614 (cited), wage-protection-act-1965/p-f78b273552aebf88e0222b80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23","kind":"exception","title":"Wage Protection Act art. 15bis: a foreign employer posting workers to Belgium is exempt from the Belgian pay statement for a period if it supplies its home-country pay documents (and a translation) on request; one year after the posting","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan Belgi"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in Belgi"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening en/of;"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"een vertaling, hetzij in "},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"n van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"zijn de werkgevers ertoe gehouden, gedurende een periode van "},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"n jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.]1"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"Na afloop van de door de Koning krachtens"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"Het huidige artikel is niet van toepassing op werkgevers die"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"(2)<W 2022-06-19/01, art. 18, 034; Inwerkingtreding : 11-07-2022>"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"kunnen op papieren drager of in elektronische vorm worden bezorgd."}],"actor":{"text":"A foreign employer with substantial activities abroad that temporarily employs posted workers in Belgium.","evidenceIds":["e1","e2"]},"action":{"text":"Is exempt from drawing up the Belgian pay statement during a period set by the King, if it gives the designated officials, on request, a copy of its home-country pay documents comparable to the pay statement and/or a translation into a national language or English.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"The King may, on conditions he sets, exempt employers from supplying the documents, given the limited duration or special nature of their activities in Belgium. The documents may be supplied on paper or electronically.","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"If the documents are not supplied when requested, the employer must draw up and keep the art. 15 pay statement; posted road-transport drivers fall under art. 15ter instead.","evidenceIds":["e9","e11"]}],"timing":[{"text":"After the employment period, the employer must supply those documents on request for one year.","evidenceIds":["e7","e8"]},{"text":"After the period set by the King, the Belgian pay statement is required (§ 5). Per the Justel footnotes the text marked [1 (§§ 1 to 4 and 6) comes from the Act of 11 December 2016, in force 30 December 2016, and § 7 (road-transport drivers) from the Act of 19 June 2022, in force 11 July 2022. The article itself is older; its original 2006 text is recorded in lk-3dd49322-ad40-4a81-8a6f-caaf56c4e0bc.","evidenceIds":["e10","e12","e13"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-babc0833fd791adb135df614.","The royal decree of 1 April 2007, art. 1, sets the exemption period of § 2 at twelve months (lk-68807b89-6824-4d1a-b598-95191d8e276a).","For Flie: relevant when a Belgian company uses a foreign subcontractor whose posted workers appear in site records (Limosa/posting context); Flie holds no pay documents.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e13"],"note":"Latest marker in the quoted parts of Art. 15bis of the Wage Protection Act of 12 April 1965 (Act of 19 June 2022, Art. 18). Most of the quoted text applies from 30 December 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73

- inputSha256: `0b9e789cfeeef280f032937ab7b2bdbdc9431007393e44f584a0825ab8b86a8a`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-29b7790595598ee3f96d4574 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-cd571fe52d5c5f6d690638b7 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2b813fd5b9b3d9befe825903 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-b8e88edc5c7610ac4c9c0897 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-7ca90971e458985a90e40bea (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-269b0977e8ee3fe20ae366da (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-ce6111fb78ffe2f0f65f3c0d (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-77820d8495111190ac66684c (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b91bdcdd744c87fab167c66b (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-55ca4c63df286185d5aa2895 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-07ea8aef7f68f6c4f6e0f9f2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-00cdacee434c2922e4c704be (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-79af082e491e321ae334be26 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-14d94cf26798ba71a02731fa (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-2f6139dd790f359fa7d47cfd (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-8b1f74bf98c2b0089274eb18 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-eb978c2e47064ac253163d52 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-f37b8afe4cb32f7085145de3 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-77ec579d288518a9bd90474a (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-98faba5fa9e37dac0ba1290f (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-194f38ed58888df65fdba1fa (context), walloon-road-works-decree-2009/p-fb9ebfdd854912efccdaada2 (context), walloon-road-works-decree-2009/p-a63abf4eb48dedac3c1ec60a (cited), walloon-road-works-decree-2009/p-287b1870deec34dc12ea2c8e (context), walloon-road-works-decree-2009/p-596ddc6366f88d14d01a0f81 (context), walloon-road-works-decree-2009/p-6567be951cbce0935e99ad27 (cited), walloon-road-works-decree-2009/p-08b6695fe3efa09dc8be5851 (cited), walloon-road-works-decree-2009/p-24f20a5f29e08c79c934745e (cited), walloon-road-works-decree-2009/p-bdb9f325422c55b5d2967860 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-57522cf34ed07404e7695a62 (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-ab54ff10f9ee5baae002281b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-0f100c1f45734f48fc8b2d6b (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-dbf1257e00c5cbac6cddcc4e (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-a60b5f46fa429bf26afa7d1b (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-9d8673f5f673256b2e164d60 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-ec7fee2b29c314e6d8eb0a88 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-e41718f4aa6761e0bc707540 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-44d8c35bf6ddc452d4ecbc9e (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-877545d8c479ece2b5b89a66 (context), walloon-road-works-decree-2009/p-40e96fd45bc9b0f656a38d99 (context), walloon-road-works-decree-2009/p-141e0df94b7c6c6b0fa4d4c0 (cited), walloon-road-works-decree-2009/p-0620ab8c13c49fc2b51e1d28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73","kind":"deadline","title":"Walloon per-site guarantee for sites under, on or above roads or watercourses: unless the manager and the authorisation beneficiary agree another form of guarantee or a global annual guarantee of the cable and pipe managers covers the site, the authorisation beneficiary (including persons exempt from prior authorisation under the exemptions regulation, who are treated as beneficiaries for art. 29 of the decree) constitutes EUR 8 per m² of site surface at the latest five days before works start (as soon as possible if urgent), proves it to the manager with one of five listed documents, and asks release at the end of the site (technical regulation of 20 March 2015, arts. 13-15)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-cd571fe52d5c5f6d690638b7","quote":"En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l'autorisation d'exécution de chantier"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-7ca90971e458985a90e40bea","quote":"peut être constitué d'ordre et pour compte des gestionnaires de câbles et de canalisations"},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-cd571fe52d5c5f6d690638b7","quote":"La justification se donne selon le cas par la production au gestionnaire:"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-cd571fe52d5c5f6d690638b7","quote":"Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué"},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-77820d8495111190ac66684c","quote":"Het bewijs wordt geleverd door overlegging aan de beheerder van, naargelang het geval :"},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-b8e88edc5c7610ac4c9c0897","quote":"le cautionnement visé à l'article 29 du décret est constitué soit en numéraire ou en fonds publics, soit sous forme de cautionnement collectif"},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-cd571fe52d5c5f6d690638b7","quote":"au plus tard cinq jours avant le début des travaux et en cas d'urgence, il sera constitué dès que possible."},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-00cdacee434c2922e4c704be","quote":"au plus tard cinq jours avant le début des travaux"},{"id":"e9","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-2f6139dd790f359fa7d47cfd","quote":"Beginn der Arbeiten und im Dringlichkeitsfall so schnell wie möglich vom Inhaber der Genehmigung zur"},{"id":"e10","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-77820d8495111190ac66684c","quote":"uiterlijk vijf dagen vóór het begin van de werken"},{"id":"e11","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-f37b8afe4cb32f7085145de3","quote":"à la fin du chantier, le bénéficiaire de l'autorisation d'exécution de chantier introduit la demande de libération auprès du gestionnaire."},{"id":"e12","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-f37b8afe4cb32f7085145de3","quote":"dans les quinze jours qui suivent le jour de la réception de la demande."},{"id":"e13","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e14","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-cd571fe52d5c5f6d690638b7","quote":"Le montant s'élève à € 8/m² par surface de chantier."},{"id":"e15","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-00cdacee434c2922e4c704be","quote":"Le montant s’élève à S 8/m2 par surface de chantier."},{"id":"e16","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-2f6139dd790f359fa7d47cfd","quote":"Der Betrag beläuft sich auf S 8/m2 Baustellenfläche."},{"id":"e17","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-77820d8495111190ac66684c","quote":"Het bedrag bedraagt S 8/m2 per oppervlakte van de werf."},{"id":"e18","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-98faba5fa9e37dac0ba1290f","quote":"surface de chantier: elle est déterminée par la longueur du chantier multipliée par la largeur du domaine public"},{"id":"e19","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-b8e88edc5c7610ac4c9c0897","quote":"Il peut également être constitué par une garantie accordée par un établissement de crédit"},{"id":"e20","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-f37b8afe4cb32f7085145de3","quote":"Il joint à cette demande l'attestation délivrée par le Comité technique"},{"id":"e21","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-f37b8afe4cb32f7085145de3","quote":"a droit au paiement des frais exposés pour le maintien de la garantie"},{"id":"e22","sourceId":"walloon-road-works-decree-2009","passageId":"p-a63abf4eb48dedac3c1ec60a","quote":"personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier"},{"id":"e23","sourceId":"walloon-road-works-decree-2009","passageId":"p-6567be951cbce0935e99ad27","quote":"les travaux réalisés par le bénéficiaire doivent être couverts par un cautionnement destiné au recouvrement des frais exposés liés à la remise en état des lieux ou des frais exposés suite à la décision de recourir à des mesures d'office."},{"id":"e24","sourceId":"walloon-road-works-decree-2009","passageId":"p-08b6695fe3efa09dc8be5851","quote":"qui sont dispensés de la constitution de la garantie visée au §1er"},{"id":"e25","sourceId":"walloon-road-works-decree-2009","passageId":"p-24f20a5f29e08c79c934745e","quote":"Aucun cautionnement n'est constitué lorsque le maître d'ouvrage est le gestionnaire."},{"id":"e26","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-ab54ff10f9ee5baae002281b","quote":"Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret."},{"id":"e27","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Les chantiers et les types de chantiers visés à l'article 19 du décret sont dispensés de l'autorisation préalable d'exécution de chantier:"},{"id":"e28","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:"},{"id":"e29","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-b8e88edc5c7610ac4c9c0897","quote":"À défaut d'accord entre le gestionnaire et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de cautionnement"},{"id":"e30","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-269b0977e8ee3fe20ae366da","quote":"§3. Le cautionnement peut être constitué par chantier ou global c'est-à-dire couvrir l'ensemble des chantiers exécutés annuellement par le/les gestionnaire(s) de câbles et canalisations."},{"id":"e31","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement."},{"id":"e32","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement."},{"id":"e33","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-44d8c35bf6ddc452d4ecbc9e","quote":"relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009"},{"id":"e34","sourceId":"walloon-road-works-decree-2009","passageId":"p-141e0df94b7c6c6b0fa4d4c0","quote":"Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018"}],"actor":{"text":"The beneficiary of the site-execution authorisation, where a per-site guarantee is used; persons exempt from the prior authorisation under art. 4 of the exemptions technical regulation (urgent interventions, final judicial decisions, European Commission formal notices, and works of limited size or type subject only to prior information) are nonetheless treated as authorisation beneficiaries for art. 29 of the decree. The guarantee can be constituted on behalf of the cable and pipe managers.","evidenceIds":["e1","e2","e26","e27","e28","e33"]},"action":{"text":"Constitute the guarantee and justify it to the road or waterway manager by producing a deposit receipt of the Deposit and Consignment Office (or similar public body), a debit notice from the credit institution or insurer, a deposit acknowledgement of the State cashier, the original joint-surety deed endorsed by the Office, or the original commitment deed of the guaranteeing credit institution or insurer; the documents, signed by the depositor, state the beneficiary, the works covered and the cable or pipe managers concerned.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Absent another agreed form, the guarantee of art. 29 of the decree is constituted in cash or public funds, as a collective guarantee, or by a guarantee from a credit institution under the law of 25 April 2014.","evidenceIds":["e6","e19"]},{"text":"The beneficiary is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot (decree of 30 April 2009, art. 1, 12°); the guarantee serves to recover the costs of restoring the site or of measures taken by the manager of its own motion (decree art. 29, § 1).","evidenceIds":["e22","e23"]}],"exceptions":[{"text":"No guarantee is constituted when the client (maître d'ouvrage) is the road or waterway manager itself; a regulation of the Commission lists the sites and types of sites that do not, or only minimally, affect the road or watercourse and are exempt from the guarantee (decree art. 29, §§ 2 and 3).","evidenceIds":["e24","e25"]},{"text":"The guarantee may instead be global, covering all sites carried out annually by the cable and pipe manager(s), who then justify it to the manager once a year; the per-site rules then do not apply to the site (regulation arts. 13 § 3 and 14 § 2). Another form of guarantee may also be agreed between the manager and the beneficiary (art. 13 § 1).","evidenceIds":["e29","e30","e31"]}],"timing":[{"text":"At the latest five days before the works begin; in an emergency, as soon as possible.","evidenceIds":["e7","e8","e9","e10"]},{"text":"At the end of the site the beneficiary asks the manager for release, attaching the certificate of the Technical Committee (art. 35, § 2 of the decree); the manager releases within fifteen days of receiving the request, after which the beneficiary may claim the costs of keeping a bank or insurance guarantee. Handing over the certificates of arts. 35 and 38 of the decree also entails release of the guarantee (regulation art. 16).","evidenceIds":["e11","e12","e20","e21","e32"]},{"text":"Wallex shows the approving decree in force from 12 September 2015.","evidenceIds":["e13"]}],"quantities":[{"text":"EUR 8 per m² of site surface; the site surface is the length of the site multiplied by the width of the public domain.","evidenceIds":["e14","e15","e16","e17","e18"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex French consolidation, shown in force from 1 January 2021); its arts. 1, 8, 16, 17, 23 and 29 were read in a second reading on 9 December 2026, the rest was not. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","The German quote cited for the deadline continues a sentence whose start ('spätestens fünf Tage vor') is on the previous line of the gazette extraction. Under art. 1, 12° of the decree the beneficiary is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot; a contractor working for a cable or pipe manager or another client is the beneficiary if it holds the authorisation itself, and, under art. 5 of the exemptions technical regulation of 20 March 2015 (approved by the Walloon government decree of 16 July 2015, archived as walloon-site-coordination-exemptions-decree-2015-07-16-fr), also if it carries out works exempt from the prior authorisation under art. 4 of that regulation, since such persons are treated as beneficiaries for art. 29; which person that is on a given site depends on the facts. The archived exemptions regulation concerns arts. 10, 12 and 19 of the decree, not art. 29 § 2; whether a Commission regulation listing the sites exempt from the guarantee under art. 29 § 2 has been adopted was not found in the archive and is unknown. The rate is the 2015 text; no indexation clause was found for it in art. 14 (art. 10 § 2 indexes only the coordination cost tariff).","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w6-fefa-a and -b) found that persons exempt from prior authorisation are treated as beneficiaries for art. 29 and that the agreed-form and global-guarantee alternatives were missing from the title. Verified in the exemptions regulation arts. 4-5 and the technical regulation arts. 13 §§ 1 and 3, 14 § 2 and 16: actor, title, exceptions, release timing and the limitation on art. 29 § 2 corrected; the earlier formal review no longer binds the new text.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e34","e13"],"note":"Latest start of the parts: arts. 29 to 42 of the Walloon decree of 30 April 2009 enter into force on 1 April 2018 (art. 52). The regulation is in force from 12 September 2015. The archived decree is the version from 1 January 2021; arts. 1 and 29 only mention the amending decree of 28 November 2013, but the change made in 2021 is not identified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-065097bf-9f3f-43ce-acb5-ca36382dd900

- inputSha256: `770bc0a64aacb94bdaac4cc2259fd55bb138bee76372c93bfd5655e18ffbe9ca`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-793166ac1a66d30500d4ce38 (context), welfare-act-1996/p-4c4f195cb5b9b3c697127bad (cited), welfare-act-1996/p-e2ec9ad838dd4c69a257e8b2 (context), welfare-act-1996/p-7985bb57406b3351fcb0090e (context), welfare-act-1996/p-af47c08c9983f10f9ad4547d (cited), welfare-act-1996/p-4d7bdb788b214917922b566a (context), welfare-act-1996/p-58d47721646ab0a598ada710 (context), welfare-act-1996/p-9a83cb625698d79f2bc76141 (cited), welfare-act-1996/p-275e1c909dcda59ab5456b44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-065097bf-9f3f-43ce-acb5-ca36382dd900","kind":"obligation","title":"Welfare Act art. 20, first paragraph: the principal, the project management in charge of execution or the project management in charge of control of execution organises the coordination of the work of the different contractors (and, where applicable, other parties involved) and their cooperation for safety and health on the site when they are on the site at the same time or succeed each other","actor":{"text":"The principal, the project management in charge of execution or the project management in charge of control of execution; the King decides in which cases the duty rests on which of them (art. 23, 2°).","evidenceIds":["e1","e5"]},"action":{"text":"Organises the coordination of the work of the different contractors and, where applicable, other parties involved, and the cooperation between them, with a view to safety and health on the site.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies when the contractors or other parties are on the site at the same time, or succeed each other on the site.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter V (arts. 15-33) entered into force on a date set by the King, noted by Justel as 1 August 1999.","evidenceIds":["e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which sites need a coordinator, plan or file in practice, and the detailed duties, are set by the royal decree of 25 January 2001 on temporary or mobile sites; it is archived (royal-decree-2001-01-25) but was not read for this record. Art. 19 or 23 lets the King distinguish works by size, complexity or risk.","LR5 improvement 2026-12-12: split from the compound record lk-06116ccd-4c63-45b6-a713-6ced03e0113a, which two independent blind reviews found joined the duties of several actors under arts. 16, 18, 20, 21 and 22. This successor holds the first paragraph of art. 20 only; the contractors' duty to cooperate (second paragraph) is a separate successor. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"De opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de uitvoering organiseert de co"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"rdinatie van de werkzaamheden van de verschillende aannemers en, in voorkomend geval, van de andere betrokkenen, evenals de samenwerking tussen deze verschillende aannemers, en in voorkomend geval, van de andere betrokkenen met het oog op de veiligheid en gezondheid op de bouwplaats wanneer :"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"zij zich gelijktijdig op de bouwplaats bevinden;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"zij elkaar op de bouwplaats opvolgen."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-af47c08c9983f10f9ad4547d","quote":"in welke gevallen de verplichtingen bedoeld in de artikelen 20 en 21 rusten op de opdrachtgever, in welke gevallen zij rusten op de bouwdirectie belast met de uitvoering van het bouwwerk en in welke gevallen ze rusten op de bouwdirectie belast met de controle op de uitvoering;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-06116ccd-4c63-45b6-a713-6ced03e0113a","evidenceIds":["e1"],"note":"Atomic successor: the art. 20, first paragraph duty to organise coordination and cooperation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-08-01","evidenceIds":["e7"],"note":"The note under article 101 of the Welfare Act of 4 August 1996 gives 1 August 1999 as the start of chapter V on temporary or mobile construction sites. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2100f673-04e9-455a-a614-13cd9878b0b7

- inputSha256: `350ffcdbb4bf5a9b7e49e48df22aa7ebb0b909341befd1ab5bafeea642609070`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-4c4f195cb5b9b3c697127bad (context), welfare-act-1996/p-e2ec9ad838dd4c69a257e8b2 (cited), welfare-act-1996/p-7985bb57406b3351fcb0090e (context), welfare-act-1996/p-af47c08c9983f10f9ad4547d (cited), welfare-act-1996/p-4d7bdb788b214917922b566a (context), welfare-act-1996/p-58d47721646ab0a598ada710 (context), welfare-act-1996/p-9a83cb625698d79f2bc76141 (cited), welfare-act-1996/p-275e1c909dcda59ab5456b44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2100f673-04e9-455a-a614-13cd9878b0b7","kind":"obligation","title":"Welfare Act art. 21: the principal, the project management in charge of execution or the project management in charge of control of execution appoints a safety and health coordinator for the execution phase for a site on which several contractors will work (point 2° repealed from 1 January 2014)","actor":{"text":"The principal, the project management in charge of execution or the project management in charge of control of execution; the King decides in which cases the duty rests on which of them (art. 23, 2°).","evidenceIds":["e1","e4"]},"action":{"text":"Appoints a safety and health coordinator for the execution phase of the structure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Required for a site on which several contractors will work.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter V (arts. 15-33) entered into force on a date set by the King, noted by Justel as 1 August 1999.","evidenceIds":["e5","e6"]},{"text":"Point 2° of art. 21 was repealed by the Act of 8 December 2013, art. 4, in force 1 January 2014.","evidenceIds":["e3"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which sites need a coordinator, plan or file in practice, and the detailed duties, are set by the royal decree of 25 January 2001 on temporary or mobile sites; it is archived (royal-decree-2001-01-25) but was not read for this record. Art. 19 or 23 lets the King distinguish works by size, complexity or risk.","LR5 improvement 2026-12-12: split from the compound record lk-06116ccd-4c63-45b6-a713-6ced03e0113a, which two independent blind reviews found joined the duties of several actors under arts. 16, 18, 20, 21 and 22. This successor holds art. 21 only. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-e2ec9ad838dd4c69a257e8b2","quote":"Art. 21.De opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de uitvoering :"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-e2ec9ad838dd4c69a257e8b2","quote":"rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk aan, voor een bouwplaats waarop verscheidene aannemers werkzaam zullen zijn;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-e2ec9ad838dd4c69a257e8b2","quote":"(1)<W 2013-12-08/07, art. 4, 026; Inwerkingtreding : 01-01-2014>"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-af47c08c9983f10f9ad4547d","quote":"in welke gevallen de verplichtingen bedoeld in de artikelen 20 en 21 rusten op de opdrachtgever, in welke gevallen zij rusten op de bouwdirectie belast met de uitvoering van het bouwwerk en in welke gevallen ze rusten op de bouwdirectie belast met de controle op de uitvoering;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-06116ccd-4c63-45b6-a713-6ced03e0113a","evidenceIds":["e1"],"note":"Atomic successor: the art. 21 appointment of the execution coordinator."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e3"],"note":"Article 21, 2° of the Welfare Act of 4 August 1996 was changed from 1 January 2014 (Act of 8 December 2013, article 4). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e

- inputSha256: `a3276c5225904d44e64bfdaf4c5a234b3f3d5663411e11a864ada48fbb7a9bb4`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-b8ea2f964374b7dad2e0b86b (context), welfare-act-1996/p-6104fb9b5639815bbabaa8b6 (cited), welfare-act-1996/p-793166ac1a66d30500d4ce38 (context), welfare-act-1996/p-58d47721646ab0a598ada710 (context), welfare-act-1996/p-9a83cb625698d79f2bc76141 (cited), welfare-act-1996/p-275e1c909dcda59ab5456b44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e","kind":"obligation","title":"Welfare Act art. 18: the safety and health coordinator for the design phase has in particular the tasks of coordinating the application of art. 17 (general prevention principles at design), drawing up or having drawn up the safety and health plan stating the rules applicable on the site, and compiling a file adapted to the structure with the safety and health information to be taken into account in later work (non-exhaustive list)","actor":{"text":"The safety and health coordinator for the design phase of the structure.","evidenceIds":["e1"]},"action":{"text":"Has in particular ('inzonderheid', so the list is not exhaustive) the tasks: (1) coordinating the application of art. 17; (2) drawing up or having drawn up a safety and health plan stating the rules applicable on the site, taking account where relevant of operating activities on the site, with specific measures for work in the categories set by the King; (3) compiling a file adapted to the characteristics of the structure with the safety and health information to be taken into account in any later work.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Chapter V (arts. 15-33) entered into force on a date set by the King, noted by Justel as 1 August 1999.","evidenceIds":["e5","e6"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which sites need a coordinator, plan or file in practice, and the detailed duties, are set by the royal decree of 25 January 2001 on temporary or mobile sites; it is archived (royal-decree-2001-01-25) but was not read for this record. Art. 19 or 23 lets the King distinguish works by size, complexity or risk.","Art. 17 (read as context): in the design phases the project management in charge of the design or its subcontractor and, where applicable, the principal apply the general prevention principles of arts. 5 and 15 to architectural, technical or organisational choices and to the planning and duration of works.","LR5 improvement 2026-12-12: split from the compound record lk-06116ccd-4c63-45b6-a713-6ced03e0113a, which two independent blind reviews found joined the duties of several actors under arts. 16, 18, 20, 21 and 22. This successor holds art. 18 only; it adds task 1° (coordinating art. 17) and states that the list is non-exhaustive. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-6104fb9b5639815bbabaa8b6","quote":"inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk heeft inzonderheid als opdracht :"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-6104fb9b5639815bbabaa8b6","quote":"de uitvoering van de bepalingen van artikel 17 te co"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-6104fb9b5639815bbabaa8b6","quote":"een veiligheids- en gezondheidsplan op te stellen of te laten opstellen, waarin de op de betrokken bouwplaats toepasselijke regels worden vermeld, eventueel rekening houdend met de exploitatiewerkzaamheden op de bouwplaats en waarin voorts specifieke maatregelen voorkomen met betrekking tot de werkzaamheden die behoren tot de door de Koning bepaalde categorie"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-6104fb9b5639815bbabaa8b6","quote":"een dossier samen te stellen dat is aangepast aan de kenmerken van het bouwwerk en waarin de voor de veiligheid en de gezondheid nuttige gegevens worden vermeld, waarmee bij eventuele latere werkzaamheden rekening moet worden gehouden."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-06116ccd-4c63-45b6-a713-6ced03e0113a","evidenceIds":["e1"],"note":"Atomic successor: the art. 18 tasks of the design coordinator."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-08-01","evidenceIds":["e6"],"note":"The note under article 101 of the Welfare Act of 4 August 1996 gives 1 August 1999 as the start of chapter V on temporary or mobile construction sites. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66967c4a-2c43-4501-8094-ca287970c5e8

- inputSha256: `f3acc24a3616017452d0e6999c722de7e57d8699ed837723253b2a7e7871a495`
- dependencyDigests: `{"lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e": "a3276c5225904d44e64bfdaf4c5a234b3f3d5663411e11a864ada48fbb7a9bb4", "lk-df097191-2fa8-40d5-a63f-bec5055cd9aa": "824fb869e94a5d82407c1a2f4a290be312d5d456e90ca66528df2553e1d982c7"}`
- passages: welfare-act-1996/p-e2ec9ad838dd4c69a257e8b2 (context), welfare-act-1996/p-7985bb57406b3351fcb0090e (cited), welfare-act-1996/p-af47c08c9983f10f9ad4547d (context), welfare-act-1996/p-58d47721646ab0a598ada710 (context), welfare-act-1996/p-9a83cb625698d79f2bc76141 (cited), welfare-act-1996/p-275e1c909dcda59ab5456b44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66967c4a-2c43-4501-8094-ca287970c5e8","kind":"obligation","title":"Welfare Act art. 22: the safety and health coordinator for the execution phase has in particular the tasks of coordinating the general prevention principles in planning, coordinating measures so that contractors apply the prevention principles and the safety and health plan, adapting the plan and the file as the works progress, organising cooperation, coordination and mutual information of contractors, coordinating checks on working procedures and taking the measures needed so that only authorised persons can enter the site (non-exhaustive list)","actor":{"text":"The safety and health coordinator for the execution phase of the structure.","evidenceIds":["e1","e2"]},"action":{"text":"Has in particular ('inzonderheid', so the list is not exhaustive) the tasks: (1) coordinating the general prevention and safety principles in technical or organisational choices for planning works or work phases and estimating their duration; (2) coordinating the relevant provisions so that contractors apply the general prevention principles of arts. 4, 5 and 15 coherently and apply the safety and health plan of art. 16, 2°; (3) making or having made adaptations to that plan and to the file of art. 18, 3° as the works progress and change; (4) organising the cooperation, coordination and mutual information of contractors, including successive ones; (5) coordinating checks on the correct application of working procedures; (6) taking the measures needed so that only authorised persons can enter the site.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"Chapter V (arts. 15-33) entered into force on a date set by the King, noted by Justel as 1 August 1999.","evidenceIds":["e10","e11"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which sites need a coordinator, plan or file in practice, and the detailed duties, are set by the royal decree of 25 January 2001 on temporary or mobile sites; it is archived (royal-decree-2001-01-25) but was not read for this record. Art. 19 or 23 lets the King distinguish works by size, complexity or risk.","For Flie: a site record could hold the plan and file references and the coordinator, and a check-in can show site access rules; the coordinator's access control is not something Flie can certify.","LR5 improvement 2026-12-12: split from the compound record lk-06116ccd-4c63-45b6-a713-6ced03e0113a, which two independent blind reviews found joined the duties of several actors under arts. 16, 18, 20, 21 and 22 and recorded only tasks 3° and 6° of art. 22 as conditions. This successor holds all six listed tasks of art. 22. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"De co"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk heeft inzonderheid als opdracht :"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"de tenuitvoerlegging te co"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"de eventuele aanpassingen aan te brengen in het veiligheids- en gezondheidsplan bedoeld in artikel 16"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"en het dossier bedoeld in artikel 18"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"of deze te laten aanbrengen naar gelang van de voortgang van de werken en de eventueel daarin aangebrachte wijzigingen;"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"rdinatie te organiseren van de aannemers, ook van die welke elkaar op de bouwplaats opvolgen, met het oog op de bescherming van de werknemers en de preventie van ongevallen en van beroepsmatige gezondheidsrisico's, alsmede de wederzijdse informatie;"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"de controle op de juiste toepassing van de werkprocedures te co"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-7985bb57406b3351fcb0090e","quote":"de nodige maatregelen te treffen opdat alleen bevoegde personen de bouwplaats kunnen betreden."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-06116ccd-4c63-45b6-a713-6ced03e0113a","evidenceIds":["e2"],"note":"Atomic successor: the art. 22 tasks of the execution coordinator."},{"type":"DEPENDS_ON","target":"lk-df097191-2fa8-40d5-a63f-bec5055cd9aa","evidenceIds":["e4"],"note":"Task 3° adapts 'het veiligheids- en gezondheidsplan bedoeld in artikel 16', 2°, whose drawing up before the site opens is recorded in the target."},{"type":"DEPENDS_ON","target":"lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e","evidenceIds":["e5"],"note":"Task 3° also adapts 'het dossier bedoeld in artikel 18', 3°, compiled by the design coordinator as recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-08-01","evidenceIds":["e11"],"note":"The note under article 101 of the Welfare Act of 4 August 1996 gives 1 August 1999 as the start of chapter V on temporary or mobile construction sites. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb

- inputSha256: `c82476368f8cbf1d4394e6d08012c3bcd25bda228c5c852a70bdc8402d822ab3`
- dependencyDigests: `{"lk-065097bf-9f3f-43ce-acb5-ca36382dd900": "770bc0a64aacb94bdaac4cc2259fd55bb138bee76372c93bfd5655e18ffbe9ca"}`
- passages: welfare-act-1996/p-793166ac1a66d30500d4ce38 (context), welfare-act-1996/p-4c4f195cb5b9b3c697127bad (cited), welfare-act-1996/p-e2ec9ad838dd4c69a257e8b2 (context), welfare-act-1996/p-58d47721646ab0a598ada710 (context), welfare-act-1996/p-9a83cb625698d79f2bc76141 (cited), welfare-act-1996/p-275e1c909dcda59ab5456b44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb","kind":"obligation","title":"Welfare Act art. 20, second paragraph: on a temporary or mobile site, the contractors and, where applicable, the other parties involved must cooperate with the coordination and cooperation organised by the principal or the project management in charge of execution or control","actor":{"text":"The contractors and, where applicable, the other parties involved on the site.","evidenceIds":["e1"]},"action":{"text":"Cooperate with the coordination and cooperation organised under the first paragraph of art. 20.","evidenceIds":["e1"]},"conditions":[{"text":"The coordination referred to is organised for contractors and other parties who are on the site at the same time or succeed each other on it (first paragraph).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Chapter V (arts. 15-33) entered into force on a date set by the King, noted by Justel as 1 August 1999.","evidenceIds":["e4","e5"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which sites need a coordinator, plan or file in practice, and the detailed duties, are set by the royal decree of 25 January 2001 on temporary or mobile sites; it is archived (royal-decree-2001-01-25) but was not read for this record. Art. 19 or 23 lets the King distinguish works by size, complexity or risk.","The contractor's further duties in the same chapter (arts. 25-28 and 31: comply and make subcontractors, persons providing staff, self-employed persons and own workers comply with the measures set under arts. 23, 5° and 24) were read as context and are not recorded here.","LR5 improvement 2026-12-12: split from the compound record lk-06116ccd-4c63-45b6-a713-6ced03e0113a, which two independent blind reviews found joined the duties of several actors under arts. 16, 18, 20, 21 and 22 and placed the contractors' own duty to cooperate among the conditions of the design coordinator's duty. This successor holds that duty as its own obligation. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"De aannemers en, in voorkomend geval, de andere betrokkenen zijn er toe gehouden hun medewerking te verlenen aan deze co"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"zij zich gelijktijdig op de bouwplaats bevinden;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-4c4f195cb5b9b3c697127bad","quote":"zij elkaar op de bouwplaats opvolgen."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-06116ccd-4c63-45b6-a713-6ced03e0113a","evidenceIds":["e1"],"note":"Atomic successor: the contractors' duty to cooperate, art. 20, second paragraph."},{"type":"DEPENDS_ON","target":"lk-065097bf-9f3f-43ce-acb5-ca36382dd900","evidenceIds":["e1"],"note":"The duty is to cooperate with 'deze coördinatie en samenwerking', the coordination organised under art. 20, first paragraph, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-08-01","evidenceIds":["e5"],"note":"The note under article 101 of the Welfare Act of 4 August 1996 gives 1 August 1999 as the start of chapter V on temporary or mobile construction sites. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dcc783de-45f0-4912-a0c7-4474467ac7a8

- inputSha256: `70eecd1e08c413438a3a7edba19c91287ef973daab39e495c1b14e895d233a73`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-9c0e9a50ba7e154d1a0df0e5 (context), welfare-act-1996/p-dbb0806c816e7f7bc59102f2 (cited), welfare-act-1996/p-665a81faea33e9a971827e2f (context), welfare-act-1996/p-978a2e14537e643650e817af (context), welfare-act-1996/p-91daa7abeda2a4b7ece4ae04 (cited), welfare-act-1996/p-721e5fba00af27b0f15368d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dcc783de-45f0-4912-a0c7-4474467ac7a8","kind":"obligation","title":"Every employer must set up an internal prevention and protection service with at least one prevention adviser from its own staff; in firms under 20 workers the employer may act as prevention adviser; tasks the internal service cannot perform go to an approved external service (Welfare Act arts. 33 and 42)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"Elke werkgever is verplicht een Interne Dienst voor Preventie en Bescherming op het werk op te richten."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"Daartoe beschikt iedere werkgever over tenminste"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"moet de werkgever aanvullend een beroep doen op een erkende externe dienst voor preventie en bescherming op het werk."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-91daa7abeda2a4b7ece4ae04","quote":"De preventieadviseurs van een interne Dienst voor Preventie en Bescherming op het werk behoren tot het personeel van de werkgever"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"In de ondernemingen met minder dan twintig werknemers mag de werkgever zelf de functie van preventieadviseur vervullen."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"In de ondernemingen met minder dan twintig werknemers"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"(1)<W 2014-02-28/21, art. 30, 029; Inwerkingtreding : 01-09-2014>"}],"actor":{"text":"Every employer.","evidenceIds":["e1"]},"action":{"text":"Set up an internal prevention and protection service with at least one prevention adviser, who belongs to the employer's staff; additionally use an approved external service for tasks the internal service cannot perform itself.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"In undertakings with fewer than twenty workers the employer may itself act as prevention adviser.","evidenceIds":["e5"]}],"quantities":[{"text":"Threshold: fewer than twenty workers for the employer to act as adviser himself.","evidenceIds":["e6"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Arts. 35 (one service per legal entity or technical business unit), 39 and 40 (conditions, external services) were read and not proposed. The Code's employer groups A to D (art. II.1-2) decide the training level required of the internal adviser; see the separate proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e7"],"note":"The amendment note under article 33 of the Welfare Act of 4 August 1996 gives 1 September 2014 (Act of 28 February 2014, article 30). The core duty is older, so this date is later than its first start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df097191-2fa8-40d5-a63f-bec5055cd9aa

- inputSha256: `824fb869e94a5d82407c1a2f4a290be312d5d456e90ca66528df2553e1d982c7`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-8ae825204d1a7aa846ce0439 (context), welfare-act-1996/p-bc8310875522ef3bcea8481b (cited), welfare-act-1996/p-b8ea2f964374b7dad2e0b86b (context), welfare-act-1996/p-6104fb9b5639815bbabaa8b6 (context), welfare-act-1996/p-793166ac1a66d30500d4ce38 (cited), welfare-act-1996/p-4c4f195cb5b9b3c697127bad (context), welfare-act-1996/p-58d47721646ab0a598ada710 (context), welfare-act-1996/p-9a83cb625698d79f2bc76141 (cited), welfare-act-1996/p-275e1c909dcda59ab5456b44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df097191-2fa8-40d5-a63f-bec5055cd9aa","kind":"obligation","title":"Welfare Act art. 16: the principal or the project management in charge of the design appoints a safety and health coordinator for the design phase for a site on which several contractors will work, and ensures that a safety and health plan is drawn up before the site opens (temporary or mobile sites, chapter V)","actor":{"text":"The principal (opdrachtgever) or the project management in charge of the design (bouwdirectie belast met het ontwerp); the King decides in which cases the duty rests on the one or the other (art. 19, § 1, 3°).","evidenceIds":["e1","e5"]},"action":{"text":"(1) Appoints a safety and health coordinator for the design phase of the structure; (2) ensures that a safety and health plan is drawn up before the site opens.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The appointment of the design coordinator is required for a site on which several contractors will work.","evidenceIds":["e3"]},{"text":"The King decides in which cases a safety and health plan is drawn up, its content and the specific implementing measures (art. 19, § 1, 2°).","evidenceIds":["e6"]}],"timing":[{"text":"Chapter V (arts. 15-33) entered into force on a date set by the King, noted by Justel as 1 August 1999.","evidenceIds":["e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which sites need a coordinator, plan or file in practice, and the detailed duties, are set by the royal decree of 25 January 2001 on temporary or mobile sites; it is archived (royal-decree-2001-01-25) but was not read for this record. Art. 19 or 23 lets the King distinguish works by size, complexity or risk.","LR5 improvement 2026-12-12: split from the compound record lk-06116ccd-4c63-45b6-a713-6ced03e0113a, which two independent blind reviews found joined the duties of several actors (principal or design management, design coordinator, principal or execution/control management, contractors, execution coordinator) under arts. 16, 18, 20, 21 and 22 while naming only the design coordinator as actor. This successor holds art. 16 only and names the alternative actors as the article does. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-bc8310875522ef3bcea8481b","quote":"De opdrachtgever of de bouwdirectie belast met het ontwerp :"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-bc8310875522ef3bcea8481b","quote":"stelt een co"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-bc8310875522ef3bcea8481b","quote":"rdinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk aan voor een bouwplaats waarop verscheidene aannemers werkzaam zullen zijn;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-bc8310875522ef3bcea8481b","quote":"ziet er op toe dat er voor de opening van de bouwplaats, een veiligheids- en gezondheidsplan wordt opgesteld."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-793166ac1a66d30500d4ce38","quote":"in welke gevallen de verplichtingen bedoeld in de artikelen 16 en 17 rusten op de opdrachtgever en in welke gevallen zij rusten op de bouwdirectie belast met het ontwerp;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-793166ac1a66d30500d4ce38","quote":"in welke gevallen (...) een veiligheids- en gezondheidsplan wordt opgesteld evenals de inhoud ervan en de specifieke toepassingsmaatregelen;"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-9a83cb625698d79f2bc76141","quote":"Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-793166ac1a66d30500d4ce38","quote":"<W 2005-03-09/31, art. 2, 011; Inwerkingtreding : 18-01-2005>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-06116ccd-4c63-45b6-a713-6ced03e0113a","evidenceIds":["e1"],"note":"Atomic successor: the art. 16 duties of the principal or design project management."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-18","evidenceIds":["e9"],"note":"Article 19, § 1, 2° of the Welfare Act of 4 August 1996 was replaced with effect from 18 January 2005 (Act of 9 March 2005, article 2). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab850c35-9fb4-424e-a4ef-39757e539fb0

- inputSha256: `b0a79bd41e075aa6206ff4589b08682df5e0e426cc50a15fe60e0109991ca638`
- dependencyDigests: `{"lk-f2229055-7513-4e82-b1b6-ce95891bd8fb": "5d4882ef85b20aaf5ca3aa168f30c0754f37432264539384e85f6cc7105f2980"}`
- passages: wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (context), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (cited), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab850c35-9fb4-424e-a4ef-39757e539fb0","kind":"reference","title":"Asbestos FAQ (guidance, not law), read with Codex art. VI.3-54: in the FPS's reading, unscrewing screwed bonded asbestos-cement sheets fits simple handling only for hard sheets whose screws can be undone easily without spreading fibres, never with rusted or blocked screws, and only where the risk analysis shows that the technique carries less risk for the workers; annex VI.3-2, A, which the Codex makes decisive, is not archived","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-b8eb4932f08e16edabcc571c","quote":"Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-b8eb4932f08e16edabcc571c","quote":"Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Undertaking that removes screwed bonded asbestos-cement sheets and considers the simple-handling technique.","evidenceIds":["e1","e2"]},"action":{"text":"FAQ (guidance): uses simple handling for screwed sheets only where they are hard sheets and the screws can be undone easily without spreading fibres; not with rusted or blocked screws. Binding: simple handling may be used only for the cases of annex VI.3-2, A (art. VI.3-54).","evidenceIds":["e1","e2"]},"conditions":[{"text":"FAQ (guidance): only where the risk analysis can show that the technique carries less risk for the workers.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a; FAQ passage p-b8eb4932f08e16edabcc571c; Codex art. VI.3-54 (p-775d59d5ebdc98a4f22612b5).","Annex VI.3-2 of the Codex is not in the archived Justel consolidation, and the royal decree of 19 December 2025 (asbestos-codex-amendment-royal-decree-2025-12-19) amends only its point B (art. 35); the list of cases in point A is therefore unknown from binding text, and the FAQ's paraphrase of it cannot be verified. Whether point A itself addresses screwed sheets is unknown.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","LR5 improvement 2026-12-16: new record from the split of lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a (initial reviews run-lr5-opus-w15-9e77-a f2 and run-lr5-opus-w15-9e77-b f1): the FPS position on screwed sheets is a separate guidance record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e4"],"note":"Start of the present Art. VI.3-54 of the Code on well-being at work (Royal Decree of 19 December 2025). An earlier wording applied before. Annex VI.3-2 is not archived. The date is that of the Code on well-being at work; the FAQ parts of the record are undated guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a","evidenceIds":["e2","e3"],"note":"Atomic successor: the FAQ position on screwed asbestos-cement sheets (guidance)."},{"type":"DEPENDS_ON","target":"lk-f2229055-7513-4e82-b1b6-ce95891bd8fb","evidenceIds":["e1"],"note":"Applies the binding scope of simple handling in art. VI.3-54."}]}
```

## lk-fc3f4351-d745-48cf-8c78-66867aeb287e

- inputSha256: `1f0ad00874a050a8e53b1270b3700591eb4083daf887b337792b4ca9bbf8301f`
- dependencyDigests: `{"lk-f2229055-7513-4e82-b1b6-ce95891bd8fb": "5d4882ef85b20aaf5ca3aa168f30c0754f37432264539384e85f6cc7105f2980"}`
- passages: wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), wellbeing-at-work-code-2017/p-aef756fd49661ab3563aaa0f (context), wellbeing-at-work-code-2017/p-6fac31ca15e05925591276a7 (cited), wellbeing-at-work-code-2017/p-7fd27f0124239f38da31999f (context), wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (context), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (cited), wellbeing-at-work-code-2017/p-fff5aa897918b53ab0eca300 (context), wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), fps-asbestos-faq/p-b14af07954ba181225daf47c (context), fps-asbestos-faq/p-f7c58fa66ea5eba14fffd84c (cited), fps-asbestos-faq/p-8136b1120603cd08b80ac256 (cited), fps-asbestos-faq/p-459aa907fe6f9766ab7b8b13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc3f4351-d745-48cf-8c78-66867aeb287e","kind":"reference","title":"Asbestos FAQ (guidance, not law), read with Codex arts. VI.3-2, 2°, VI.3-50, VI.3-54 and VI.3-61: in the FPS's reading, asbestos vinyl tiles not laid with asbestos-containing glue may be removed by simple handling by a listed or accredited undertaking under annex VI.3-2, B, but because chiselling or chemically thinning asbestos-containing bituminous glue changes its state, that glue and tiles laid with it are to be removed by an accredited undertaking in a hermetically sealed zone","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek."},{"id":"e5","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"Indien bij de plaatsing van deze tegels geen asbesthoudende lijm werd gebruikt, kunnen deze tegels worden verwijderd volgens de methode van eenvoudige handelingen, op voorwaarde dat aan alle daarbij horende voorwaarden kan worden voldaan."},{"id":"e6","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"Zodra de lijm echter wel asbest bevat, moet de verwijdering van zowel de tegels als de bijhorende asbesthoudende lijm plaatsvinden in een hermetisch afgesloten zone."},{"id":"e7","sourceId":"fps-asbestos-faq","passageId":"p-8136b1120603cd08b80ac256","quote":"Het beitelen of het verdunnen van de lijm met een chemisch middel brengt echter wel een wijziging van de toestand teweeg."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-8136b1120603cd08b80ac256","quote":"De verwijdering van bitumineuze lijm die asbest bevat, moet bijgevolg worden uitgevoerd door een erkend bedrijf met behulp van de techniek van een hermetisch afgesloten zone"},{"id":"e9","sourceId":"fps-asbestos-faq","passageId":"p-8136b1120603cd08b80ac256","quote":"onder de voorwaarden zoals vastgelegd in bijlage VI.3-2‑B."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Undertaking that removes asbestos-containing vinyl floor tiles or asbestos-containing bituminous tile glue.","evidenceIds":["e5","e8"]},"action":{"text":"FAQ (guidance): removes asbestos vinyl tiles laid without asbestos-containing glue by simple handling only if all its conditions can be met, as a listed or accredited undertaking under annex VI.3-2, B; removes asbestos-containing bituminous glue, and tiles laid with it, as an accredited undertaking in a hermetically sealed zone. Binding: tiles and floor coverings with a glue or bitumen binder are bonded asbestos when undamaged or in good condition (art. VI.3-2, 2°); simple handling is limited to the cases of annex VI.3-2, A (art. VI.3-54); removal not covered by simple handling or the glove bag uses the hermetically sealed zone (art. VI.3-61, § 1), and only accredited undertakings may carry it out (art. VI.3-50).","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e9"]},"conditions":[{"text":"FAQ (guidance): chiselling the glue or thinning it with a chemical agent changes its state, which in the FPS's reading takes the glue out of simple handling.","evidenceIds":["e7"]}],"limitations":["Split in LR5 from lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a; FAQ passages p-f7c58fa66ea5eba14fffd84c and p-8136b1120603cd08b80ac256; Codex arts. VI.3-2 (p-6fac31ca15e05925591276a7), VI.3-50 (p-16f8037e5e50330c83281713), VI.3-54 (p-775d59d5ebdc98a4f22612b5) and VI.3-61 (p-59ab263d900a790e2990faf5).","Annex VI.3-2 of the Codex is not in the archived Justel consolidation, and the royal decree of 19 December 2025 (asbestos-codex-amendment-royal-decree-2025-12-19) amends only its point B (art. 35); the list of cases in point A is therefore unknown from binding text, and the FAQ's paraphrase of it cannot be verified. Whether point A addresses vinyl tiles or bituminous glue is unknown; the conclusion that the glue requires a hermetically sealed zone is the FPS's reading.","Art. VI.3-61, § 2 and art. VI.3-73 allow another method with the approval of the head of the TWW directorate in the cases they set (lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392); the FAQ does not address them for tile glue.","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","For Flie: a floor-renovation work order where asbestos tiles or glue are recorded could show the FPS position to office staff as guidance; not a block on the worker.","LR5 improvement 2026-12-16: new record from the split of lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a (initial reviews run-lr5-opus-w15-9e77-a f2 and run-lr5-opus-w15-9e77-b f1): the FPS position on vinyl tiles and bituminous glue is a separate guidance record, read with the binding Codex articles.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11","e12"],"note":"Start of the present wording of Arts. VI.3-50, VI.3-54 and VI.3-61 of the Code on well-being at work (Royal Decree of 19 December 2025). An earlier wording applied before. The date is that of the Code on well-being at work; the FAQ parts of the record are undated guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a","evidenceIds":["e6","e7","e8","e9"],"note":"Atomic successor: the FAQ position on asbestos vinyl tiles and bituminous glue (guidance)."},{"type":"DEPENDS_ON","target":"lk-f2229055-7513-4e82-b1b6-ce95891bd8fb","evidenceIds":["e1"],"note":"Applies the binding scope of simple handling in art. VI.3-54."}]}
```

## lk-195f2be4-e23f-4c14-9f80-196aad4c5acc

- inputSha256: `4d59f1f26ca8e644318df0756790e0687596687c5f1f4b0a1271f298d80c28f4`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-6e3a5b8472d3a7c730c8ccd7 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-821653f0447b12326ef5d662 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-217afeae56babf0998ebcf74 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-1b08f3dbaaf740c7b8008bff (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-e2d135e49d23dfe7f71eea00 (context), wellbeing-at-work-code-2017/p-5b110dbbcd9244990b879efe (context), wellbeing-at-work-code-2017/p-dda5cca0bd801e205206695f (cited), wellbeing-at-work-code-2017/p-6fa70bd9bba2bfb4b15db769 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-195f2be4-e23f-4c14-9f80-196aad4c5acc","kind":"obligation","title":"Code on well-being at work arts. II.3-44 § 1 and II.3-47 § 1 (as amended by arts. 64 and 66 of the royal decree of 12 May 2024, in force 20 June 2024): an external prevention and protection service files its application for recognition or renewal, with its documents, with the Minister using the form on the FPS Employment website; a renewal application is filed at the latest one year before the recognition expires, though for a recognition of at most two years the Minister may allow a shorter period","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-821653f0447b12326ef5d662","quote":"De aanvrager dient een aanvraag tot erkenning of tot hernieuwing van de erkenning, evenals de erbij horende stukken, in bij de Minister"},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-1b08f3dbaaf740c7b8008bff","quote":"n jaar voor het verstrijken van de termijn van erkenning dient de externe dienst een aanvraag tot hernieuwing van de erkenning"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dda5cca0bd801e205206695f","quote":"In geval van een erkenning van maximum twee jaar kan de Minister een kortere termijn toestaan voor het indienen van de aanvraag tot hernieuwing van de erkenning."},{"id":"e4","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"}],"actor":{"text":"An external service for prevention and protection at work applying for recognition or for renewal of its recognition.","evidenceIds":["e1","e2"]},"action":{"text":"Files the application for recognition or renewal and its supporting documents with the Minister, using the form made available on the FPS Employment website.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For a recognition of at most two years the Minister may allow a shorter period for filing the renewal application (consolidated Codex art. II.3-47 § 1, second paragraph; a power of the Minister, not a right of the applicant).","evidenceIds":["e3"]}],"timing":[{"text":"A renewal application is filed at the latest one year before the term of recognition expires.","evidenceIds":["e2"]},{"text":"Wording in force from 20 June 2024.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6; passages: p-821653f0447b12326ef5d662 (art. 64), p-1b08f3dbaaf740c7b8008bff (art. 66), p-dda5cca0bd801e205206695f (consolidated art. II.3-47), p-8998b17a9ba5eba30a82f93c (header).","Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header, and in the archived Justel consolidation of the Code (wellbeing-at-work-code-2017, text updates to 3 June 2026 per its title note); force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","Arts. 64 and 66 also repeal § 2 of arts. II.3-44 and II.3-47 and replace 'per aangetekend schrijven' by 'bij aangetekende zending' in § 3, second paragraph. Under consolidated art. II.3-47 § 3 renewal is refused of right if requested information is not supplied within two months; that is not modelled here. The form published on the FPS Employment website was not read. Art. 132 of the 2024 decree repealed the annexes that held the former form models (among them annex II.2-1).","Concerns external prevention services, not a construction company as such; a construction employer is only the client of such a service.","LR5 improvement 2026-12-15: split from the compound record lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled three procedures with different applicants, authorities and timing; this record states the external service recognition and renewal application (arts. II.3-44 and II.3-47). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6","evidenceIds":["e1","e2"],"note":"Atomic successor: external service recognition and renewal application (Codex arts. II.3-44 and II.3-47, royal decree of 12 May 2024 arts. 64 and 66)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e4"],"note":"Entry into force of the royal decree of 12 May 2024 as shown by Justel. Earlier wording of the Code on well-being at work may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1

- inputSha256: `6c4aa0d9d11a0df3f654950d3b9ff714fb2b12015d0931c4532fada8cd633811`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-203f8427398473e46e9ab342 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-836c0a8d1e1b64423ffe9e7c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-30f7356d67018811d068dd22 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-e12ca28a563411dad684b477 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-c4a392b466156a2335ea64d5 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-c40ada6457f132f7dc8608dd (context), wellbeing-at-work-code-2017/p-6535816b464c891e6ca3f2b1 (context), wellbeing-at-work-code-2017/p-5396b2eb7edf86e8e07e5f7d (cited), wellbeing-at-work-code-2017/p-fb93acbb30197f540d3f5ed9 (cited), wellbeing-at-work-code-2017/p-2647a1e5eaf6092e2cfcf6f5 (context), wellbeing-at-work-code-2017/p-578b14f1501bd12570d144d9 (cited), wellbeing-at-work-code-2017/p-6d66d77f3f95ea4ed1e1482b (context), wellbeing-at-work-code-2017/p-4631cbed651561ddcfba941e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1","kind":"amendment","title":"Royal decree of 12 May 2024, art. 94: Codex annex III.2-1, the conditions that old electrical installations (execution on site started by 1 October 1981, or 1 January 1983 for installations of establishments with a qualified electrical service) may meet instead of the AREI under art. III.2-7, now refers to AREI section 2.10.11 of books 1, 2 and 3 (point 1), allows circuits without overcurrent protection only under AREI chapter 4.4 of books 1, 2 and 3 and section 5.2.4 of books 1 and 3 (point 3.2), and requires signalling of the installations under AREI chapter 9.4 (point 8); not for installations outside the AREI scope (art. III.2-8)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-836c0a8d1e1b64423ffe9e7c","quote":"vervangen door de woorden \"zoals bedoeld in afdeling 2.10.11 van boek 1, 2 en 3 van het AREI\""},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-836c0a8d1e1b64423ffe9e7c","quote":"De werkgever signaleert de elektrische installaties volgens de bepalingen van hoofdstuk 9.4 van boek 1, 2 en 3 van het AREI."},{"id":"e3","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-836c0a8d1e1b64423ffe9e7c","quote":"is het toegelaten bepaalde stroombanen niet te beschermen tegen overstroom, voor zover de voorwaarden en nadere regels bedoeld in hoofdstuk 4.4 van boek 1, 2 en 3 van het AREI en de afdeling 5.2.4 van boek 1 en 3 van het AREI worden nageleefd."},{"id":"e4","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"},{"id":"e5","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-c4a392b466156a2335ea64d5","quote":"Deze titel is van toepassing op de elektrische installaties bestemd voor productie, omvorming, distributie of gebruik van elektrische energie, voor zover de nominale frequentie van de stroom niet groter is dan 10.000 Hz, gelegen in de gebouwen of op de terreinen van de onderneming of de inrichting van een werkgever."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5396b2eb7edf86e8e07e5f7d","quote":"In afwijking van artikel III.2-6 is het toegelaten dat de oude elektrische installaties voldoen aan de voorwaarden vermeld in bijlage III.2-1."},{"id":"e7","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-836c0a8d1e1b64423ffe9e7c","quote":"Art. 94. In de bijlage III.2-1 van dezelfde codex worden de volgende wijzigingen aangebracht:"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-578b14f1501bd12570d144d9","quote":"oude elektrische installatie: elektrische installatie, waarvan de uitvoering ter plaatse is aangevangen:"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-578b14f1501bd12570d144d9","quote":"ten laatste op 1 oktober 1981 voor de elektrische installaties van de inrichtingen die geen elektriciteitsdienst hebben"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-578b14f1501bd12570d144d9","quote":"ten laatste op 1 januari 1983 voor de andere installaties."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fb93acbb30197f540d3f5ed9","quote":"De bepalingen van artikel III.2-6 en artikel III.2-7 zijn evenwel niet van toepassing op de elektrische installaties die volgens [1 afdeling 1.2.2 van boek 1, 2 en 3 van het AREI]1 niet vallen onder het toepassingsgebied van het AREI."}],"actor":{"text":"The employer whose old electrical installation in the buildings or on the grounds of its undertaking or establishment relies on the art. III.2-7 derogation (Codex arts. III.2-1 and III.2-7).","evidenceIds":["e5","e6"]},"action":{"text":"Annex III.2-1, as amended: point 1 refers to AREI section 2.10.11 of books 1, 2 and 3; point 3.2 allows certain circuits not to be protected against overcurrent, by way of derogation from point 3.1, only where the conditions and detailed rules of AREI chapter 4.4 of books 1, 2 and 3 and section 5.2.4 of books 1 and 3 are met; point 8: the employer signals the electrical installations according to AREI chapter 9.4 of books 1, 2 and 3.","evidenceIds":["e7","e1","e2","e3"]},"conditions":[{"text":"Codex book III, title 2 applies only to installations for production, conversion, distribution or use of electrical energy with a nominal frequency of at most 10,000 Hz located in the buildings or on the grounds of the employer's undertaking or establishment (art. III.2-1, replaced by art. 84 of the same decree, in force 20 June 2024).","evidenceIds":["e5","e4"]},{"text":"Annex III.2-1 sets the conditions that old electrical installations may meet by way of derogation from art. III.2-6 (art. III.2-7). An old electrical installation is one whose execution on site started at the latest on 1 October 1981 for installations of establishments without an electrical service of instructed or skilled persons with competence code BA 4 or BA 5, or at the latest on 1 January 1983 for the other installations (art. III.2-2, paragraph 1, 2°).","evidenceIds":["e6","e8","e9","e10"]}],"exceptions":[{"text":"Arts. III.2-6 and III.2-7 do not apply to electrical installations that fall outside the AREI scope under AREI section 1.2.2 of books 1, 2 and 3 (art. III.2-8).","evidenceIds":["e11"]}],"timing":[{"text":"In force from 20 June 2024.","evidenceIds":["e4"]}],"limitations":["Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header, and in the archived Justel consolidation of the Code (wellbeing-at-work-code-2017, text updates to 3 June 2026 per its title note); later amendments of the annexes and force on 15 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","The remaining content of Codex annex III.2-1 (image only in the archived consolidation) and the AREI were not read. Point 1 replacement wording is quoted only partly; what point 1 governs was not read. Art. III.2-6 (the general rule that installations comply with the AREI) is outside this record.","Relevance to Flie: informative only, for the company's own premises; an electrical contractor installing a client's installation is not concerned as employer under this title.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): split from the compound record lk-e54bfca3-43e4-4bb4-af28-72cb30143add after blind final reviews run-lr5-opus-w5-abe9-fin-b (ATOMICITY and SCOPE, MAJOR) and -fin-a (SCOPE, MINOR): this successor states art. 94 (annex III.2-1) and limits it to old installations relying on art. III.2-7, with the art. III.2-2 definition and the art. III.2-8 exclusion. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e54bfca3-43e4-4bb4-af28-72cb30143add","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 94 of the royal decree of 12 May 2024 (Codex annex III.2-1, old electrical installations)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e4"],"note":"Entry into force of the royal decree of 12 May 2024 as shown by Justel. Earlier wording of the Code on well-being at work may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed

- inputSha256: `245e9a66c42143b24f9ca23ec04ce185fb7e432da46fbff5e343c06148727cad`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-836c0a8d1e1b64423ffe9e7c (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-30f7356d67018811d068dd22 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9c7b596ef6bfed3f8ad19be6 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-e12ca28a563411dad684b477 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-c4a392b466156a2335ea64d5 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-c40ada6457f132f7dc8608dd (context), wellbeing-at-work-code-2017/p-1568eb887b01a06a8323000f (context), wellbeing-at-work-code-2017/p-643bc074ef6a1d9757888c7c (cited), wellbeing-at-work-code-2017/p-8e7158b3db93214d4b87f9c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed","kind":"amendment","title":"Royal decree of 12 May 2024, art. 95: Codex annex III.2-2, point 1°, minimum content of the employer's file on the electrical installation (art. III.2-21): for installations whose execution on site started from 1 June 2020, the diagrams and plans as set out in the current AREI; for those started before, the diagrams and plans of arts. 16 and 17 of the former AREI (royal decrees of 10 March 1981 and 2 September 1981)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-30f7356d67018811d068dd22","quote":"Voor de elektrische installaties waarvan de uitvoering ter plaatse is aangevangen:"},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-30f7356d67018811d068dd22","quote":"na de inwerkingtreding van het AREI (d.w.z. vanaf 1 juni 2020): de schema's en de plannen van de elektrische installatie zoals bepaald in het AREI;"},{"id":"e3","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-30f7356d67018811d068dd22","quote":"de schema's en plannen zoals bepaald in de artikelen 16 en 17 van het AREI goedgekeurd bij de koninklijke besluiten van 10 maart 1981 en 2 september 1981."},{"id":"e4","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"},{"id":"e5","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-c4a392b466156a2335ea64d5","quote":"Deze titel is van toepassing op de elektrische installaties bestemd voor productie, omvorming, distributie of gebruik van elektrische energie, voor zover de nominale frequentie van de stroom niet groter is dan 10.000 Hz, gelegen in de gebouwen of op de terreinen van de onderneming of de inrichting van een werkgever."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-643bc074ef6a1d9757888c7c","quote":"Dit dossier omvat tenminste de elementen opgenomen in bijlage III.2-2."},{"id":"e7","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-30f7356d67018811d068dd22","quote":"In de bijlage III.2-2 van dezelfde codex wordt punt 1"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-643bc074ef6a1d9757888c7c","quote":"De werkgever stelt een dossier van de elektrische installatie samen, op een geschikte drager, bewaart het en stelt het ter beschikking van de personen voor wie deze documenten dienstig zijn bij het uitvoeren van hun werk of bij het vervullen van hun opdracht."}],"actor":{"text":"The employer, for electrical installations for production, conversion, distribution or use of electrical energy with a nominal frequency of at most 10,000 Hz located in the buildings or on the grounds of its own undertaking or establishment (Codex art. III.2-1 as replaced by art. 84 of the same decree), which compiles, keeps and makes available a file on the electrical installation (art. III.2-21).","evidenceIds":["e5","e8"]},"action":{"text":"Include in the file on the electrical installation the diagrams and plans required according to when the installation's execution on site started.","evidenceIds":["e7","e1","e6"]},"conditions":[{"text":"Installations started on site from 1 June 2020: diagrams and plans as set out in the current AREI; started before that date: diagrams and plans under arts. 16 and 17 of the former AREI (royal decrees of 10 March 1981 and 2 September 1981).","evidenceIds":["e1","e2","e3"]},{"text":"Codex book III, title 2 applies only to installations located in the buildings or on the grounds of the employer's undertaking or establishment (art. III.2-1, replaced by art. 84 of the same decree, in force 20 June 2024).","evidenceIds":["e5","e4"]}],"timing":[{"text":"In force from 20 June 2024.","evidenceIds":["e4"]}],"limitations":["Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header, and in the archived Justel consolidation of the Code (wellbeing-at-work-code-2017, text updates to 3 June 2026 per its title note); later amendments of the annexes and force on 15 December 2026 were not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","The remaining content of Codex annex III.2-2 (image only in the archived consolidation), the current AREI and arts. 16 and 17 of the former AREI were not read; what the diagrams and plans must contain is unknown here. The text's 'after the entry into force of the AREI (i.e. from 1 June 2020)' is reproduced as written.","Relevance to Flie: informative only, for the company's own premises; an electrical contractor installing a client's installation is not concerned as employer under this title. Flie must not present any stored document as this file.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): split from the compound record lk-e54bfca3-43e4-4bb4-af28-72cb30143add after blind final review run-lr5-opus-w5-abe9-fin-b (ATOMICITY, MAJOR): this successor states art. 95 (annex III.2-2, point 1°), which applies to every installation within the title, separately from the old-installation regime of art. 94. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e54bfca3-43e4-4bb4-af28-72cb30143add","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 95 of the royal decree of 12 May 2024 (Codex annex III.2-2, point 1°, file on the electrical installation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e4"],"note":"Entry into force of the royal decree of 12 May 2024 as shown by Justel. Earlier wording of the Code on well-being at work may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae0c4bc8-a025-4702-8470-fcfec68322f5

- inputSha256: `5bc78c64421270315beba21bada4125eab183976d432fea61f848be0ffac135c`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-4002b8e73994f4e2ed7db383 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-6da710f40895bbd03151fa95 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-1a72145f97734e290800988a (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae0c4bc8-a025-4702-8470-fcfec68322f5","kind":"deadline","title":"A registered consignment (\"aangetekende zending\") mentioned in the Code on well-being at work is deemed received on the third working day after the day it was sent, unless the addressee proves otherwise (Codex art. I.1-6, inserted by royal decree of 12 May 2024)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-6da710f40895bbd03151fa95","quote":"De aangetekende zending vermeld in de codex wordt geacht ontvangen te zijn de derde werkdag die volgt op die waarop de verzending werd verricht, tenzij de geadresseerde het tegendeel bewijst."},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"}],"actor":{"text":"Senders and addressees of registered consignments required by the Codex.","evidenceIds":["e1"]},"action":{"text":"Treat a registered consignment under the Codex as received on the third working day after sending.","evidenceIds":["e1"]},"exceptions":[{"text":"The addressee may prove otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Third working day after the day of sending; inserted with effect from 20 June 2024.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-389706fa8b5a5d8f17a9df96d355cf7d. Passages cited: p-6da710f40895bbd03151fa95. Context: decree header p-8998b17a9ba5eba30a82f93c (outside the package).","Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header; later amendments of the provisions it inserted were not checked, and force on 8 December 2026 was not verified. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","The same decree replaces \"per aangetekend schrijven\" by \"bij aangetekende zending\" in several articles (for example arts. 64 and 66); \"working day\" is not defined in the passage.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e2"],"note":"Entry into force of the royal decree of 12 May 2024 as shown by Justel. Earlier wording of the Code on well-being at work may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-royal-decree-3-art-11 p-12381e6771dbaefc175b402f (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618, lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 3. De bij artikel 10, § 1, 3° tot 5° en § 2, bedoelde herziening wordt in eenmaal verricht voor het jaar waarin de oorzaak van de herziening zich heeft voorgedaan en voor de nog te lopen jaren van het herzieningstijdvak tot beloop, volgens het geval, van een vijfde, een vijftiende of een vijfentwintigste per jaar :
1° in de gevallen bedoeld in artikel 10, § 1, 3°, van het bedrag van de belasting welke de in die bepaling bedoelde beperking van de aftrek heeft ondergaan;
2° in de gevallen bedoeld in artikel 10, § 1, 4° en 5° en § 2, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting.
```

### vat-royal-decree-3-art-11 p-4c030a206dff641513de81f4 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618, lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 4. De belastingplichtige die de aftrek van de belasting geheven van onroerende bedrijfsmiddelen heeft verricht, is gehouden de boeken, de stukken, de facturen, de contracten, de rekeninguittreksels en de andere stukken, vermeld in artikel 60, §§ 1 en 4, van het Wetboek met betrekking tot de handelingen opgesomd in artikel 9, § 2, tweede lid, gedurende vijftien jaar te bewaren.
Die termijn bedraagt vijfentwintig jaar voor de boeken, documenten, facturen, contracten, stukken, rekeninguittreksels en andere documenten die betrekking hebben op de handelingen opgesomd in artikel 9, § 3.
De bewaringstermijnen bedoeld in het eerste en het tweede lid beginnen te lopen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, hun datum wat stukken betreft of het laatste jaar waarin een geïnformatiseerd systeem als bedoeld in artikel 60, § 4, derde lid, van het Wetboek, wordt gebruikt.
De bewaringstermijn begint evenwel te lopen vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen, wanneer dat tijdstip valt na die welke worden bepaald in het derde lid.
```

### vat-royal-decree-3-art-11 p-1126ccfce99954f069aca971 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 5. De belastingplichtige houdt een tabel van zijn bedrijfsmiddelen, die het mogelijk maakt de aftrek en de herzieningen die hij heeft verricht te controleren.
Voor de toepassing van artikel 60 van het Wetboek moet de tabel betreffende een bepaald bedrijfsmiddel worden bewaard gedurende een tijdvak van tien jaar te rekenen vanaf het verstrijken van het in artikel 9 van dit besluit bedoelde herzieningstijdvak.
```

### vat-royal-decree-3-art-11 p-47caf992bb131045c1887ba3 (context by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 6. De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën.
[Top]
Historiek van de wijzigingen
```

### vat-royal-decree-3-art-11 p-91c6198c794d868d8019a709 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
Art. 11, met ingang van 01.01.2024 (actuele versie) [§ 5, tweede lid, werd gewijzigd (Art. 27, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac : 2023048329) met ingang van 01.01.2024 (Art. 36, eerste lid, KB 17.12.2023)]
```

### vat-royal-decree-3-art-11 p-d41f1ff5f934c7ade74cc0d8 (context by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
Art. 11, met ingang van 27.05.2019 [§ 1, werd vervangen, §§ 2 en 3 gewijzigd en § 4 vervangen (Art. 2, KB 12.05.2019, B.S. 27.05.2019, pg. 50443)]
```

### vat-royal-decree-3-art-11 p-98c91985ee25e255f4eaa374 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618, lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 3. De bij artikel 10, § 1, 3° tot 5° en § 2, bedoelde herziening wordt in eenmaal verricht voor het jaar waarin de oorzaak van de herziening zich heeft voorgedaan en voor de nog te lopen jaren van het herzieningstijdvak tot beloop, volgens het geval, van een vijfde, een vijftiende of een vijfentwintigste per jaar :
1° in de gevallen bedoeld in artikel 10, § 1, 3°, van het bedrag van de belasting welke de in die bepaling bedoelde beperking van de aftrek heeft ondergaan;
2° in de gevallen bedoeld in artikel 10, § 1, 4° en 5° en § 2, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting.
```

### vat-royal-decree-3-art-11 p-192eafa64b7d7e5070365f5f (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618, lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 4. De belastingplichtige die de aftrek van de belasting geheven van onroerende bedrijfsmiddelen heeft verricht, is gehouden de boeken, de stukken, de facturen, de contracten, de rekeninguittreksels en de andere stukken, vermeld in artikel 60, §§ 1 en 4, van het Wetboek met betrekking tot de handelingen opgesomd in artikel 9, § 2, tweede lid, gedurende vijftien jaar te bewaren.
Die termijn bedraagt vijfentwintig jaar voor de boeken, documenten, facturen, contracten, stukken, rekeninguittreksels en andere documenten die betrekking hebben op de handelingen opgesomd in artikel 9, § 3.
De bewaringstermijnen bedoeld in het eerste en het tweede lid beginnen te lopen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, hun datum wat stukken betreft of het laatste jaar waarin een geïnformatiseerd systeem als bedoeld in artikel 60, § 4, derde lid, van het Wetboek, wordt gebruikt.
De bewaringstermijn begint evenwel te lopen vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen, wanneer dat tijdstip valt na die welke worden bepaald in het derde lid.
```

### vat-royal-decree-3-art-11 p-bc16b79389ec2e5d31836c82 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 5. De belastingplichtige houdt een tabel van zijn bedrijfsmiddelen, die het mogelijk maakt de aftrek en de herzieningen die hij heeft verricht te controleren.
Voor de toepassing van artikel 60 van het Wetboek moet de tabel betreffende een bepaald bedrijfsmiddel worden bewaard gedurende een tijdvak van tien jaar te rekenen vanaf het verstrijken van het in artikel 9 van dit besluit bedoelde herzieningstijdvak.
```

### vat-royal-decree-3-art-11 p-5c6405b870dba364e244d001 (context by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 6. De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën.
[Top]
```

### vat-royal-decrees-fisconet-collection-2026-02 p-826264454d782fa2f5efc149 (context by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 1er. Pour les taxes ayant grevé les biens d'investissement, la déduction initialement opérée par l'assujetti
est sujette à révision pendant une période de cinq ans conformément à l'article 48, § 2, alinéa 1er, du Code,
qui commence à courir le 1er janvier de l'année au cours de laquelle les biens d'investissement ont été mis en
service.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a4be06d38c64d7130fcc279e (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 2. Toutefois, pour les taxes ayant grevé les biens d'investissement immobiliers et les services qui présentent
des caractéristiques similaires à celles normalement associées à des biens d'investissement immobiliers,
cette période est portée à quinze ans, conformément à l'article 48, § 2, alinéa 2, du Code.
- AR n° 3 / 5 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
Pour l'application de l'alinéa 1er, sont visées les taxes ayant grevé :
1° les opérations qui tendent ou concourent à l'érection de bâtiments ou fractions de bâtiments ;
2° l'acquisition de bâtiments ou fractions de bâtiments, le cas échéant y compris le sol y attenant ;
3° l'acquisition d'un droit réel visé à l'article 9, alinéa 2, 2°, du Code portant sur des bâtiments ou fractions de
bâtiments, le cas échéant y compris le sol y attenant ;
4° les travaux immobiliers visés à l'article 19, § 2, alinéa 3, du Code portant sur des bâtiments ou fractions de
bâtiments et dont les effets ont une durée de vie économique qui correspond à celle d'un bâtiment
nouvellement construit.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-345ce01aefb74d5328c96345 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 3. Par dérogation aux paragraphes 1er et 2, la période de révision est de vingt-cinq ans en ce qui concerne
les taxes ayant grevé des bâtiments ou fractions de bâtiments, le cas échéant y compris le sol y attenant et
les services relatifs à ces bâtiments ou fractions de bâtiments qui présentent des caractéristiques similaires
à celles normalement associées à des biens d'investissement immobiliers, donnés en location dans les
conditions de l'article 44, § 3, 2°, d), du Code.
Pour l'application de l'alinéa 1er, sont visées les taxes ayant grevé :
1° les opérations qui tendent ou concourent à l'érection de bâtiments ou fractions de bâtiments ;
2° l'acquisition de bâtiments ou fractions de bâtiments, le cas échéant y compris le sol y attenant ;
3° l'acquisition d'un droit réel visé à l'article 9, alinéa 2, 2°, du Code portant sur des bâtiments ou fractions de
bâtiments, le cas échéant y compris le sol y attenant ;
4° les travaux immobiliers visés à l'article 19, § 2, alinéa 3, du Code portant sur des bâtiments ou fractions de
bâtiments et dont les effets ont une durée de vie économique qui correspond à celle d'un bâtiment
nouvellement construit.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-67cebad436c0141ae6b6ff48 (context by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
§ 4. La période visée au paragraphe 3 s'applique indépendamment d'éventuelles modifications ultérieures
quant à leur utilisation lorsque ces biens ont fait l'objet d'une location visée à l'article 44, § 3, 2°, d), du Code :
1° dès leur première mise en service ;
2° après leur première mise en service mais endéans une période de quinze ans qui commence à courir le 1er
janvier de l'année de leur première mise en service.
Dans la situation visée à l'alinéa 1er, 2°, la période visée au paragraphe 3 remplace la période visée au
paragraphe 2 à partir du 1er janvier de l'année au cours de laquelle les biens visés font l'objet d'une location
visée à l'article 44, § 3, 2°, d), du Code. Pour le calcul du montant de la taxe qui doit être révisée à partir de ce
moment, la période visée au paragraphe 3 est considéré comme ayant commencé à courir le 1er janvier de
l'année au cours de laquelle les biens visés ont fait l'objet d'une première mise en service.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b91e61049310f3d04325f324 (context by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
Article 8
(Le texte de l’AR n° 3, art. 8, alinéa 1er, 2°, est applicable à partir du 01.01.2011 (Art. 3, AR 19.12.2010, M.B. 24.12.2010))
L'assujetti procède à la Révision de la déduction initialement opérée pour des biens d'investissement:
1° lorsque cette déduction est supérieure ou inférieure à celle qu'il était en droit d'opérer au moment où
étaient remplies les formalités visées à l'article 4;
2° dans la situation prévue à l'article 79, § 1, alinéa 2, du Code.
Le Ministre des Finances ou son délégué règlent les modalités d'application du présent article.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c4e67538d675d6755c3383f6 (cited by lk-2546ea74-f07b-4fe1-9372-66e6d8712618)

```text
Article 9
Texte à partir du 20.02.2026
```

### vat-royal-decree-3-art-11 p-6547d7263a68886c0ae294bd (cited by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
Artikel 11
(Actuele tekst, met ingang van 01.01.2024) [historiek]
```

### vat-royal-decree-3-art-11 p-a0d77632d5f05072552e37c8 (cited by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 1. De herziening bedoeld in artikel 10, § 1, 1°, die wordt berekend op de wijze bepaald in artikel 1, § 2, wordt verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt.
In het geval bedoeld in artikel 9, § 4, eerste lid, 2°, wordt de herziening bedoeld in het eerste lid voor het tijdvak vanaf 1 januari van het jaar waarin de wijziging in het gebruik zich heeft voorgedaan tot het vijfentwintigste jaar dat volgt op de ingebruikneming van het goed, jaarlijks verricht tot beloop van een bedrag dat het resultaat is van de breuk met:
1° in de teller: het totale bedrag van de in aftrek gebrachte belasting dat nog niet aan herziening werd onderworpen op het moment van de wijziging in het gebruik;
2° in de noemer: het aantal nog niet verlopen jaren van de herzieningstermijn van vijfentwintig jaar op het moment van de wijziging in het gebruik.
Wanneer het bedrijfsmiddel geheel wordt gebruikt voor privédoeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, wordt de herziening in eenmaal verricht, voor het jaar waarin de wijziging in het gebruik intreedt en voor de nog te lopen jaren.
```

### vat-royal-decree-3-art-11 p-1acb7de00f5537b2c2db499c (cited by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 2. De bij artikel 10, § 1, 2°, bedoelde herziening wordt ieder jaar verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste volgens het geval, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, overeenkomstig de regelen gegeven door of ter uitvoering van de artikelen 12 tot 21 van dit besluit.
```

### vat-royal-decree-3-art-11 p-3b13ab2f2ede16e991c33759 (context by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
Art. 11, met ingang van 01.11.1980 [het artikel werd vervangen (Art. 6, KB 17.10.1980)]
```

### vat-royal-decree-3-art-11 p-6060ee94b0e4b29c03b2b0bd (cited by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
Artikel 11 (actuele versie)
(De tekst van KB nr. 3, artikel 11, § 5, tweede lid, werd gewijzigd (Art. 27, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac : 2023048329) met ingang van 01.01.2024 (Art. 36, eerste lid, KB 17.12.2023))
```

### vat-royal-decree-3-art-11 p-646a31d4fdecff5ad062d0ee (cited by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 1. De herziening bedoeld in artikel 10, § 1, 1°, die wordt berekend op de wijze bepaald in artikel 1, § 2, wordt verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt.
In het geval bedoeld in artikel 9, § 4, eerste lid, 2°, wordt de herziening bedoeld in het eerste lid voor het tijdvak vanaf 1 januari van het jaar waarin de wijziging in het gebruik zich heeft voorgedaan tot het vijfentwintigste jaar dat volgt op de ingebruikneming van het goed, jaarlijks verricht tot beloop van een bedrag dat het resultaat is van de breuk met:
1° in de teller: het totale bedrag van de in aftrek gebrachte belasting dat nog niet aan herziening werd onderworpen op het moment van de wijziging in het gebruik;
2° in de noemer: het aantal nog niet verlopen jaren van de herzieningstermijn van vijfentwintig jaar op het moment van de wijziging in het gebruik.
Wanneer het bedrijfsmiddel geheel wordt gebruikt voor privédoeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, wordt de herziening in eenmaal verricht, voor het jaar waarin de wijziging in het gebruik intreedt en voor de nog te lopen jaren.
```

### vat-royal-decree-3-art-11 p-1c8d81632ff01df9cfb20557 (cited by lk-578ec010-1571-452a-9805-6a8fc1669490)

```text
§ 2. De bij artikel 10, § 1, 2°, bedoelde herziening wordt ieder jaar verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste volgens het geval, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, overeenkomstig de regelen gegeven door of ter uitvoering van de artikelen 12 tot 21 van dit besluit.
```

### vat-royal-decree-8-art-1 p-00cdf85b4d72557923b5a90c (cited by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Artikel 1
(Tekst met ingang van 01.01.2026) [historiek]
Wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, naargelang de derde decimaal 5 bereikt of 5 niet bereikt.
Die afronding wordt verricht :
1° per stuk, telkens wanneer het bedrag van de belasting moet worden vermeld ofwel op een factuur of een ander stuk dat is opgemaakt ter uitvoering van het Wetboek, ofwel in één van de boeken bedoeld in artikel 14 van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2° per vak naargelang van het geval in de artikelen 53, § 1, eerste lid, 2°, 53ter, 1°, en 53nonies, § 1, van het Wetboek bedoelde aangiften.
Om redenen van boekhoudorganisatie mag echter worden afgerond per goed of dienst, per tarief of anderzins, mits dat gebeurt conform het eerste lid.
In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.
[Top]
Historiek van de wijzigingen
```

### vat-royal-decree-8-art-1 p-2c0af8c9ef0f8b6980a2dbcc (context by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Art. 1, met ingang van 01.01.2026 (Art.10 , KB 17.12.2025, B.S. 31.12.2025, pg. 99228, Numac: 2025009888)
```

### vat-royal-decree-8-art-1 p-5b4641c6302fd41791fb60a5 (context by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Artikel 1
```

### vat-royal-decree-8-art-1 p-47ac64b366d7b02552d679c2 (cited by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Art. 1, met ingang van 01.01.2026 (Art.10 , KB 17.12.2025, B.S. 31.12.2025, pg. 99228, Numac: 2025009888)
Wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, naargelang de derde decimaal 5 bereikt of 5 niet bereikt.
Die afronding wordt verricht :
1° per stuk, telkens wanneer het bedrag van de belasting moet worden vermeld ofwel op een factuur of een ander stuk dat is opgemaakt ter uitvoering van het Wetboek, ofwel in één van de boeken bedoeld in artikel 14 van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2° per vak naargelang van het geval in de artikelen 53, § 1, eerste lid, 2°, 53ter, 1°, en 53nonies, § 1, van het Wetboek bedoelde aangiften.
Om redenen van boekhoudorganisatie mag echter worden afgerond per goed of dienst, per tarief of anderzins, mits dat gebeurt conform het eerste lid.
In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.
```

### vat-royal-decree-8-art-1 p-bc7543e226cfb12a6c5be447 (context by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Artikel 1
(De tekst van KB nr. 8, artikel 1, derde lid, werd vervangen (Art. 4, KB 08.07.2025, B.S.14.07.2025, pg. 59264,Numac: 2025005169) met ingang van 01.01.2026 (Art. 6, KB 08.07.2025))
*WERD OPGEHEVEN OP 31.12.2025 DOOR ART.11 VAN KB 17 december 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde, bl. 99208, Numac:2025009888
Wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, naargelang de derde decimaal 5 bereikt of 5 niet bereikt.
Die afronding wordt verricht :
1° per stuk, telkens wanneer het bedrag van de belasting moet worden vermeld ofwel op een factuur of een ander stuk dat is opgemaakt ter uitvoering van het Wetboek, ofwel in één van de boeken bedoeld in artikel 14 van het koninklijk besluit nr. 1 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2° per vak naargelang van het geval in de artikelen 53, § 1, eerste lid, 2°, 53ter, 1°, en 53nonies, § 1, van het Wetboek bedoelde aangiften.
Om redenen van boekhoudorganisatie mag echter worden afgerond per goed of dienst, per tarief of anderszins, mits dat gebeurt conform het eerste lid, behalve in het kader van een gestructureerde elektronische factuur uitgereikt in een formaat dat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU.
[Top]
```

### vat-royal-decrees-fisconet-collection-2026-02 p-cd4fa8a25a78bf993ff5275b (context by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Article 13bis
(Le texte de l’AR n° 1, article 13bis, est abrogé à partir du 01.01.2013 (Art. 18, AR 19.12.2012, M.B. 31.12.2012, Ed. 1er)
(abrogé)
Section 6. - Factures électroniques structurées
(Le titre Section 6, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025, 59264, Numac:
2025005169))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-03cae56a61cb76b21432187a (cited by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Article 13ter
- AR n°1 / 11 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Le texte de l’AR n° 1, article 13ter, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025,
59264, Numac: 2025005169)) [historique]
L'assujetti tenu d'émettre une facture électronique structurée conformément à l'article 53, § 2bis, alinéa
1er, du Code, émet cette facture :
1° en conformité avec la norme européenne sur la facturation électronique et la liste des syntaxes en vertu
de la directive 2014/55/UE telles que concrétisées dans le format Peppol BIS dans la version UBL ;
2° via le réseau de transmission Peppol.
Par dérogation à l'alinéa 1er et conformément à l'article 53, § 2bis, alinéa 2, du Code, l'assujetti visé à l'alinéa
1er est autorisé, sous réserve d'un accord entre les parties intéressées, à émettre une facture électronique
structurée dans un format autre que Peppol BIS dans la version UBL et le cas échéant par tout autre moyen
digital que via un réseau de transmission visé à l'alinéa 1er, 2°, à la condition que ce format soit conforme à
la norme européenne sur la facturation électronique et à la liste des syntaxes en vertu de la directive
2014/55/UE.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2261853efaba55d4d8a53076 (context by lk-7150f264-36d1-46d6-8c2c-81ca3895f62b)

```text
Article 13quater
(Le texte de l’AR n° 1, article 13quater, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025,
59264, Numac: 2025005169)) [historique]
L'assujetti visé à l'article 13ter, alinéa 2, dispose des moyens techniques lui permettant d'émettre et de
recevoir une facture électronique structurée conformément à l'article 13ter, alinéa 1er.
CHAPITRE II
LA COMPTABILITÉ
```

### wage-protection-act-1965 p-2a9b99c42e724bb6b549b3f7 (context by lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23)

```text
Art. 15.Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm). <W 2007-06-03/81, art. 22, 019; Inwerkingtreding : 02-08-2007>
[1 De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten, en op welke wijze deze gegevens in rubrieken moeten worden onderverdeeld.]1
Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comités welke gegevens dat stuk moet bevatten.
Deze beslissingen van de paritaire comités kunnen door de Koning algemeen verbindend worden verklaard (...) <KB 1-3-1971, art. 16, 3°.>
Wanneer de paritaire comités in gebreke blijven, of wanneer er geen paritair comité bestaat, neemt de Koning de in het [1 derde lid]1 bedoelde maatregelen op advies van de Nationale Arbeidsraad.
----------
(1)<W 2009-03-27/37, art. 52, 020; Inwerkingtreding : 17-04-2009>
```

### wage-protection-act-1965 p-babc0833fd791adb135df614 (cited by lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23)

```text
Art. 15bis.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgische grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van deze paragraaf tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
Zij kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
§ 3. Na afloop van de tewerkstellingsperiode bedoeld in paragraaf 1, 1°, zijn de werkgevers ertoe gehouden, gedurende een periode van één jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren.
§ 4. Wanneer de werkgevers die ertoe gehouden zijn, de in paragraaf 2 bedoelde documenten niet bezorgen overeenkomstig dezelfde paragraaf en paragraaf 3, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.]1
§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel.
[1 § 6. De documenten bedoeld in paragraaf 2, 1° en 2°, en in paragraaf 3 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 7. Het huidige artikel is niet van toepassing op werkgevers die één of meerdere bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer, zoals bedoeld in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.]2
----------
(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 18, 034; Inwerkingtreding : 11-07-2022>
```

### wage-protection-act-1965 p-f78b273552aebf88e0222b80 (context by lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23)

```text
Art. 15ter. [1 § 1. Voor de toepassing van dit artikel moet worden begrepen onder :
1° werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer : de werkgevers in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, en die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002;
2° bestuurders : werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
3° substantiële activiteiten : activiteiten verricht door een onderneming, andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.
§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15.
§ 3. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn ertoe gehouden na de detacheringsperiode, op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren, en uiterlijk acht weken na de datum van het verzoek, een kopie te verstrekken van de documenten betreffende het loon, zoals bepaald bij de wetgeving van het land waar de werkgever gevestigd is en die gelijkwaardig zijn met de in artikel 15 bedoelde afrekening. Zowel het verzoek van de voormelde ambtenaren als de aan hen te verstrekken documenten moet gebeuren via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012. De voormelde ambtenaren hebben toegang tot de meegedeelde gegevens via deze verbonden openbare interface. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens die gegenereerd worden door deze toegang.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de bepaalde termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het voormelde informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het eerste lid, wanneer de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, gebeurt zowel het verzoek van de door de Koning aangewezen ambtenaren, als de door de werkgever te verstrekken documenten per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 19, 034; Inwerkingtreding : 11-07-2022>
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-29b7790595598ee3f96d4574 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 14. Constitution du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-cd571fe52d5c5f6d690638b7 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§1 er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l'autorisation d'exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d'urgence, il sera constitué dès que possible. Le montant s'élève à € 8/m² par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire:
1° soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d'un organisme public remplissant une fonction similaire;
2° soit d'un avis de débit remis par l'établissement de crédit ou l'entreprise d'assurances;
3° soit de la reconnaissance de dépôt délivrée par le caissier de l'État ou par un organisme public remplissant une fonction similaire;
4° soit de l'original de l'acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un organisme public remplissant une fonction similaire;
5° soit de l'original de l'acte d'engagement établi par l'établissement de crédit ou l'entreprise d'assurances accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation par l'indication sommaire des travaux couverts, ainsi que le nom, prénom et l'adresse complète du/des gestionnaires de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de câbles ou de canalisations, avec la mention « bailleur de fonds » ou « mandataire » suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2b813fd5b9b3d9befe825903 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§2. En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l'objet d'un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-b8e88edc5c7610ac4c9c0897 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§1 er. À défaut d'accord entre le gestionnaire et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de cautionnement,le cautionnement visé à l'article 29 du décret est constitué soit en numéraire ou en fonds publics, soit sous forme de cautionnement collectif. Il peut également être constitué par une garantie accordée par un établissement de crédit satisfaisant au prescrit de la loi du 25 avril 2014 relative au statut et au contrôle des établissements de crédit.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-7ca90971e458985a90e40bea (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§2. Le cautionnement visé au paragraphe 1 er ci-avant peut être constitué d'ordre et pour compte des gestionnaires de câbles et de canalisations, ensemble ou séparément, au profit du/des gestionnaires qui peuvent y faire appel dans les cas et selon les conditions prévues par le décret.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-269b0977e8ee3fe20ae366da (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§3. Le cautionnement peut être constitué par chantier ou global c'est-à-dire couvrir l'ensemble des chantiers exécutés annuellement par le/les gestionnaire(s) de câbles et canalisations.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-ce6111fb78ffe2f0f65f3c0d (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 14. Stelling van de borgtocht.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-77820d8495111190ac66684c (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§ 1. In geval van borgtocht gesteld per werf moet de borgtocht worden gesteld door de begunstigde van de
machtiging tot uitvoering van een werf, uiterlijk vijf dagen vóór het begin van de werken en in geval van nood zal hij
zo vlug mogelijk worden gesteld. Het bedrag bedraagt S 8/m2 per oppervlakte van de werf.
Het bewijs wordt geleverd door overlegging aan de beheerder van, naargelang het geval :
1o hetzij een ontvangstbewijs van de Deposito- en Consignatiekas of van een openbare instelling die een
gelijkaardige functie vervult;
2o hetzij een debetbericht van de kredietinstelling of van de verzekeringsonderneming;
3o hetzij het deposito-attest van de Rijkskassier of van een openbare instelling die een gelijkaardige functie vervult;
4o hetzij de originele akte van solidaire borg, geviseerd door de Deposito- en Consignatiekas of een openbare
instelling die een gelijkaardige functie vervult;
5o hetzij het origineel van de verbintenisakte opgemaakt door de kredietinstelling of de verzekeringsonderneming
die een waarborg heeft toegestaan.
Deze documenten, ondertekend door de deponent, vermelden waarvoor de borgtocht werd gesteld en de
bestemming, bestaande uit de beknopte gegevens betreffende de gedekte werken, alsmede de naam, de voornaam en
het volledige adres van de beheerder(s) van de kabels en leidingen en eventueel deze van de derde die voor rekening
van de beheerder(s) van de kabels of leidingen het deposito heeft verricht, met de vermelding ″geldschieter″
of ″gemachtigde″, naargelang het geval.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b91bdcdd744c87fab167c66b (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§ 2. Bij een globale borgtocht, d.w.z. opgesteld voor het geheel van de werven die jaarlijks door één of meerdere
beheerders van de kabels of leidingen wordt uitgevoerd, zullen laatstgenoemden, jaarlijks, het bewijs van de stelling
van de borgtocht aan de beheerder richten.
Wanneer de borgtocht het voorwerp uitmaakt van een afhouding, moet hij binnen een termijn van dertig dagen
te rekenen van de afhouding, opnieuw op de oorspronkelijke waarde worden gebracht of aangepast.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-55ca4c63df286185d5aa2895 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 13. Le cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-07ea8aef7f68f6c4f6e0f9f2 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 14. Constitution du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-00cdacee434c2922e4c704be (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§ 1er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l’autorisation
d’exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d’urgence, il sera constitué dès que
possible. Le montant s’élève à S 8/m2 par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire :
1o soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d’un organisme public remplissant une
fonction similaire;
2o soit d’un avis de débit remis par l’établissement de crédit ou l’entreprise d’assurances;
3o soit de la reconnaissance de dépôt délivrée par le caissier de l’Etat ou par un organisme public remplissant une
fonction similaire;
4o soit de l’original de l’acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un
organisme public remplissant une fonction similaire;
MONITEUR BELGE — 02.09.2015 — BELGISCH STAATSBLAD 55951
5o soit de l’original de l’acte d’engagement établi par l’établissement de crédit ou l’entreprise d’assurances
accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation
par l’indication sommaire des travaux couverts, ainsi que le nom, prénom et l’adresse complète du/des gestionnaires
de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de
câbles ou de canalisations, avec la mention ″bailleur de fonds″ ou ″mandataire″ suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-79af082e491e321ae334be26 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§ 2. En cas de cautionnement global c’est-à-dire établi pour l’ensemble des chantiers exécutés annuellement par un
ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement,
la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l’objet d’un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur
initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-14d94cf26798ba71a02731fa (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 14 - Bildung der Sicherheitsleistung.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-2f6139dd790f359fa7d47cfd (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§ 1 - Im Falle einer für eine einzelne Baustelle gebildeten Sicherheitsleistung, muss diese spätestens fünf Tage vor
Beginn der Arbeiten und im Dringlichkeitsfall so schnell wie möglich vom Inhaber der Genehmigung zur
Durchführung von Baustellen gebildet werden. Der Betrag beläuft sich auf S 8/m2 Baustellenfläche.
Dem Verwalter werden je nach Fall folgende Unterlagen zum Nachweis vorgelegt:
1o entweder die Bescheinigung der Einzahlung bei der Hinterlegungs- und Konsignationskasse oder einer
öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt;
2o oder den vom Kreditinstitut oder Versicherungsunternehmen ausgestellten Kontoauszug;
3o oder die vom Staatskassierer oder von einer öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt,
ausgestellte Hinterlegungsbescheinigung;
4o oder das von der Hinterlegungs- und Konsignationskasse oder einer öffentlichen Einrichtung, die eine ähnliche
Funktion erfüllt, betroffene Original der Urkunde der Solidarbürgschaft;
5o oder das Original der von dem eine Garantie gewährenden Kreditinstitut oder Versicherungsunternehmen
ausgestellten Verpflichtungserklärung.
Diese von dem Hinterleger unterzeichneten Unterlagen vermerken, zu wessen Gunsten die Sicherheitsleistung
angelegt wird, deren Zweckbestimmung unter kurz gefasster Angabe der gedeckten Arbeiten, sowie Name, Vorname
und vollständige Anschrift des Verwalters bzw. der Verwalter von Kabeln und Leitungen und gegebenenfalls der
Drittperson, die die Hinterlegung für Rechnung des Verwalters bzw. der Verwalter von Kabeln und Leitungen
durchgeführt hat, mit dem Vermerk je nach Fall ″Geldgeber″ oder ″Mandatträger″.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-8b1f74bf98c2b0089274eb18 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§ 2 - Im Falle einer globalen, das heißt für die gesamten jährlich von einem oder mehreren Verwaltern von Kabeln
oder Leitungen durchgeführten Baustellen errichteten Sicherheitsleistung, übermittelt Letzterer bzw. übermitteln
Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung.
Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu
gebildet oder an den ursprünglichen Wert angepasst werden.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-eb978c2e47064ac253163d52 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 15. Libération du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-f37b8afe4cb32f7085145de3 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§1 er. En cas de cautionnement chantier par chantier, à la fin du chantier, le bénéficiaire de l'autorisation d'exécution de chantier introduit la demande de libération auprès du gestionnaire.
Il joint à cette demande l'attestation délivrée par le Comité technique, visée à l'article 35, §2 du décret.
Le gestionnaire délivre main levée au garant ou dépositaire des fonds à l'établissement de crédit ou à l'entreprise d'assurances dans les quinze jours qui suivent le jour de la réception de la demande.
Au-delà de ce délai, le bénéficiaire de l'autorisation d'exécution de chantier a droit au paiement des frais exposés pour le maintien de la garantie accordée par l'établissement de crédit ou par l'entreprise d'assurances.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-3f06103c571171dc37819845 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Accès rapides
Gallilex
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-77ec579d288518a9bd90474a (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 2.
Le Ministre des Pouvoirs locaux est chargé de l'exécution du présent arrêté.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE
Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l’Énergie,
P. FURLAN
Règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-98faba5fa9e37dac0ba1290f (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 1 er. Dispositions générales.
Pour l'application du présent règlement, on entend par:
1° décret: le décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers, sous, sur et au-dessus des voiries ou des cours d'eau;
2° gestionnaire: l'autorité publique dont relève la voirie ou le cours d'eau sous, sur ou au-dessus duquel les travaux sont exécutés ou la personne à laquelle l'autorité en question a concédé la mise à disposition ou la gestion de cette voirie ou de ce cours d'eau;
3° localisation du chantier: la localisation reprend pour les voiries et les cours d'eau, le nom de la ou des commune(s) concernée(s), de la ou des rue(s) et du ou des tronçon(s) inclus dans le périmètre. Pour les cours d'eau, elle reprend le nom de la ou des commune(s) concernée(s), la dénomination du cours d'eau et du tronçon inclus dans le périmètre;
4° périmètre: la ou les zones délimitées par la longueur des travaux envisagés et la largeur du domaine public;
5° réseau et tronçon de réseau: les câbles, canalisations et gaines gérés par les gestionnaires de câbles et canalisations et destinés au transport, à la distribution ou à la collecte de matière, de fluides ou de signaux de télécommunication;
6° raccordement: point de connexion de l'utilisateur du réseau au réseau ou tronçon de réseau;
7° installations: les réseaux, tronçons de réseau et raccordements, en ce compris leurs équipements et leurs ouvrages connexes;
8° position du réseau: localisation en plan et en profondeur;
9° surface de chantier: elle est déterminée par la longueur du chantier multipliée par la largeur du domaine public;
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-194f38ed58888df65fdba1fa (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 2. Obligation de se faire connaître.
Les personnes visées à l'article 8 du décret se font connaître auprès de la Commission de coordination des chantiers, en introduisant leur dossier qui reprend notamment les informations suivantes:
1° leur nom ou dénomination sociale, adresse, adresse e-mail et coordonnées téléphoniques;
2° le nom de la personne de contact, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
3° le numéro d'entreprise, si existant;
4° la nature des services assurés (gestion du domaine public, adduction ou distribution d'eau, égouttage et collecte d'eau usée, démergement, transport ou distribution d'énergie, transport, collecte ou distribution de fluides, télécommunications,...) et des installations exploitées;
5° les aires géographiques où les installations sont exploitées, en précisant les communes et les localités.
Toutes les modifications à apporter aux points 1° à 5° de l'alinéa précédent sont communiquées, au plus tard dans les trente jours calendrier de leur entrée en vigueur, à la Commission.
```

### walloon-road-works-decree-2009 p-fb9ebfdd854912efccdaada2 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 52
Voir plus
Le Parlement wallon a adopté et Nous, Gouvernement, sanctionnons ce qui suit:
Titre premier
Généralités
Chapitre premier
Dispositions générales
```

### walloon-road-works-decree-2009 p-a63abf4eb48dedac3c1ec60a (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 1er.
Pour l'application du présent décret, on entend par:
1° « chantier »: tout travail isolé ou tout ensemble de travaux à exécuter sous, sur ou au-dessus de la voirie ou d'un cours d'eau ou le lieu de leur exécution;
2° « maître d'ouvrage »: la personne (...) , utilisateur du sol ou du sous-sol de la voirie ou du cours d'eau, qui initie des travaux sons, sur ou au-dessus de la voirie ou d'un cours d'eau et qui exécute ou fait exécuter ces travaux;
3° « maître d'œuvre »: la personne (...) qui assure l'étude, la conception ou la direction de l'exécution des travaux sous, sur ou au-dessus d'une voirie ou d'un cours d'eau;
4° « voirie »: la voirie publique terrestre routière, y compris celle destinée à être incorporée dans le domaine public, composée de toutes aires ou de toutes voies destinées à des fins de circulation publique, par quelque mode de déplacement que ce soit, ainsi que ses dépendances et l'espace aérien et souterrain y afférents;
5° « cours d'eau »: une voie navigable ou un canal ou un cours d'eau non navigable et leurs dépendances;
6° « gestionnaire »: l'autorité publique dont relève la voirie ou le cours d'eau sous, sur ou au-dessus duquel les travaux sont exécutés ou la personne à laquelle l'autorité en question a concédé la mise à disposition ou la gestion de cette voirie ou de ce cours d'eau ;
7° « gestionnaire de câbles et de canalisations »: la personne qui, dans le cadre de ses activités professionnelles ou tâches d'intérêt public, gère des câbles et/ou des canalisations sous, sur ou au-dessus de la voirie ou d'un cours d'eau;
8° « coordinateur-pilote »: la personne (...) désignée en vertu de l'article 15, chargée de la coordination, de l'élaboration et de l'introduction d'un dossier de demande d'autorisation d'exécution de chantier ainsi que de l'organisation de l'exécution d'un chantier lorsque plusieurs personnes physiques ou morales visées à l'article 8 manifestent l'intention d'exécuter un chantier au même endroit;
9° « envoi »: tout mode d'expédition et de réception permettant de donner date certaine à l'envoi et à la réception de celui-ci, quel que soit le service de distribution du courrier utilisé;
10° « plan de récolement »: plan visé à l'article 35 indiquant les installations situées sous, sur ou au-dessus de la voirie ou du cours d'eau;
11° « plate-forme d'échange d'information » : portail informatique sécurisé permettant la collecte, la validation, la structuration et la circulation des informations nécessaires à l'exécution du présent décret, la gestion de la programmation, de la coordination et des autorisations d'ouverture de chantier;
12° « bénéficiaire de l'autorisation d'exécution de chantier » ou « bénéficiaire »: personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier en vertu de la procédure prévue au chapitre IV du Titre II;
13° « Code de bonne pratique »: code de bonne pratique pour la prévention des dégâts aux installations souterraines à l'occasion de travaux exécutés à proximité de celles-ci, document de référenceA-5 du Cahier des charges type de la Région wallonne en matière de travaux de voiries; (...)
14° « Emprise de chantier »: la ou les zones délimitées par le volume nécessaire à la bonne mise en œuvre du chantier;
15° « Périmètre de chantier »: la ou les zones délimitées par la longueur des travaux envisagés et par la largeur du domaine public;
16° « Règlement »: document élaboré par la Commission instituée par l'article 2 du décret qui a une portée générale et est obligatoire dans tous ses éléments. Il ne peut être adopté que dans les cas expressément prévus par le présent décret et ne sort ses effets qu'après avoir été approuvé par arrêté du Gouvernement wallon et publié au Moniteur belge.
----
(modifié par décret du 28 novembre 2013)
```

### walloon-road-works-decree-2009 p-287b1870deec34dc12ea2c8e (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Chapitre II
La Commission
Section première
La Commission
```

### walloon-road-works-decree-2009 p-596ddc6366f88d14d01a0f81 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 29.
```

### walloon-road-works-decree-2009 p-6567be951cbce0935e99ad27 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§1er. À défaut d'accord entre le gestionnaire et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de cautionnement, les travaux réalisés par le bénéficiaire doivent être couverts par un cautionnement destiné au recouvrement des frais exposés liés à la remise en état des lieux ou des frais exposés suite à la décision de recourir à des mesures d'office.
DRW du 28 novembre 2013, art. 29, 1°
Ce cautionnement peut être constitué soit en numéraire ou en fonds publics, soit sous forme de cautionnement collectif. Il peut également être constitué par une garantie accordée par un établissement de crédit satisfaisant aux prescrits de la loi du 22 mars 1993 relative au statut et au contrôle des établissements ou tout autre forme déterminée par la Commission dans un règlement. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 29, 2°
La Commission approuve, dans un règlement, le montant et les modalités de constitution, d'adaptation et de libération du cautionnement. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 29, 3°
```

### walloon-road-works-decree-2009 p-08b6695fe3efa09dc8be5851 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§2. La Commission approuve, dans un règlement, la liste des chantiers et des types de chantiers dont l'exécution n'affecte pas l'intégrité de la voirie ou du cours d'eau ou ne l'affecte que de façon minime et qui sont dispensés de la constitution de la garantie visée au §1er. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 29, 4°
```

### walloon-road-works-decree-2009 p-24f20a5f29e08c79c934745e (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§3. Aucun cautionnement n'est constitué lorsque le maître d'ouvrage est le gestionnaire.
----
(modifié par décret du 28 novembre 2013)
DRW du 28 novembre 2013, art. 30
```

### walloon-road-works-decree-2009 p-bdb9f325422c55b5d2967860 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 30.
DRW du 28 novembre 2013, art. 30
Selon que le chantier fait ou non l'objet d'une coordination, le coordinateur-pilote, le demandeur de coordination ou le maître d'ouvrage informe les riverains et les usagers de la tenue du chantier. Cette information est, le cas échéant, faite par voie de lettre circulaire préalablement au chantier et obligatoirement par la pose d'affiche identifiant le gestionnaire de câbles et de canalisations ou le maître d'ouvrage durant les travaux.
(modifié par décret du 28 novembre 2013)
DRW du 28 novembre 2013, art. 31
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-57522cf34ed07404e7695a62 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:
1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: placement armoire, raccordement, poteaux...;
2° en vertu du type de travaux:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,
b) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-ab54ff10f9ee5baae002281b (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 5.Personnes dispensées mais considérées comme bénéficiaires d'autorisation.
Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret.
Vu et annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55941
(Numac : 2015203920)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-0f100c1f45734f48fc8b2d6b (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Accès rapides
Gallilex
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-dbf1257e00c5cbac6cddcc4e (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 4.Travaux dispensés de l'autorisation préalable d'exécution de chantiers.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-a60b5f46fa429bf26afa7d1b (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§1 er. Les chantiers et les types de chantiers visés à l'article 19 du décret sont dispensés de l'autorisation préalable d'exécution de chantier:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, l'effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense d'autorisation d'exécution de chantier est applicable lorsque les délais imposés dans cette décision ne permettent pas l'obtention d'une autorisation d'exécution de chantier;
3° en vertu d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen.
Ces chantiers font cependant l'objet d'une information auprès du gestionnaire au plus tard le premier jour ouvrable suivant les travaux.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-9d8673f5f673256b2e164d60 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§4. Le gestionnaire de câbles ou canalisations opte pour un mode de cautionnement visé au 1 er conformément aux modalités visées aux paragraphes 2 à 3.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-ec7fee2b29c314e6d8eb0a88 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
§3. Le montant du cautionnement pour l'ensemble des chantiers exécutés annuellement est fixé en fonction du nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné:
– un montant de € 10.000/an de une à 5 communes;
– un montant de € 50.000/an de 6 à 25 communes;
– un montant de € 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-e41718f4aa6761e0bc707540 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 2
Annexe
Voir plus
Le Gouvernement wallon,
Vu le décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers, sous, sur ou au-dessus des voiries ou des cours d'eau, les articles 1er, 16°, 10, 12 et 19;
Vu la délibération du 20 mars 2015 de la Commission de coordination des chantiers du 20 mars 2015;
Sur la proposition du Ministre des Pouvoirs locaux;
Après délibération,
Arrête:
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-44d8c35bf6ddc452d4ecbc9e (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 1er.
Le Gouvernement approuve le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau, annexé au présent arrêté.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-877545d8c479ece2b5b89a66 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 2.
Le Ministre des Pouvoirs locaux est chargé de l'exécution du présent arrêté.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE
Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l’Énergie,
P. FURLAN
Règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12, et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau
```

### walloon-road-works-decree-2009 p-40e96fd45bc9b0f656a38d99 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 51.
Le présent décret n'est pas applicable aux notifications de voirie, aux déclarations préalables de travaux, aux demandes d'autorisation ou de permissions de voirie, introduites avant l'entrée en vigueur du présent décret en exécution de:
DRW du 22 juillet 2010, art. 128, 2°
1° (...- décret du 28 novembre 2013)
2° des articles 12 et 14 de la loi du 28 décembre 1967 relative aux coins d'eau non navigables;
3° l'article 1er, alinéas 4 et 5, de la loi du 17 janvier 1938 réglant l'usage par les autorités publiques, associations et communes et concessionnaires de services publics ou d'utilité publique, des domaines publics de l'État, des provinces et des communes, pour l'établissement et l'entretien de canalisations et notamment des canalisations d'eau et de gaz;
4° l'article 19 du décret du 12 avril 2001 relatif à l'organisation du marché régional de l'électricité;
5° l'article 19 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-141e0df94b7c6c6b0fa4d4c0 (cited by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Art. 52.
Les articles 1er, 8, 9, 26, 27, 28, 43 et 44 entrent en vigueur le 1er janvier 2017.
Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017.
Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)
Promulguons le présent décret, ordonnons qu'il soit publié au Moniteur belge .
Namur, le 30 avril 2009.
Le Ministre-Président,
R. DEMOTTE
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Le Ministre du Budget, des Finances et de l'Équipement,
M. DAERDEN
Le Ministre des Affaires intérieures et de la Fonction publique,
Ph. COURARD
Le Ministre de l'Économie, de l'Emploi, du Commerce extérieur et du Patrimoine,
J.-C. MARCOURT
La Ministre de la Recherche, des Technologies nouvelles et des Relations extérieures,
Mme M.-D. SIMONET
Le Ministre de la Formation,
M. TARABELLA
```

### walloon-road-works-decree-2009 p-0620ab8c13c49fc2b51e1d28 (context by lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73)

```text
Le Ministre de la Santé, de l'Action sociale et de l'Égalité des Chances,
D. DONFUT
Le Ministre de l'Agriculture, de la Ruralité, de l'Environnement et du Tourisme,
B. LUTGEN
Conseil d’Etat
M.B. du 18/06/2009, p. 42597
(Numac : 2009202577)
En vigueur du 01/01/2021 au ...
Du 01/01/2021 au ...
Du 09/07/2018 au 31/12/2020
Du 01/07/2018 au 08/07/2018
Du 08/12/2017 au 30/06/2018
Du 20/11/2017 au 07/12/2017
Du 01/01/2017 au 19/11/2017
Informations utiles
Ce décret a été modifié par:
- le décret-programme du 22 juillet 2010
- le décret du 16 juin 2011
- le décret du 18 juillet 2012
- le décret du 19 décembre 2012
```

### welfare-act-1996 p-793166ac1a66d30500d4ce38 (cited by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e, lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 19. § 1. De Koning bepaalt :
1° de voorwaarden en de nadere regels voor de toepassing van artikel 16;
2° in welke gevallen (...) een veiligheids- en gezondheidsplan wordt opgesteld evenals de inhoud ervan en de specifieke toepassingsmaatregelen; <W 2005-03-09/31, art. 2, 011; Inwerkingtreding : 18-01-2005>
3° in welke gevallen de verplichtingen bedoeld in de artikelen 16 en 17 rusten op de opdrachtgever en in welke gevallen zij rusten op de bouwdirectie belast met het ontwerp;
4° de voorwaarden waaraan de coördinatoren inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk moeten voldoen om hun functie uit te oefenen, (met inbegrip van hun vorming en de voorwaarden en de nadere regels betreffende de organisatie en de eventuele erkenning van deze vorming,) evenals hun bevoegdheden en de middelen waarover ze moeten kunnen beschikken; <W 2004-12-27/30, art. 159, 010; Inwerkingtreding : 01-01-2005>
5° de nadere verplichtingen in verband met de uitwerkingsfase van het ontwerp van het bouwwerk die voortvloeien uit de richtlijnen die door de Europese Unie zijn vastgesteld, van de opdrachtgever, de bouwdirectie belast met het ontwerp en haar onderaannemer en de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk.
(De Koning kan, bij het bepalen van de in het eerste lid bedoelde voorwaarden, gevallen, verplichtingen en nadere regelen, een onderscheid maken tussen de bouwwerken op grond van hun omvang, hun complexiteit of hun risicograad, met het oog op het bereiken van een gelijkwaardig beschermingsniveau van de werknemers.) <W 2005-03-09/31, art. 2, 011; Inwerkingtreding : 18-01-2005>
§ 2. De besluiten bedoeld in dit artikel worden genomen na advies van de minister tot wiens bevoegdheid de middenstand behoort, wanneer zij betrekking hebben op het beroep en de verantwoordelijkheden van de architect.
Afdeling 3. - De verwezenlijking van het bouwwerk.
```

### welfare-act-1996 p-4c4f195cb5b9b3c697127bad (cited by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 20. De opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de uitvoering organiseert de coördinatie van de werkzaamheden van de verschillende aannemers en, in voorkomend geval, van de andere betrokkenen, evenals de samenwerking tussen deze verschillende aannemers, en in voorkomend geval, van de andere betrokkenen met het oog op de veiligheid en gezondheid op de bouwplaats wanneer :
1° zij zich gelijktijdig op de bouwplaats bevinden;
2° zij elkaar op de bouwplaats opvolgen.
De aannemers en, in voorkomend geval, de andere betrokkenen zijn er toe gehouden hun medewerking te verlenen aan deze coördinatie en samenwerking.
```

### welfare-act-1996 p-e2ec9ad838dd4c69a257e8b2 (cited by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-66967c4a-2c43-4501-8094-ca287970c5e8, lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb)

```text
Art. 21.De opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de uitvoering :
1° stelt een coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk aan, voor een bouwplaats waarop verscheidene aannemers werkzaam zullen zijn;
2° [1 ...]1.
----------
(1)<W 2013-12-08/07, art. 4, 026; Inwerkingtreding : 01-01-2014>
```

### welfare-act-1996 p-7985bb57406b3351fcb0090e (cited by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-66967c4a-2c43-4501-8094-ca287970c5e8)

```text
Art. 22. De coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk heeft inzonderheid als opdracht :
1° de tenuitvoerlegging te coördineren van de algemene beginselen inzake preventie en veiligheid bij de technische of organisatorische keuzen met het oog op de planning van de verschillende werken of werkfasen die tegelijkertijd of na elkaar worden uitgevoerd evenals bij de raming van de duur van de uitvoering van deze verschillende werken of werkfasen;
2° de tenuitvoerlegging te coördineren van de relevante bepalingen om ervoor te zorgen dat de aannemers :
a) de algemene preventiebeginselen en de na te leven beginselen tijdens de verwezenlijking van het bouwwerk bedoeld in de artikelen 4, 5 en 15 coherent toepassen;
b) het veiligheids- en gezondheidsplan bedoeld in artikel 16, 2° toepassen;
3° de eventuele aanpassingen aan te brengen in het veiligheids- en gezondheidsplan bedoeld in artikel 16, 2°, en het dossier bedoeld in artikel 18, 3° of deze te laten aanbrengen naar gelang van de voortgang van de werken en de eventueel daarin aangebrachte wijzigingen;
4° de samenwerking en de coördinatie te organiseren van de aannemers, ook van die welke elkaar op de bouwplaats opvolgen, met het oog op de bescherming van de werknemers en de preventie van ongevallen en van beroepsmatige gezondheidsrisico's, alsmede de wederzijdse informatie;
5° de controle op de juiste toepassing van de werkprocedures te coördineren;
6° de nodige maatregelen te treffen opdat alleen bevoegde personen de bouwplaats kunnen betreden.
```

### welfare-act-1996 p-af47c08c9983f10f9ad4547d (cited by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-66967c4a-2c43-4501-8094-ca287970c5e8)

```text
Art. 23.De Koning bepaalt :
1° de voorwaarden en de nadere regelen voor de toepassing van de artikelen 20 en 21;
2° in welke gevallen de verplichtingen bedoeld in de artikelen 20 en 21 rusten op de opdrachtgever, in welke gevallen zij rusten op de bouwdirectie belast met de uitvoering van het bouwwerk en in welke gevallen ze rusten op de bouwdirectie belast met de controle op de uitvoering;
3° [1 ...]1.
4° de voorwaarden waaraan de coördinatoren inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk moeten voldoen om hun functie uit te oefenen, (met inbegrip van hun vorming en de voorwaarden en de nadere regels betreffende de organisatie en de eventuele erkenning van deze vorming,) evenals hun bevoegdheden en de middelen waarover zij moeten kunnen beschikken; <W 2004-12-27/30, art. 160, 010; Inwerkingtreding : 01-01-2005>
5° de nadere verplichtingen in verband met de verwezenlijking van het bouwwerk die voortvloeien uit de richtlijnen die door de Europese Unie zijn vastgesteld van :
a) de opdrachtgever;
b) de bouwdirectie belast met de uitvoering;
c) de bouwdirectie belast met de controle op de uitvoering;
d) de onderaannemers van de bouwdirectie belast met de controle op de uitvoering;
e) de coördinatoren inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk;
f) de aannemers.
(De Koning kan, bij het bepalen van de in het eerste lid bedoelde voorwaarden, gevallen, verplichtingen en nadere regelen, een onderscheid maken tussen de bouwwerken op grond van hun omvang, hun complexiteit of hun risicograad, met het oog op het bereiken van een gelijkwaardig beschermingsniveau van de werknemers.) <W 2005-03-09/31, art. 3, 011; Inwerkingtreding : 18-01-2005>
----------
(1)<W 2013-12-08/07, art. 5, 026; Inwerkingtreding : 01-01-2014>
```

### welfare-act-1996 p-4d7bdb788b214917922b566a (context by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7)

```text
Art. 24. De Koning stelt de veiligheids- en gezondheidsmaatregelen vast die moeten worden nageleefd door de aannemers die betrokken zijn bij de verwezenlijking van het bouwwerk.
```

### welfare-act-1996 p-58d47721646ab0a598ada710 (context by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e, lk-66967c4a-2c43-4501-8094-ca287970c5e8, lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 100. De Koning kan de bestaande wetsbepalingen wijzigen om ze aan te passen aan de bepalingen van deze wet.
```

### welfare-act-1996 p-9a83cb625698d79f2bc76141 (cited by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e, lk-66967c4a-2c43-4501-8094-ca287970c5e8, lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 101. Deze wet treedt in werking op de eerste dag van de eerste maand na die waarin zij is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van hoofdstuk V dat in werking treedt op de datum bepaald door de Koning en met uitzondering van hoofdstuk VI dat in werking treedt op de eerste dag van de (negentiende maand) na die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad. <W 1998-02-13/32, art. 54, 002; Inwerkingtreding : 01-10-1997>
(NOTA : Inwerkingtreding van hoofdstuk V vastgesteld op 01-08-1999 door KB 1999-06-28/31, art. 1) ; dit besluit werd ingetrokken bij KB 2001-01-25/34, art. 70, die ook de inwerkingtreding van hoofdstuk V vaststelt op 01-08-1999
```

### welfare-act-1996 p-275e1c909dcda59ab5456b44 (context by lk-065097bf-9f3f-43ce-acb5-ca36382dd900, lk-2100f673-04e9-455a-a614-13cd9878b0b7, lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e, lk-66967c4a-2c43-4501-8094-ca287970c5e8, lk-becf57bd-ad68-4ec1-898f-6884ab4d78cb, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Parlementaire werkzaamheden
Buitengewone zitting 1995. Kamer van volksvertegenwoordigers Parlementair Bescheid. - Wetsontwerp : nr. 71/1 Gewone zitting 1995-1996. Kamer van volksvertegenwoordigers Parlementaire bescheiden. - Amendementen : nr. 71/2 tot 6. - Verslag : nr. 71/7. - Tekst aangenomen door de Commissie : nr. 71/8. - Amendementen : nr. 71/9. - Tekst aangenomen in plenaire vergadering : nr. 71/10. - Ontwerp geamendeerd door de Senaat : nr. 71/11. Handelingen van de Kamer : 23 en 25 april 1996, 20 juli 1996. Senaat Parlementaire Bescheiden. - Ontwerp overgezonden door de Kamer : nr. 1-318/1. Amendementen : nr. 1-318/2. - Verslag : nr. 1-318/3. - Tekst aangenomen door de Commissie : nr. 1-318/4. - Amendementen : nr. 1-318/5 tot 9. - Aanvullend verslag : nr. 1-318/10. - Tekst aangenomen door de Commissie na terugzending door de plenaire vergadering : nr. 1-318/11. Handelingen van de Senaat : 13, 26 en 27 juni 1996.
```

### welfare-act-1996 p-b8ea2f964374b7dad2e0b86b (context by lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 17. In de ontwerp-, studie- en uitwerkingsfasen van het ontwerp van het bouwwerk neemt de bouwdirectie belast met het ontwerp of zijn onderaannemer, en in voorkomend geval, de opdrachtgever de algemene preventiebeginselen bedoeld in de artikelen 5 en 15 in acht bij de bouwkundige, technische of organisatorische keuzen, in verband met de planning van de verschillende werken of werkfasen die tegelijkertijd of na elkaar plaatsvinden evenals bij de raming van de duur van de verwezenlijking van deze verschillende werken of werkfasen.
```

### welfare-act-1996 p-6104fb9b5639815bbabaa8b6 (cited by lk-3a9c88aa-7a62-43e2-980c-e65e2bf0f35e, lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 18. De coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk heeft inzonderheid als opdracht :
1° de uitvoering van de bepalingen van artikel 17 te coördineren;
2° een veiligheids- en gezondheidsplan op te stellen of te laten opstellen, waarin de op de betrokken bouwplaats toepasselijke regels worden vermeld, eventueel rekening houdend met de exploitatiewerkzaamheden op de bouwplaats en waarin voorts specifieke maatregelen voorkomen met betrekking tot de werkzaamheden die behoren tot de door de Koning bepaalde categorieën;
3° een dossier samen te stellen dat is aangepast aan de kenmerken van het bouwwerk en waarin de voor de veiligheid en de gezondheid nuttige gegevens worden vermeld, waarmee bij eventuele latere werkzaamheden rekening moet worden gehouden.
```

### welfare-act-1996 p-9c0e9a50ba7e154d1a0df0e5 (context by lk-dcc783de-45f0-4912-a0c7-4474467ac7a8)

```text
Art. 32vicies. [1 De met het toezicht belaste ambtenaar houdt het individueel dossier van het verzoek, met inbegrip van de documenten die de verklaringen bevatten van de personen die in het kader van een formele psychosociale interventie werden gehoord door de preventieadviseur, ter beschikking van het openbaar ministerie, voor zover deze personen in hun verklaring schriftelijk hebben toegestemd met deze overdracht.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 29, 029; Inwerkingtreding : 01-09-2014>
HOOFDSTUK VI. - Preventie- en beschermingsdiensten.
Afdeling 1. - Algemene bepalingen.
```

### welfare-act-1996 p-dbb0806c816e7f7bc59102f2 (cited by lk-dcc783de-45f0-4912-a0c7-4474467ac7a8)

```text
Art. 33.§ 1. Elke werkgever is verplicht een Interne Dienst voor Preventie en Bescherming op het werk op te richten.
Daartoe beschikt iedere werkgever over tenminste één preventieadviseur.
In de ondernemingen met minder dan twintig werknemers mag de werkgever zelf de functie van preventieadviseur vervullen.
Deze dienst staat de werkgever en de werknemers bij in de toepassing van de in de artikelen [1 4 tot 32vicies]1 bedoelde maatregelen, die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
§ 2. Indien de in § 1 bedoelde interne dienst niet alle opdrachten die hem krachtens deze wet en de uitvoeringsbesluiten zijn toevertrouwd zelf kan uitvoeren, moet de werkgever aanvullend een beroep doen op een erkende externe dienst voor preventie en bescherming op het werk.
§ 3. De Koning bepaalt de nadere regelen betreffende de werking, de vereiste bekwaamheden en de opdrachten van de Interne Dienst voor Preventie en Bescherming op het werk.
----------
(1)<W 2014-02-28/21, art. 30, 029; Inwerkingtreding : 01-09-2014>
Afdeling 2. - Specifieke bepalingen betreffende de Interne Dienst voor Preventie en Bescherming op het werk.
```

### welfare-act-1996 p-665a81faea33e9a971827e2f (context by lk-dcc783de-45f0-4912-a0c7-4474467ac7a8)

```text
Art. 34. Voor de toepassing van deze afdeling worden de technische bedrijfseenheid en de juridische entiteit bepaald overeenkomstig de artikelen 49 en 50.
```

### welfare-act-1996 p-978a2e14537e643650e817af (context by lk-dcc783de-45f0-4912-a0c7-4474467ac7a8)

```text
Art. 41. De Koning stelt de maatregelen vast om de samenwerking te bevorderen tussen :
1° de verschillende afdelingen waaruit de interne of de externe dienst bestaat;
2° de interne dienst en de externe dienst;
3° de externe diensten onderling.
In ieder geval moet deze samenwerking leiden tot een gezamenlijk optreden van de verschillende diensten dat erop gericht is in de ondernemingen de preventie te bevorderen.
Afdeling 5. - Gemeenschappelijke bepalingen.
```

### welfare-act-1996 p-91daa7abeda2a4b7ece4ae04 (cited by lk-dcc783de-45f0-4912-a0c7-4474467ac7a8)

```text
Art. 42. De preventieadviseurs van een interne Dienst voor Preventie en Bescherming op het werk behoren tot het personeel van de werkgever, behalve in het geval bedoeld in artikel 33, § 1, derde lid.
De externe Dienst voor Preventie en Bescherming op het werk moet een contractuele relatie met de preventieadviseur waarop zij een beroep doet op zodanige wijze vaststellen dat zij voldoende garanties biedt om tot een duurzame samenwerking te komen tussen de werkgever en de preventieadviseur.
```

### welfare-act-1996 p-721e5fba00af27b0f15368d4 (context by lk-dcc783de-45f0-4912-a0c7-4474467ac7a8)

```text
Art. 43. De preventieadviseurs vervullen hun opdracht in volledige onafhankelijkheid ten opzichte van de werkgever en de werknemers.
Zij mogen geen nadeel ondervinden van hun activiteiten als preventieadviseur.
HOOFDSTUK VII. - De Hoge Raad voor Preventie en Bescherming op het werk.
```

### welfare-act-1996 p-8ae825204d1a7aa846ce0439 (context by lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 15. De personen die met toepassing van dit hoofdstuk op enigerlei wijze betrokken zijn bij de verplichtingen in verband met werkzaamheden op een tijdelijke of mobiele bouwplaats passen de algemene preventiebeginselen bedoeld in artikel 5 toe.
Afdeling 2. - Het ontwerp van het bouwwerk.
```

### welfare-act-1996 p-bc8310875522ef3bcea8481b (cited by lk-df097191-2fa8-40d5-a63f-bec5055cd9aa)

```text
Art. 16. De opdrachtgever of de bouwdirectie belast met het ontwerp :
1° stelt een coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk aan voor een bouwplaats waarop verscheidene aannemers werkzaam zullen zijn;
2° ziet er op toe dat er voor de opening van de bouwplaats, een veiligheids- en gezondheidsplan wordt opgesteld.
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (context by lk-ab850c35-9fb4-424e-a4ef-39757e539fb0, lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (cited by lk-ab850c35-9fb4-424e-a4ef-39757e539fb0, lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (context by lk-ab850c35-9fb4-424e-a4ef-39757e539fb0, lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-55.� 1. Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft en voor zover de volgende voorwaarden vervuld zijn :
1� de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;
2� het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;
3� de temperatuur van de leiding bedraagt zowel intern als extern maximum 30 � C;
4� de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar en kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;
5� de isolatie is niet omgeven door een harde mantel;
6� de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;
7� de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;
8� de concentratie aan asbestvezels in de omgevingslucht is niet hoger dan [1 ��n tiende van de grenswaarde]1.
� 2. In afwijking van het bepaalde in � 1, mag de couveusezak-methode voor het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan :
1� uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de toepassing van enige andere methode;
2� de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27 [1 , alsook de voorziene maatregelen in geval zich een incident zou voordoen]1.
----------
(1)<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (context by lk-ab850c35-9fb4-424e-a4ef-39757e539fb0)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (cited by lk-ab850c35-9fb4-424e-a4ef-39757e539fb0)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (context by lk-ab850c35-9fb4-424e-a4ef-39757e539fb0)

```text
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover?
Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard.
Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden. Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen.
Voor herstel ‑ of onderhoudswerkzaamheden waarbij verwacht wordt dat, ondanks preventieve technische maatregelen, de grenswaarde kan worden overschreden, bepaalt titel 3 dat wanneer de werkzaamheden in een afgesloten ruimte plaatsvinden, deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie. Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering: voor deze laatste wordt in titel 3 een uitgebreider en technisch specifieker kader vastgelegd. Natuurlijk kan dit kader ook worden toegepast in het kader van herstel ‑ of onderhoudswerken.
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk?
Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan. Als meerdere ondernemingen, erkend en/of opgenomen in de lijst, op eenzelfde werf werkzaam zijn (in om het even welke samenwerkingsvorm), moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten.
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?
Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet). Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn.
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23?
Het antwoord op deze vraag is ja, in zoverre deze werken betrekking hebben op plaatsen waar werknemers, worden of kunnen worden blootgesteld aan asbest.
Immers voor wat sloop en verwijderingswerken betreft, (waarbij belangrijke hoeveelheden asbest kunnen vrijkomen) stelt artikel 6bis van de welzijnswet in samenhang met artikel VI.3-50 van de Codex dat deze ondernemingen moeten erkend zijn overeenkomstig hoofdstuk I van titel 4 van boek VI en waarbij het toepassingsgebied van titel 3 inzake asbest eveneens van toepassing gemaakt wordt op erkende en op de in de lijst opgenomen ‘ondernemingen’, onafgezien of deze ondernemingen ressorteren onder het reguliere toepassingsgebied van werkgevers, die werknemers tewerkstellen.
Hetzelfde geldt voor ondernemingen die eenvoudige handelingen toepassen: uit art. VI.3-50, tweede lid, en het toepassingsgebied het toepassingsgebied van titel 3 van boek VI volgt dat een zelfstandig verwijderaar die eenvoudige handelingen toepast op de desbetreffende lijst zal moeten zijn opgenomen, wil de zelfstandig aannemer deze werken uitvoeren op plaatsen waar werknemers worden of kunnen worden blootgesteld.
Hierbij is het van belang dat deze mogelijke blootstelling van werknemers, niet alleen betrekking heeft op de werknemers, die zich simultaan op de arbeidsplaats zouden kunnen bevinden op het moment van de verwijderingswerken, doch ook op werknemers die na de verwijderingswerken, werkzaamheden zouden verrichten
Dit gebeurt in uitvoering van artikel 15 van Richtlijn (EU) 2023/2668, dat ondernemingen – ongeacht of zij personeel hebben – verplicht om vóór de start van sloop- of asbestverwijderingswerkzaamheden een vergunning van de bevoegde autoriteit te verkrijgen.
Enkele voorbeelden ter illustratie:
Een zelfstandig verwijderaar, die bij een particulier een asbesthoudend dak verwijdert, waarna eveneens een zelfstandig dakwerker, zonder tussenkomst van personeel, een nieuw dak legt: opname van de zelfstandig verwijderaar eenvoudige handelingen op de lijst is niet verplicht.
De dakwerken werden uitgevoerd door dezelfde zelfstandige verwijderaar, doch bijgestaan door één of meerdere van zijn werknemers: verplichte opname op de lijst en moet zich uiteraard ook strikt aan de bepalingen van titel 3 van boek VI houden.
Diezelfde verwijderaar gaat de stal van een zelfstandige landbouwer zonder personeel in dienst verwijderen, waarna een nieuw dak wordt gelegd, waarvoor beroep gedaan wordt op 3 onderscheiden aannemers voor respectievelijk het dak-, zink- en schrijnwerk, waarbij het werk telkens door ploegen van 2 werknemers worden uitgevoerd: verplichte opname op de lijst.
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog werknemers op de werf zullen komen?
```

### wellbeing-at-work-code-2017 p-aef756fd49661ab3563aaa0f (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-1.Onverminderd het toepassingsgebied bedoeld in artikel I.1-2, is deze titel eveneens van toepassing op de erkende ondernemingen bedoeld in artikel 6bis van de wet [1 en op de ondernemingen opgenomen in de lijst bedoeld in artikel VI.4-23]1.
----------
(1)<KB 2025-12-19/29, art. 3, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6fac31ca15e05925591276a7 (cited by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-2.Voor de toepassing van deze titel wordt verstaan onder :
1� asbest : [1 de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld]1 :
a) actinoliet, CAS-nummer 77536-66-4**;
b) [1 amosiet (bruine asbest), CAS-nummer 12172-73-5*;]1
c) anthofylliet, CAS-nummer 77536-67-5**;
d) chrysotiel, CAS-nummer 12001-29-5**;
e) crocidoliet, CAS-nummer 12001-28-4**;
f) tremoliet, CAS-nummer 77536-68-6**;
2� hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;
3� losgebonden asbest : alle andere asbesthoudende materialen;
4� [1 grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
[1 4/1� in afwijking van het bepaalde onder 4�, gelden de volgende grenswaarden:
a) tot en met 20 december 2025: de concentratie van asbestvezels in de lucht die gelijk is aan 0,1 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;
b) met ingang van 21 december 2025 tot en met 20 december 2029: de concentratie van asbestvezels in de lucht die gelijk is aan 0,01 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
5� werknemer blootgesteld aan asbest : werknemer die tijdens zijn werk wordt of kan worden blootgesteld aan vezels afkomstig van asbest of van asbesthoudende materialen;
6� blootstelling aan asbest : blootstelling aan vezels afkomstig van asbest of van asbesthoudende materialen;
7� meting : de monsterneming, de analyse en de berekening van het resultaat;
8� koninklijk besluit van 23 oktober 2001 : het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest);
[1 9� expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygi�ne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.]1
----------
```

### wellbeing-at-work-code-2017 p-7fd27f0124239f38da31999f (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
(1)<KB 2025-12-19/29, art. 4, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-2.TOEKOMSTIG_RECHT.
Voor de toepassing van deze titel wordt verstaan onder :
1� asbest : [1 de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld]1 :
a) actinoliet, CAS-nummer 77536-66-4**;
b) [1 amosiet (bruine asbest), CAS-nummer 12172-73-5*;]1
c) anthofylliet, CAS-nummer 77536-67-5**;
d) chrysotiel, CAS-nummer 12001-29-5**;
e) crocidoliet, CAS-nummer 12001-28-4**;
f) tremoliet, CAS-nummer 77536-68-6**;
2� hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;
3� losgebonden asbest : alle andere asbesthoudende materialen;
4� [1 grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
[1 4/1� [2 ...]2]1
5� werknemer blootgesteld aan asbest : werknemer die tijdens zijn werk wordt of kan worden blootgesteld aan vezels afkomstig van asbest of van asbesthoudende materialen;
6� blootstelling aan asbest : blootstelling aan vezels afkomstig van asbest of van asbesthoudende materialen;
7� meting : de monsterneming, de analyse en de berekening van het resultaat;
8� koninklijk besluit van 23 oktober 2001 : het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest);
[1 9� expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygi�ne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.]1
----------
```

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (cited by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-fff5aa897918b53ab0eca300 (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-62.[1 Tijdens de werken worden dagelijks metingen van de concentratie aan asbestvezels in de omgevingslucht uitgevoerd, volgens de bepalingen van de bijlage VI.3-4, 1.B, alsook de andere metingen vermeld in deze bijlage.
Wanneer de werken uitgevoerd worden bij een werkgever, stelt de werkgever-opdrachtgever het [2 laboratorium of de laboratoria bedoeld in artikel VI.3-18]2 voor deze metingen aan. Voorafgaand aan deze aanstelling wordt advies aan het Comit� gevraagd. De werkgever die de sloop- en verwijderingswerken zal uitvoeren kan de werken niet beginnen indien de werkgever-opdrachtgever geen laboratorium heeft aangesteld.]1
----------
(1)<KB 2023-02-12/02, art. 12, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 31, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### fps-asbestos-faq p-f7c58fa66ea5eba14fffd84c (cited by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Neen. De basisopleiding en de bijscholingen die werden gegeven in het vorige systeem blijven geldig.
Mag ik als externe organisator lesgeven in de lokalen van een bedrijf dat op mij beroep doet om haar werknemers op te leiden?
Ja. Indien je opgenomen bent in de lijst van lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering, en voldoet aan de bepalingen van artikel VI.3-70 van de codex. De lokalen moeten geschikt zijn voor de opleiding, en er moet geschikt lesmateriaal ter plaatse beschikbaar zijn. Voor de praktijkoefeningen betekent dit dat de werkomstandigheden van een bouwplaats voor de sloop of verwijdering van asbest of asbesthoudende materialen kunnen worden gesimuleerd, zonder dat hiervoor asbest of asbesthoudende materialen worden gebruikt: m.a.w. praktijkopleiding op een werf is niet toegelaten. De met toezicht belaste ambtenaren moeten toegang hebben tot deze sites.
Dienen de veiligheidscoördinatoren (die op werven in aanraking kunnen komen met asbest) ook de opleiding van asbest te volgen, zo ja welke dient hiervoor te worden gevolgd?
Werknemers die blootgesteld kunnen worden aan asbest, maar die geen asbest verwijderen kunnen een opleiding intern in het bedrijf volgen. Die opleiding voldoet aan de voorwaarden van art. VI.3-37 van de codex (waaronder afstemming op de taken van de werknemers).
Word ik als een externe organisator beschouwd als ik als asbest-deskundige in mijn eigen bedrijf lesgeef?
Neen.
Diverse praktische vragen
Is het verplicht om de ter beschikking gestelde template te gebruiken voor bijvoorbeeld de melding van de werken, de asbestinventaris, … of mag een bedrijf een eigen template opstellen waarin minimaal dezelfde informatie is opgenomen?
We vragen dat de templates op onze website zo veel mogelijk gebruikt worden, maar in principe kan een onderneming ook een eigen template opstellen. Als zij daarvoor kiest, draagt zij wel de verantwoordelijkheid voor de volledige overeenstemming tussen de gebruikte documenten en de templates die ter beschikking worden gesteld door de FOD Werkgelegenheid (art. I.1-5, § 2 van de Codex over het welzijn op het werk).
In ons bedrijf is er in een lokaal met losgebonden asbest in zeer slechte staat (gedeeltelijk afgebrokkeld). Wat moet daarmee gebeuren?
Indien dit vastgesteld wordt dient de bevoegde preventiedienst, de hiërarchische lijn en de werkgever geïnformeerd te worden.
Dit lokaal moet onmiddellijk worden afgesloten zodat er geen werknemers meer kunnen worden blootgesteld.
Gezien het ernstig en onmiddellijk gevaar van een dergelijke situatie, hebben werknemers het recht deze zone te verlaten zoals bepaald in art. I.2-26 van de codex.
Het beheersprogramma moet geactualiseerd worden zodat er prioriteit gegeven worden aan verwijdering. Het asbest moet zo snel mogelijk verwijderd worden door een erkende verwijderaar.
Hoe worden asbesthoudende vinyltegels verwijderd?
Indien bij de plaatsing van deze tegels geen asbesthoudende lijm werd gebruikt, kunnen deze tegels worden verwijderd volgens de methode van eenvoudige handelingen, op voorwaarde dat aan alle daarbij horende voorwaarden kan worden voldaan.
Zodra de lijm echter wel asbest bevat, moet de verwijdering van zowel de tegels als de bijhorende asbesthoudende lijm plaatsvinden in een hermetisch afgesloten zone.
Verwijdering van asbestbevattende bitumineuze lijm:
De techniek van de eenvoudige behandeling wordt enkel toegepast in geval van werkzaamheden waarbij hechtgebonden asbest wordt verwijderd dat niet beschadigd is, of wanneer er geen zichtbare vrije vezels aanwezig zijn en wanneer de verwijdering geen wijziging van de toestand veroorzaakt .
```

### fps-asbestos-faq p-8136b1120603cd08b80ac256 (cited by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Het beitelen of het verdunnen van de lijm met een chemisch middel brengt echter wel een wijziging van de toestand teweeg.
De verwijdering van bitumineuze lijm die asbest bevat, moet bijgevolg worden uitgevoerd door een erkend bedrijf met behulp van de techniek van een hermetisch afgesloten zone
Verwijdering van tegels die asbest bevatten en die zijn geplaatst met asbestbevattende bitumineuze lijm:
Gelet op het bovenstaande, moet de verwijdering van vinyltegels die asbest bevatten, en geplaatst zijn met asbestbevattende bitumineuze lijm, worden uitgevoerd door een erkend bedrijf met behulp van de techniek van de hermetisch afgesloten zone.
Verwijdering van tegels die asbest bevatten die niet geplaatst werden met asbestbevattende bitumineuze lijm:
De verwijdering van vloerplaten (vinyl) die asbest bevatten maar niet zijn geplaatst met behulp van asbestbevattende bitumineuze lijm, kan echter worden uitgevoerd volgens de techniek van de eenvoudige handelingen, door een onderneming die opgenomen is in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen of door een onderneming, erkend voor sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen , onder de voorwaarden zoals vastgelegd in bijlage VI.3-2‑B.
Welke rustpauzes moeten er gerespecteerd worden bij het dragen van een volgelaatsmaker? Worden die pauzes beschouwd als arbeidstijd?
Ja, deze rustpauzes worden beschouwd als arbeidstijd. De frequentie en duur van de rustpauzes wordt bepaald op basis van de resultaten van de risicoanalyse (inclusief informatie i.v.m. beperkingen van de fabrikant indien beschikbaar). Bij deze risicoanalyse moet ook rekening worden gehouden met de invloed van overmatige warmte, e.d. in combinatie met het werken met een volgelaatsmasker (thermische omgevingsfactoren).
Mag bij een fittest de Singh Thattha-techniek gebruikt worden?
Conform de bepalingen van de Codex Boek VI, titel 3 (Asbest) dient de werkgever ervoor te zorgen dat de ademhalingstoestellen individueel aangepast zijn en gaat hij na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik.
De Singh Thattha-techniek is vernoemd naar een chirurg uit het Verenigd Koninkrijk die een soort van baard-band heeft ontwikkeld die de baard kan bedekken om een gladder oppervlak te creëren voor een masker. Deze techniek is ontwikkeld in Covid 19 periode, door de Sikh-gemeenschap, die omwille van religieuze redenen een baard hebben. Het is ontwikkeld vanuit de ziekenhuissector en voor tandartsen die omwille van praktische redenen niet zomaar een Versaflosysteem met helm kunnen gebruiken (zoals ook in het wetenschappelijk artikel (*) aangehaald). Het gaat dus om een vrij specifieke sector en is ontwikkeld voor een specifieke doelgroep.
De AD TWW aanvaard het gebruik van deze techniek niet bij het gebruik van nauw aansluitende ademhalingsbescherming. Hiervoor kunnen verschillende redenen aangehaald te worden:
De gepubliceerde studies hierrond leveren slechts beperkt bewijs dat een goede afsluiting tegen het gezicht wordt bereikt en behouden blijft, of dat de afsluiting en bescherming voorspelbaar en betrouwbaar is waarbij de werknemer hierdoor voldoende wordt beschermd.
De techniek zelf is in tegenspraak met de bepalingen van de internationale norm (ISO 16975-3:2017 Ademhalingsbeschermingsmiddelen – Selectie, gebruik en onderhoud), waarin in deel 3: ‘Procedures voor het testen van de pasvorm’ staat: “6.3.2 Vreemde voorwerpen – Er mag geen pasvormtest worden uitgevoerd als er vreemde voorwerpen of stoffen aanwezig zijn tussen het afdichtingsvlak van het ademhalingsmasker en het gezicht of de hals”;
De techniek is ook in strijd met de gebruiksaanwijzingen van de fabrikanten van nauwaansluitende maskers met betrekking tot de goede aansluiting.
Het ‘National Institute of Safety & Health’ (NIOSH) en de ‘Health & Safety Executive’ (HSE) uit het VK bevelen deze praktijk ook niet aan.
(*)Under-mask beard cover (Singh Thattha technique) for donning respirator masks in COVID-19 patient care
R. Singh a, *, H.S. Safri a, S. Singh b, B.S. Ubhi c, G. Singh c, G.S. Alg d, G. Randhawa e, S. Gill a
Regelgeving
Codex - Boek VI - Titel 3 – Asbest (PDF, 342.63 KB)
```

### fps-asbestos-faq p-459aa907fe6f9766ab7b8b13 (context by lk-fc3f4351-d745-48cf-8c78-66867aeb287e)

```text
Downloaden
Codex - Boek VI - Titel 4 - Specifieke bepalingen voor asbestverwijderaars (PDF, 292.88 KB)
Downloaden
In de eerste plaats bij de preventieadviseur van de interne en/of de externe dienst voor preventie en bescherming.
In de tweede plaats bij de bevoegde regionale directie van het Toezicht op het Welzijn op het Werk.
Over de interpretatie van de regelgeving: schriftelijk bij de Algemene Directie Humanisering van de Arbeid.
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-6e3a5b8472d3a7c730c8ccd7 (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. 63. In artikel II.3-41 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in het vierde lid worden de woorden "per aangetekend schrijven" vervangen door de woorden "bij aangetekende zending";
2° het vijfde lid wordt opgeheven.
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-821653f0447b12326ef5d662 (cited by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. 64. In artikel II.3-44 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen als volgt:
" § 1. De aanvrager dient een aanvraag tot erkenning of tot hernieuwing van de erkenning, evenals de erbij horende stukken, in bij de Minister en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.";
2° paragraaf 2 wordt opgeheven;
3° in paragraaf 3, tweede lid worden de woorden "per aangetekend schrijven" vervangen door de woorden "bij aangetekende zending".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-217afeae56babf0998ebcf74 (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. 65. In artikel II.3-46, § 3 van dezelfde codex worden de woorden "bij aangetekend schrijven" vervangen door de woorden "bij aangetekende zending".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-1b08f3dbaaf740c7b8008bff (cited by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. 66. In artikel II.3-47 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt het eerste lid vervangen als volgt:
"Uiterlijk één jaar voor het verstrijken van de termijn van erkenning dient de externe dienst een aanvraag tot hernieuwing van de erkenning, evenals de erbij horende stukken, in bij de Minister en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.";
2° paragraaf 2 wordt opgeheven;
3° in paragraaf 3, tweede lid worden de woorden "per aangetekend schrijven" vervangen door de woorden "bij aangetekende zending".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-e2d135e49d23dfe7f71eea00 (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. 67. Artikel II.3-48 van dezelfde codex wordt opgeheven.
```

### wellbeing-at-work-code-2017 p-5b110dbbcd9244990b879efe (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. II.3-46.� 1. De Minister beslist om de erkenning al dan niet toe te kennen.
De Minister verleent de erkenning bij wege van ministerieel besluit.
Dit besluit kan in voorkomend geval de voorwaarden concretiseren betreffende :
1� de inhoud en de toepassing van het kwaliteitssysteem, zoals opgelegd door artikel II.3-7;
2� het vereiste minimum aantal preventieadviseurs, evenals hun diplomavereisten en vormingsniveau;
3� de uitvoering van de opdrachten van de externe dienst, inzonderheid wat betreft het aantal bezoeken aan de arbeidsplaatsen, het gezondheidstoezicht en het bijwonen van vergaderingen van Comit�s.
De erkenning kan in voorkomend geval worden beperkt tot de opdrachten die het voorwerp zijn van de bestaande overeenkomsten voor een periode bepaald door de Minister.
� 2. De erkenning wordt verleend voor een termijn van vijf jaar.
De erkenning kan worden verleend voor een kortere termijn :
1� bij een eerste erkenningsaanvraag voor een nieuw op te richten externe dienst;
2� bij een erkenningsaanvraag door een externe dienst waarvan de erkenning was geweigerd in de zin van � 1, eerste lid;
3� bij een erkenningsaanvraag van een externe dienst waarvan de erkenning is verkort of ingetrokken in overeenstemming met artikel II.3-50, � 3, 2� of 3�.
� 3. De gemotiveerde beslissing wordt [1 bij aangetekende zending]1 ter kennis gebracht van de externe dienst.
� 4. De Vaste Operationele Commissie wordt ingelicht over de gemotiveerde beslissing van de Minister.
----------
(1)<KB 2024-05-12/20, art. 65, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-dda5cca0bd801e205206695f (cited by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. II.3-47.� 1. [2 Uiterlijk ��n jaar voor het verstrijken van de termijn van erkenning dient de externe dienst een aanvraag tot hernieuwing van de erkenning, evenals de erbij horende stukken, in bij de Minister en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]2
In geval van een erkenning van maximum twee jaar kan de Minister een kortere termijn toestaan voor het indienen van de aanvraag tot hernieuwing van de erkenning.
� 2. [2 ...]2
� 3. De Minister of de met het toezicht belaste ambtenaar kan alle andere relevante inlichtingen of documenten vragen die hij nodig acht.
Indien de externe dienst de gevraagde inlichtingen of documenten niet verstrekt binnen twee maanden vanaf de datum van de vraag, wordt de hernieuwing van de erkenning ambtshalve geweigerd. Deze beslissing wordt door de algemene directie HUA [2 bij aangetekende zending]2 ter kennis gebracht van de externe dienst.
� 4. Het onderzoek van de aanvraag tot hernieuwing van de erkenning gebeurt overeenkomstig artikel II.3-45.
� 5. De beslissing over de hernieuwing van de erkenning gebeurt overeenkomstig artikel II.3-46.
----------
(1)<KB 2024-05-12/20, art. 56, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2024-05-12/20, art. 66, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-6fa70bd9bba2bfb4b15db769 (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc)

```text
Art. II.3-48.
<Opgeheven bij KB 2024-05-12/20, art. 67, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-9aebf9c2a9e70f7d959465fa (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc, lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed, lk-ae0c4bc8-a025-4702-8470-fcfec68322f5)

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
Dossiernummer : 2024051220
Naar boven
Naar boven
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-8998b17a9ba5eba30a82f93c (cited by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc, lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed, lk-ae0c4bc8-a025-4702-8470-fcfec68322f5)

```text
Titel
2024202318
12 MEI 2024. - Koninklijk besluit tot administratieve vereenvoudiging en actualisering van diverse bepalingen van de codex over het welzijn op het werk
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 10 juni 2024
Nummer: 2024202318
bladzijde: 71767
Dossiernummer: 2024-05-12/20
Inwerkingtreding : 20 juni 2024
Deze tekst heeft de volgende teksten gewijzigd:
1992013276 2010012163 2017A10461
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-68ccb5f905bf4e4148011a54 (context by lk-195f2be4-e23f-4c14-9f80-196aad4c5acc, lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed, lk-ae0c4bc8-a025-4702-8470-fcfec68322f5)

```text
Inhoudstafel
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-203f8427398473e46e9ab342 (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. 93. In titel 2 van boek III van dezelfde codex wordt hoofdstuk VIII, dat artikel III.2-22 omvat, opgeheven.
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-836c0a8d1e1b64423ffe9e7c (cited by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. 94. In de bijlage III.2-1 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in punt 1 worden de woorden "zoals bepaald in artikel 47 van het AREI" vervangen door de woorden "zoals bedoeld in afdeling 2.10.11 van boek 1, 2 en 3 van het AREI";
2° punt 3.2 wordt vervangen als volgt:
"3.2.In afwijking van de bepalingen van 3.1., is het toegelaten bepaalde stroombanen niet te beschermen tegen overstroom, voor zover de voorwaarden en nadere regels bedoeld in hoofdstuk 4.4 van boek 1, 2 en 3 van het AREI en de afdeling 5.2.4 van boek 1 en 3 van het AREI worden nageleefd.";
3° punt 8 wordt vervangen als volgt:
"8. De werkgever signaleert de elektrische installaties volgens de bepalingen van hoofdstuk 9.4 van boek 1, 2 en 3 van het AREI.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-30f7356d67018811d068dd22 (cited by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. 95. In de bijlage III.2-2 van dezelfde codex wordt punt 1° vervangen als volgt:
"1° Voor de elektrische installaties waarvan de uitvoering ter plaatse is aangevangen:
- na de inwerkingtreding van het AREI (d.w.z. vanaf 1 juni 2020): de schema's en de plannen van de elektrische installatie zoals bepaald in het AREI;
- vóór de inwerkingtreding van het AREI (d.w.z. vóór 1 juni 2020): de schema's en plannen zoals bepaald in de artikelen 16 en 17 van het AREI goedgekeurd bij de koninklijke besluiten van 10 maart 1981 en 2 september 1981.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-e12ca28a563411dad684b477 (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. 83. In de artikelen III.1-9, eerste lid en III.1-36, § 2, tweede lid van dezelfde codex worden de woorden "de veiligheid en de gezondheid" telkens vervangen door de woorden "het welzijn".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-c4a392b466156a2335ea64d5 (cited by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. 84. Artikel III.2-1 van dezelfde codex wordt vervangen als volgt:
"Art. III.2-1. Deze titel is van toepassing op de elektrische installaties bestemd voor productie, omvorming, distributie of gebruik van elektrische energie, voor zover de nominale frequentie van de stroom niet groter is dan 10.000 Hz, gelegen in de gebouwen of op de terreinen van de onderneming of de inrichting van een werkgever.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-c40ada6457f132f7dc8608dd (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1, lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. 85. In artikel III.2-2, § 1, 2°, a) van dezelfde codex worden de woorden "in artikel 47 van het AREI" vervangen door de woorden "in afdeling 2.10.11 van boek 1, 2 en 3 van het AREI".
```

### wellbeing-at-work-code-2017 p-6535816b464c891e6ca3f2b1 (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-6. De uitvoering van iedere elektrische installatie voldoet, voor elk te evalueren risico, ten minste aan de bepalingen van het AREI.
```

### wellbeing-at-work-code-2017 p-5396b2eb7edf86e8e07e5f7d (cited by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-7. In afwijking van artikel III.2-6 is het toegelaten dat de oude elektrische installaties voldoen aan de voorwaarden vermeld in bijlage III.2-1.
```

### wellbeing-at-work-code-2017 p-fb93acbb30197f540d3f5ed9 (cited by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-8.De bepalingen van artikel III.2-6 en artikel III.2-7 zijn evenwel niet van toepassing op de elektrische installaties die volgens [1 afdeling 1.2.2 van boek 1, 2 en 3 van het AREI]1 niet vallen onder het toepassingsgebied van het AREI.
----------
(1)<KB 2024-05-12/20, art. 86, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. - Werkzaamheden aan elektrische installaties
```

### wellbeing-at-work-code-2017 p-2647a1e5eaf6092e2cfcf6f5 (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-1.[1 Deze titel is van toepassing op de elektrische installaties bestemd voor productie, omvorming, distributie of gebruik van elektrische energie, voor zover de nominale frequentie van de stroom niet groter is dan 10.000 Hz, gelegen in de gebouwen of op de terreinen van de onderneming of de inrichting van een werkgever.]1
----------
(1)<KB 2024-05-12/20, art. 84, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-578b14f1501bd12570d144d9 (cited by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-2.� 1. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� inrichting: de geografisch afgebakende plaats die deel uitmaakt van een onderneming of een instelling, en die onder de verantwoordelijkheid valt van een werkgever die er zelf werknemers tewerkstelt;
Worden met een inrichting gelijkgesteld, installaties die door een werkgever uitgebaat worden;
2� oude elektrische installatie: elektrische installatie, waarvan de uitvoering ter plaatse is aangevangen:
a) ten laatste op 1 oktober 1981 voor de elektrische installaties van de inrichtingen die geen elektriciteitsdienst hebben die bestaat uit gewaarschuwde of bevoegde personen die beschikken over de bekwaamheden gekenmerkt door de code BA 4 of BA 5, zoals bepaald [1 in afdeling 2.10.11 van boek 1, 2 en 3 van het AREI]1;
b) ten laatste op 1 januari 1983 voor de andere installaties.
� 2. Voor de toepassing van de bepalingen van deze titel hebben de technische begrippen en uitdrukkingen dezelfde betekenis als deze die er aan gegeven wordt door het AREI.
----------
(1)<KB 2024-05-12/20, art. 85, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. - Risicoanalyse en algemene preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-6d66d77f3f95ea4ed1e1482b (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-3. De werkgever voert, overeenkomstig artikel I.2-6 een risicoanalyse uit van elke elektrische installatie waarvan hij de houder is.
De werkgever spoort ten minste de volgende risico's op en evalueert ze:
1� de risico's voor elektrische schokken door rechtstreekse aanraking;
2� de risico's voor elektrische schokken door onrechtstreekse aanraking;
3� de risico's te wijten aan ontladingen en lichtbogen;
4� de risico's te wijten aan potentiaalspreiding;
5� de risico's te wijten aan ophoping van energie, zoals in condensatoren;
6� de risico's te wijten aan overspanningen ten gevolge van inzonderheid fouten die kunnen ontstaan tussen actieve delen op kringen op verschillende spanning, van het schakelen en van atmosferische ontladingen;
7� de risico's voor oververhitting, brandwonden, brand en ontploffing, veroorzaakt door de elektrische uitrusting;
8� de risico's te wijten aan overstromen;
9� de risico's te wijten aan een spanningsdaling en het wederopkomen van de spanning;
10� de risico's inherent aan het gebruik van elektrische energie en de werkzaamheden aan elektrische installaties;
11� de niet elektrische risico's die te wijten kunnen zijn aan een fout of een slecht functioneren van een elektrische uitrustingscomponent, zoals stuurorganen of stuurstroombanen.
```

### wellbeing-at-work-code-2017 p-4631cbed651561ddcfba941e (context by lk-4bf19b2c-17bd-4482-acf2-7d660562f5a1)

```text
Art. III.2-9.De werkgever zorgt ervoor dat de werkzaamheden aan de elektrische installatie worden uitgevoerd overeenkomstig [1 hoofdstuk 9.3 van boek 1, 2 en 3 van het AREI]1.
----------
(1)<KB 2024-05-12/20, art. 87, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-9c7b596ef6bfed3f8ad19be6 (context by lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. 96. In artikel III.4-1, tweede lid, 2° van dezelfde codex worden de woorden "het koninklijk besluit van 3 juli 1992 betreffende het op de markt brengen van gastoestellen" vervangen door de woorden "de Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG".
```

### wellbeing-at-work-code-2017 p-1568eb887b01a06a8323000f (context by lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. III.2-20. De werkgever hangt op oordeelkundig gekozen plaatsen een instructie uit met betrekking tot de eerste hulp die toegediend moet worden in geval van ongeval met elektrische oorsprong.
HOOFDSTUK VII. - Documentatie
```

### wellbeing-at-work-code-2017 p-643bc074ef6a1d9757888c7c (cited by lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. III.2-21. De werkgever stelt een dossier van de elektrische installatie samen, op een geschikte drager, bewaart het en stelt het ter beschikking van de personen voor wie deze documenten dienstig zijn bij het uitvoeren van hun werk of bij het vervullen van hun opdracht.
Dit dossier omvat tenminste de elementen opgenomen in bijlage III.2-2.
HOOFDSTUK VIII.
<Opgeheven bij KB 2024-05-12/20, art. 93, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-8e7158b3db93214d4b87f9c8 (context by lk-8f89a00d-30e1-4d2f-bdba-1ee8211683ed)

```text
Art. III.2-22.
<Opgeheven bij KB 2024-05-12/20, art. 93, 029; Inwerkingtreding : 20-06-2024>
TITEL 3. - BRANDPREVENTIE OP DE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-4002b8e73994f4e2ed7db383 (context by lk-ae0c4bc8-a025-4702-8470-fcfec68322f5)

```text
Art. 5. In titel 1 van boek I van dezelfde codex wordt een hoofdstuk V ingevoegd, dat artikel I.1-6 bevat, luidende:
"Hoofdstuk V.- Aangetekende zendingen
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-6da710f40895bbd03151fa95 (cited by lk-ae0c4bc8-a025-4702-8470-fcfec68322f5)

```text
Art. I.1-6. De aangetekende zending vermeld in de codex wordt geacht ontvangen te zijn de derde werkdag die volgt op die waarop de verzending werd verricht, tenzij de geadresseerde het tegendeel bewijst.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-1a72145f97734e290800988a (context by lk-ae0c4bc8-a025-4702-8470-fcfec68322f5)

```text
Art. 6. In artikel I.2-8 van dezelfde codex wordt paragraaf 2 vervangen als volgt:
"Op de website van de FOD Werkgelegenheid kunnen modellen van globaal preventieplan ter beschikking worden gesteld.".
```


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
  "seconds": 15.6,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 }
]
```

## lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83

- inputSha256: `7314bbecad29c782b3d1935749080f7a270c438a11724b8accde4b2dcddca7e4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a902922af71ad1e23f99c848 (context), eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (cited), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83","kind":"obligation","title":"REACH Article 36(1) — information on authority request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-773fac9bd20bf4bbeb911b74","quote":"Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-773fac9bd20bf4bbeb911b74","quote":"Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-773fac9bd20bf4bbeb911b74","quote":"voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Manufacturer, importer, downstream user or distributor.","evidenceIds":["e1"]},"action":{"text":"Provide or make the required information available to the competent authority of the Member State of establishment or ECHA upon request.","evidenceIds":["e1"]},"conditions":[{"text":"Request for Article 36 information.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Subject to Titles II and VI; verify authority identity, scope of request and secure disclosure.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Latest start among the parts. The quoted sentence of REACH Art. 36(1) covers the information of the sentence before it, which speaks of a \"mixture\" since Art. 57 of Regulation (EC) No 1272/2008 put that word in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). The quoted sentence itself is original text. Title IV is not among the titles with a later start in Art. 141(2) and (4), so the duty applied since the entry into force on 1 June 2007 (Art. 141(1)) with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35

- inputSha256: `8a596e66fbf6c51a8c0956f14d3ab1aba7ce4ea92fb2d2ae7dd581c6e342cebd`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7): if the user so requests at the time of purchase, the manufacturer supplies the instructions on paper free of charge within one month","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e3"]},"action":{"text":"Supply the instructions on paper, free of charge, within one month.","evidenceIds":["e3"]},"conditions":[{"text":"The user requests the paper instructions at the time of purchase.","evidenceIds":["e3"]},{"text":"The sentence follows the duties for instructions provided in digital format, which Article 10(7) permits, and is introduced by 'echter' (however); the archived text does not otherwise state its scope.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 10(7), sentence after point (c), only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e. The one-month period is stated without a starting point; whether it runs from the request or the purchase is not stated in the archived text and stays unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e3"],"note":"Atomic successor: paper copy on request at purchase."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 10(7), sentence after point (c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e

- inputSha256: `609c6775a42f1f45afee8ddfe075c511a506955ffb9e0065f96512a61cacdb5c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (cited), eu-machinery-regulation-2023-1230/p-5bb257bcd368534227ab6449 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7), last sentence: instructions, safety information and Annex III information are in a language easily understood by users as determined by the Member State, and are clear, understandable and legible; maintenance instructions for the manufacturer's specialised personnel need only one Union language they understand (Annex III, point 1.7.4)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc0343e1d78d56eeb3976817","quote":"In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Draw up the instructions, the safety information and the information set out in Annex III in a language which can be easily understood by users, as determined by the Member State concerned, and make them clear, understandable and legible.","evidenceIds":["e1"]},"exceptions":[{"text":"By derogation from Article 10(7), maintenance instructions intended for specialised personnel working for the manufacturer or the manufacturer's authorised representative need be supplied in only one of the official languages of the Union which that personnel understands (Annex III, point 1.7.4, second paragraph).","evidenceIds":["e2"]}],"limitations":["Article 10(7), last sentence, and Annex III, point 1.7.4, second paragraph, only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35. The language determined by Belgium is not archived and stays unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e1"],"note":"Atomic successor: language, clarity and legibility rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 10(7), last sentence, with Annex III point 1.7.4) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4cd55bfa-a31b-4b13-970f-27fb326eea82

- inputSha256: `ec918a1420345dd8226ff99f606b9b14c8b195ab936f93e9a81f8dbfb897e284`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd55bfa-a31b-4b13-970f-27fb326eea82","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 6.2: hold-to-run controls for the carrier movements of person-lifting machinery and exceptions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Make the control devices for the movements referred to in point 6.2, first paragraph (raising and lowering the carrier and, where appropriate, its other movements) of the hold-to-run type, except when the carrier is fully enclosed; controls with automatic stops at preset positions may be used instead where there is no risk of persons or objects on the carrier colliding or falling and no other risk from raising and lowering the carrier.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Machinery or related product presenting specific hazards due to the lifting of persons (Annex III chapter 6).","evidenceIds":["e3"]},{"text":"The control devices concerned are those for the movements referred to in point 6.2, first paragraph: raising and lowering the carrier and, where appropriate, making it perform other movements. The third paragraph identifies the control devices by these movements and does not limit them to the control devices that the first paragraph requires as a rule inside the carrier.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Fully enclosed carrier: hold-to-run not required.","evidenceIds":["e1"]},{"text":"Controls with automatic stops at preset positions may replace hold-to-run controls where there is no risk of persons or objects on the carrier colliding or falling and no other risk from raising and lowering the carrier.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the movements covered are stated (controls inside the carrier for raising, lowering and other carrier movements, Annex III point 6.2, first paragraph) and the chapter 6 scope is added; the two exceptions are stated separately.","LR5 improvement 2026-12-26: the hold-to-run rule is stated for the control devices for the movements referred to in point 6.2, first paragraph (raising, lowering and, where appropriate, other carrier movements), as the third paragraph identifies them, without limiting it to the control devices located in the carrier."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 6.2) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-6da20170-bc70-4c2d-9865-9eb41762a97c

- inputSha256: `816c57f7616a82f1bf38602a3097a58bde8b542c587c0bc3412a52d5e2c39a6c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6da20170-bc70-4c2d-9865-9eb41762a97c","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7), points (a) to (c): where the instructions are provided in digital format, the manufacturer indicates how to access them, makes them printable, downloadable and storable, and keeps them online for the expected lifetime and at least ten years","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e2"]},"action":{"text":"(a) Indicate on the machinery or related product or, where that is not possible, on its packaging or in an accompanying document how the digital instructions can be accessed; (b) make the instructions available in a format that enables the user to print, download and save them on an electronic device so that they can be consulted at any time, in particular during a failure of the product, also where the instructions are integrated in the product's software; (c) make the instructions accessible online for the expected lifetime of the product and for at least ten years after it is placed on the market.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies where the manufacturer provides the instructions in digital format, which Article 10(7), first paragraph, permits.","evidenceIds":["e1","e2"]}],"limitations":["Article 10(7), second paragraph, points (a) to (c), only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e2","e3","e4","e5"],"note":"Atomic successor: duties of the digital-format route, Article 10(7) points (a) to (c)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 10(7), second paragraph, points (a) to (c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7

- inputSha256: `a76766ca1682374fb58b0202b566f5540483a1c0fff0d8c16a78310db491ee06`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7), first paragraph: the manufacturer ensures that machinery or a related product is accompanied by the Annex III instructions and information, which clearly describe the product model; the instructions may be digital","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure that the machinery or related product is accompanied by the instructions and information set out in Annex III; the instructions and information must give a clear description of the product model to which they relate. The instructions may be provided in digital format.","evidenceIds":["e1"]},"limitations":["Article 10(7), first paragraph, only. The other rules of Article 10(7) are in lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e. The content requirements of Annex III are not stated here.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e1"],"note":"Atomic successor: base duty of Article 10(7), first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 10(7), first paragraph) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c

- inputSha256: `be3be141420162143b0489935125a2a1aa43dacb45a5487a0528661f2ce41290`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-09ecdca4e50110c21970af8b (context), eu-clp-regulation-1272-2008/p-cfed5fd737d229a8cd0eb885 (cited), eu-clp-regulation-1272-2008/p-347eab8a29d66e35e443bd1a (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c","kind":"obligation","title":"CLP Annex I 3.1.4.2: acute toxicity route-specific SDS and label communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cfed5fd737d229a8cd0eb885","quote":"Als een stof of mengsel op grond van meer dan één wijze van blootstelling wordt ingedeeld, dan moeten alle relevante indelingen worden vermeld op het veiligheidsinformatieblad zoals omschreven in bijlage II bij Verordening (EG) nr. 1907/2006 en in de relevante gevarenvoorlichtingselementen op het etiket zoals omschreven in punt 3.1.3.2."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Supplier responsible for SDS and labels.","evidenceIds":["e1"]},"action":{"text":"Include all relevant classifications for multiple exposure routes in SDS and applicable label elements.","evidenceIds":["e1"]},"limitations":["Read current REACH Annex II and CLP section 3.1.3.2; retain source documentation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted wording of Annex I, point 3.1.4.2, comes from Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d

- inputSha256: `b7e32740e82e9f72bb76b9c41780b1dfc6bd3b4a7bf9f24fc2658d29873e1a94`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cfed5fd737d229a8cd0eb885 (context), eu-clp-regulation-1272-2008/p-347eab8a29d66e35e443bd1a (cited), eu-clp-regulation-1272-2008/p-36233dfcfcf3440177e16d5c (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d","kind":"reference","title":"CLP Annex I 3.2.2: skin corrosion category granularity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-347eab8a29d66e35e443bd1a","quote":"Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Qualified classifier or safety professional recording supplier data.","evidenceIds":["e1"]},"action":{"text":"Preserve category 1 without a subcategory where supplier evidence is insufficient for subdivision.","evidenceIds":["e1"]},"limitations":["Do not infer missing subcategories or perform tests.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted wording of Annex I, point 3.2.2, comes from Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f

- inputSha256: `721fc35e5cc6b26ee29802570d61382841ac8e0d809c59bd864b794f1a0698cd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-36233dfcfcf3440177e16d5c (context), eu-clp-regulation-1272-2008/p-2feeb3bed86c4ad02a9375ae (cited), eu-clp-regulation-1272-2008/p-dc72c750215c3aa09ca7d180 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f","kind":"definition","title":"CLP Annex I 3.3.1.1: serious eye damage and irritation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2feeb3bed86c4ad02a9375ae","quote":"Onder „ernstig oogletsel” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van niet volledig omkeerbare weefselbeschadiging in het oog of niet volledig omkeerbare ernstige fysieke gezichtsvermindering."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2feeb3bed86c4ad02a9375ae","quote":"Onder „oogirritatie” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van veranderingen in het oog die volledig omkeerbaar zijn."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish serious eye damage from reversible eye irritation.","evidenceIds":["e1","e2"]},"limitations":["Not diagnostic guidance; preserve authoritative classification and SDS.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e4"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted wording of Annex I, point 3.3.1.1, comes from Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02

- inputSha256: `aa5a9a5cd1d73a9d4168aab0f042b04ff66d1e63eb6928a74896b88ea31dcef1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-68bcdb43a8b64e7b311550e6 (context), eu-clp-regulation-1272-2008/p-cf4971b1c02682aa25ae24e1 (cited), eu-clp-regulation-1272-2008/p-995baa8d6423291a42e6ed6c (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02","kind":"reference","title":"CLP Annex I 3.5.2.3.2: mutagenicity hazard versus risk","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cf4971b1c02682aa25ae24e1","quote":"Het systeem is gebaseerd op gevaren en deelt stoffen in op grond van hun intrinsieke vermogen om mutaties in geslachtscellen te veroorzaken. Dit betekent dat het niet bedoeld is voor de (kwantitatieve) risicobeoordeling van stoffen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Safety professional interpreting germ-cell mutagenicity classification.","evidenceIds":["e1"]},"action":{"text":"Distinguish intrinsic hazard classification from quantitative risk assessment.","evidenceIds":["e1"]},"limitations":["Read preceding sentence and applicable workplace risk-assessment law.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title II (classification, with the criteria of Annex I) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. The statement stands in Annex I, point 3.5.2.3.2. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e

- inputSha256: `bd6a2b94584109162b6a3bfdb7fdf3af02249bcfea66117dbd55bb456313671b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-985ef429ea8d26c519ce31e7 (context), eu-clp-regulation-1272-2008/p-dba3a405b9ff10781e7da85b (cited), eu-clp-regulation-1272-2008/p-cea07afca17f0c50500d3a31 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e","kind":"obligation","title":"CLP Annex I 3.8.4.1: single-exposure target organ label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-dba3a405b9ff10781e7da85b","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.8.4., vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 3.8.4 label elements for classified substances and mixtures.","evidenceIds":["e1"]},"limitations":["Preserve authoritative supplier labels; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted sentence is original text (mark B), but the duty rests on the label elements in table 3.8.4, and that table in its present form comes from Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35

- inputSha256: `f0a2509990ac01480cdf5d909b1c0a3de0e1165a98829d513913d60bb1e8f2ac`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7): for machinery or related products intended for, or reasonably foreseeably used by, non-professional users, the manufacturer supplies on paper the safety information essential to put the product into service and use it safely","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Supply on paper the safety information that is essential to put the machinery or related product into service and to use it in a safe manner.","evidenceIds":["e1"]},"conditions":[{"text":"The machinery or related product is intended for non-professional users or, under reasonably foreseeable conditions, is likely to be used by non-professional users, even if not intended for them.","evidenceIds":["e1"]}],"limitations":["Article 10(7), third paragraph, only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e1"],"note":"Atomic successor: paper safety information for products used by non-professional users."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 10(7), paragraph on non-professional users) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000

- inputSha256: `325bae35f1d1fb938d0ac9b285b9ac86fe5282574c26a1a5b20c9cd7ccec4924`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0ed5aebb58b9c497af03b6fc (context), eu-clp-regulation-1272-2008/p-6bc7e291cf9ca9767e659e84 (cited), eu-clp-regulation-1272-2008/p-6ddde2d322ae7d5e9a70d0ff (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000","kind":"obligation","title":"CLP Annex I 3.9.4.1: repeated-exposure target organ label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6bc7e291cf9ca9767e659e84","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 3.9.5 label elements for classified substances and mixtures.","evidenceIds":["e1"]},"limitations":["Use supplier classification; do not infer occupational exposure limits.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. The quoted sentence of Annex I, point 3.9.4.1, and table 3.9.5 to which it refers are both original text (mark B) in the archived consolidated version. Some of the classification criteria in section 3.9 were reworded later; this record does not state them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001

- inputSha256: `9be970a5c3fee9ebfd7e0a70936b0b39f4e6a812f454ea3b0955c5206a3570ff`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6bc7e291cf9ca9767e659e84 (context), eu-clp-regulation-1272-2008/p-6ddde2d322ae7d5e9a70d0ff (cited), eu-clp-regulation-1272-2008/p-d1cad31b3385f64c2201e3f4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001","kind":"definition","title":"CLP Annex I 3.10.1.3: aspiration hazard","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ddde2d322ae7d5e9a70d0ff","quote":"Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1"]},"action":{"text":"Read 'aspiration hazard' as severe acute effects, such as chemical pneumonia, lung injury or death, following aspiration of a substance or mixture.","evidenceIds":["e1"]},"limitations":["Not medical diagnosis or independent hazard classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted wording of Annex I, point 3.10.1.3, comes from Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-a902922af71ad1e23f99c848 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 35
Toegang van werknemers tot informatie
Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of ►M3 mengsels ◄ die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld.
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-clp-regulation-1272-2008 p-0acc38704defda54fd3b3b91 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
— punt 5.1, onder a) en b),
— punt 6.1, onder a) en b);
h) bijlage III, deel A, afdeling b) Niet-aquatisch milieu, punt 1.1, onder a) en b);
i) bijlage V, deel A, punten 3 en 4;
j) bijlage V, deel B, punt 9;
k) bijlage VI, deel A, derde kolom van de tabel onder punt 2;
l) bijlage VI, deel B, punt 1, eerste alinea, en eerste kolom van de tabel onder punt 3;
m) bijlage VIII, aanhangsel 1, tweede kolom van de tabel;
n) bijlage VIII, aanhangsel 2, tweede kolom van de tabel.
3) In bijlage VI, deel B, punt 1, derde alinea, eerste streepje, en vijfde alinea, worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”.
4) In bijlage VI, deel B, punt 4.2, laatste alinea, worden de woorden „bijlage I van Richtlijn 67/548/EEG (19e aanpassing)” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”.
```

### eu-clp-regulation-1272-2008 p-74e0b7419f9ac97e44b983ec (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 57
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf de inwerkingtreding van deze verordening
Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:
1) Artikel 14, lid 2, wordt als volgt gewijzigd:
a) punt b) wordt vervangen door:
„b)
de specifieke concentratiegrenzen die zijn vastgesteld in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels ( *3 );
b bis)
voor als gevaarlijk voor het aquatisch milieu ingedeelde stoffen en indien in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 een vermenigvuldigingsfactor (M-factor) is vermeld, de ondergrens van bijlage I, tabel 1.1, bij die verordening, aangepast volgens de berekeningsmethode van bijlage I, deel 4.1, bij die verordening;
b) punt e) wordt vervangen door:
„e)
de specifieke concentratiegrenzen in een overeengekomen vermelding in de inventaris van indelingen en etiketteringen bedoeld in artikel 42 van Verordening (EG) nr. 1272/2008;
e bis)
voor als gevaarlijk voor het aquatisch milieu ingedeelde stoffen en indien een M-factor is bepaald in een overeengekomen vermelding in de inventaris van indelingen en etiketteringen bedoeld in artikel 42 van Verordening (EG) nr. 1272/2008, de ondergrens van bijlage I, tabel 1.1, bij die verordening, aangepast volgens de berekeningsmethode bij bijlage I, deel 4.1, bij die verordening,”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 8 wordt vervangen door:
„8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.”;
b) het volgende lid wordt toegevoegd:
„10.
```

### eu-clp-regulation-1272-2008 p-7dfc92e69611676889ba8c07 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.”.
3) Artikel 56, lid 6, punt b), wordt vervangen door:
„b)
onder de laagste van de in Richtlijn 1999/45/EG of in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde concentratiegrenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.”.
4) In artikel 59 worden de leden 2 en 3 als volgt gewijzigd:
a) lid 2, tweede volzin, wordt vervangen door:
„Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”;
b) lid 3, tweede volzin, wordt vervangen door:
„Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”.
5) In artikel 76, lid 1, onder c), worden de woorden „titel XI” vervangen door „titel V van Verordening (EG) nr. 1272/2008”.
6) Artikel 77 wordt als volgt gewijzigd:
a) lid 2, onder e), eerste zin, wordt vervangen door:
„e)
het opzetten en beheren van een of meer databanken met informatie over alle geregistreerde stoffen, de inventaris van indelingen en etiketteringen en de lijst van geharmoniseerde indelingen en etiketteringen zoals opgesteld overeenkomstig Verordening (EG) nr. 1272/2008.”;
b) in lid 3, onder a), worden de woorden „titel VI tot en met XI” vervangen door „de titels VI tot en met X”.
7) Titel XI wordt geschrapt.
8) Bijlage XV, delen I en II, worden als volgt gewijzigd:
a) deel I wordt als volgt gewijzigd:
```

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Voor het uiteindelijke etiket moeten de voorschriften van punt 1.2 van bijlage I bij Verordening (EG) nr. 1272/2008 worden gevolgd.”;
viii) nota K wordt vervangen door:
„Nota K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 % (g/g) buta-1,3-dieen (Einecs-nr. 203-450-8) bevat. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (102-)210-403. Deze nota is alleen van toepassing op bepaalde complexe aardoliederivaten in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”;
ix) nota S wordt vervangen door:
„Nota S
Voor deze stof is mogelijk geen etiket overeenkomstig artikel 17 van Verordening (EG) nr. 1272/2008 vereist (zie punt 1.3, bijlage I bij die verordening).”;
b) in aanhangsel 1 wordt de titel vervangen door:
„Punt 28 — Kankerverwekkende stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)”;
c) aanhangsel 2 wordt als volgt gewijzigd:
i) de titel wordt vervangen door „Punt 28 — Kankerverwekkende stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”;
ii) in de indexnummers 024-017-00-8, 611-024-001, 611-029-00-9, 611-030-00-4 en 650-017-00-8 worden de woorden „Bijlage I van Richtlijn 67/548/EEG” vervangen door „Bijlage VI bij Verordening (EG) nr. 1272/2008”;
d) in aanhangsel 3 wordt de titel vervangen door:
„Punt 29 — Mutagene stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)”;
e) in aanhangsel 4 wordt de titel vervangen door:
„Punt 29 — Mutagene stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”;
f) in aanhangsel 5 wordt de titel vervangen door:
„Punt 30 — Voor de voorplanting giftige stoffen: categorie 1A (tabel 3.1)/categorie 2 (tabel 3.2)”;
g) in aanhangsel 6 wordt de titel vervangen door:
„Punt 30 — Voor de voorplanting giftige stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”.
```

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 58
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf 1 december 2010
Verordening (EG) nr. 1907/2006 zal met ingang van 1 december 2010 als volgt gewijzigd worden:
1) In artikel 14, lid 4, wordt de inleidende zin van vervangen door:
„4.
Indien de registrant als gevolg van de uitvoering van de stappen a) tot en met d) van lid 3 de conclusie trekt dat de stof voldoet aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1,
of na beoordeling als een PBT of zPzB wordt beschouwd, moet de veiligheidsbeoordeling tevens de volgende aanvullende stappen omvatten:”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
indien een stof voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008 of een mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Richtlijn 1999/45/EG; of”;
b) lid 4 wordt vervangen door:
„4.
Het veiligheidsinformatieblad hoeft niet te worden verstrekt voor aan het publiek aangeboden of verkochte stoffen die gevaarlijk zijn overeenkomstig Verordening (EG) nr. 1272/2008 dan wel mengsels die gevaarlijk zijn overeenkomstig Richtlijn 1999/45/EG en die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid van de mens, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.”.
3) Artikel 40, lid 1, wordt vervangen door:
„1.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83, lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02, lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83, lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02, lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83, lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02, lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
02006R1907 — NL — 22.06.2026 — 069.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 1907/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 18 december 2006
inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie
(Voor de EER relevante tekst)
▼B
(PB L 396 van 30.12.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
VERORDENING (EG) Nr. 1354/2007 VAN DE RAAD van 15 november 2007
L 304
1
22.11.2007
```

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
►M2
VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008
L 268
14
9.10.2008
►M3
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008
L 353
1
31.12.2008
►M4
VERORDENING (EG) Nr. 134/2009 VAN DE COMMISSIE van 16 februari 2009
L 46
3
17.2.2009
►M5
VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009
L 164
7
26.6.2009
```

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
►M6
VERORDENING (EU) Nr. 276/2010 VAN DE COMMISSIE van 31 maart 2010
L 86
7
1.4.2010
►M7
VERORDENING (EU) Nr. 453/2010 VAN DE COMMISSIE van 20 mei 2010
L 133
1
31.5.2010
M8
VERORDENING (EU) Nr. 143/2011 VAN DE COMMISSIE van 17 februari 2011
L 44
2
18.2.2011
►M9
VERORDENING (EU) Nr. 207/2011 VAN DE COMMISSIE van 2 maart 2011
L 58
27
3.3.2011
```

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 135 is van toepassing vanaf 1 augustus 2008.
4.
Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
LIJST VAN BIJLAGEN
BIJLAGE I
ALGEMENE BEPALINGEN VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
BIJLAGE III
CRITERIA VOOR STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON ZIJN GEREGISTREERD
BIJLAGE IV
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
BIJLAGE VII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE VIII
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 10
Verplichtingen van fabrikanten van machines en verwante producten
1.
Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren.
Wanneer door middel van die conformiteitsbeoordelingsprocedure is aangetoond dat de machine of het verwante product voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage III, stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan.
3.
De fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
De fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van machines of verwante producten die in serie worden geproduceerd met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de machine of het verwante product en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om een machine of verwant product conform te verklaren.
Indien dit rekening houdend met de risico’s van machines of verwante producten passend wordt geacht, voeren fabrikanten ter bescherming van de gezondheid en veiligheid van de gebruikers steekproeven uit op machines of verwante producten die op de markt worden aangeboden en onderzoeken zij de resultaten hiervan. Zo nodig houden fabrikanten een register bij van klachten, niet-conforme machines of verwante producten en teruggeroepen machines of verwante producten en houden zij de distributeurs op de hoogte van de controle hiervan.
5.
De fabrikanten zorgen ervoor dat op de machines of verwante producten die zij in de handel brengen of in bedrijf stellen, minstens een aanduiding van de machine of het model van het verwante product, de serie of het type, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, en elk bestaand partij- of serienummer, dan wel ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de machine of het verwante product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de machine of het verwante product gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de machine of het verwante product, of wanneer dit niet mogelijk is, op de verpakking of in een bij de machine of het verwante product gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben.
Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (context by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ .
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CATEGORIEËN VAN MACHINES EN VERWANTE PRODUCTEN WAARVOOR EEN VAN DE IN ARTIKEL 25, LEDEN 2 EN 3, BEDOELDE PROCEDURES MOET WORDEN GEVOLGD
DEEL A
Categorieën machines en verwante producten waarvoor een procedure als bedoeld in artikel 25, lid 2, moet worden gevolgd
1.
Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
2.
Afschermingen voor verwijderbare mechanische overbrengingssystemen.
3.
Hefbruggen voor voertuigen.
4.
Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
5.
Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
6.
Machines met geïntegreerde, niet onafhankelijk in de handel gebrachte systemen met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen, enkel met betrekking tot die systemen.
DEEL B
Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-4cd55bfa-a31b-4b13-970f-27fb326eea82, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
1.
De volgende types cirkelzagen (eenbladig of meerbladig) voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2.
Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3.
Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4.
De volgende types lintzagen, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
```

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (context by lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e)

```text
Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat.
In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen.
1.6.4. Ingreep door de bediener
Machines en verwante producten moeten zodanig zijn ontworpen, gebouwd en uitgerust dat de bediener slechts in beperkte mate hoeft in te grijpen. Wanneer de bediener toch moet ingrijpen, moet de ingreep gemakkelijk en veilig kunnen verlopen.
1.6.5. Reiniging van inwendige delen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de inwendige delen ervan die voorheen gevaarlijke stoffen of mengsels bevatten, kunnen worden gereinigd zonder dat de inwendige delen betreden hoeven te worden; eventuele blokkering moet ook van buitenaf kunnen worden verholpen. Indien het betreden van de inwendige delen onvermijdelijk is, moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat zij op een veilige manier kunnen worden gereinigd.
1.7. Informatie
1.7.1. Informatie en waarschuwingen op machines en verwante producten
Informatie en waarschuwingen op machines en verwante producten moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen.
Schriftelijke of verbale informatie en waarschuwingen moeten worden gesteld in een taal die de gebruikers gemakkelijk verstaan, zoals bepaald door de betrokken lidstaat.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor de bediening van machines en verwante producten, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Deze informatie mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen die bestemd zijn voor communicatie tussen de bediener en de machine of het verwante product, moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Waarschuwingssystemen
Indien de gezondheid of veiligheid van personen in gevaar kan komen als gevolg van de gebrekkige werking van machines of verwante producten die zonder toezicht werken, moeten die machines en verwante producten zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal afgeeft.
Indien machines of verwante producten zijn uitgerust met een waarschuwingssysteem, moeten de signalen die daardoor worden afgegeven ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet te allen tijde kunnen nagaan of deze waarschuwingssystemen naar behoren functioneren.
De voorschriften van de specifieke rechtshandelingen van de Unie inzake kleuren en veiligheidssignalen moeten in acht worden genomen.
1.7.2. Waarschuwing voor restrisico’s
Indien er ondanks de maatregelen die eigen zijn aan een veilig ontwerp en de genomen en aanvullende beschermingsmaatregelen risico’s blijven bestaan, moet in de nodige waarschuwingen en waarschuwingssystemen worden voorzien.
1.7.3. Markeringen op machines en verwante producten
```

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (cited by lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e)

```text
In aanvulling op de in de artikelen 10 en 24 vastgestelde markeringseisen moeten op machines en verwante producten zichtbare, duidelijk leesbare en onuitwisbare markeringen worden aangebracht.
Machines en verwante producten die onder de hoofdstukken 2 tot en met 6 van deze bijlage vallen, moeten ook overeenkomstig de in die hoofdstukken vastgestelde aanvullende eisen worden gemarkeerd.
Indien een machine of verwant product is ontworpen en gebouwd om gebruikt te worden in een omgeving met ontploffingsgevaar, moet dit eveneens worden vermeld.
Op machines en verwante producten moet bovendien volledige informatie worden vermeld over het type machine of verwant product, alsook essentiële informatie voor het veilige gebruik ervan. Deze informatie is onderworpen aan de in punt 1.7.1 opgenomen eisen.
Indien tijdens het gebruik van een machine of verwant product een onderdeel moet worden verplaatst met behulp van hijs- of hefwerktuigen, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
In aanvulling op de in artikel 10, lid 7, vastgestelde verplichtingen moet een gebruiksaanwijzing worden opgesteld, zoals hieronder uiteengezet.
In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt.
1.7.4.1. Algemene beginselen voor de opstelling van de gebruiksaanwijzing
a)
In de inhoud van de gebruiksaanwijzing mag niet alleen worden uitgegaan van het beoogde gebruik van machines en verwante producten, maar moet tevens rekening worden gehouden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
b)
Indien machines of verwante producten bestemd zijn voor gebruik door niet-professionele bedieners, moet bij de formulering en presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en inzicht dat redelijkerwijs van deze bedieners kan worden verwacht.
1.7.4.2. Inhoud van de gebruiksaanwijzing
1. De gebruiksaanwijzing moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
de firmanaam en het volledige adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant;
b)
de typeaanduiding van de machine of het verwante product als aangegeven op de machine of het verwante product zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
```

### eu-machinery-regulation-2023-1230 p-5bb257bcd368534227ab6449 (context by lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e)

```text
de EU-conformiteitsverklaring of het internetadres of de machineleesbare code waar de EU-conformiteitsverklaring kan worden geraadpleegd, overeenkomstig artikel 10, lid 8;
d)
een algemene beschrijving van de machine of het verwante product;
e)
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de machine of het verwante product te gebruiken, te onderhouden en te repareren, en om de correcte werking ervan te controleren;
f)
een beschrijving van de werkplek(ken) die de bedieners naar alle waarschijnlijkheid zullen innemen;
g)
een beschrijving van het beoogde gebruik van de machine of het verwante product;
h)
waarschuwingen betreffende te ontraden gebruik dat, naar uit ervaring is gebleken, van de machine of het verwante product kan worden gemaakt;
i)
instructies voor de montage, installatie en aansluiting van de machine of het verwante product, met inbegrip van tekeningen, schema’s en bevestigingsmiddelen, alsmede de aanduiding van het chassis of de installatie waarop de machine of het verwante product moet worden gemonteerd;
j)
instructies voor een zodanige installatie en montage dat geluid of trillingen worden beperkt;
k)
instructies voor de inbedrijfstelling en het gebruik van de machine of het verwante product, en zo nodig instructies voor de opleiding van bedieners;
l)
informatie over de restrisico’s die ondanks de geïntegreerde veiligheid bij ontwerp en de genomen en aanvullende beschermingsmaatregelen blijven bestaan;
m)
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
```

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### eu-clp-regulation-1272-2008 p-09ecdca4e50110c21970af8b (context by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c)

```text
Noot 1:
Deze waarden zijn bedoeld voor de berekening van de ATE van een mengsel met het oog op indeling op basis van de bestanddelen, en vertegenwoordigen geen testresultaten.
3.1.4. Voorlichting over de gevaren
3.1.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.1.3 vermelde etiketteringselementen gebruikt. ►M2 Onverminderd artikel 27 mogen gecombineerde gevarenaanduidingen worden gebruikt overeenkomstig bijlage III. ◄
▼M4
Tabel 3.1.3.
Etiketteringselementen voor acute toxiciteit
Indeling | Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding: — Oraal | H300: Dodelijk bij inslikken | H300: Dodelijk bij inslikken | H301: Giftig bij inslikken | H302: Schadelijk bij inslikken
— Dermaal | H310: Dodelijk bij contact met de huid | H310: Dodelijk bij contact met de huid | H311: Giftig bij contact met de huid | H312: Schadelijk bij contact met de huid
— Inademing (zie noot 1) | H330: Dodelijk bij inademing | H330: Dodelijk bij inademing | H331: Giftig bij inademing | H332: Schadelijk bij inademing
Veiligheidsaanbevelingen i.v.m. preventie (oraal) | P264 P270 | P264 P270 | P264 P270 | P264 P270
Veiligheidsaanbevelingen i.v.m. reactie (oraal) | P301 + P310 P321 P330 | P301 + P310 P321 P330 | P301 + P310 P321 P330 | P301 + P312 P330
Veiligheidsaanbevelingen i.v.m. opslag (oraal) | P405 | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering (oraal) | P501 | P501 | P501 | P501
Veiligheidsaanbevelingen i.v.m. preventie (dermaal) | P262 P264 P270 P280 | P262 P264 P270 P280 | P280 | P280
Veiligheidsaanbevelingen i.v.m. reactie (dermaal) | P302 + P352 P310 P321 P361 + P364 | P302 + P352 P310 P321 P361 + P364 | P302 + P352 P312 P321 P361 + P364 | P302 + P352 P312 P321 P362 + P364
Veiligheidsaanbevelingen i.v.m. opslag (dermaal) | P405 | P405 | P405
```

### eu-clp-regulation-1272-2008 p-cfed5fd737d229a8cd0eb885 (cited by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c, lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering (dermaal) | P501 | P501 | P501 | P501
Veiligheidsaanbevelingen i.v.m. preventie (inademing) | P260 P271 P284 | P260 P271 P284 | P261 P271 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie (inademing) | P304 + P340 P310 P320 | P304 + P340 P310 P320 | P304 + P340 P311 P321 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag (inademing) | P403 + P233 P405 | P403 + P233 P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering (inademing) | P501 | P501 | P501
▼B
Noot 1:
Indien gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit voortvloeit uit een bijtende werking, wordt de stof of het mengsel, naast de indeling voor toxiciteit bij inademing, ook geëtiketteerd als EUH071: „bijtend voor de luchtwegen” — zie aanwijzingen in punt 3.1.2.3.3. Naast een desbetreffend pictogram inzake de acute toxiciteit kan een pictogram inzake de bijtende werking (gebruikt voor bijtende uitwerking op huid en ogen) worden toegevoegd vergezeld van de mededeling „bijtend voor de luchtwegen”.
Noot 2:
Wanneer een bestanddeel waarover in het geheel geen bruikbare informatie beschikbaar is, in een concentratie van ten minste 1 % in een mengsel wordt gebruikt, wordt op het etiket van het mengsel de volgende aanvullende tekst vermeld: „Het mengsel bestaat voor x procent uit bestanddelen waarvan de giftigheid niet bekend is” — zie advies onder 3.1.3.6.2.2;
▼M4
3.1.4.2. Bij de aanduidingen over het acute toxiciteitsgevaar wordt onderscheid gemaakt naar de wijze van blootstelling. Dit onderscheid moet ook in de voorlichting over de acute toxiciteitsindeling tot uitdrukking komen. Als een stof of mengsel op grond van meer dan één wijze van blootstelling wordt ingedeeld, dan moeten alle relevante indelingen worden vermeld op het veiligheidsinformatieblad zoals omschreven in bijlage II bij Verordening (EG) nr. 1907/2006 en in de relevante gevarenvoorlichtingselementen op het etiket zoals omschreven in punt 3.1.3.2. Als het mengsel voor x procent bestaat uit een of meer bestanddelen waarvan de acute toxiciteit niet bekend is en dit zoals voorgeschreven in punt 3.1.3.6.2.2 in de voorlichting wordt gemeld, dan kan dit gegeven in het veiligheidsinformatieblad ook verder naar wijze van blootstelling worden uitgesplitst. Dit kan bijvoorbeeld als volgt: „het mengsel bestaat voor x procent uit een of meer bestanddelen waarvan de acute orale toxiciteit niet bekend is” en „het mengsel bestaat voor x procent uit een of meer bestanddelen waarvan de acute dermale toxiciteit niet bekend is”.
▼M12
3.2. Huidcorrosie/-irritatie
3.2.1. Definities en algemene overwegingen
▼M19
3.2.1.1. | Onder „huidcorrosie” wordt verstaan dat de huid onomkeerbaar wordt beschadigd; dat wil zeggen dat er na blootstelling aan een stof of mengsel sprake is van zichtbare necrose door de epidermis heen tot in de dermis. Onder „huidirritatie” wordt verstaan omkeerbare beschadiging van de huid na blootstelling aan een stof of mengsel.
▼M12
3.2.1.2. | Bij een gefaseerde aanpak moet primair de nadruk liggen op de bestaande gegevens over mensen, vervolgens op bestaande gegevens over dieren, vervolgens op in-vitrogegevens en vervolgens op andere informatiebronnen. De indeling vindt plaats zodra de gegevens voldoen aan de criteria. In sommige gevallen wordt een stof of een mengsel ingedeeld op basis van de bewijskracht van de informatie in een fase. Bij een aanpak op basis van de totale bewijskracht wordt alle beschikbare informatie die van belang is voor de bepaling van huidcorrosie/-irritatie naast elkaar gelegd, met inbegrip van de resultaten van passende gevalideerde in-vitrotesten, relevante gegevens over dieren en gegevens over mensen, zoals epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen (zie bijlage I, deel 1, punten 1.1.1.3, 1.1.1.4 en 1.1.1.5).
3.2.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-347eab8a29d66e35e443bd1a (cited by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c, lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d)

```text
Stoffen worden toegewezen aan een van de volgende twee categorieën binnen deze gevarenklasse:
a) Categorie 1 (huidcorrosie)
Deze categorie is verder onderverdeeld in drie subcategorieën (1A, 1B, 1C). Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn. Wanneer er voldoende gegevens zijn, worden de stoffen ingedeeld in een van de drie subcategorieën 1A, 1B of 1C (zie tabel 3.2.1)
b) Categorie 2 (irriterend voor de huid) (zie tabel 3.2.2).
3.2.2.1. Indeling op basis van standaard dierproefgegevens
3.2.2.1.1. Huidcorrosie
3.2.2.1.1.1. Een stof is bijtend voor de huid wanneer bij ten minste één getest dier het huidweefsel wordt aangetast, dat wil zeggen dat na blootstelling gedurende maximaal 4 uur zichtbare necrose optreedt door de epidermis heen in de dermis.
3.2.2.1.1.2. Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn.
3.2.2.1.1.3. Wanneer er voldoende gegevens zijn, worden de stoffen ingedeeld in een van de drie subcategorieën 1A, 1B of 1C, overeenkomstig de criteria in tabel 3.2.1.
3.2.2.1.1.4. De categorie voor huidcorrosie is onderverdeeld in drie subcategorieën: subcategorie 1A — na blootstelling gedurende maximaal 3 minuten, binnen 1 uur corrosie waargenomen; subcategorie 1B: na blootstelling gedurende meer dan 3 minuten en maximaal 1 uur, binnen 14 dagen corrosie waargenomen, en subcategorie 1C: na blootstelling gedurende meer dan 1 uur en maximaal 4 uur, binnen 14 dagen corrosie waargenomen.
Tabel 3.2.1
Categorie en subcategorieën voor huidcorrosie
Categorie | Criteria
Categorie 1 (1) | Aantasting van het huidweefsel bij ten minste één getest dier, dat wil zeggen dat na blootstelling gedurende ≤ 4 uur zichtbare necrose optreedt door de epidermis heen in de dermis
Subcategorie 1A | Na blootstelling gedurende ≤ 3 minuten, binnen een waarnemingsperiode van ≤ 1 uur bij ten minste één dier corrosie waargenomen
Subcategorie 1B | Na blootstelling gedurende > 3 minuten en ≤ 1 uur, binnen ≤ 14 dagen bij ten minste één dier corrosie waargenomen
Subcategorie 1C | Na blootstelling gedurende > 1 en ≤ 4 uur, binnen 14 dagen bij ten minste één dier corrosie waargenomen
(1) Zie de voorwaarden voor het gebruik van categorie 1 in punt 3.2.2, onder a).
3.2.2.1.1.5. Het gebruik van gegevens over de mens wordt behandeld in de punten 3.2.1.2 en 3.2.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.2.2.1.2. Huidirritatie
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c, lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d, lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f, lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e, lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-c47f390d-5a92-4b74-b7c3-6db941cd3e0c, lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d, lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f, lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e, lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-36233dfcfcf3440177e16d5c (context by lk-c47f390e-5a92-4b74-b7c3-6db941cd3e0d, lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f)

```text
3.2.2.1.2.1. Een stof is irriterend voor de huid wanneer een omkeerbare beschadiging van de huid ontstaat na het aanbrengen ervan gedurende maximaal 4 uur. Het belangrijkste criterium voor de categorie voor irritatie is dat ten minste twee van drie geteste dieren een gemiddelde score vertonen van ≥ 2,3 en ≤ 4,0.
3.2.2.1.2.2. Tabel 3.2.2 bevat één categorie voor irritatie (categorie 2) op basis van de resultaten van dierproeven.
3.2.2.1.2.3. Bij de evaluatie van de irritatie wordt ook rekening gehouden met de omkeerbaarheid van het huidletsel. Wanneer de ontsteking aan het einde van de observatieperiode bij twee of meer proefdieren voortduurt, gelet op alopecia (beperkt gebied), hyperkeratose, hyperplasie en schilfering, wordt het materiaal beschouwd als irriterend.
3.2.2.1.2.4. De huidirritatie kan, net als de huidcorrosie, per proefdier verschillen. Er is een speciaal criterium voor gevallen waarin significante irritatie optreedt, maar de gemiddelde score desondanks niet aan het criterium voor een positieve test voldoet. Een testmateriaal kan bijvoorbeeld als irriterend worden bestempeld indien ten minste één van de drie geteste dieren gedurende het hele onderzoek een zeer hoge gemiddelde score vertoont, met letsel dat blijft bestaan na afloop van een observatieperiode van gewoonlijk 14 dagen. Andere reacties kunnen eveneens aan dit criterium voldoen. Er dient echter vast te worden gesteld dat de reacties het gevolg zijn van blootstelling aan chemische stoffen.
Tabel 3.2.2
Categorie voor huidirritatie ()
Categorie | Criteria
Irriterend (categorie 2) | 1) Gemiddelde waarde van ≥ 2,3 en ≤ 4,0 voor erytheem/eschara of voor oedeem bij ten minste twee van de drie geteste dieren bij meting na 24, 48 en 72 uur na verwijdering van de pleister, of bij vertraagde reactie, bij meting op drie achtereenvolgende dagen na de eerste huidreacties, of 2) bij ten minste twee dieren persisterende ontsteking tot het einde van de observatieperiode van gewoonlijk 14 dagen, waarbij met name gelet wordt op alopecia (beperkt gebied), hyperkeratose, hyperplasie en schilfering, of 3) in sommige gevallen, wanneer de reactie per dier sterk verschilt, zeer duidelijke positieve effecten van de chemische blootstelling bij één dier, die echter niet aan bovenstaande criteria voldoen.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.2.2.1.2.5. Het gebruik van gegevens over de mens wordt behandeld in de punten 3.2.1.2 en 3.2.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.2.2.2. Indeling met behulp van een gefaseerde aanpak
3.2.2.2.1. | Voor de evaluatie van de initiële informatie wordt in voorkomend geval overwogen een gefaseerde aanpak te volgen, waarbij wordt erkend dat mogelijk niet alle elementen relevant zijn.
3.2.2.2.2. | De evaluatie wordt in eerste instantie gebaseerd op bestaande gegevens over mensen en dieren, met inbegrip van informatie over eenmalige of herhaalde blootstelling, omdat deze informatie rechtstreeks van belang is voor de effecten op de huid.
3.2.2.2.3. | Gegevens over de acute dermale toxiciteit kunnen gebruikt worden voor de indeling. Voor stoffen met een hoge dermale toxiciteit kan geen studie naar huidcorrosie/-irritatie worden uitgevoerd, aangezien de aan te brengen hoeveelheid teststof de toxische dosis verre overschrijdt en de dieren bijgevolg zouden sterven. Wanneer bij acute toxiciteitsstudies wordt waargenomen dat stoffen bijtend of irriterend voor de huid zijn bij doses tot de limiet, kunnen deze gegevens gebruikt worden voor de indeling mits de gebruikte verdunningen en de geteste dieren gelijk zijn. Vaste stoffen (poeders) kunnen bijtend of irriterend worden wanneer zij vochtig worden of in contact komen met vochtige huid of slijmvliezen.
3.2.2.2.4. | Gevalideerde en aanvaarde in-vitroalternatieven worden gebruikt als hulp bij het nemen van de beslissing over de indeling.
3.2.2.2.5. | Ook kunnen extreme pH-waarden, zoals ≤ 2 en ≥ 11,5, duiden op mogelijke huideffecten, met name als zij samengaan met een significante zuur-/alkalireserve (buffercapaciteit). Over het algemeen kan worden verwacht dat dergelijke stoffen significante effecten op de huid hebben. Bij ontbreken van andere informatie wordt een stof beschouwd als bijtend voor de huid (bijtend voor de huid, categorie 1) als het een pH-waarde van 2 of lager, dan wel van 11,5 of hoger heeft. Indien echter op basis van de zuur-/alkalireserve wordt vermoed dat de stof ondanks de hoge of lage pH-waarde niet bijtend is, dient dit te worden bevestigd door andere gegevens (bij voorkeur gegevens uit een passende gevalideerde in-vitrotest).
3.2.2.2.6. | In sommige gevallen is uit qua structuur verwante stoffen wellicht voldoende informatie beschikbaar om een beslissing over de indeling te nemen.
3.2.2.2.7. | De gefaseerde aanpak omvat richtsnoeren voor de ordening van de bestaande informatie over een stof en voor de bepaling van de bewijskracht van de informatie met het oog op de gevarenbeoordeling en -indeling. Hoewel binnen een fase informatie op de evaluatie van één parameter kan worden gebaseerd (zie punt 3.2.2.2.1), moet de totale hoeveelheid beschikbare informatie in aanmerking worden genomen en de bewijskracht van alle informatie worden bepaald. Dit geldt in het bijzonder wanneer voor sommige parameters tegenstrijdige informatie beschikbaar is.
3.2.3. Indelingscriteria voor mengsels
3.2.3.1. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
```

### eu-clp-regulation-1272-2008 p-2feeb3bed86c4ad02a9375ae (cited by lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f; excerpt; retrieve the complete passage with source.passages)

```text
[... 7524 characters before]
or huidcorrosie/huidirritatie, wanneer de somaanpak niet van toepassing is Bestanddeel: | Concentratie: | Mengsel wordt ingedeeld voor: Zuur met pH ≤ 2 | ≥ 1 % | Huidcorrosie, categorie 1 Base met pH ≥ 11,5 | ≥ 1 % | Huidcorrosie, categorie 1 Andere bestanddelen die bijtend zijn voor de huid (subcategorie 1A, 1B, 1C of categorie 1) | ≥ 1 % | Huidcorrosie, categorie 1 Andere bestanddelen die irriterend voor de huid zijn (categorie 2), waaronder zuren en basen | ≥ 3 % | Huidirritatie, categorie 2
3.2.4. Voorlichting over de gevaren
3.2.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.2.5 vermelde etiketteringselementen gebruikt. Tabel 3.2.5 Etiketteringselementen voor stoffen en mengsels die bijtend of irriterend zijn voor de huid Indeling | Subcategorieën 1A/1B/1C en categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H314: Veroorzaakt ernstige brandwonden en oogletsel | H315: Veroorzaakt huid irritatie Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P301 + P330 + P331 P303 + P361 + P353 P363 P304 + P340 P310 P321 P305 + P351 + P338 | P302 + P352 P321 P332 + P313 P362 + P364 Veiligheidsaanbevelingen i.v.m. opslag | P405 Veiligheidsaanbevelingen i.v.m. verwijdering | P501
3.3. Ernstig oogletsel/oogirritatie
3.3.1. Definities en algemene overwegingen
▼M19
3.3.1.1. | Onder „ernstig oogletsel” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van niet volledig omkeerbare weefselbeschadiging in het oog of niet volledig omkeerbare ernstige fysieke gezichtsvermindering. Onder „oogirritatie” wordt verstaan dat er na blootstelling van het oog aan een stof of mengsel sprake is van veranderingen in het oog die volledig omkeerbaar zijn.
▼M12
```

### eu-clp-regulation-1272-2008 p-dc72c750215c3aa09ca7d180 (context by lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f)

```text
3.3.1.2. | Over het algemeen moet primair de nadruk liggen op de bestaande gegevens over mensen, vervolgens op gegevens over dieren, vervolgens op in-vitrogegevens en vervolgens op andere informatiebronnen. De indeling vindt plaats zodra de gegevens voldoen aan de criteria. In andere gevallen wordt een stof of een mengsel ingedeeld op basis van de bewijskracht van de informatie in een fase. Bij een aanpak op basis van de totale bewijskracht wordt alle beschikbare informatie die van belang is voor de bepaling van ernstig oogletsel/oogirritatie naast elkaar gelegd, met inbegrip van de resultaten van passende gevalideerde in-vitrotesten, relevante gegevens over dieren en gegevens over mensen, zoals epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen (zie bijlage I, deel 1, punt 1.1.1.3).
3.3.2. Indelingscriteria voor stoffen
Stoffen worden op de volgende wijze ingedeeld in een van de categorieën binnen deze gevarenklasse, categorie 1 (ernstig oogletsel) of categorie 2 (oogirritatie):
a) Categorie 1 (ernstig oogletsel):
stoffen die ernstig oogletsel kunnen veroorzaken (zie tabel 3.3.1);
b) Categorie 2 (oogirritatie):
stoffen die omkeerbare oogirritatie kunnen veroorzaken (zie tabel 3.3.2).
3.3.2.1. Indeling op basis van standaard dierproefgegevens
3.3.2.1.1. Ernstig oogletsel (categorie 1)
3.3.2.1.1.1. Er is één gevarencategorie (categorie 1) voor stoffen die ernstig oogletsel kunnen veroorzaken. Deze gevarencategorie omvat de in tabel 3.3.1 vermelde waarnemingen als criteria. Hierbij wordt gelet op vierdegraads letsel aan het hoornvlies en andere ernstige reacties (zoals vernietiging van het hoornvlies) op enig moment tijdens de test, persisterende vertroebeling van het hoornvlies, verkleuring van het hoornvlies door een verfstof, verkleving, pannus en interferentie met de functie van de iris of andere effecten die het gezichtsvermogen schaden. In dit verband wordt met persisterend letsel bedoeld dat het letsel tijdens een observatieperiode van gewoonlijk 21 dagen niet volledig omkeerbaar is. De gevarenindeling in categorie 1 omvat ook stoffen die voldoen aan de criteria van de ogentest waarbij een waarde van ten minste 3 oplevert voor vertroebeling van het hoornvlies of een waarde van meer dan 1,5 voor iritis is waargenomen bij ten minste 2 van 3 geteste dieren, aangezien een dergelijk ernstig letsel gewoonlijk niet binnen een observatieperiode van 21 dagen omkeerbaar is.
3.3.2.1.1.2. Het gebruik van gegevens over de mens wordt behandeld in punt 3.3.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
Tabel 3.3.1
Ernstig oogletsel ()
Categorie | Criteria
Categorie 1 | Een stof die: a) ten minste bij één dier effecten heeft op het hoornvlies, de iris of het oogbindvlies waarvan niet wordt verwacht dat zij omkeerbaar zijn of die niet binnen een observatieperiode van gewoonlijk 21 dagen volledig omkeerbaar zijn gebleken, en/of b) bij ten minste 2 van 3 geteste dieren een positieve reactie oplevert van: i) vertroebeling van het hoornvlies ≥ 3, en/of ii) > 1,5 voor iritis, berekend als de gemiddelde waarde van metingen 24, 48 en 72 uur na instillatie van het testmateriaal.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.3.2.1.2. Oogirritatie (categorie 2)
3.3.2.1.2.1. Stoffen die omkeerbare oogirritatie kunnen veroorzaken, worden ingedeeld in categorie 2 (oogirritatie).
3.3.2.1.2.2. Als de reacties bij dieren sterk variëren, wordt bij de indeling rekening gehouden met deze informatie.
3.3.2.1.2.3. Het gebruik van gegevens over de mens wordt behandeld in punt 3.3.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
```

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (context by lk-c47f3910-5a92-4b74-b7c3-6db941cd3e0f, lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023
►M35 | GEDELEGEERDE VERORDENING (EU) 2024/197 VAN DE COMMISSIE van 19 oktober 2023 | L 197 | 1 | 5.1.2024
►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024
►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024
Gerectificeerd bij:
►C1 | Rectificatie, PB L 016, 20.1.2011, blz. 1 (1272/2008)
C2 | Rectificatie, PB L 138, 26.5.2011, blz. 66 (286/2011)
►C3 | Rectificatie, PB L 246, 23.9.2011, blz. 34 (286/2011)
►C4 | Rectificatie, PB L 106, 9.4.2014, blz. 50 (487/2013)
►C5 | Rectificatie, PB L 349, 21.12.2016, blz. 1 (1272/2008)
►C6 | Rectificatie, PB L 089, 1.4.2017, blz. 18 (2016/1179)
►C7 | Rectificatie, PB L 342, 21.12.2017, blz. 85 (2017/776)
►C8 | Rectificatie, PB L 249, 4.10.2018, blz. 19 (nr. 1272/2008)
►C9 | Rectificatie, PB L 117, 3.5.2019, blz. 8 (1272/2008)
C10 | Rectificatie, PB L 125, 14.5.2019, blz. 26 (nr. 487/2013)
C11 | Rectificatie, PB L 051, 25.2.2020, blz. 13 (2020/217)
►C12 | Rectificatie, PB L 214, 17.6.2021, blz. 72 (2020/217)
C13 | Rectificatie, PB L 146, 25.5.2022, blz. 150 (2022/692)
►C14 | Rectificatie, PB L 90120, 23.11.2023, blz. 1 ((EU) 2020/217)
►C15 | Rectificatie, PB L 90724, 18.11.2024, blz. 1 ((EU) 2023/707)
```

### eu-clp-regulation-1272-2008 p-68bcdb43a8b64e7b311550e6 (context by lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H334: Kan bij inademing allergie- of astmasymptomen of ademhalingsmoeilijkheden veroorzaken | H317: Kan een allergische huidreactie veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P261 P284 | P261 P272 P280
Veiligheidsaanbevelingen i.v.m. reactie | P304 + P340 P342 + P311 | P302 + P352 P333 + P313 P321 P362 + P364
Veiligheidsaanbevelingen i.v.m. opslag
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
▼B
3.5. Mutageniteit in geslachtscellen
3.5.1. Definities en algemene overwegingen
▼M19
3.5.1.1. Onder „mutageniteit in geslachtscellen” wordt verstaan erfelijke genetische mutaties, waaronder erfelijke structurele en numerieke chromosomale afwijkingen van geslachtscellen die zich voordoen na blootstelling aan een stof of mengsel.
▼M19
3.5.1.2. De algemenere begrippen „genotoxisch” en „genotoxiciteit” worden gebruikt voor stoffen of processen die de structuur, de informatie of de segregatie van DNA veranderen, waaronder ook stoffen en processen die DNA-beschadigingen opleveren doordat zij de normale replicatieprocessen beïnvloeden of die op niet-fysiologische wijze de DNA-replicatie (tijdelijk) veranderen. Resultaten van genotoxiciteitstests worden gewoonlijk beschouwd als indicatoren van mutagene effecten.
3.5.1.3. De algemenere begrippen „genotoxisch” en „genotoxiciteit” worden gebruikt voor stoffen of processen die de structuur, de informatie of de segregatie van DNA veranderen, waaronder ook stoffen en processen die DNA-beschadigingen opleveren doordat zij de normale replicatieprocessen beïnvloeden of die op niet-fysiologische wijze de DNA-replicatie (tijdelijk) veranderen. Resultaten van genotoxiciteitstests worden gewoonlijk beschouwd als indicatoren van mutagene effecten.
▼B
3.5.2. Indelingscriteria voor stoffen
3.5.2.1. Onder deze gevarenklasse vallen voornamelijk stoffen die erfelijk overdraagbare mutaties in de geslachtscellen van mensen kunnen veroorzaken. Bij de indeling van stoffen en mengsels in deze gevarenklasse wordt echter ook rekening gehouden met de resultaten van tests op mutageniteit of genotoxiciteit die in vitro of in vivo in somatische en geslachtscellen van zoogdieren worden uitgevoerd.
3.5.2.2. Stoffen worden overeenkomstig tabel 3.5.1 in een van de twee categorieën voor mutageniteit in geslachtscellen ingedeeld.
Tabel 3.5.1
Gevarencategorieën voor mutagene stoffen in geslachtscellen
```

### eu-clp-regulation-1272-2008 p-cf4971b1c02682aa25ae24e1 (cited by lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02)

```text
Categorieën | Criteria
CATEGORIE 1: | Stoffen waarvan bekend is dat zij erfelijke mutaties veroorzaken of die beschouwd moeten worden als stoffen die erfelijke mutaties veroorzaken in de geslachtscellen van mensen. Stoffen waarvan bekend is dat zij erfelijke mutaties in de geslachtscellen van mensen veroorzaken.
Categorie 1A: | De indeling in categorie 1A wordt gebaseerd op positieve bewijzen van epidemiologische studies bij mensen. Stoffen die beschouwd moeten worden als stoffen die erfelijke mutaties in de geslachtscellen van mensen veroorzaken.
Categorie 1B: | De indeling in categorie 1B wordt gebaseerd op: — een of meer positieve resultaten van in-vivotests op erfelijke mutageniteit in geslachtscellen van zoogdieren; of — een of meer positieve resultaten van in-vivotests op mutageniteit in somatische cellen van zoogdieren, in combinatie met enige bewijzen dat de stof mutaties van geslachtscellen kan veroorzaken. Dit ondersteunende bewijs kan ontleend worden aan in-vivotests op mutageniteit of genotoxiciteit in geslachtscellen, of berusten op het aantonen dat de stof of een of meer metabolieten ervan een interactie met het genetisch materiaal van geslachtscellen kunnen aangaan; of — positieve testresultaten die wijzen op mutagene effecten in de geslachtscellen van mensen, zonder dat aangetoond is dat deze erfelijk overdraagbaar zijn; bijvoorbeeld een toegenomen frequentie van aneuploïdie in de spermacellen van blootgestelde personen.
CATEGORIE 2: | Stoffen die reden geven tot bezorgdheid voor de mens omdat zij mogelijk erfelijke mutaties in de geslachtscellen van mensen veroorzaken De indeling in categorie 2 wordt gebaseerd op: — positieve bewijzen op basis van proeven bij zoogdieren en/of in sommige gevallen op basis van in-vitroproeven, verkregen uit: — — in-vivotests op mutageniteit in somatische cellen van zoogdieren; of — andere in-vivotests op genotoxiciteit in somatische cellen die worden bevestigd door positieve resultaten van in-vitrotests op mutageniteit. Noot: Stoffen die positief zijn bij in-vitrotests op mutageniteit bij zoogdieren en tevens een soortgelijke chemische structuur-activiteitsrelatie hebben als stoffen waarvan bekend is dat zij mutageen zijn in geslachtscellen, komen in aanmerking voor indeling als mutagene stoffen van categorie 2.
3.5.2.3. Specifieke overwegingen voor indeling als stof die mutageen is in geslachtscellen
3.5.2.3.1. Voor de indeling worden de resultaten beoordeeld van proeven ter bepaling van de mutagene en/of genotoxische effecten in geslachtscellen en/of somatische cellen van blootgestelde dieren. Ook mutagene en/of genotoxische effecten die bij in-vitrotests zijn vastgesteld, worden in de beoordeling verwerkt.
3.5.2.3.2. Het systeem is gebaseerd op gevaren en deelt stoffen in op grond van hun intrinsieke vermogen om mutaties in geslachtscellen te veroorzaken. Dit betekent dat het niet bedoeld is voor de (kwantitatieve) risicobeoordeling van stoffen.
3.5.2.3.3. De indeling voor erfelijke effecten in menselijke geslachtscellen vindt plaats op basis van correct uitgevoerde, voldoende gevalideerde tests, bij voorkeur overeenkomstig Verordening (EG) nr. 440/2008 die is aangenomen overeenkomstig artikel 13, lid 3, van Verordening (EG) nr. 1907/2006 („verordening testmethoden”), zoals de in de volgende punten opgesomde tests. De testresultaten worden beoordeeld aan de hand van de mening van deskundigen, en alle beschikbare gegevens worden gewogen met het oog op de indeling.
3.5.2.3.4. In-vivotests op erfelijke mutageniteit in geslachtscellen zoals:
— dominant-letaal-mutatietest bij knaagdieren;
— overerfbare-translokatietest bij muizen;
▼M19
3.5.2.3.5. In-vivotests op mutageniteit in somatische cellen zoals:
— test op chromosoomafwijkingen in beenmergcellen van zoogdieren;
— micronucleustest bij erytrocyten van zoogdieren.
▼B
3.5.2.3.6. Mutageniteits/genotoxiciteitstests in geslachtscellen zoals:
a) Mutageniteitstests:
— test op chromosoomafwijkingen in spermatogonia van zoogdieren;
```

### eu-clp-regulation-1272-2008 p-995baa8d6423291a42e6ed6c (context by lk-d58a4a03-6b93-4c85-a8d4-5ec852de4f02)

```text
— spermatide micronucleustest;
b) Genotoxiciteitstests:
— Zusterchromatiden-uitwisselingstest in spermatogonia
— DNA-herstelsynthesetest (UDS) in zaadcellen
3.5.2.3.7. Genotoxiciteitstests in somatische cellen zoals:
— in-vivoherstelsynthesetest (UDS) in levercellen;
— zusterchromatiden-uitwisselingstest in beenmergcellen van zoogdieren (SCE);
3.5.2.3.8. In vitro mutageniteitstests zoals:
— in-vitrotest op chromosoomafwijkingen in zoogdiercellen;
— in-vitrogenmutatietest met zoogdiercellen;
— terugmutatietests met bacteriën.
3.5.2.3.9. De indeling van afzonderlijke stoffen wordt gebaseerd op de totale bewijskracht, aan de hand van de mening van deskundigen (zie punt 1.1.1). Wanneer één correct uitgevoerde test voor de indeling wordt gebruikt, moet deze duidelijke, ondubbelzinnige positieve resultaten hebben opgeleverd. Nieuwe, terdege gevalideerde tests mogen eveneens worden gebruikt in de totale in aanmerking te nemen bewijskracht. Er wordt ook rekening gehouden met de relevantie van de in de studie gebruikte blootstellingsroute ten opzichte van de route waarlangs de mens wordt blootgesteld.
3.5.3. Indelingscriteria voor mengsels
3.5.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.5.3.1.1. Het mengsel wordt als mutagene stof ingedeeld wanneer ten minste één bestanddeel als mutagene stof van categorie 1A, 1B of 2 is ingedeeld en ten minste in een hoeveelheid van de in tabel 3.5.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1A, categorie1B en categorie 2 aanwezig is.
▼M4
Tabel 3.5.2.
Algemene concentratiegrenzen voor als mutageen in geslachtscellen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Concentratiegrenzen waarbij het mengsel wordt ingedeeld voor:
Mutageen, categorie 1 | Mutageen, categorie 2
```

### eu-clp-regulation-1272-2008 p-985ef429ea8d26c519ce31e7 (context by lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e)

```text
3.8.2.2. Stoffen van categorie 3: Tijdelijke effecten op doelorganen
3.8.2.2.1. Criteria voor irritatie van de luchtwegen
De criteria voor de indeling van stoffen in categorie 3 voor irritatie van de luchtwegen zijn:
a) er wordt rekening gehouden met irriterende effecten op de luchtwegen (die blijken uit lokale roodheid, oedeem, pruritus en/of pijn) die de functie aantasten, met symptomen als hoesten, pijn, verstikking en ademhalingsmoeilijkheden. Deze evaluatie wordt primair op gegevens over de mens gebaseerd.
b) subjectieve waarnemingen bij mensen kunnen worden bevestigd door objectieve metingen van duidelijke irritatie van de luchtwegen (bv. elektrofysiologische respons, ontstekingsbiomarkers in nasale of bronchoalveolaire lavagevloeistof);
c) de bij mensen waargenomen symptomen zijn typerend voor de blootgestelde populatie, en zijn geen geïsoleerde idiosyncratische reactie of respons die zich uitsluitend bij personen met overgevoelige luchtwegen voordoet. Meerduidige meldingen van „irritatie” als zodanig worden buiten beschouwing gelaten, aangezien dit begrip vaak wordt gebruikt voor zeer uiteenlopende zintuiglijke waarnemingen, zoals geur, onaangename smaak, kriebelend gevoel en droogte, waarop de indeling voor irritatie van de luchtwegen geen betrekking heeft;
d) er zijn momenteel geen gevalideerde dierproeven die specifiek betrekking hebben op irritatie van de luchtwegen, maar de toxiciteitstests voor eenmalige en herhaalde inademing kunnen nuttige informatie opleveren. Zo kunnen dierproeven nuttige informatie verschaffen in de zin van klinische symptomen van toxiciteit (dyspneu, rhinitis, enz.) en histopathologie (bij voorbeeld hyperemie, oedeem, minimale ontsteking, verdikte slijmlaag) die omkeerbaar zijn en kunnen samenhangen met de kenmerkende hierboven beschreven klinische symptomen. Dergelijke dierproeven kunnen in aanmerking worden genomen bij het bepalen van de bewijskracht;
e) deze bijzondere indeling vindt alleen plaats wanneer geen ernstigere effecten op organen, waaronder de luchtwegen, zijn waargenomen.
3.8.2.2.2. Citeria voor narcotische werking
De criteria voor de indeling van stoffen in categorie 3 voor narcotische werking zijn:
a) er wordt rekening gehouden met depressie van het centrale zenuwstelsel, met inbegrip van narcotische werking bij mensen zoals slaperigheid, narcose, verminderde waakzaamheid, verlies van reflexen, gebrek aan coördinatie en duizeligheid. Deze effecten kunnen zich ook voordoen als ernstige hoofdpijn of misselijkheid, en kunnen leiden tot een verminderd beoordelingsvermogen, duizeligheid, geïrriteerdheid, vermoeidheid, aantasting van de geheugenfunctie, verminderde waarneming en coördinatie, reactietijd of slaperigheid;
b) De narcotische werking die in dierproeven wordt waargenomen, kan betrekking hebben op lethargie, gebrek aan coördinatie, verlies van de oprichtreflex, en ataxie. Als deze effecten niet van tijdelijke aard zijn, dan worden zij geacht indeling in categorie 1 of 2, specifieke doelorgaantoxiciteit bij eenmalige blootstelling, te ondersteunen.
3.8.3. Indelingscriteria voor mengsels
3.8.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij eenmalige blootstelling.
3.8.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.8.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen, wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens (zie punt 1.1.1.4). Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.8.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.8.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.8.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
```

### eu-clp-regulation-1272-2008 p-dba3a405b9ff10781e7da85b (cited by lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e)

```text
3.8.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij eenmalige blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (eenmalige blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.8.3 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
3.8.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling worden op passende wijze toegepast op stoffen toegepast die bij eenmalige blootstelling toxisch zijn voor specifieke doelorganen.
3.8.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
Tabel 3.8.3
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel die bepalen of het mengsel bij categorie 1 of 2 wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1:
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.8.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.8.3.4.5. Zorgvuldigheid wordt betracht bij de extrapolatie van de toxiciteit van een mengsel dat een of meer bestanddelen van categorie 3 bevat. Een algemene concentratiegrens van 20 % is passend; erkend moet echter worden dat deze concentratiegrens afhankelijk van de bestanddelen van categorie 3 hoger of lager kan zijn en dat sommige effecten, zoals irritatie van de luchtwegen, zich mogelijk niet onder een bepaalde concentratie voordoen, terwijl andere effecten, zoals een narcotische werking, zich wel onder deze grens van 20 % kunnen voordoen. Hierbij wordt gebruikgemaakt van de mening van deskundigen. ►M2 Irritatie van de luchtwegen en narcotische werking moeten afzonderlijk geëvalueerd worden aan de hand van de criteria in punt 3.8.2.2. Bij de indeling voor deze gevaren worden de bijdragen van de verschillende bestanddelen opgeteld, tenzij er aanwijzingen zijn dat de effecten niet additief zijn. ◄
▼M19
3.8.3.4.6. Indien voor ingrediënten van categorie 3 de somaanpak wordt gebruikt, zijn de „relevante bestanddelen” van een mengsel de bestanddelen die in concentraties ≥ 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij er redenen zijn om te vermoeden dat een bestanddeel dat in een concentratie < 1 % aanwezig is, toch relevant is bij indeling van het mengsel naar irritatie van de luchtwegen of narcotische werking.
▼B
3.8.4. Voorlichting over de gevaren
3.8.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.8.4., vermelde etiketteringselementen gebruikt.
▼M4
```

### eu-clp-regulation-1272-2008 p-cea07afca17f0c50500d3a31 (context by lk-d58a4a0f-6b93-4c85-a8d4-5ec852de4f0e)

```text
Tabel 3.8.4.
Etiketteringselementen voor specifieke doelorgaantoxiciteit na eenmalige blootstelling
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H370: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H371: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H335: Kan irritatie van de luchtwegen veroorzaken, of H336: Kan slaperigheid of duizeligheid veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P270 | P260 P264 P270 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
3.9. Specifieke doelorgaantoxiciteit bij herhaalde blootstelling
3.9.1. Definities en algemene bepalingen
▼M19
3.9.1.1. Onder „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” wordt verstaan specifieke toxische effecten op doelorganen die zich voordoen na herhaalde blootstelling aan een stof of mengsel. Hieronder vallen alle significante gezondheidseffecten die lichaamsfuncties kunnen aantasten, ongeacht of zij al dan niet omkeerbaar zijn en onmiddellijk en/of vertraagd optreden. Andere specifieke toxische effecten die specifiek behandeld zijn in de afdelingen 3.1 tot en met 3.8 en afdeling 3.10, vallen hier echter niet onder.
▼B
3.9.1.2. Indeling voor doelorgaantoxiciteit bij herhaalde blootstelling betekent dat een stof ►M2 of mengsel ◄ toxisch is voor specifieke doelorganen en derhalve bij blootgestelde mensen schadelijke gezondheidseffecten kan veroorzaken.
3.9.1.3. Onder deze schadelijke gezondheidseffecten vallen consistente, identificeerbare toxische effecten bij mensen, of toxicologisch significante, voor de gezondheid van de mens relevante verandering bij proefdieren die de functie of de morfologie van een weefsel of orgaan hebben aangetast of ernstige biochemische of hematologische veranderingen bij het organisme hebben veroorzaakt.
3.9.1.4. Bij de beoordeling wordt niet alleen rekening gehouden met significante veranderingen in één orgaan of biologisch systeem, maar ook met minder specifieke veranderingen van minder ernstige aard in verscheidene organen.
3.9.1.5. Specifieke doelorgaantoxiciteit kan optreden bij elke voor mensen relevante route, dat wil zeggen met name orale of dermale blootstelling of inademing.
```

### eu-clp-regulation-1272-2008 p-0ed5aebb58b9c497af03b6fc (context by lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000)

```text
3.9.2.9.8. De in de punten 3.9.2.9.6 en 3.9.2.9.7 vermelde richtwaarden zijn uitsluitend bedoeld als leidraad, dat wil zeggen om te worden gebruikt bij het bepalen van de bewijskracht en om het nemen van een beslissing over de indeling te vergemakkelijken. Zij zijn niet bedoeld als strikte grenswaarden.
▼M4
3.9.2.9.9. Het is bijgevolg denkbaar dat een specifiek toxiciteitsprofiel in dierproeven met herhaalde blootstelling zich voordoet bij een dosis/concentratie onder de richtwaarde, bijvoorbeeld < 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, maar dat vanwege de aard van het effect, bijvoorbeeld nefrotoxiciteit die alleen bij mannetjesratten van een bepaalde, voor dit effect vatbare stam is waargenomen, toch besloten wordt de stof niet in te delen. Anderzijds kan een specifiek toxiciteitsprofiel bij dierproeven worden waargenomen bij of boven een richtwaarde, bijvoorbeeld ≥ 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, terwijl aanvullende informatie uit andere bronnen, bijvoorbeeld andere studies met langdurige toediening of ervaringen bij mensen, de conclusie rechtvaardigt dat de stof in het licht van de bewijskracht voorzichtigheidshalve moet worden ingedeeld.
▼B
3.9.2.10. Andere overwegingen
3.9.2.10.1. Wanneer een stof uitsluitend op grond van gegevens over dieren wordt getypeerd (dit is de normale situatie voor nieuwe stoffen, maar het geldt ook voor veel bestaande stoffen), wordt bij de indeling verwezen naar richtwaarden voor doses/concentraties als een van de elementen die bijdragen tot de bepaling van de bewijskracht.
3.9.2.10.2. Wanneer goed onderbouwde gegevens over de mens beschikbaar zijn waaruit specifieke doelorgaantoxiciteit blijkt die met zekerheid kan worden toegeschreven aan een herhaalde of langdurige blootstelling aan een stof, wordt die stof normaliter ingedeeld. Positieve gegevens over de mens prevaleren, ongeacht de waarschijnlijke dosis, boven gegevens over dieren. Dit betekent dat wanneer een stof niet is ingedeeld omdat bij of onder de richtwaarde voor de dosis/concentratie voor dierproeven geen specifieke doelorgaantoxiciteit is waargenomen en later gegevens over incidenten bij mensen beschikbaar komen waaruit een specifieke doelorgaantoxiciteit blijkt, de stof wordt ingedeeld.
3.9.2.10.3. Een stof die niet op specifieke doelorgaantoxiciteit is getest, kan, wanneer dit passend is, ingedeeld worden op grond van gegevens van een gevalideerde structuur-activiteitsrelatie en extrapolatie, op basis van de mening van deskundigen, van een eerder ingedeelde stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten.
3.9.2.10.4. De verzadigde dampconcentratie wordt, wanneer dit passend is, als aanvullend element gebruikt om specifieke gezondheids- en veiligheidsmaatregelen te nemen.
3.9.3. Indelingscriteria voor mengsels
3.9.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling.
3.9.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.9.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen (zie punt 1.1.1.4), dan wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens. Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.9.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.9.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.9.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
3.9.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij herhaalde blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (herhaalde blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.9.4 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
Tabel 3.9.4.
```

### eu-clp-regulation-1272-2008 p-6bc7e291cf9ca9767e659e84 (cited by lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000, lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.9.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling zijn van toepassing op stoffen die bij herhaalde blootstelling toxisch zijn voor specifieke doelorganen.
3.9.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
3.9.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.9.4. Voorlichting over de gevaren
3.9.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt.
Tabel 3.9.5
Etiketteringselementen voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaarlijk | Waarschuwing
Gevarenaanduiding | H372: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is). | H373: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is).
Voorzorgsmaatregelen i.v.m. reactie | P260 P264 P270 | P260
Voorzorgsmaatregelen i.v.m. reactie | P314 | P314
```

### eu-clp-regulation-1272-2008 p-6ddde2d322ae7d5e9a70d0ff (cited by lk-e69b5b01-7c94-4d96-b9e5-4fd963ef5000, lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie | P501 | P501
3.10. Aspiratiegevaar
3.10.1. Definities en algemene bepalingen
3.10.1.1. Aan de hand van deze criteria kunnen stoffen of mengsels worden ingedeeld die wegens aspiratietoxiciteit mogelijk een gevaar voor mensen vormen.
3.10.1.2. Onder „aspiratie” wordt verstaan het in de luchtpijp en de onderste luchtwegen binnendringen van vloeibare of vaste stoffen of mengsels, hetzij rechtstreeks via de mond- of neusholte, hetzij indirect door braken.
▼M19
3.10.1.3. Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel.
▼B
3.10.1.4. De aspiratie begint op het moment van inademing, in de tijd die nodig is om één keer adem te halen, wanneer het veroorzakende materiaal zich in de laryngofaryngale zone bevindt ter hoogte van het punt waar de bovenste luchtwegen op het spijsverteringskanaal aansluiten.
3.10.1.5. Een stof of mengsel kan worden geaspireerd bij braken na opname door de mond. Dit heeft gevolgen voor de etikettering, in het bijzonder wanneer in verband met acute toxiciteit wordt overwogen aan te bevelen na opname door de mond braken op te wekken. Als de stof of het mengsel echter tevens wegens aspiratietoxiciteit een gevaar vormt, wordt de aanbeveling om braken op te wekken gewijzigd.
3.10.1.6. Specifieke overwegingen
3.10.1.6.1. Uit de medische literatuur over chemische aspiratie blijkt dat sommige koolwaterstoffen (aardoliedestillaten) en bepaalde chloorkoolwaterstoffen een aspiratiegevaar voor mensen vormen.
3.10.1.6.2. In de indelingscriteria wordt verwezen naar kinematische viscositeit. Met de volgende formule kan dynamische viscositeit worden omgerekend naar kinematische viscositeit:
[image: image]
▼M2
3.10.1.6.2 bis. Hoewel het binnendringen van vaste stoffen in de luchtwegen onder de definitie van aspiratie in punt 3.10.1.2 valt, geldt de indeling overeenkomstig punt b) in tabel 3.10.1 voor categorie 1 alleen voor vloeibare stoffen en mengsels.
▼B
3.10.1.6.3. Indeling van producten in aerosol- of nevelvorm
Aerosol- en nevelvormen van stoffen of mengsels (producten) worden gewoonlijk gedistribueerd in houders zoals houders onder constante druk en trekker- en pompspuitbussen. Het belangrijkste indelingscriterium voor deze producten vormt de vraag of zich in de mond een vloeibare productmassa kan vormen, die vervolgens kan worden geaspireerd. Als de nevel of de aerosol uit een houder onder druk fijn is, kan zich geen vloeibare massa vormen. Als de houder onder druk het product echter in een stroom vrijgeeft, kan zich wel een vloeibare massa vormen, die vervolgens kan worden geaspireerd. Trekker- en pompspuitbussen produceren gewoonlijk een grove nevel, waardoor zich een vloeibare massa kan vormen, die vervolgens kan worden geaspireerd. Wanneer het pompmechanisme kan worden verwijderd en de inhoud door de mond kan worden opgenomen, dan moet worden overwogen de stof of het mengsel in te delen.
```

### eu-clp-regulation-1272-2008 p-d1cad31b3385f64c2201e3f4 (context by lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
3.10.2. Indelingscriteria voor stoffen
Tabel 3.10.1
Gevarencategorie voor aspiratietoxiciteit
Categorie | Criteria
Categorie 1 | Stoffen waarvan bekend is dat zij wegens aspiratietoxiciteit een gevaar voor mensen vormen of die als dergelijke stoffen moeten worden beschouwd Een stof wordt ingedeeld in categorie 1: a) op basis van betrouwbare, kwalitatief goede gegevens over mensen; of b) wanneer het een koolwaterstof betreft die bij 40 oC een kinematische viscositeit van 20,5 mm2/s of minder heeft.
Noot:
Stoffen die in categorie 1 worden ingedeeld, zijn onder meer bepaalde koolwaterstoffen, terpentijnolie en pijnolie.
3.10.3. Indelingscriteria voor mengsels
3.10.3.1. Indeling wanneer gegevens over het mengsel als geheel beschikbaar zijn
Een mengsel wordt op basis van betrouwbare gegevens van goede kwaliteit over mensen in categorie 1 ingedeeld.
3.10.3.2. Indeling wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.10.3.2.1. Wanneer het mengsel zelf niet op aspiratietoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3. Wanneer het extrapolatieprincipe voor verdunning wordt toegepast, moet de concentratie van de stof(fen) met aspiratietoxiciteit 10 % of meer zijn.
3.10.3.3. Indeling wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.10.3.3.1. Categorie 1
▼M19
3.10.3.3.1.1. De „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties ≥ 1 % aanwezig zijn.
▼M19
3.10.3.3.1.2. Een mengsel wordt ingedeeld in categorie 1 indien de som van de concentraties van ingrediënten van categorie 1 ≥ 10 % en het mengsel een kinematische viscositeit heeft ≤ 20,5 mm2/s, gemeten bij 40 °C.
3.10.3.3.1.3. Mengsels die uiteenvallen in twee of meer afzonderlijke lagen worden in categorie 1 ingedeeld als de som van de concentraties aan stoffen die in categorie 1 zijn ingedeeld in een van die afzonderlijke lagen ≥ 10 %, en die laag bij 40 °C een kinematische viscositeit heeft ≤ 20,5 mm2/s.
▼B
```


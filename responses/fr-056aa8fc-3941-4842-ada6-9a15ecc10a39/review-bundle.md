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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f

- inputSha256: `df97bd45f692aeb6abf5ec69a61bca34649aff44d6a3fad418e4cc8440150a72`
- dependencyDigests: `{"lk-0f8744dc-b678-4289-b11b-e8234519240f": "5588fbaa1b97470cc67fc12a5089d3cd1213e74f26a70e8ee6bb5711d01b57b9", "lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a": "9ace7c697f2141cedf1825aa6aaa632d21028e7bd4a69f0d47103c0e28b90043"}`
- passages: procurement-execution-rules-2013/p-66e17f31946a1222499864b0 (context), procurement-execution-rules-2013/p-9cdc9dec807032cd80a633e6 (cited), procurement-execution-rules-2013/p-2a2150d3c6178e08530b5195 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f","kind":"exception","title":"Public works, bad weather during the acceptance period (royal decree of 14 January 2013, art. 92 § 4, second paragraph): where bad weather prevents recording the state of the work within the fifteen-day period for provisional or final acceptance, the impossibility is recorded in a report after summoning the contractor and the acceptance or refusal report is drawn up within fifteen days after the impossibility ends; the contractor cannot rely on it to avoid offering the work in a good state for acceptance","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"Wanneer ingevolge ongunstige weersomstandigheden de staat van het bouwwerk niet kan worden opgenomen gedurende de voor de voorlopige of voor de definitieve oplevering vastgestelde termijn van vijftien dagen"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"wordt die onmogelijkheid bij proces-verbaal na oproeping van de aannemer vastgesteld, en wordt het proces-verbaal van oplevering of van weigering van oplevering binnen de vijftien dagen na de dag waarop de onmogelijkheid heeft opgehouden te bestaan, opgesteld."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"De aannemer kan die omstandigheden niet inroepen om zich te onttrekken aan de verplichting het bouwwerk in goede staat van oplevering aan te bieden."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority, which records the impossibility and later draws up the acceptance report; the contractor, who is summoned.","evidenceIds":["e20"]},"action":{"text":"Record the weather impossibility in a report after summoning the contractor, and draw up the acceptance or refusal report within fifteen days after the impossibility ends.","evidenceIds":["e8","e20"]},"conditions":[{"text":"Applies only where unfavourable weather prevents recording the state of the work during the fifteen-day period set for provisional or final acceptance.","evidenceIds":["e8"]},{"text":"The contractor cannot invoke these circumstances to escape the obligation to offer the work in a good state for acceptance.","evidenceIds":["e11"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e13","e12"]},{"text":"Derogation (art. 9 § 4): art. 92 is not among the provisions art. 9 §§ 1 to 3 shield from derogation, so the contract documents may derogate from it only in duly justified cases where the special requirements of the contract make it necessary; the list of provisions derogated from is stated at the front of the specifications. For contracts covering the financing, design and execution of works, that first-paragraph limit does not apply, but the list must still be given.","evidenceIds":["e17","e18","e19"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"Acceptance or refusal report within fifteen days after the day the impossibility ceased.","evidenceIds":["e20"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 92 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","The decree does not define unfavourable weather in art. 92; no threshold is stated here. The fifteen-day periods it extends are in lk-0f8744dc-b678-4289-b11b-e8234519240f (provisional) and lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a (final).","For Flie: weather days recorded in Flie are internal records, not the statutory report of impossibility.","LR5 improvement 2026-12-16: split from lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53 (art. 92 §§ 2-4), which two blind Opus final reviews (run-lr5-opus-w10-017c1-fa and -fb, package lp-b178f6e3a90d95c2e3667d5b) found to bundle independently amendable rules with different triggers and actors; this record states the bad-weather extension of the acceptance periods. Scope (arts. 5 and 6), the art. 9 § 4 derogation rule (now with its third-paragraph carve-out for financing, design and execution contracts) and the amendment and transition position are carried over; quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53","evidenceIds":["e8"],"note":"Atomic successor: Public works, bad weather during the acceptance period (royal decree of 14 January 2013, art. 92 § 4, second paragraph)."},{"type":"EXCEPTION_TO","target":"lk-0f8744dc-b678-4289-b11b-e8234519240f","evidenceIds":["e8"],"note":"Extends the fifteen-day period for provisional acceptance."},{"type":"EXCEPTION_TO","target":"lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a","evidenceIds":["e8"],"note":"Extends the fifteen-day period for final acceptance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e21","e22","e23","e24"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 9, Art. 92, Art. 2, Art. 5, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-693d5375-1899-4280-88dd-3d81617b7604

- inputSha256: `12d72f771362a973841e36b53f4979791ccd87b0dbaf999607de5022c1a89a38`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-33abca544092245cea878e27 (context), public-procurement-act-2016/p-1816f8fc2e943a7cd09f740b (cited), public-procurement-act-2016/p-a3c1ad27dba4ef74531ec7b5 (cited), public-procurement-act-2016/p-7ae6296f6a59f8c8bfb1c9f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-693d5375-1899-4280-88dd-3d81617b7604","kind":"obligation","title":"Public contracts, electronic invoices (Public Procurement Act of 17 June 2016, arts. 14/1 and 14/2): economic operators must send their invoices to contracting authorities electronically (the authorities state this in the contract documents and must receive and process them); the electronic invoice must meet the European standard EN 16931-1:2017 and CEN/TS 16931-2:2017 (or an updated standard) and contain at least thirteen core element groups, from process and invoice identifiers, invoice period, seller, buyer, payee and tax representative, contract reference and delivery details to payment instructions, allowances or charges, invoice lines, totals and the VAT breakdown per rate; the duty does not apply to contracts at or below an amount set by the King or to certain authorities and contexts","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen. Deze laatsten vermelden deze verplichting in de opdrachtdocumenten."},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"De aanbesteders ontvangen en verwerken de elektronische facturen die naar hen worden verstuurd."},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven"},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning."},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"De elektronische facturen moeten voldoen aan de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017."},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"moet de verwijzing naar de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017 worden gelezen als een verwijzing naar de geactualiseerde norm."},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"Een elektronische factuur bevat minimaal de volgende kernelementen:"},{"id":"e8","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"verwijzing naar de overeenkomst;"},{"id":"e9","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"uitsplitsing van de btw per tarief."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"<Ingevoegd bij W 2019-04-07/03, art. 6, 002; Inwerkingtreding : 01-03-2024>"},{"id":"e11","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"<Ingevoegd bij W 2019-04-07/03, art. 7, 002; Inwerkingtreding : 26-04-2019>"}],"actor":{"text":"Economic operators invoicing contracting authorities under a public contract.","evidenceIds":["e1"]},"action":{"text":"Send invoices electronically in a format meeting EN 16931-1:2017 and CEN/TS 16931-2:2017, with at least the listed core elements (including the contract reference and the VAT breakdown per rate).","evidenceIds":["e1","e5","e7","e8","e9"]},"conditions":[{"text":"Contracting authorities state the obligation in the contract documents and must receive and process the electronic invoices.","evidenceIds":["e1","e2"]},{"text":"A later updated European standard adopted by the Commission replaces the reference.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not applicable to contracts at or below the amount set by the King, and the first paragraph does not apply to autonomous public enterprises, holders of special or exclusive rights, development cooperation, diplomatic posts and international exhibitions.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-daf73a673ef548eac806f898b2387f04. Assigned passages p-1816f8fc2e943a7cd09f740b, p-a3c1ad27dba4ef74531ec7b5.","Source: Justel consolidated Dutch text of the Public Procurement Act of 17 June 2016 (Justel note: text updated to 16 February 2026). Force on 9 December 2026 and later amendments were not verified; the implementing royal decrees (thresholds and detailed rules) were not read.","The Act governs the award (and some execution aspects) of public contracts by contracting authorities; private construction contracts are outside it.","Duplicates in part: the phased start of the duty and the EUR 3,000 threshold set by the royal decree of 9 March 2022 are in lk-ab851672 and lk-27879d01; this proposition adds the Act's own text and the core-element list. Art. 14/1 is in force from 1 March 2024 per the Justel footnote; art. 14/2 from 26 April 2019.","For Flie: Flie does not issue invoices. If the office exports invoice data from Flie (for example per work order), the export should keep the contract reference so the accounting tool can build an EN 16931 invoice.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 14/1, Art. 14/2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9192c3c5-f45d-4174-b8c1-b70a9323a029

- inputSha256: `a3b6bb64bdae79a6a63792373bdad3df51a7d68d5b7dee45bb2969ec99a076b8`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-78ec4dd4e4fe5c15c3d4c461 (context), public-procurement-award-royal-decree-2017-04-18/p-3fcf0ecd5529ef9c9db6d5db (cited), public-procurement-award-royal-decree-2017-04-18/p-6503e330f660f2f9672f0439 (context), public-procurement-award-royal-decree-2017-04-18/p-6477f7f6a96f1bc904b7ec7b (context), public-procurement-award-royal-decree-2017-04-18/p-09d4768f0e7d44a2ce2b7965 (cited), public-procurement-award-royal-decree-2017-04-18/p-67ca64ddbc869416ca1fb16d (context), public-procurement-award-royal-decree-2017-04-18/p-efbe7697bb3e4e026bddb59b (context), public-procurement-award-royal-decree-2017-04-18/p-351f92c1e3f526e24fbc3238 (cited), public-procurement-award-royal-decree-2017-04-18/p-001ed3f842bf515b4c8a9515 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9192c3c5-f45d-4174-b8c1-b70a9323a029","kind":"deadline","title":"Public tenders, postponement when the e-procurement platform is unavailable (royal decree of 18 April 2017, art. 57 § 1, as amended from 28 April 2018): when the contracting authority has learnt that the electronic platforms of art. 14 § 7 of the Public Procurement Act are unavailable, it may decide to postpone the deadline date and time for requests to participate or tenders, by at least six days for contracts estimated below the threshold for European publication and at least eight days at or above it, without prejudice to art. 8 § 1, third paragraph; after a postponement it publishes an adjusted notice announcing the new date","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"De aanbestedende overheid kan beslissen [1 de limietdatum en het limietuur]1 voor het indienen van de aanvragen tot deelneming of van de offertes te verdagen, wanneer zij kennis heeft gekregen van de onbeschikbaarheid van de in artikel 14, "},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"Deze verdaging moet minstens zes dagen zijn voor de opdrachten waarvan het geraamde bedrag lager ligt dan de drempel voor de Europese bekendmaking en minstens acht dagen voor de opdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de voormelde drempel, onverminderd artikel 8, "},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"In geval van een verdaging overeenkomstig het eerste lid gaat de aanbestedende overheid over tot een aangepaste bekendmaking tot mededeling van de nieuwe datum voor de indiening van de aanvragen tot deelneming of de offertes, al naargelang."},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"KB 2018-04-15/01, art. 37, 003; Inwerkingtreding : 28-04-2018"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-09d4768f0e7d44a2ce2b7965","quote":"Inwerkingtreding : 30 juni 2017"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-351f92c1e3f526e24fbc3238","quote":"Een opdracht die enkel onderworpen is aan de Belgische bekendmaking wordt bekendgemaakt in het Bulletin der Aanbestedingen."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"<KB 2018-04-15/01, art. 37, 003; Inwerkingtreding : 28-04-2018>"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-09d4768f0e7d44a2ce2b7965","quote":"Inwerkingtreding : 30 juni 2017"}],"actor":{"text":"The contracting authority that has learnt of the unavailability of the electronic platforms of art. 14 § 7 of the Act.","evidenceIds":["e1"]},"action":{"text":"May postpone the deadline date and time for requests to participate or tenders; if it does, publishes an adjusted notice with the new date for submitting requests to participate or tenders.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The authority has learnt ('kennis heeft gekregen') that the electronic platforms of art. 14 § 7 of the Act are unavailable; the decision to postpone is optional ('kan beslissen').","evidenceIds":["e1"]},{"text":"Scope: a public contract within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); art. 57 does not apply to contracts of limited value under chapter 7 of title 2 of the Act, to which only arts. 6, 7 and 124 apply (art. 4 § 3). Art. 4 § 2 lists art. 57 among the articles that apply to social and other specific services when the listed procedures are used.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Without prejudice to art. 8 § 1, third paragraph (a contract subject only to Belgian publication is published in the Bulletin der Aanbestedingen).","evidenceIds":["e2","e6"]}],"timing":[{"text":"Postponement of at least six days below the threshold for European publication and at least eight days at or above it; the adjusted notice follows the postponement.","evidenceIds":["e2","e3"]},{"text":"The decree entered into force on 30 June 2017; the words 'de limietdatum en het limietuur' in § 1 were inserted by the royal decree of 15 April 2018, art. 37, in force 28 April 2018 according to the Justel annotation.","evidenceIds":["e5","e4"]}],"quantities":[{"text":"At least six days (below the European threshold) or eight days (at or above it).","evidenceIds":["e2"]}],"limitations":["Passages: p-3fcf0ecd5529ef9c9db6d5db (art. 57), p-75eaaf94e46e3ca9e5eb684e (art. 4), p-351f92c1e3f526e24fbc3238 (art. 8), p-09d4768f0e7d44a2ce2b7965 (Justel header).","Source: royal decree of 18 April 2017 on the award of public contracts in the classic sectors, archived Justel consolidated Dutch text (published 9 May 2017, 'Inwerkingtreding : 30 juni 2017', text updated to 14 January 2026). Justel pages carry no version dates; amendments after 14 January 2026 and the wording in force for a given contract notice were not verified. The extraction garbles 'vóór' and the section sign as U+FFFD; quotes stop before them.","The Report to the King on the decree (published in the archived Official Gazette edition of 9 May 2017, flemish-lez-annex-gazette-2017-05-09, passage p-10318b81c60a49cca876c68a; that edition is registered as the Flemish low-emission-zone annex) explains the 2017 original wording, including 'au plus tard le quatrième jour de calendrier précédant la date de l'ouverture des offres' and that the authority must have learnt of the unavailability 'de quelque manière'. It is explanatory, not binding; the operative art. 57 is quoted here instead.","Whether the authority is obliged to postpone was not determined: the text says it 'can' decide. Art. 14 § 7 of the Act (the platforms) was not read for this record. Late paper tenders under § 2 are the separate record lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13.","Applies only to public contracts within the classic-sector award rules; the contracting authority, the procedure and the estimated value of the specific tender decide. Private works for private clients are outside it; the contract documents of each tender and the procedure chosen must be read. Not legal advice.","For Flie: no behaviour; Flie does not submit tenders.","LR5 improvement 2026-12-16: split from the compound record lk-ff57c2ff-4f86-4a79-abbc-eb96e6bb407f, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined art. 57 § 1 (postponement after platform unavailability) and § 2 (late paper tenders), rules with different triggers and consequences, and rested the four-day boundary on the Report to the King; this record states only § 1 (postponement, the adjusted notice and the reservation of art. 8 § 1, third paragraph), quoted from the operative art. 57, with the decree's scope (art. 4). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ff57c2ff-4f86-4a79-abbc-eb96e6bb407f","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 57 § 1 (postponement after platform unavailability)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 57, Art. 8, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13

- inputSha256: `17edb165ecf6dfcda4ee6e1b5ad36c0b510dd6d692ded49dd740e0845c185c6a`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-78ec4dd4e4fe5c15c3d4c461 (context), public-procurement-award-royal-decree-2017-04-18/p-3fcf0ecd5529ef9c9db6d5db (cited), public-procurement-award-royal-decree-2017-04-18/p-6503e330f660f2f9672f0439 (context), public-procurement-award-royal-decree-2017-04-18/p-6477f7f6a96f1bc904b7ec7b (context), public-procurement-award-royal-decree-2017-04-18/p-09d4768f0e7d44a2ce2b7965 (cited), public-procurement-award-royal-decree-2017-04-18/p-67ca64ddbc869416ca1fb16d (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13","kind":"deadline","title":"Public tenders, late paper tenders (royal decree of 18 April 2017, art. 57 § 2): for contracts for which the electronic platforms are not used under art. 14 § 2 of the Public Procurement Act, a tender received late is accepted provided the contracting authority has not yet concluded the contract and the tender was sent by registered consignment at the latest four days before the date of the opening of tenders","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"Voor de opdrachten waarvoor geen gebruik wordt gemaakt van de elektronische platformen overeenkomstig artikel 14, "},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"wordt een laattijdig ontvangen offerte aanvaard voor zover de aanbestedende overheid de opdracht nog niet heeft gesloten"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"en de offerte ten laatste vier dagen v"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"de datum van de opening van de offertes als aangetekende zending is verzonden."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-09d4768f0e7d44a2ce2b7965","quote":"Inwerkingtreding : 30 juni 2017"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-09d4768f0e7d44a2ce2b7965","quote":"Inwerkingtreding : 30 juni 2017"}],"actor":{"text":"The contracting authority receiving a late tender, and the tenderer who sent it.","evidenceIds":["e2"]},"action":{"text":"Accepts a tender received late where both conditions are met.","evidenceIds":["e2"]},"conditions":[{"text":"The contract is one for which the electronic platforms are not used, in accordance with art. 14 § 2 of the Act.","evidenceIds":["e1"]},{"text":"The authority has not yet concluded the contract, and the tender was sent by registered consignment at the latest four days before the date of the opening of tenders.","evidenceIds":["e2","e3","e4"]},{"text":"Scope: a public contract within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); art. 57 does not apply to contracts of limited value under chapter 7 of title 2 of the Act, to which only arts. 6, 7 and 124 apply (art. 4 § 3). Art. 4 § 2 lists art. 57 among the articles that apply to social and other specific services when the listed procedures are used.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Registered consignment sent at the latest four days before the date of the opening of tenders; the decree entered into force on 30 June 2017.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"Four days before the opening of tenders.","evidenceIds":["e3","e4"]}],"limitations":["Passages: p-3fcf0ecd5529ef9c9db6d5db (art. 57), p-75eaaf94e46e3ca9e5eb684e (art. 4), p-09d4768f0e7d44a2ce2b7965 (Justel header).","Source: royal decree of 18 April 2017 on the award of public contracts in the classic sectors, archived Justel consolidated Dutch text (published 9 May 2017, 'Inwerkingtreding : 30 juni 2017', text updated to 14 January 2026). Justel pages carry no version dates; amendments after 14 January 2026 and the wording in force for a given contract notice were not verified. The extraction garbles 'vóór' and the section sign as U+FFFD; quotes stop before them.","The Report to the King on the decree (published in the archived Official Gazette edition of 9 May 2017, flemish-lez-annex-gazette-2017-05-09, passage p-10318b81c60a49cca876c68a; that edition is registered as the Flemish low-emission-zone annex) explains the 2017 original wording, including 'au plus tard le quatrième jour de calendrier précédant la date de l'ouverture des offres' and that the authority must have learnt of the unavailability 'de quelque manière'. It is explanatory, not binding; the operative art. 57 is quoted here instead. The operative text says 'vier dagen vóór'; how the four days are counted (calendar days, as the Report says in French) is not stated in the operative text itself.","When art. 14 § 2 of the Act allows tenders without electronic platforms was not read for this record. Postponement after platform unavailability (§ 1) is the separate record lk-9192c3c5-f45d-4174-b8c1-b70a9323a029. The quoted four-day boundary is split at the garbled 'vóór'.","Applies only to public contracts within the classic-sector award rules; the contracting authority, the procedure and the estimated value of the specific tender decide. Private works for private clients are outside it; the contract documents of each tender and the procedure chosen must be read. Not legal advice.","For Flie: no behaviour; Flie does not submit tenders.","LR5 improvement 2026-12-16: split from the compound record lk-ff57c2ff-4f86-4a79-abbc-eb96e6bb407f, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined art. 57 § 1 (postponement after platform unavailability) and § 2 (late paper tenders), rules with different triggers and consequences, and rested the four-day boundary on the Report to the King; this record states only § 2 (acceptance of a late tender sent by registered consignment), quoted from the operative art. 57, with the decree's scope (art. 4). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ff57c2ff-4f86-4a79-abbc-eb96e6bb407f","evidenceIds":["e2"],"note":"Atomic successor: art. 57 § 2 (late tenders sent by registered consignment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 57, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a

- inputSha256: `23ceba2a59b138a08732d3fd4f6942ec70956d00e3b6a188ae0cf2ed9aba2bc4`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-7e6afc9f2d309c35ccf3c8ec (context), royal-decree-2001-01-25/p-12054195befbcb4ab8dd20e4 (cited), royal-decree-2001-01-25/p-a6b12989051b9871e14a1cd4 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a","kind":"obligation","title":"Royal decree of 25 January 2001 art. 16 § 1: the principal may call for candidates for the realisation coordinator with a specification drawn up specifically for the coordination task; a principal that calls for candidates with the specification drawn up for the works contract instead must describe all coordination tasks in a separate item of that specification","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-12054195befbcb4ab8dd20e4","quote":"Art. 16. § 1. De opdrachtgever kan een oproep doen tot kandidaten voor de functie van coördinator-"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-12054195befbcb4ab8dd20e4","quote":"De opdrachtgever die evenwel een oproep tot kandidaten voor de functie van coördinator-verwezenlijking doet"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-12054195befbcb4ab8dd20e4","quote":"aan de hand van een voor de opdracht van de werken opgesteld bestek, moet alle taken in verband met de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-12054195befbcb4ab8dd20e4","quote":"coördinatieopdracht beschrijven in een afzonderlijke post van dit bestek."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"A principal (opdrachtgever) that calls for candidates for the function of realisation coordinator.","evidenceIds":["e1","e2"]},"action":{"text":"May use a specification drawn up specifically for the coordination task (permission, art. 16 § 1, first paragraph); if it uses the specification drawn up for the works contract instead, it must describe all tasks of the coordination assignment in a separate item of that specification.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The duty to use a separate item applies only where the call for candidates is made with the specification drawn up for the works contract.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-12054195befbcb4ab8dd20e4 (art. 16 § 1).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-c287f070-7a7e-4a7d-9013-24f6ed77944c, which the final reviews run-lr5-opus-w2-finF2-a and -b found to bundle the design and realisation appointments, the art. 16 § 1 permission, the art. 16 § 2 prohibition and a duplicate of the art. 14 trigger; this record states art. 16 § 1 only: a permission with its own condition. The original keeps its text and history.","Art. 16 § 1 sits in section III, subsection II (coordination of the realisation); whether it also governs calls for candidates on section II sites is not stated in this paragraph and is not stated here. The appointment duty itself is lk-3f2a5045-aaa5-4cd8-991a-866a61859b51.","For Flie: a quote or work order for a coordinator-required site could carry the coordination as a separate line item when the company itself bids for the coordination task.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c287f070-7a7e-4a7d-9013-24f6ed77944c","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: the art. 16 § 1 call for candidates."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c660fc9-e689-480d-b878-5a2caaebc3eb

- inputSha256: `435eda8af64bdc6d95d44c96965f98531563fbd533941c0ff1eae61b4399b173`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-2b0ced39872dcafd6ed0587d (context), royal-decree-2001-01-25/p-9cb2071bf41fe9e9ee327f83 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (cited), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c660fc9-e689-480d-b878-5a2caaebc3eb","kind":"exception","title":"Royal decree of 25 January 2001 art. 2: the temporary or mobile sites rules apply to the listed construction and civil-engineering works (from excavation to maintenance, painting, cleaning and finishing) but not to extractive drilling, to the assembly of installations (except utility lines and foundations, concrete, masonry and load-bearing structures) or to works by a single contractor in an establishment where the client employs workers, to which only section VI applies","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"Art. 2. § 1. Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"16° onderhouds-, schilder- en reinigingswerken;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6b6a8712294abc2b1d4bb171","quote":"18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"1° de boor- en winningswerkzaamheden in de winningsindustrieën;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Principals, design and execution managements, contractors and coordinators at places where construction or civil-engineering works are carried out.","evidenceIds":["e1"]},"action":{"text":"The decree applies to temporary or mobile construction sites, the places where the eighteen listed kinds of works are carried out, including maintenance, painting and cleaning and the related finishing works.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Not applicable to drilling and extraction in the extractive industries, nor to the assembly of installations and interventions on them, except utility-line works of § 1, 6° and works on foundations, concrete, masonry and load-bearing structures.","evidenceIds":["e4","e5","e6"]},{"text":"Works carried out by one single contractor in an establishment where the principal employs workers are excluded, but section VI (provisions for all sites: prior notice, post-intervention file transfer, contractors' duties including basic safety training) still applies to them.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2); context passages p-9cb2071bf41fe9e9ee327f83 and p-6b6a8712294abc2b1d4bb171 (art. 2 § 1).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: whether a client's site is a temporary or mobile construction site is the company's classification; Flie can store it per site and use it to show the related documents, never to decide it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c418de1-51d6-4750-963c-84a9276473ef

- inputSha256: `bd9f414aaa8b7e750e5de0b64c8b1380b1b5f38d7e38a685c213ddc9dddaa29d`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-ee4d5393531a2aa2305ff2cb (context), royal-decree-2001-01-25/p-e8cb313977550c4d27c88053 (cited), royal-decree-2001-01-25/p-812995b097f33e6cce53d502 (cited), royal-decree-2001-01-25/p-dd0c419931ba278b48d23e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c418de1-51d6-4750-963c-84a9276473ef","kind":"threshold","title":"Royal decree of 25 January 2001 art. 26 § 1: on sites that need a coordinator, a safety and health plan is always required where listed dangerous works are done: burial, sinking or falls with particularly increased risk (trenches deeper than 1.20 m, near quicksand or silt, fall height of 5 m or more), particular chemical or biological agents, ionising radiation zones, work near high-voltage lines or pipes at 15 bar or more, drowning risk, underground and tunnel works, diving, overpressure, explosives and assembly of heavy prefabricated elements","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"Art. 26. § 1. Ongeacht de voorziene preventiemaatregelen, is het opstellen en bijhouden van een veiligheids- en"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"1° werkzaamheden, zoals bedoeld in het tweede lid, die de werknemers aan gevaren van bedelving, wegzinken"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"2° werkzaamheden die de werknemers blootstellen aan chemische of biologische agentia die een bijzonder"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"3° elk werk met ioniserende stralingen waarvoor de aanwijzing van gecontroleerde of bewaakte zones zoals"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"4° werkzaamheden in de nabijheid van elektrische hoogspanningslijnen of -kabels (of van leidingen onder een"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"inwendige druk van 15 bar of meer);"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"5° werkzaamheden die de werknemers blootstellen aan een risico op verdrinking;"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"6° ondergrondse werken en tunnelwerken;"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"7° werkzaamheden met duikuitrusting;"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"8° werkzaamheden onder overdruk;"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"9° werkzaamheden waarbij springstoffen worden gebruikt;"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"10° werkzaamheden in verband met de montage of demontage van (zware) geprefabriceerde elementen."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-812995b097f33e6cce53d502","quote":"a) het graven van sleuven of putten van meer dan 1,20 m diepte en het werken aan of in deze putten;"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-812995b097f33e6cce53d502","quote":"b) het werken in de onmiddellijke nabijheid van materialen zoals drijfzand of slib;"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-812995b097f33e6cce53d502","quote":"c) het werken met een valgevaar van een hoogte van 5 m of meer."},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"gezondheidsplan steeds verplicht voor de tijdelijke of mobiele bouwplaatsen (waarvoor een coördinator-ontwerp"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-e8cb313977550c4d27c88053","quote":"<KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"Parties responsible for the safety and health plan on a temporary or mobile site for which a design or realisation coordinator must be appointed.","evidenceIds":["e16"]},"action":{"text":"Draw up and keep a safety and health plan, whatever prevention measures are foreseen, where one or more of the listed works are carried out.","evidenceIds":["e1","e16"]},"conditions":[{"text":"Listed works: burial, sinking or falling hazards particularly increased by the nature of the work, the processes or the environment; chemical or biological agents with a particular risk; ionising radiation requiring controlled or supervised zones; work near high-voltage lines or cables or pipes under internal pressure of 15 bar or more; drowning risk; underground and tunnel works; diving; overpressure; explosives; assembly or disassembly of heavy prefabricated elements.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Particularly increased hazards include in particular: trenches or pits deeper than 1.20 m and working in or at them; working right next to quicksand or silt; a fall height of 5 m or more.","evidenceIds":["e13","e14","e15"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passages p-e8cb313977550c4d27c88053 and p-812995b097f33e6cce53d502 (art. 26 § 1).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","The same list drives the prior notice of art. 45, 1° (dangerous works lasting more than five working days); see the P1-059 proposition on arts. 45 to 47.","For Flie: a work type or site could carry 'art. 26 § 1 works' flags (for example trench depth over 1.20 m, fall height 5 m or more) entered by the office, to suggest the related documents; Flie does not classify works by itself.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 26. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb

- inputSha256: `f90568fbc524b064c8d4b41d3076c12d4020049abe02ff2a89d73d1ca9e4db80`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-f5e155fedd2591854bfb6a15 (context), royal-decree-2001-01-25/p-58fc689bfb0dffd26eb4cff0 (cited), royal-decree-2001-01-25/p-ab35b7a3a88512572e56100f (cited), royal-decree-2001-01-25/p-8e8fd66aa88ff6879675d7fd (cited), royal-decree-2001-01-25/p-f2800787ef348e3616fa1e11 (context), royal-decree-2001-01-25/p-886a9a79f5a082b9ffd4d555 (context), royal-decree-2001-01-25/p-b6d49fe1bf5f9c3b0768ee3d (cited), royal-decree-2001-01-25/p-2746455fe2d39b6670b710f1 (cited), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (context), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (cited), royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 31 to 33 and annex I part B: the coordination journal is compulsory on section III coordinator sites (on art. 26 § 3 sites the coordinator may limit it to written notices of breaches of prevention principles); it may be combined with the site diary and its entries must be on numbered pages or recorded by technical means that make deleting them impossible; it lists parties with their intervention times, planned worker numbers and duration, contractors' countersigned remarks, shortcomings and accidents","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"Art. 31. <KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek is verplicht"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"op alle tijdelijke of mobiele bouwplaatsen bedoeld in afdeling III waarvoor een coördinator-ontwerp of een"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"coördinatiedagboek beperken tot het schriftelijk in kennis stellen van de betrokkenen van hun eventuele"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-ab35b7a3a88512572e56100f","quote":"afzonderlijk document of een geheel van afzonderlijke documenten zijn; het mag ook gecombineerd worden met"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ab35b7a3a88512572e56100f","quote":"het dagboek der werken of met andere documenten die een gelijkaardige functie hebben."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8fd66aa88ff6879675d7fd","quote":"worden vermeld op genummerde bladzijden of geregistreerd aan de hand van een geschikt technologisch middel"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8fd66aa88ff6879675d7fd","quote":"derwijze dat de verwijdering van de vermelde gegevens of bemerkingen onmogelijk is."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"1° de namen en adressen van de tussenkomende partijen, het ogenblik van hun tussenkomst op de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"bouwplaats en voor ieder van hen, het voorziene aantal op de bouwplaats tewerk te stellen werknemers evenals"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"4° de opmerkingen van de aannemers, aangevuld met het visum van de betrokken partijen;"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"6° de tekortkomingen van de tussenkomende partijen ten opzichte van de algemene preventiebeginselen, de"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"8° de ongevallen."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-b6d49fe1bf5f9c3b0768ee3d","quote":"de voorziene duur van de werken;"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-58fc689bfb0dffd26eb4cff0","quote":"<KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-ab35b7a3a88512572e56100f","quote":"<KB 2005-01-19/31, art. 26, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8fd66aa88ff6879675d7fd","quote":"<KB 2005-01-19/31, art. 27, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"Coordinator (design or realisation) of a section III site, who keeps the journal; contractors whose remarks are entered.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps a coordination journal on every section III site for which a coordinator must be appointed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The journal may be one document or a set of documents and may be combined with the site diary (dagboek der werken) or similar documents.","evidenceIds":["e4","e5"]},{"text":"Data and remarks are entered on numbered pages or recorded by a suitable technological means so that removing them is impossible.","evidenceIds":["e6","e7"]},{"text":"Content (annex I part B) includes the parties' names and addresses, when they intervene, the planned number of workers and the planned duration for each, decisions and events, remarks to parties, contractors' remarks countersigned by the parties concerned, shortcomings of parties, coordination-structure reports and accidents.","evidenceIds":["e8","e9","e13","e10","e11","e12"]}],"exceptions":[{"text":"On section III sites that are also art. 26 § 3 sites, the coordinator may limit the journal to notifying the parties in writing of conduct, acts, choices or omissions contrary to the general prevention principles.","evidenceIds":["e3"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned passage p-58fc689bfb0dffd26eb4cff0 (art. 31); context passages p-ab35b7a3a88512572e56100f (art. 32), p-8e8fd66aa88ff6879675d7fd (art. 33), p-b6d49fe1bf5f9c3b0768ee3d and p-2746455fe2d39b6670b710f1 (annex I part B).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Retention period of the journal is not set in these articles.","For Flie: the journal is the coordinator's instrument. If Flie's site diary is offered for combined use, entries must be append-only with corrections as new entries (no deletion), which matches Flie's one-timeline and audit rules; this is a design note, not a claim that Flie's diary qualifies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 72, Art. 31, Art. 32, Art. 33. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a609598-df6a-4af9-9eee-60cacd8569bf

- inputSha256: `59f45e6e9efa99c0cf3670dca54245bdfe1a21228aa45bab246da0884d8a0fee`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-8e8fd66aa88ff6879675d7fd (context), royal-decree-2001-01-25/p-f2800787ef348e3616fa1e11 (cited), royal-decree-2001-01-25/p-ec01fcd5b4b81d5e5afef075 (cited), royal-decree-2001-01-25/p-4203834ee45e15cb545bc0d9 (cited), royal-decree-2001-01-25/p-5e324b82e324730c55502589 (context), royal-decree-2001-01-25/p-b6d49fe1bf5f9c3b0768ee3d (context), royal-decree-2001-01-25/p-2746455fe2d39b6670b710f1 (cited), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (cited), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (context), royal-decree-2001-01-25/p-c102da4addf8965aeeecc3d4 (context), royal-decree-2001-01-25/p-8223994ab218d6a347a74ffe (cited), royal-decree-2001-01-25/p-82e001d2f840f07d46047a4c (context), royal-decree-2001-01-25/p-0b47b8d2936ffbaf6b226cc4 (context), royal-decree-2001-01-25/p-5276170001d49793ec39ac4d (cited), royal-decree-2001-01-25/p-2508d05341e3fad7107fc743 (context), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-7c382cb9ff13a4bfe59dbd07 (cited), royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a609598-df6a-4af9-9eee-60cacd8569bf","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 34 to 36 and annex I part C: a post-intervention file is compulsory on all sites of sections II, III and V; on section III sites (except art. 26 § 3 sites) it holds structural and essential elements, the nature and location of detectable or hidden hazards such as built-in utility lines, as-built plans, architectural, technical and organisational elements for maintenance, information for later works, justification of choices and identification of materials; other sites use the shorter content (structure, hazards, as-built plans, materials)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-f2800787ef348e3616fa1e11","quote":"verplicht op alle tijdelijke of mobiele bouwplaatsen waar de bepalingen van de afdelingen II, III en V op van"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-ec01fcd5b4b81d5e5afef075","quote":"bouwplaatsen bedoeld in afdeling III, met uitzondering van deze vermeld in artikel 36, beantwoordt de inhoud van"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-ec01fcd5b4b81d5e5afef075","quote":"het postinterventiedossier aan de bijlage I, deel C, afdeling I."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-4203834ee45e15cb545bc0d9","quote":"aan de bijlage I, deel C, afdeling II."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"1° de informatie betreffende de structurele en essentiële elementen van het bouwwerk;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"5° de informatie voor de uitvoerders van te voorziene latere werkzaamheden, inzonderheid de herstelling,"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"7° de identificatie van de gebruikte materialen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-8fe690d4d0eedaf156ac250f","quote":"4° de identificatie van de gebruikte materialen."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-8fe690d4d0eedaf156ac250f","quote":"ingewerkte nutsleidingen;"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"6° hij opent het postinterventiedossier, houdt het bij en vult het aan;"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"5° hij opent het coördinatiedagboek en postinterventiedossier, houdt ze bij en vult ze aan (...);"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-7c382cb9ff13a4bfe59dbd07","quote":"§ 2. Het in § 1 bedoelde postinterventiedossier wordt opgesteld door de opdrachtgever of door een door hem"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"4° de architecturale, technische en organisatorische elementen in verband met de verwezenlijking, de"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-2746455fe2d39b6670b710f1","quote":"6° de relevante verantwoording van de keuzen in verband met onder andere de toegepaste"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-f2800787ef348e3616fa1e11","quote":"<KB 2005-01-19/31, art. 28, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-ec01fcd5b4b81d5e5afef075","quote":"<KB 2005-01-19/31, art. 29, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-4203834ee45e15cb545bc0d9","quote":"<KB 2005-01-19/31, art. 30, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"<KB 2005-01-\n19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Design coordinators, who open and keep the file (sections II and III, arts. 4sexies, 6° and 11, 5°), or the principal or a third party it appoints (section V, single contractor, art. 43 § 2).","evidenceIds":["e1","e12","e13","e14"]},"action":{"text":"A post-intervention file is drawn up for every site to which sections II, III or V apply.","evidenceIds":["e1"]},"conditions":[{"text":"Section III sites other than those of art. 36: full content of annex I part C section I (structural and essential elements; nature and location of detectable or hidden hazards, in particular built-in utility lines; as-built plans; architectural, technical and organisational elements on realisation, upkeep and maintenance; information for those doing later works such as repair, replacement or dismantling; justification of choices of methods, techniques and materials; identification of materials used).","evidenceIds":["e2","e3","e5","e6","e7","e8","e9","e15","e16"]},{"text":"Sections II and V sites and section III sites that are art. 26 § 3 sites: shorter content of annex I part C section II (structure, hazards including built-in utility lines, as-built plans, materials).","evidenceIds":["e4","e11","e10"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned passage p-ec01fcd5b4b81d5e5afef075 (art. 35); context passages p-f2800787ef348e3616fa1e11 (art. 34), p-4203834ee45e15cb545bc0d9 (art. 36), p-2746455fe2d39b6670b710f1 and p-8fe690d4d0eedaf156ac250f (annex I part C). Added in second reading: p-8223994ab218d6a347a74ffe (art. 4sexies), p-5276170001d49793ec39ac4d (art. 11) and p-7c382cb9ff13a4bfe59dbd07 (art. 43 § 2) for who draws up the file; the realisation coordinator completes it (arts. 4quinquiesdecies, 4° and 22, not quoted).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Transfer to new owners and availability for later works are in arts. 48 to 49bis (not in this package).","For Flie: as-built photos and the location of built-in utilities recorded by a contractor are inputs the coordinator may need for this file; Flie could export a site's documents for that purpose. The file itself is not Flie's record.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e17","e18","e19","e20","e21","e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 34, Art. 35, Art. 36, Art. 4sexies, Art. 11, Art. 72, Art. 43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61

- inputSha256: `0dcb5e3af2a0bfde67bf6113d717fda27e3be15dda4c5410a99ac8d6e274bd11`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-5e324b82e324730c55502589 (context), royal-decree-2001-01-25/p-3658e30d30a2859f039c6af3 (cited), royal-decree-2001-01-25/p-1c14244cc5960dbbcc29af9f (cited), royal-decree-2001-01-25/p-55122d9a2c2368899122d74b (context), royal-decree-2001-01-25/p-c45fc1b526c642babae0fed1 (context), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (cited), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (context), royal-decree-2001-01-25/p-2746455fe2d39b6670b710f1 (context), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (cited), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61","kind":"threshold","title":"Royal decree of 25 January 2001 arts. 37 and 40: a coordination structure, chaired by the realisation coordinator, is set up on every site where the presumed volume exceeds 5,000 man-days or the estimated total price exceeds EUR 2,500,000 excluding VAT (indexed, base pivot index 107.30), and at least three contractors work at the same time; on other sites the principal organises one on the coordinator's reasoned request","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-3658e30d30a2859f039c6af3","quote":"Art. 37. Een coördinatiestructuur wordt opgericht op alle bouwplaatsen waarvan, hetzij, het vermoedelijk"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-3658e30d30a2859f039c6af3","quote":"werkvolume meer dan 5 000 mandagen bedraagt, hetzij de totale prijs van de werken, geschat door de"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-3658e30d30a2859f039c6af3","quote":"bouwdirectie belast met het ontwerp, 2 500 000 EUR, BTW niet meegerekend overschrijdt, en waar ten minste"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-3658e30d30a2859f039c6af3","quote":"drie aannemers gelijktijdig werken uitvoeren."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-3658e30d30a2859f039c6af3","quote":"(Het in vorig lid vermeld bedrag wordt gekoppeld aan het indexcijfer van de consumptieprijzen overeenkomstig"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1c14244cc5960dbbcc29af9f","quote":"De basisspilindex bedraagt 107,30.)"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1c14244cc5960dbbcc29af9f","quote":"Op het gemotiveerd verzoek van de coördinator-verwezenlijking organiseert de opdrachtgever een"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a2bab809481e2feeaeecc42e","quote":"Art. 40. De coördinator-verwezenlijking zit de coördinatiestructuur voor."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8fe690d4d0eedaf156ac250f","quote":"3° de aanwezige aannemers of hun vertegenwoordigers;"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1c14244cc5960dbbcc29af9f","quote":"<KB 2005-01-19/31, art. 31, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Principal, realisation coordinator and contractors present on a large site.","evidenceIds":["e1","e8","e9"]},"action":{"text":"Set up a coordination structure, chaired by the realisation coordinator, on every site where either the presumed volume exceeds 5,000 man-days or the total price estimated by the design management exceeds EUR 2,500,000 excluding VAT, and at least three contractors work at the same time.","evidenceIds":["e1","e2","e3","e4","e8"]},"conditions":[{"text":"The amount is linked to the consumer price index (base pivot index 107.30).","evidenceIds":["e5","e6"]},{"text":"Members include the present contractors or their representatives (annex I part D).","evidenceIds":["e9"]}],"exceptions":[{"text":"On other sites the principal organises a coordination structure on the realisation coordinator's reasoned request.","evidenceIds":["e7"]}],"quantities":[{"text":"More than 5,000 man-days or more than EUR 2,500,000 excluding VAT (indexed), and at least 3 contractors simultaneously.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned passage p-3658e30d30a2859f039c6af3 (art. 37); context passages p-1c14244cc5960dbbcc29af9f, p-a2bab809481e2feeaeecc42e (art. 40) and p-8fe690d4d0eedaf156ac250f (annex I part D).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","The current indexed amount was not computed or verified.","For Flie: a company working on such a site may be asked to send a representative to structure meetings; such meetings could appear in planning as site events.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4, Art. 37, Art. 40, Art. 72. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5d9eab7-449f-447f-a8af-c59e57b88337

- inputSha256: `000d950253a50a34e840917bbcab34be8a89dd0e18dd3843bee6b8c9b67cd2d9`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-93ef710549dbb421bd71f71e (context), royal-decree-2001-01-25/p-0c7d82b1610b5e55622f4b02 (cited), royal-decree-2001-01-25/p-2d8ef1a82ce644a9fe965346 (cited), royal-decree-2001-01-25/p-8cd18be837c0324bcaffcc77 (cited), royal-decree-2001-01-25/p-924ca04c8059d3f6b78bc6a8 (cited), royal-decree-2001-01-25/p-230ccca91d6f48cb49907e8e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5d9eab7-449f-447f-a8af-c59e57b88337","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 4, 4bis and 4ter: on sites of a structure under 500 m² where at least two contractors work at the same time or one after another, the design management appoints one design coordinator during the design study unless it is certain only one contractor will work; an employer-principal may take over this duty; project design may not start or continue without the coordinator; the qualifications depend on whether an architect is legally required","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-0c7d82b1610b5e55622f4b02","quote":"totale oppervlakte kleiner is dan 500 m2 en waar werken worden uitgevoerd door ten minste twee aannemers,"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"zekerheid vaststaat dat de werken op de tijdelijke of mobiele bouwplaats door één enkele aannemer zullen"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"worden uitgevoerd, stelt de bouwdirectie belast met het ontwerp tijdens de studiefase van het ontwerp van het"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"(In afwijking van vorig lid mag een opdrachtgever die werkgever is, de verplichting van de bouwdirectie belast"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"Indien het ontwerp van het bouwwerk de medewerking van een architect wettelijk vereist, wordt de functie van"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"2° hetzij een bouwdirectie belast met de uitvoering of een aannemer die voldoen aan de bepalingen van, al"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-924ca04c8059d3f6b78bc6a8","quote":"het ontwerp mag de uitwerking van het project niet aanvatten of verder zetten, zolang de coördinator-ontwerp"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-2d8ef1a82ce644a9fe965346","quote":"§ 2. Het bouwen en het afbreken van bouwwerken opgenomen in de lijst vastgesteld in de bijlage V zijn van de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"3° hetzij een coördinator-verwezenlijking met een continue praktische beroepservaring van ten minste drie jaar"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-8cd18be837c0324bcaffcc77","quote":"<KB 2006-03-22/45, art. 1, 006;\nInwerkingtreding : 22-04-2006>"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-0c7d82b1610b5e55622f4b02","quote":"<KB 2005-01-19/31, art. 3, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-924ca04c8059d3f6b78bc6a8","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"Design management (bouwdirectie belast met het ontwerp), or an employer-principal who takes over its duty, for a site of section II.","evidenceIds":["e3","e4"]},"action":{"text":"Appoints one design coordinator during the study phase of the design, unless it is certain that the works will be carried out by one single contractor; does not start or continue the project design until the coordinator is appointed.","evidenceIds":["e2","e3","e7"]},"conditions":[{"text":"Section II covers sites of structures with a total area under 500 m² where at least two contractors intervene at the same time or one after another; building or demolishing the structures of annex V (bridges, tunnels, towers, chimneys and similar) is excluded from section II.","evidenceIds":["e1","e8"]},{"text":"Where the design legally requires an architect, the coordinator must be an architect or coordinator meeting art. 65ter § 1, or a realisation coordinator with at least three years' continuous practical experience as realisation coordinator who also meets art. 65ter § 1; where no architect is required, also an execution management or contractor meeting art. 65quater § 2 or 65quinquies, 3°.","evidenceIds":["e5","e9","e6"]}],"exceptions":[{"text":"An employer-principal may take the design management's obligation upon itself and then fulfils all its duties under this subsection.","evidenceIds":["e4"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-8cd18be837c0324bcaffcc77 (art. 4bis); context passages p-0c7d82b1610b5e55622f4b02 and p-2d8ef1a82ce644a9fe965346 (art. 4) and p-924ca04c8059d3f6b78bc6a8 (art. 4ter).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: Flie is not a coordination tool and does not decide whether a coordinator is needed. Site records could hold the coordinator's name and contract dates as the company's own data, and planning could warn the office if a second contractor is added to a single-contractor site.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-04-22","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4bis, Art. 4, Art. 4ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b

- inputSha256: `6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68`
- dependencyDigests: `{"lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6": "150177cf5496ba150f4f6bf8552d126430f4816d29a01760d711ae0acfc23b1c"}`
- passages: royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (cited), royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (context), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 §§ 1 and 2: on a site where one single contractor carries out the works (section V), the principal hands the contractor a copy of the safety and health plan where art. 4octies or 13 applies; where the structure is for professional, profit-making or commercial use, the principal also complies with the plan's provisions that apply to it as principal (where art. 4octies or 13 applies), ensures the contractor receives the necessary information on the well-being risks at the place of the works, and, in an employer's establishment, ensures the activities are coordinated and there is cooperation with the contractor, or otherwise coordinates and cooperates itself; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-b27006bf5fe25ee48ff5b273","quote":"Art. 42. § 1. Bij de toepassing van (de artikelen 4octies of 13) is de opdrachtgever ertoe gehouden een"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-b27006bf5fe25ee48ff5b273","quote":"exemplaar van het veiligheids- en gezondheidsplan aan de aannemer over te maken."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"1° bij de toepassing van (de artikelen 4octies of 13), de bepalingen van het veiligheids- en gezondheidsplan die"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"2° erover te waken dat de aannemer de nodige informatie ontvangt met betrekking tot de risico's inzake het"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"4° in de andere dan de onder 3° bedoelde gevallen, de activiteiten op de plaats van uitvoering van de werken te"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-b27006bf5fe25ee48ff5b273","quote":"<KB 2005-01-19/31, art.\n33, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The principal (opdrachtgever) of a site where one single contractor carries out the works.","evidenceIds":["e1","e3","e8","e9"]},"action":{"text":"Hand the contractor a copy of the safety and health plan (§ 1, where art. 4octies or 13 applies); and, where § 2 applies: 1° where art. 4octies or 13 applies, comply with the provisions of the plan that apply to it as principal; 2° ensure the contractor receives the necessary information on the well-being risks of the persons concerned at the place where the works are carried out; 3° if the works are carried out in an establishment of an employer, ensure the activities at the place of the works are coordinated and that there is cooperation with the contractor on the safety and health measures; 4° in other cases, coordinate those activities and cooperate with the contractor itself.","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e8","e9"]},{"text":"§ 1 and § 2, 1° apply where art. 4octies or 13 applies (a coordinator site on which all works are carried out by one contractor).","evidenceIds":["e1","e4"]},{"text":"§ 2 applies where the structure is intended for professional, profit-making or commercial use.","evidenceIds":["e3"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works. § 2, 3° can therefore concern only an employer's establishment in which the principal does not employ workers.","evidenceIds":["e10","e11","e12"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the principal's duties (§§ 1 and 2) only; the contractor's duties (§ 3) and the establishment employer's duty (§ 4) are in their own records, and the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","For Flie: where art. 42 applies, the principal's risk information for the place of work could be stored on the work order and shown to the crew before arrival, as the company's own data; Flie does not decide whether the article applies.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e1","e2","e3","e5","e6","e7"],"note":"Atomic successor: the principal's duties under art. 42 §§ 1 and 2."},{"type":"DEPENDS_ON","target":"lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6","evidenceIds":["e1"],"note":"§ 1 and § 2, 1° apply 'bij de toepassing van (de artikelen 4octies of 13)', the single-contractor regime stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 42, Art. 41, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe

- inputSha256: `dfe4aede5612cddf8138723819e6ec9db77e063068aa63c32dc77695dafb01ea`
- dependencyDigests: `{"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b": "6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68"}`
- passages: royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (cited), royal-decree-2001-01-25/p-9f3653943dfd66a9d9aa70fe (context), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (context), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 § 3: on a site where one single contractor carries out the works (section V), the contractor gives the principal the necessary information on the risks of its works where § 2 applies (structure for professional, profit-making or commercial use) and cooperates in the coordination and cooperation of § 2, 3° and 4°; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"§ 3. De aannemer is ertoe gehouden :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The single contractor (aannemer).","evidenceIds":["e1","e5","e6"]},"action":{"text":"1° Where § 2 applies, give the principal the necessary information on the risks specific to its works; 2° cooperate in the coordination and cooperation referred to in § 2, 3° and 4°.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e5","e6"]},{"text":"Point 1° applies where § 2 applies, that is where the structure is intended for professional, profit-making or commercial use.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the contractor's duties (§ 3) only, which the original recorded as a condition of the principal's duty; the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","For Flie: a construction company acting as the single contractor could keep the risk information it gives the principal as an attachment to the work order; Flie must not present it as proof of compliance.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e2","e3"],"note":"Atomic successor: the contractor's duties under art. 42 § 3."},{"type":"DEPENDS_ON","target":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","evidenceIds":["e2","e3"],"note":"§ 3 applies 'bij toepassing van § 2' and refers to the coordination of § 2, 3° and 4°, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 42, Art. 41, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a75d3fb0-0fbe-41b0-925a-de231cae1166

- inputSha256: `fa3632db167383a873e6dbc18ac41e361ef69a08f3d1e9fdaa762e80fbdfd3c9`
- dependencyDigests: `{"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b": "6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68"}`
- passages: royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (context), royal-decree-2001-01-25/p-9f3653943dfd66a9d9aa70fe (cited), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (context), royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a75d3fb0-0fbe-41b0-925a-de231cae1166","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 § 4: on a site where one single contractor carries out the works (section V) in an employer's establishment and the principal must ensure coordination under § 2, 3°, the employer in whose establishment the works are carried out cooperates in the coordination and cooperation; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-9f3653943dfd66a9d9aa70fe","quote":"§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-9f3653943dfd66a9d9aa70fe","quote":"gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The employer in whose establishment the works are carried out.","evidenceIds":["e1"]},"action":{"text":"Cooperate in the coordination and cooperation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e5","e6"]},{"text":"§ 2, 3° applies: the structure is intended for professional, profit-making or commercial use and the works are carried out in an establishment of an employer.","evidenceIds":["e1","e4","e3"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works. This paragraph can therefore concern only an establishment in which the principal does not employ workers.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the establishment employer's duty (§ 4) only, which the original recorded as a condition of the principal's duty; the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e1","e2"],"note":"Atomic successor: the establishment employer's duty under art. 42 § 4."},{"type":"DEPENDS_ON","target":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","evidenceIds":["e1"],"note":"§ 4 applies 'bij de toepassing van § 2, 3°', the principal's duty stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 42, Art. 41, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e692a37-fa04-48c3-8cc4-e506703c1166

- inputSha256: `255488f6ecb0d5d98fd8005b3128d1ad794af89f455d478a666e61ae30e1001e`
- dependencyDigests: `{"lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9": "074c3a6cdc368560ae1d9d3c6e37213b349be06c780ef3d29871d896784cf57e"}`
- passages: royal-decree-2001-01-25/p-f11a9dd4aa60c311d85790ad (context), royal-decree-2001-01-25/p-03673d47b0730b3e3aeafe67 (cited), royal-decree-2001-01-25/p-623820c552ae4b32b154f967 (cited), royal-decree-2001-01-25/p-1a9b39c769ce1c083b251f97 (cited), royal-decree-2001-01-25/p-2137592871ac992feaa1e6bb (cited), royal-decree-2001-01-25/p-93ef710549dbb421bd71f71e (context), royal-decree-2001-01-25/p-0c7d82b1610b5e55622f4b02 (cited), royal-decree-2001-01-25/p-2d8ef1a82ce644a9fe965346 (cited), royal-decree-2001-01-25/p-8cd18be837c0324bcaffcc77 (context), royal-decree-2001-01-25/p-8b1c726b0d922265b3cde408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e692a37-fa04-48c3-8cc4-e506703c1166","kind":"obligation","title":"Royal decree of 25 January 2001 art. 4nonies: on a section II site (under 500 m², not an annex V structure) whose works are carried out by one single contractor, the art. 4decies duty to appoint one realisation coordinator must be complied with, except in force majeure, as soon as unforeseen circumstances lead the contractor or the principal to call on one or more additional contractors; the duty rests on the art. 4decies duty-holder (the control management, failing one the execution management(s), or an employer-principal that has taken the duty over)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-03673d47b0730b3e3aeafe67","quote":"de tijdelijke of mobiele bouwplaats door één enkele aannemer worden uitgevoerd, moet, behalve in geval van"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-03673d47b0730b3e3aeafe67","quote":"overmacht, de verplichting bedoeld in artikel 4decies worden nageleefd van zodra zich onvoorziene"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-03673d47b0730b3e3aeafe67","quote":"omstandigheden voordoen die de aannemer of de opdrachtgever ertoe aanzetten beroep te doen op één of"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-623820c552ae4b32b154f967","quote":"op de uitvoering één coördinator-verwezenlijking aan."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"§ 2. Bij ontstentenis van een bouwdirectie belast met de controle op de uitvoering valt, de in § 1 bedoelde"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"(§ 2bis. In afwijking van § 1 en § 2, mag een opdrachtgever die werkgever is, de verplichting van de"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-0c7d82b1610b5e55622f4b02","quote":"totale oppervlakte kleiner is dan 500 m2 en waar werken worden uitgevoerd door ten minste twee aannemers,"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-2d8ef1a82ce644a9fe965346","quote":"§ 2. Het bouwen en het afbreken van bouwwerken opgenomen in de lijst vastgesteld in de bijlage V zijn van de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-2137592871ac992feaa1e6bb","quote":"<KB 2006-03-22/45, art. 2, 006; Inwerkingtreding\n: 22-04-2006>"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-03673d47b0730b3e3aeafe67","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-0c7d82b1610b5e55622f4b02","quote":"<KB 2005-01-19/31, art. 3, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The holder of the art. 4decies duty: the control management (bouwdirectie belast met de controle op de uitvoering); failing one, the execution management(s) as set out in art. 4decies § 2; or an employer-principal that has taken the duty over (art. 4decies § 2bis). The contractor and the principal named in art. 4nonies are the parties whose call on extra contractors triggers the duty; art. 4nonies does not make them the duty-holders.","evidenceIds":["e2","e4","e5","e6"]},"action":{"text":"Comply with the art. 4decies duty, that is appoint one realisation coordinator.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The site falls under section II: a structure with a total area under 500 m² where at least two contractors intervene at the same time or one after another, other than the building or demolition of an annex V structure (art. 4 §§ 1 and 2).","evidenceIds":["e7","e8"]},{"text":"The works were being carried out by one single contractor and unforeseen circumstances lead the contractor or the principal to call on one or more additional contractors.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Except in force majeure.","evidenceIds":["e1","e2"]}],"timing":[{"text":"As soon as (van zodra) the unforeseen circumstances arise, not before the start of execution as in art. 4decies § 1.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Passage p-03673d47b0730b3e3aeafe67 (art. 4nonies); context passages p-623820c552ae4b32b154f967 and p-1a9b39c769ce1c083b251f97 (art. 4decies), p-0c7d82b1610b5e55622f4b02 and p-2d8ef1a82ce644a9fe965346 (art. 4).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the section II trigger only, and corrects the actor: the original named the principal and the contractor as duty-holders, while art. 4nonies is passive and refers to the duty of art. 4decies. The original keeps its text and history.","Negative scenario: an annex V structure (for example a pylon) or a site of 500 m² or more is a section III site; there art. 14 and the principal's art. 15 duty apply instead (lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277).","For Flie: adding a subcontractor to a site planned for the company alone is the trigger; planning could show the office a reminder that a realisation coordinator may now be needed. The reminder is information, not a block.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: the section II trigger of art. 4nonies."},{"type":"DEPENDS_ON","target":"lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9","evidenceIds":["e2"],"note":"Art. 4nonies refers to 'de verplichting bedoeld in artikel 4decies', which the target states with its duty-holders."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-04-22","evidenceIds":["e9","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4decies, Art. 4nonies, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6

- inputSha256: `150177cf5496ba150f4f6bf8552d126430f4816d29a01760d711ae0acfc23b1c`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-82e001d2f840f07d46047a4c (context), royal-decree-2001-01-25/p-f11a9dd4aa60c311d85790ad (cited), royal-decree-2001-01-25/p-03673d47b0730b3e3aeafe67 (context), royal-decree-2001-01-25/p-2508d05341e3fad7107fc743 (context), royal-decree-2001-01-25/p-fda5297d4e5befc15e6e61c9 (cited), royal-decree-2001-01-25/p-69a981be0443adcdc99245c7 (context), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 4octies and 13: on a coordinator site of section II (art. 4octies) or section III (art. 13) where all works are carried out by one single contractor, the coordination carried out during the design is not continued during execution, and the principal and the contractor apply arts. 42 and 43 instead; not for single-contractor works in an establishment where the principal employs workers (art. 2 § 2, 3°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-f11a9dd4aa60c311d85790ad","quote":"niet verder gezet, wanneer alle werken door één enkele aannemer worden uitgevoerd."},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-f11a9dd4aa60c311d85790ad","quote":"In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-fda5297d4e5befc15e6e61c9","quote":"verwezenlijking van het bouwwerk niet verdergezet, wanneer alle werken door één enkele aannemer worden"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-fda5297d4e5befc15e6e61c9","quote":"In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-f11a9dd4aa60c311d85790ad","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The principal (opdrachtgever) and the single contractor.","evidenceIds":["e2","e4"]},"action":{"text":"Apply the rules of arts. 42 and 43 (section V); the coordination carried out during the design is not continued during the execution of the structure.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"All works on the site are carried out by one single contractor: art. 4octies for section II sites (under 500 m²), art. 13 for section III sites (500 m² or more, or annex V structures).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Passages p-f11a9dd4aa60c311d85790ad (art. 4octies) and p-fda5297d4e5befc15e6e61c9 (art. 13); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states only the single-contractor regime of arts. 4octies and 13 (both sections have the same wording, actors and consequence; one record for both is a deliberate non-split). The later duty to appoint a realisation coordinator when extra contractors are called is in lk-7e692a37-fa04-48c3-8cc4-e506703c1166 (section II) and lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277 (section III); the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","The duties of arts. 42 and 43 themselves are in lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b (principal), lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe (contractor) and lk-a75d3fb0-0fbe-41b0-925a-de231cae1166 (establishment employer); art. 43 was not researched here. Negative scenario: a one-contractor job in the workshop of an employer client that employs workers there falls outside the decree except section VI.","For Flie: a site planned for the company alone could be marked as single-contractor as the company's own data; Flie does not decide whether the decree applies.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: the single-contractor regime of arts. 4octies and 13, which the original recorded as a condition of the later appointment duty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4octies, Art. 13, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5bef1205-50f6-460c-bd8b-165c627945cf

- inputSha256: `d841b97538ec615acc061060f4d5cb28b223d59e13c53a2bbdbbebf2cc68e48a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-0102eba4f9d7fe3dbc01bd11 (context), royal-decree-2001-01-25/p-8493796faffcaae0e8f763a8 (cited), royal-decree-2001-01-25/p-2123fc282e3a900100481a2a (cited), royal-decree-2001-01-25/p-efa76d54780fc12191356bef (cited), royal-decree-2001-01-25/p-c102da4addf8965aeeecc3d4 (context), royal-decree-2001-01-25/p-2201e6977a23f43f07854e84 (context), royal-decree-2001-01-25/p-553046f311c35a134f0e642f (cited), royal-decree-2001-01-25/p-0a260e41219a0e34fb0d1b4f (context), royal-decree-2001-01-25/p-bb6ed46ec60bf4617e7304fb (context), royal-decree-2001-01-25/p-4eaf550efa0bcad7d1a9c70b (cited), royal-decree-2001-01-25/p-62d4945510b937926acd899c (context), royal-decree-2001-01-25/p-54b92f14938a5472b095cb5e (context), royal-decree-2001-01-25/p-5c7495e63ffd951cda64e124 (cited), royal-decree-2001-01-25/p-05a42618471562fa5f10d74c (context), royal-decree-2001-01-25/p-471abab28fdb1cc188d0a930 (context), royal-decree-2001-01-25/p-9f9e4f0e979d8de52f1c6fef (cited), royal-decree-2001-01-25/p-63c7c0348ca4aa4489acd35d (context), royal-decree-2001-01-25/p-4d9deb5d2b9167ced6f4fabe (cited), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bef1205-50f6-460c-bd8b-165c627945cf","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 4quinquies, 4quaterdecies, 9, 10, 20 and 21: a coordinator's appointment is made by written agreement (or a signed document if the coordinator is an employee; in section III, where that employee coordinator works for one of several principals, also a written agreement between the coordinator's employer and the other principals), may not shift other parties' legal responsibilities to the coordinator, and must specify the tasks, the start of the assignment, the appointing party's obligations and, for design, the consultation moments or, for realisation, the critical phases where the coordinator must at least be on site","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8493796faffcaae0e8f763a8","quote":"deze laatste het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze beide partijen."},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-2123fc282e3a900100481a2a","quote":"Deze overeenkomst, of dit document mogen geen clausules bevatten, die de verantwoordelijkheden, welke"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-efa76d54780fc12191356bef","quote":"1° de taken die de coördinator-ontwerp in toepassing van artikel 4sexies moet vervullen;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-efa76d54780fc12191356bef","quote":"2° het ogenblik waarop de coördinator-ontwerp zijn opdracht aanvangt;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-efa76d54780fc12191356bef","quote":"4° de momenten in de verschillende fases van het ontwerp waarop de coördinator-ontwerp met de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-553046f311c35a134f0e642f","quote":"2° het ogenblik waarop de coördinator-verwezenlijking zijn opdracht aanvangt;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-553046f311c35a134f0e642f","quote":"4° de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste op"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-4eaf550efa0bcad7d1a9c70b","quote":"1° de taken die de coördinator-ontwerp in toepassing van artikel 11 moet vervullen;"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-5c7495e63ffd951cda64e124","quote":"1° de taken die de coördinator-verwezenlijking in toepassing van artikel 22 moet vervullen;"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-5c7495e63ffd951cda64e124","quote":"(4° de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste op"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-9f9e4f0e979d8de52f1c6fef","quote":"ontwerp maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en de"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-4d9deb5d2b9167ced6f4fabe","quote":"verwezenlijking maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-8493796faffcaae0e8f763a8","quote":"bouwdirectie belast met het ontwerp niet de functie van coördinator-ontwerp uitoefent, maakt de aanstelling van"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-9f9e4f0e979d8de52f1c6fef","quote":"gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-4d9deb5d2b9167ced6f4fabe","quote":"gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-efa76d54780fc12191356bef","quote":"keuzen, bedoeld in artikel 17 van de wet, in het veiligheids- en gezondheidsplan vastlegt;"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-8493796faffcaae0e8f763a8","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-5c7495e63ffd951cda64e124","quote":"<KB 2005-01-19/31, art. 15, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-9f9e4f0e979d8de52f1c6fef","quote":"<KB 2005-01-19/31, art. 8, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-4d9deb5d2b9167ced6f4fabe","quote":"<KB 2005-01-19/31, art. 14, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Appointing party of a design or realisation coordinator (section II: design, control or execution management; section III: the principals) and the coordinator.","evidenceIds":["e1","e11","e12"]},"action":{"text":"Record the appointment in a written agreement between the appointing party and the coordinator, or, where the coordinator is its employee, in a document signed by both; in section II (arts. 4quinquies and 4quaterdecies) this applies where the appointing management does not itself act as coordinator. In section III (arts. 9 and 20), where the coordinator is an employee of one of several principals, the appointment also requires a written agreement between the coordinator's employer and the other principals; the signed document alone is not enough.","evidenceIds":["e1","e11","e12","e13","e14","e15"]},"conditions":[{"text":"The agreement or document may not contain clauses transferring, wholly or partly, to the coordinator the responsibilities that the law or the decree gives other parties.","evidenceIds":["e2"]},{"text":"It specifies at least the coordinator's tasks, the moment the assignment starts, the appointing party's obligations, and, for a design coordinator, the moments in the design phases at which the coordinator consults or can consult the principals and design management and records their choices (Welfare Act art. 17) in the safety and health plan; for a realisation coordinator, the safety-critical phases where the coordinator will at least be present on site.","evidenceIds":["e3","e4","e5","e16","e8","e6","e7","e9","e10"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passages p-efa76d54780fc12191356bef (art. 4quinquies § 3), p-553046f311c35a134f0e642f (art. 4quaterdecies § 3), p-4eaf550efa0bcad7d1a9c70b (art. 10 § 2) and p-5c7495e63ffd951cda64e124 (art. 21 § 2); context passages p-8493796faffcaae0e8f763a8 and p-2123fc282e3a900100481a2a (art. 4quinquies §§ 1-2), p-9f9e4f0e979d8de52f1c6fef (art. 9) and p-4d9deb5d2b9167ced6f4fabe (art. 20). Arts. 4quaterdecies §§ 1-2 and 21 § 1 repeat the same rules for the realisation coordinator.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For an employee coordinator the document must also state staff, premises, equipment and time made available (arts. 4quinquies § 4, 4quaterdecies § 4, 10 § 3, 21 § 3) and, for a section III realisation coordinator, where applicable the number of adjuncts and how they are appointed (art. 21 § 3, 1°); these items are not quoted here.","Who appoints is not restated in full here: in section II a principal that is an employer may take over the management's appointment duty (art. 4bis second paragraph, art. 4decies § 2bis), and failing a control management the realisation coordinator is appointed by the execution management (art. 4decies § 2); see lk-e5d9eab7-449f-447f-a8af-c59e57b88337 and lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9. Sections II and III are kept in one record because the consequence (form and minimum content of the appointment document) is the same; the appointing party differs by section as the actor states.","For Flie: the critical phases where the coordinator must be on site could be stored as site milestones visible to supervisors; the agreement itself stays a company document.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the section III multi-principal case (arts. 9 and 20, second paragraph: a written agreement between the coordinator's employer and the other principals is also required), the recording of choices in the plan for the design coordinator, the adjuncts item of art. 21 § 3, 1°, and a note on the section II appointing party and the justified non-split."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e17","e18","e19","e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4quinquies, Art. 4quaterdecies, Art. 21, Art. 9, Art. 20, Art. 10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### procurement-execution-rules-2013 p-66e17f31946a1222499864b0 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 91.Door de voorlopige oplevering beschikt de [1 aanbesteder]1 over heel het door de aannemer uitgevoerde bouwwerk.
Vóór de voorlopige oplevering mag de [1 aanbesteder]1 wanneer zij dit wenselijk acht, over de verschillende delen van het bouwwerk beschikken naargelang ze beëindigd worden, op voorwaarde dat hiervan een plaatsbeschrijving wordt opgemaakt.
De volledige of gedeeltelijke inbezitneming van het bouwwerk door de [1 aanbesteder]1 kan niet gelden als voorlopige oplevering.
Zodra de [1 aanbesteder]1 het bouwwerk geheel of gedeeltelijk in bezit heeft genomen, is de aannemer evenwel niet meer verplicht de aan het gebruik te wijten beschadigingen te herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-9cdc9dec807032cd80a633e6 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 92.§ 1. Het bouwwerk dat niet aan de bepalingen of voorwaarden van de opdracht voldoet of niet volgens de regels van vakmanschap en bouwkunde is uitgevoerd, wordt door de aannemer gesloopt en herbouwd. Zo niet geschiedt dit van ambtswege op bevel van de [3 aanbesteder]3 op zijn kosten en risico, overeenkomstig de middelen van optreden bepaald in artikel 87. De aannemer stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht.
De [3 aanbesteder]3 kan de aannemer op dezelfde manier verplichten het bouwwerk of delen ervan waarin niet aanvaarde producten werden verwerkt of die in een verbodsperiode werden uitgevoerd, te slopen en te herbouwen. Desnoods handelt ze ambtshalve op kosten en risico van de aannemer.
§ 2. Wanneer het bouwwerk op de daartoe vastgestelde datum wordt voltooid en voor zover de resultaten van de keuringen en van de voorgeschreven proeven gekend zijn, wordt binnen vijftien dagen na bovengenoemde datum, naargelang het geval, een proces-verbaal van voorlopige oplevering of van weigering van oplevering opgemaakt.
Wanneer het bouwwerk vóór of na die datum wordt voltooid, geeft de aannemer daarvan bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 kennis aan de leidend ambtenaar en vraagt terzelfdertijd de voorlopige oplevering. Binnen vijftien dagen na de datum waarop het verzoek van de aannemer wordt ontvangen en voorzover de resultaten van de keuringen en van de voorgeschreven proeven zijn gekend, wordt een proces-verbaal van voorlopige oplevering of van weigering van oplevering opgemaakt.
[1 ...]1
Het bouwwerk dat in staat van voorlopige oplevering is bevonden, wordt tot bewijs van het tegendeel, vermoed in die toestand te hebben verkeerd op de datum waarop het diende te zijn voltooid of, wat de gevallen van het tweede lid betreft, op de datum van de werkelijke voltooiing die door de aannemer in zijn [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd vermeld.
De waarborgtermijn gaat in op de datum van de voorlopige oplevering. Indien de opdrachtdocumenten geen waarborgtermijn vooropstellen, wordt hij op één jaar gesteld.
§ 3. Binnen de vijftien dagen vóór de dag waarop de waarborgtermijn verstrijkt, wordt naargelang het geval een proces-verbaal van definitieve oplevering of van weigering van oplevering opgesteld.
In dit laatste geval moet de aannemer achteraf bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 aan de [3 aanbesteder]3 meedelen dat het geheel van het bouwwerk in staat van definitieve oplevering is gesteld. Het bouwwerk wordt binnen de vijftien dagen volgend op de ontvangst van die mededeling door de [3 aanbesteder]3 opgeleverd.
Het bouwwerk dat in staat van definitieve oplevering is bevonden, wordt tot bewijs van het tegendeel vermoed in die toestand te hebben verkeerd op de einddatum van de waarborgtermijn of, wat de gevallen van het tweede lid betreft, op de datum van de definitieve oplevering die door de aannemer in zijn [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd vermeld.
§ 4. Het nazicht met het oog op de voorlopige of de definitieve oplevering van het bouwwerk, geschiedt in aanwezigheid van de aannemer ofwel nadat hij tenminste zeven dagen vóór de dag van de oplevering behoorlijk bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd opgeroepen.
Wanneer ingevolge ongunstige weersomstandigheden de staat van het bouwwerk niet kan worden opgenomen gedurende de voor de voorlopige of voor de definitieve oplevering vastgestelde termijn van vijftien dagen, wordt die onmogelijkheid bij proces-verbaal na oproeping van de aannemer vastgesteld, en wordt het proces-verbaal van oplevering of van weigering van oplevering binnen de vijftien dagen na de dag waarop de onmogelijkheid heeft opgehouden te bestaan, opgesteld.
De aannemer kan die omstandigheden niet inroepen om zich te onttrekken aan de verplichting het bouwwerk in goede staat van oplevering aan te bieden.
Het bouwwerk wordt pas als voltooid beschouwd nadat de aannemer ieder depot, iedere belemmering of iedere wijziging van de plaatsgesteldheid aangebracht voor de uitvoering van de opdracht heeft doen verdwijnen.
----------
(1)<KB 2014-05-22/03, art. 8, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-2a2150d3c6178e08530b5195 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 93.Ingeval van twee opleveringen, een voorlopige en een definitieve, wordt de borgtocht bij helften vrijgegeven : de ene helft na de voorlopige oplevering van de gehele opdracht, de andere helft na de definitieve oplevering, in beide gevallen na aftrek van de sommen die de aannemer eventueel aan de [1 aanbesteder]1 verschuldigd is.
Wanneer slechts in één enkele oplevering is voorzien, gebeurt de vrijgave ineens na die oplevering.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Opdrachtprijs bij vertraging van de uitvoering
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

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

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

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

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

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

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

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

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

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

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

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

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-ba2f1aa2-346b-4380-a6e3-4cfd2729be5f)

```text
Belasting over de toegevoegde waarde
```

### public-procurement-act-2016 p-33abca544092245cea878e27 (context by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 14/1. [1 Elektronische facturering
```

### public-procurement-act-2016 p-1816f8fc2e943a7cd09f740b (cited by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 14/1. De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen. Deze laatsten vermelden deze verplichting in de opdrachtdocumenten.
De aanbesteders ontvangen en verwerken de elektronische facturen die naar hen worden verstuurd.
Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven als bedoeld in artikel 54/1 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven of door personen die genieten van bijzondere of exclusieve rechten. Het eerste lid is evenmin van toepassing op de opdrachten die worden geplaatst in het kader van ontwikkelingssamenwerking, die worden geplaatst door diplomatieke vertegenwoordigingen of consulaten of die worden geplaatst in het kader van de deelname aan een internationale tentoonstelling van het Internationaal Bureau van Tentoonstellingen.
Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning.]1
----------
(1)<Ingevoegd bij W 2019-04-07/03, art. 6, 002; Inwerkingtreding : 01-03-2024>
```

### public-procurement-act-2016 p-a3c1ad27dba4ef74531ec7b5 (cited by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 14/2. [1 De elektronische facturen moeten voldoen aan de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017.
Indien de Europese Commissie overeenkomstig artikel 5 van richtlijn 2014/55/EU een geactualiseerde norm vaststelt moet de verwijzing naar de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017 worden gelezen als een verwijzing naar de geactualiseerde norm.
Een elektronische factuur bevat minimaal de volgende kernelementen:
1° proces- en factuurkenmerken;
2° factuurperiode;
3° informatie over de verkoper;
4° informatie over de koper;
5° informatie over de begunstigde van de betaling;
6° informatie over de fiscaal vertegenwoordiger van de verkoper;
7° verwijzing naar de overeenkomst;
8° leveringsdetails;
9° betalingsinstructies;
10° informatie over kortingen of toeslagen;
11° informatie over de factuurposten;
12° totalen op de factuur;
13° uitsplitsing van de btw per tarief.]1
----------
(1)<Ingevoegd bij W 2019-04-07/03, art. 7, 002; Inwerkingtreding : 26-04-2019>
Voorbehouden opdrachten
```

### public-procurement-act-2016 p-7ae6296f6a59f8c8bfb1c9f2 (context by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 15. Een aanbesteder kan, overeenkomstig de beginselen van het Verdrag betreffende de werking van de Europese Unie, de toegang tot de plaatsingsprocedure voorbehouden aan sociale werkplaatsen en aan ondernemers die de maatschappelijke en professionele integratie van gehandicapten of kansarmen tot doel hebben, of de uitvoering van deze opdrachten voorbehouden in het kader van programma's voor beschermde arbeid, mits ten minste dertig procent van de werknemers van deze werkplaatsen, ondernemingen of programma's gehandicapte of kansarme werknemers zijn.
In de aankondiging van een opdracht of, bij ontstentenis daarvan, een ander opdrachtdocument, wordt het in het eerste lid bedoelde voorbehoud vermeld met verwijzing naar onderhavig artikel.
De aanbesteder kan verwijzen naar een werkplaats, een ondernemer of een programma dat overeenstemt met de in een decreet of ordonnantie gebruikte terminologie en vastgelegde voorwaarden.
Echter moet hij werkplaatsen, ondernemers en programma's aanvaarden die beantwoorden aan gelijkwaardige voorwaarden.
Raming van de waarde van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-78ec4dd4e4fe5c15c3d4c461 (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Art. 56.Een inschrijver-natuurlijke persoon die, overeenkomstig artikel 72 van de wet, in de loop van de [1 plaatsingsprocedure]1 zijn beroepsactiviteit onderbrengt in een rechtspersoon, blijft samen met die rechtspersoon hoofdelijk aansprakelijk voor de verbintenissen die hij in zijn offerte heeft aangegaan.
----------
(1)<KB 2018-04-15/01, art. 36, 003; Inwerkingtreding : 28-04-2018>
Afdeling 3. - Indiening en verdaging
```

### public-procurement-award-royal-decree-2017-04-18 p-3fcf0ecd5529ef9c9db6d5db (cited by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Art. 57.§ 1. De aanbestedende overheid kan beslissen [1 de limietdatum en het limietuur]1 voor het indienen van de aanvragen tot deelneming of van de offertes te verdagen, wanneer zij kennis heeft gekregen van de onbeschikbaarheid van de in artikel 14, § 7, van de wet, bedoelde elektronische platformen. Deze verdaging moet minstens zes dagen zijn voor de opdrachten waarvan het geraamde bedrag lager ligt dan de drempel voor de Europese bekendmaking en minstens acht dagen voor de opdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de voormelde drempel, onverminderd artikel 8, § 1, derde lid.
In geval van een verdaging overeenkomstig het eerste lid gaat de aanbestedende overheid over tot een aangepaste bekendmaking tot mededeling van de nieuwe datum voor de indiening van de aanvragen tot deelneming of de offertes, al naargelang.
§ 2. Voor de opdrachten waarvoor geen gebruik wordt gemaakt van de elektronische platformen overeenkomstig artikel 14, § 2, van de wet, wordt een laattijdig ontvangen offerte aanvaard voor zover de aanbestedende overheid de opdracht nog niet heeft gesloten en de offerte ten laatste vier dagen vóór de datum van de opening van de offertes als aangetekende zending is verzonden.
----------
(1)<KB 2018-04-15/01, art. 37, 003; Inwerkingtreding : 28-04-2018>
Afdeling 4. - Verbintenistermijn
```

### public-procurement-award-royal-decree-2017-04-18 p-6503e330f660f2f9672f0439 (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Art. 58. De inschrijvers blijven verbonden door hun offerte, zoals eventueel verbeterd door de aanbestedende overheid, gedurende negentig dagen te rekenen vanaf de uiterste datum voor ontvangst. De opdrachtdocumenten kunnen een afwijkende termijn voorschrijven.
Vóór het verstrijken van de verbintenistermijn kan de aanbestedende overheid aan de inschrijvers een vrijwillige verlenging van deze termijn vragen, onverminderd de toepassing van artikel 89 in geval de inschrijvers niet op dat verzoek ingaan.
Onderhavig artikel is niet van toepassing op de onderhandelingsprocedure zonder voorafgaande bekendmaking.
HOOFDSTUK 12. - Selectie van de kandidaten en van de inschrijvers
Afdeling 1. - Algemene bepalingen
```

### public-procurement-award-royal-decree-2017-04-18 p-6477f7f6a96f1bc904b7ec7b (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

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
Dossiernummer : 2017041810
Naar boven
Naar boven
```

### public-procurement-award-royal-decree-2017-04-18 p-09d4768f0e7d44a2ce2b7965 (cited by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Titel
2017020322
18 APRIL 2017. - Koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren(NOTA : Raadpleging van vroegere versies vanaf 09-05-2017 en tekstbijwerking tot 14-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 9 mei 2017
Nummer: 2017020322
bladzijde: 55345
Dossiernummer: 2017-04-18/10
Inwerkingtreding : 30 juni 2017
Deze tekst wijzigt de volgende tekst:
2011021058
7 gearchiveerde versies
18 uitvoeringbesluiten
```

### public-procurement-award-royal-decree-2017-04-18 p-67ca64ddbc869416ca1fb16d (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Inhoudstafel
TITEL 1. - Algemene bepalingen
HOOFDSTUK 1. - Definities, belasting over de toegevoegde waarde en toepassingsgebied
Afdeling 1. - Voorafgaande bepaling
```

### public-procurement-award-royal-decree-2017-04-18 p-efbe7697bb3e4e026bddb59b (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029)

```text
2° bij overheidsopdrachten voor onbepaalde duur of waarvan de looptijd niet kan worden bepaald, het maandelijks te betalen bedrag vermenigvuldigd met achtenveertig.
§ 10. De raming van opdrachten voor diensten omvat de totale vergoeding van de dienstverlener.
Voor de berekening van dit bedrag worden in aanmerking genomen :
1° verzekeringsdiensten : de te betalen premie en andere vormen van vergoeding;
2° bankdiensten en andere financiële diensten : te betalen honoraria, provisies en rente, alsmede andere vormen van vergoeding;
3° opdrachten betreffende een ontwerp : te betalen honoraria, provisies en andere vormen van vergoeding.
§ 11. In het geval van overheidsopdrachten voor diensten waarvoor geen totale prijs is vermeld, wordt voor de berekening van de geraamde waarde van de opdracht de volgende grondslag genomen :
1° bij opdrachten met een vaste looptijd die gelijk is aan of korter is dan achtenveertig maanden : de totale waarde voor de gehele looptijd;
2° bij opdrachten voor onbepaalde tijd of waarvan de looptijd langer is dan achtenveertig maanden : de maandelijkse waarde vermenigvuldigd met achtenveertig.
HOOFDSTUK 3. - Bekendmaking
Afdeling 1. - Algemene bekendmakingsregels
```

### public-procurement-award-royal-decree-2017-04-18 p-351f92c1e3f526e24fbc3238 (cited by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029)

```text
Art. 8. § 1. Een opdracht onderworpen aan de Europese bekendmaking wordt bekendgemaakt in het Publicatieblad van de Europese Unie en in het Bulletin der Aanbestedingen.
De aankondiging in het Bulletin der Aanbestedingen mag geen andere inhoud hebben dan die bekendgemaakt in het Publicatieblad van de Europese Unie. Ze mag niet worden bekendgemaakt vóór de datum van bekendmaking van de aankondiging in het Publicatieblad van de Europese Unie. Niettemin kan de bekendmaking in ieder geval in het Bulletin der Aanbestedingen geschieden indien de aanbestedende overheid niet binnen twee dagen na de bevestiging van de ontvangst van de aankondiging is geïnformeerd over de bekendmaking in het Publicatieblad van de Europese Unie.
Een opdracht die enkel onderworpen is aan de Belgische bekendmaking wordt bekendgemaakt in het Bulletin der Aanbestedingen. Een aanbestedende overheid kan niettemin eveneens een bekendmaking doen in het Publicatieblad van de Europese Unie van een dergelijke aankondiging van de opdracht, op voorwaarde dat de aankondiging elektronisch gebeurt met inachtneming van het format en de modaliteiten voorzien voor de Europese bekendmaking.
§ 2. Voor de opdrachten die overeenkomstig dit besluit aan de bekendmaking onderworpen zijn, geldt enkel de aankondiging bekendgemaakt in het Bulletin der Aanbestedingen en, in voorkomend geval, in Publicatieblad van de Europese Unie, als een officiële bekendmaking.
Geen andere bekendmaking of verspreiding mag plaatsvinden vóór de bekendmaking van de aankondiging in het Bulletin der Aanbestedingen en, in voorkomend geval, in het Publicatieblad van de Europese Unie. De bekendmaking of verspreiding mag geen andere inhoud hebben dan deze van de officiële bekendmaking.
§ 3. Onverminderd de artikelen 9, 15, 16, 17, 21 en 22, omvatten de vooraankondigingen, de aankondigingen van de opdracht en deze van gegunde opdracht de inlichtingen vermeld in de bijlagen 3 tot 8 onder de vorm van elektronische standaardformulieren opgemaakt door de Federale Overheidsdienst Beleid en Ondersteuning op basis van de uitvoeringsverordening 2015/1986 van de Europese Commissie van 11 november 2015 tot vaststelling van standaardformulieren voor de bekendmaking van aankondigingen op het gebied van overheidsopdrachten.
§ 4. Voor de toepassing van de bekendmakingsvoorschriften worden elektronische communicatiemiddelen aangewend.
```

### public-procurement-award-royal-decree-2017-04-18 p-001ed3f842bf515b4c8a9515 (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029)

```text
Art. 9. Wanneer de aanbestedende overheid een officiële bekendmaking wenst te verbeteren of aan te vullen, gaat zij, overeenkomstig dit hoofdstuk, over tot de bekendmaking van een rechtzettingsbericht onder de vorm van een elektronisch standaardformulier opgemaakt door de Federale Overheidsdienst Beleid en Ondersteuning op basis van de uitvoeringsverordening 2015/1986 van de Europese Commissie van 11 november 2015 tot vaststelling van standaardformulieren voor de bekendmaking van aankondigingen op het gebied van overheidsopdrachten.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking wordt, wanneer een rechtzettingsbericht wordt gepubliceerd tussen de zevende en de laatste twee dagen vóór de uiterste datum van ontvangst van de aanvragen tot deelneming of de offertes, de voormelde datum verdaagd met minstens zes dagen. Wanneer een rechtzettingsbericht wordt gepubliceerd in de laatste twee dagen vóór de voormelde uiterste datum wordt deze laatste verdaagd met minstens acht dagen.
Voor de opdrachten waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking en onverminderd artikel 8, § 1, derde lid, wordt, wanneer een rechtzettingsbericht wordt gepubliceerd in de laatste zes dagen vóór de uiterste datum van ontvangst van de aanvragen tot deelneming of de offerte, de voormelde datum verdaagd met minstens zes dagen.
Voor de berekening van in dit artikel bedoelde termijnen is Verordening nr. 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden, niet van toepassing.
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-9192c3c5-f45d-4174-b8c1-b70a9323a029, lk-af5fecb7-09dc-4d9a-9ada-5e8042ab4f13)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### royal-decree-2001-01-25 p-7e6afc9f2d309c35ccf3c8ec (context by lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a)

```text
§ 2. (...) <KB 2005-01-19/31, art. 12, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-12054195befbcb4ab8dd20e4 (cited by lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a)

```text
Art. 16. § 1. De opdrachtgever kan een oproep doen tot kandidaten voor de functie van coördinator-
verwezenlijking aan de hand van een bestek dat specifiek is opgesteld voor de uitoefening van de
coördinatieopdracht.
De opdrachtgever die evenwel een oproep tot kandidaten voor de functie van coördinator-verwezenlijking doet
aan de hand van een voor de opdracht van de werken opgesteld bestek, moet alle taken in verband met de
coördinatieopdracht beschrijven in een afzonderlijke post van dit bestek.
```

### royal-decree-2001-01-25 p-a6b12989051b9871e14a1cd4 (context by lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a)

```text
§ 2. Behalve in geval van overmacht mogen de werken op de tijdelijke of mobiele bouwplaatsen slechts aangevat
of verdergezet worden na de aanstelling van de coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a, lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6, lk-5bef1205-50f6-460c-bd8b-165c627945cf)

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

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a, lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6, lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-2b0ced39872dcafd6ed0587d (context by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werknemers en de daarmee gelijkgestelde
personen bedoeld in artikel 2, § 1, van de wet, evenals op de personen die betrokken zijn bij de werkzaamheden
betreffende tijdelijke of mobiele bouwplaatsen bedoeld in artikel 2, § 2, en artikel 14 van de wet.
```

### royal-decree-2001-01-25 p-9cb2071bf41fe9e9ee327f83 (cited by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb)

```text
Art. 2. § 1. Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de
volgende bouwwerken of werken van burgerlijke bouwkunde worden uitgevoerd :
1° graafwerken;
2° grondwerken;
3° funderings- en verstevigingswerken;
4° waterbouwkundige werken;
5° wegenwerken;
6° plaatsing van nutsleidingen, inzonderheid, riolen, gasleidingen, elektriciteitskabels, en tussenkomsten op
deze leidingen, voorafgegaan door andere in deze paragraaf bedoelde werken;
7° bouwwerken;
8° montage en demontage van, inzonderheid, geprefabriceerde elementen, liggers en kolommen;
9° inrichtings- of uitrustingswerken;
10° verbouwingswerken;
11° vernieuwbouw;
12° herstellingswerken;
13° ontmantelingswerken;
14° sloopwerken;
15° instandhoudingswerken;
16° onderhouds-, schilder- en reinigingswerken;
17° saneringswerken;
```

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (cited by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
§ 2. Dit besluit is niet van toepassing op :
1° de boor- en winningswerkzaamheden in de winningsindustrieën;
2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties
en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken
Pagina 3 van 37 Copyright Belgisch S taatsblad 18-04-2023
die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;
3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de
opdrachtgever werknemers tewerkstelt.
De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°.
```

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (context by lk-5c660fc9-e689-480d-b878-5a2caaebc3eb, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 3. Voor de toepassing van dit besluit, wordt verstaan onder :
1° "wet" : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk;
2° "tussenkomende partij" : elke persoon bedoeld in artikel 14 van de wet, met uitzondering van de
werknemers;
3° "coördinator-ontwerp" : "coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het
ontwerp van het bouwwerk", bedoeld in de wet;
4° "coördinator-verwezenlijking" : "coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het
bouwwerk", bedoeld in de wet.
(5° "totale oppervlakte van een bouwwerk" : de som van de horizontaal gemeten oppervlaktes van de
verschillende niveaus van het te verwezenlijken bouwwerk.
Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van
eenzelfde project.
De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de
wanden zelf inbegrepen.
Op de niveaus waar de buitenwanden van een bouwwerk of van een deel ervan, geheel of gedeeltelijk afwezig
zijn, of in de gevallen waar het bouwwerk van dergelijke aard is dat het niet toelaat één of meer niveaus te
definiëren, worden de oppervlaktes begrensd door de verticale projectie van de buitenste contouren van het
bouwwerk.
Op de plaatsen waar openingen in de vloer van een niveau zijn aangebracht, inzonderheid voor de
```

### royal-decree-2001-01-25 p-ee4d5393531a2aa2305ff2cb (context by lk-1c418de1-51d6-4750-963c-84a9276473ef)

```text
Art. 25. (Opgeheven) <KB 2005-01-19/31, art. 19, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-e8cb313977550c4d27c88053 (cited by lk-1c418de1-51d6-4750-963c-84a9276473ef)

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

### royal-decree-2001-01-25 p-812995b097f33e6cce53d502 (cited by lk-1c418de1-51d6-4750-963c-84a9276473ef)

```text
2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
Voor de toepassing van het eerste lid, 1° worden inzonderheid als bijzonder vergrote gevaren beschouwd :
a) het graven van sleuven of putten van meer dan 1,20 m diepte en het werken aan of in deze putten;
b) het werken in de onmiddellijke nabijheid van materialen zoals drijfzand of slib;
c) het werken met een valgevaar van een hoogte van 5 m of meer.
```

### royal-decree-2001-01-25 p-dd0c419931ba278b48d23e00 (context by lk-1c418de1-51d6-4750-963c-84a9276473ef)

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

### royal-decree-2001-01-25 p-f5e155fedd2591854bfb6a15 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
veiligheids- en gezondheidsplan daadwerkelijk kunnen worden toegepast, en voor zover hij de onderdelen
verduidelijkt waarvoor dat document of die prijsberekening nodig is.]1
----------
(1)<KB 2011-07-15/11, art. 159, 009; Inwerkingtreding : 01-07-2013, voor de overheidsopdrachten, de
opdrachten en de concessies voor openbare werken die vanaf die datum worden bekendgemaakt of hadden
moeten worden bekendgemaakt in het Publicatieblad van de Europese Unie of in het Bulletin der Aanbestedingen,
alsook voor de overheidsopdrachten, de opdrachten en de concessies voor openbare werken waarvoor, bij
ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het
indienen van een aanvraag tot deelneming of van een offerte.>
Onderafdeling II. - Het coördinatiedagboek.
```

### royal-decree-2001-01-25 p-58fc689bfb0dffd26eb4cff0 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 31. <KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek is verplicht
op alle tijdelijke of mobiele bouwplaatsen bedoeld in afdeling III waarvoor een coördinator-ontwerp of een
coördinator-verwezenlijking moet worden aangesteld.
In afwijking van vorig lid mag de coördinator op de tijdelijke of mobiele bouwplaatsen van de afdeling III, die
tevens bouwplaatsen zijn bedoeld in artikel 26, § 3, de toepassing van de bepalingen betreffende het
coördinatiedagboek beperken tot het schriftelijk in kennis stellen van de betrokkenen van hun eventuele
gedragingen, handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes.
```

### royal-decree-2001-01-25 p-ab35b7a3a88512572e56100f (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
Art. 32. <KB 2005-01-19/31, art. 26, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek mag een
afzonderlijk document of een geheel van afzonderlijke documenten zijn; het mag ook gecombineerd worden met
het dagboek der werken of met andere documenten die een gelijkaardige functie hebben.
```

### royal-decree-2001-01-25 p-8e8fd66aa88ff6879675d7fd (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 33. <KB 2005-01-19/31, art. 27, 004; Inwerkingtreding : 27-01-2005> De gegevens en de bemerkingen
worden vermeld op genummerde bladzijden of geregistreerd aan de hand van een geschikt technologisch middel
derwijze dat de verwijdering van de vermelde gegevens of bemerkingen onmogelijk is.
Onderafdeling III. - Het postinterventiedossier.
```

### royal-decree-2001-01-25 p-f2800787ef348e3616fa1e11 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 34. <KB 2005-01-19/31, art. 28, 004; Inwerkingtreding : 27-01-2005> Het postinterventiedossier is
verplicht op alle tijdelijke of mobiele bouwplaatsen waar de bepalingen van de afdelingen II, III en V op van
toepassing zijn.
```

### royal-decree-2001-01-25 p-886a9a79f5a082b9ffd4d555 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

```text
7° de algemene modaliteiten (tijdstippen, plaatsen, frequentie) voor overleg en samenwerking op de bouwplaats
tussen de verschillende tussenkomende partijen en desgevallend de exploitanten of beheerders die een activiteit
uitoefenen op de bouwplaats zelf of in de nabijheid ervan; [1 evenals de algemene regels betreffende de verbale
en non-verbale communicatie op de bouwplaats en de algemene regels inzake het toezicht op de
tenuitvoerlegging ervan, inzonderheid, met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan deze personen, zodat deze te allen tijde begrepen
worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze personen om zich door middel van geschikte communicatiemiddelen
verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze personen
zich in een meertalige omgeving bevinden]1 en de algemene regels inzake het toezicht op de tenuitvoerlegging
ervan;
8° de algemene regels (tijdstippen, plaatsen, frequentie) voor samenwerking en overleg op de bouwplaats
tussen de werkgevers en werknemers [1 evenals algemene regels betreffende de verbale en non-verbale
communicatie op de bouwplaats, inzonderheid met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan de werknemers, zodat deze te allen tijde
begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze werknemers om zich door middel van geschikte communicatiemiddelen
verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze
```

### royal-decree-2001-01-25 p-b6d49fe1bf5f9c3b0768ee3d (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
werknemers zich in een meertalige omgeving bevinden.]1
Deel B.
Inhoud van het coördinatiedagboek gedefinieerd in artikel 3, 7°.
Het coördinatiedagboek vermeldt de volgende elementen :
1° de namen en adressen van de tussenkomende partijen, het ogenblik van hun tussenkomst op de
bouwplaats en voor ieder van hen, het voorziene aantal op de bouwplaats tewerk te stellen werknemers evenals
de voorziene duur van de werken;
2° de beslissingen, vaststellingen en gebeurtenissen die voor het ontwerp of de verwezenlijking van het
bouwwerk van belang zijn;
3° de opmerkingen gemaakt aan de tussenkomende partijen, inzonderheid deze betreffende hun eventuele
gedragingen, handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes, en de
gevolgen die ze eraan gegeven hebben;
4° de opmerkingen van de aannemers, aangevuld met het visum van de betrokken partijen;
5° de gevolgen gegeven aan de opmerkingen van de tussenkomende partijen en van de
werknemersvertegenwoordigers die van belang zijn voor het ontwerp van het project of de verwezenlijking van
het bouwwerk;
6° de tekortkomingen van de tussenkomende partijen ten opzichte van de algemene preventiebeginselen, de
toepasselijke regels en de concrete maatregelen aangepast aan de specifieke kenmerken van de tijdelijke of
mobiele bouwplaats, of ten opzichte van het veiligheids- en gezondheidsplan;
7° de verslagen van de vergaderingen van de coördinatiestructuur bedoeld in artikel 3, 9°;
```

### royal-decree-2001-01-25 p-2746455fe2d39b6670b710f1 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

```text
8° de ongevallen.
Deel C.
Inhoud van het postinterventiedossier gedefinieerd in artikel 3, 8°.
Afdeling I. - Inhoud bedoeld in artikel 35.
Het postinterventiedossier bevat ten minste de volgende elementen :
1° de informatie betreffende de structurele en essentiële elementen van het bouwwerk;
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de architecturale, technische en organisatorische elementen in verband met de verwezenlijking, de
instandhouding en het onderhoud van het bouwwerk;
5° de informatie voor de uitvoerders van te voorziene latere werkzaamheden, inzonderheid de herstelling,
vervanging of ontmanteling van installaties of constructie-elementen;
6° de relevante verantwoording van de keuzen in verband met onder andere de toegepaste
Pagina 27 van 37 Copyright Belgisch S taatsblad 18-04-2023
uitvoeringsmethoden, technieken, materialen of architecturale elementen.
7° de identificatie van de gebruikte materialen.
Afdeling II. - Inhoud bedoeld in artikel 36.
Het postinterventiedossier bevat ten minste de volgende elementen :
1° de informatie betreffende de structurele en essentiële elementen van het bouwwerk;
```

### royal-decree-2001-01-25 p-8fe690d4d0eedaf156ac250f (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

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

### royal-decree-2001-01-25 p-e6cbc79bc1407d213b786a00 (cited by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb, lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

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

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (context by lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb)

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

### royal-decree-2001-01-25 p-ec01fcd5b4b81d5e5afef075 (cited by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 35. <KB 2005-01-19/31, art. 29, 004; Inwerkingtreding : 27-01-2005> Voor de tijdelijke of mobiele
Pagina 13 van 37 Copyright Belgisch S taatsblad 18-04-2023
bouwplaatsen bedoeld in afdeling III, met uitzondering van deze vermeld in artikel 36, beantwoordt de inhoud van
het postinterventiedossier aan de bijlage I, deel C, afdeling I.
```

### royal-decree-2001-01-25 p-4203834ee45e15cb545bc0d9 (cited by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 36. <KB 2005-01-19/31, art. 30, 004; Inwerkingtreding : 27-01-2005> Voor de tijdelijke of mobiele
bouwplaatsen bedoeld in de afdelingen II en V, alsook op de tijdelijke of mobiele bouwplaatsen van de afdeling III
die tevens bouwplaatsen zijn bedoeld in artikel 26, § 3, beantwoordt de inhoud van het postinterventiedossier
aan de bijlage I, deel C, afdeling II.
```

### royal-decree-2001-01-25 p-5e324b82e324730c55502589 (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

```text
Art. 36bis. <Ingevoegd bij KB 2006-03-22/45, art. 4; Inwerkingtreding : 22-04-2006> Voor de bouwwerken of
groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-eigendom van
toepassing zijn of kunnen zijn, worden de postinterventiedossiers die door de coördinator-verwezenlijking
overgedragen worden na 30 april 2006, door deze laatste onderverdeeld in een gedeelte dat betrekking heeft op
de delen van deze bouwwerken in gedwongen mede-eigendom en gedeelten die betrekking hebben op de
privatieve delen van deze bouwwerken.
Elk deel van een postinterventiedossier dat betrekking heeft op een privatief deel omvat niet alleen de informatie
over het betrokken privatief deel, maar ook de informatie over de elementen die andere privatieve delen bedienen
of die tot de delen in gedwongen mede-eigendom behoren en die onontbeerlijk is om, bij het uitvoeren van
werken in het betrokken privatief deel, de veiligheid, de gezondheid of het comfort van de gebruikers van de
privatieve delen niet in het gedrang te brengen, inzonderheid, de ligging van in de muren ingewerkte leidingen en
kokers of het dragend karakter van een ligger of een muur.
Onderafdeling IV. - De coördinatiestructuur.
```

### royal-decree-2001-01-25 p-c102da4addf8965aeeecc3d4 (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 4. Het document bedoeld in § 1, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-ontwerp;
2° de tijd die de coördinator-ontwerp en zijn eventuele medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-8223994ab218d6a347a74ffe (cited by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 4sexies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Naast de uitvoering van
de opdrachten bedoeld in artikel 18 van de wet is de coördinator-ontwerp, inzonderheid, belast met de volgende
taken :
1° hij stelt het veiligheids- en gezondheidsplan op en neemt er de keuzen, bedoeld in artikel 17 van de wet in op,
alsook de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste
op de bouwplaats aanwezig moet zijn;
2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;
3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen
voorzover deze elementen hen betreffen;
4° hij zorgt ervoor dat de betrokkenen schriftelijk in kennis worden gesteld van hun eventuele gedragingen,
handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes; daartoe mag hij ook
een coördinatiedagboek aanwenden;
5° hij adviseert de opdrachtgevers inzake de overeenstemming van het document gevoegd bij de offertes,
bedoeld in artikel 30, tweede lid, 1°, met het veiligheids- en gezondheidsplan en stelt hen in kennis van eventuele
niet-overeenstemmingen;
6° hij opent het postinterventiedossier, houdt het bij en vult het aan;
7° hij draagt het veiligheids- en gezondheidsplan, het eventuele coördinatiedagboek en het
postinterventiedossier over aan de opdrachtgevers en stelt die overdracht en het einde van het ontwerp van
bouwwerk schriftelijk vast.
```

### royal-decree-2001-01-25 p-82e001d2f840f07d46047a4c (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 4septies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De opdracht van de
coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 4sexies, 7°.
Onderafdeling II.De coördinatie van de verwezenlijking van het bouwwerk
```

### royal-decree-2001-01-25 p-0b47b8d2936ffbaf6b226cc4 (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
§ 3. Het document bedoeld in artikel 9, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, het aantal adjuncten van de coördinator-ontwerp en de wijze waarop zij worden
aangesteld;
2° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-ontwerp;
3° de tijd die de coördinator-ontwerp en zijn eventuele adjuncten en medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-5276170001d49793ec39ac4d (cited by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 11. Naast de uitvoering van de opdrachten bedoeld in artikel 18 van de wet is de coördinator-ontwerp,
inzonderheid, belast met de volgende taken :
1° hij stelt het veiligheids- en gezondheidsplan op, (en neemt er de keuzen, bedoeld in artikel 17 van de wet in
op, alsook de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten
minste op de bouwplaats aanwezig moet zijn); <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-01-
2005>
2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;
3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen voor
zover deze elementen hen betreffen;
4° hij adviseert de (opdrachtgevers) inzake de overeenstemming van het document gevoegd bij de offertes,
bedoeld in artikel 30, tweede lid, 1°, met het veiligheids- en gezondheidsplan en stelt hen in kennis van eventuele
niet-overeenstemmingen; <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>
5° hij opent het coördinatiedagboek en postinterventiedossier, houdt ze bij en vult ze aan (...); <KB 2005-01-
19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>
6° hij draagt het veiligheids- en gezondheidsplan, het coördinatiedagboek en het postinterventiedossier over
aan de (opdrachtgevers) en stelt die overdracht en het einde van het ontwerp van bouwwerk vast in het
coördinatiedagboek en in een afzonderlijk document. <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-
01-2005>
```

### royal-decree-2001-01-25 p-2508d05341e3fad7107fc743 (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 12. De opdracht van de coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 11, 6°.
Onderafdeling II. - De coördinatie van de verwezenlijking van het bouwwerk.
```

### royal-decree-2001-01-25 p-4b469f829a0567f0f3901665 (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 43. § 1. (Een postinterventiedossier wordt opgesteld overeenkomstig de bepalingen van artikel 36.) <KB
2005-01-19/31, art. 34, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-7c382cb9ff13a4bfe59dbd07 (cited by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
§ 2. Het in § 1 bedoelde postinterventiedossier wordt opgesteld door de opdrachtgever of door een door hem
aangestelde derde.
De opdrachtgever ziet er tevens op toe dat het postinterventiedossier wordt aangepast aan de eventuele
wijzigingen die tijdens de verwezenlijking van het bouwwerk aan het project worden aangebracht.
Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen.
Onderafdeling I. - Toepassingsgebied.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-5a609598-df6a-4af9-9eee-60cacd8569bf)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-3658e30d30a2859f039c6af3 (cited by lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

```text
Art. 37. Een coördinatiestructuur wordt opgericht op alle bouwplaatsen waarvan, hetzij, het vermoedelijk
werkvolume meer dan 5 000 mandagen bedraagt, hetzij de totale prijs van de werken, geschat door de
bouwdirectie belast met het ontwerp, 2 500 000 EUR, BTW niet meegerekend overschrijdt, en waar ten minste
drie aannemers gelijktijdig werken uitvoeren.
(Het in vorig lid vermeld bedrag wordt gekoppeld aan het indexcijfer van de consumptieprijzen overeenkomstig
de beginselen bepaald door de artikelen 2, 4, 5 en 6, 1° van de wet van 1 maart 1977 houdende inrichting van
een stelsel waarbij sommige uitgaven in de overheidssector aan het indexcijfer van de consumptieprijzen van het
Rijk worden gekoppeld.
```

### royal-decree-2001-01-25 p-1c14244cc5960dbbcc29af9f (cited by lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

```text
Artikel 4 van dezelfde wet, aangevuld bij artikel 18, § 2 van het koninklijk besluit van 24 december 1993 ter
uitvoering van de wet van 6 januari 1989 tot vrijwaring van het concurrentievermogen, voorziet dat enkel de
gezuiverde gezondheidsindex in aanmerking mag genomen worden voor de sociale prestaties.
De basisspilindex bedraagt 107,30.) <KB 2005-01-19/31, art. 31, 004; Inwerkingtreding : 27-01-2005>
Op het gemotiveerd verzoek van de coördinator-verwezenlijking organiseert de opdrachtgever een
coördinatiestructuur op andere bouwplaatsen dan deze bedoeld in het eerste lid.
```

### royal-decree-2001-01-25 p-55122d9a2c2368899122d74b (context by lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

```text
Art. 38. (Opgeheven) <KB 2005-01-19/31, art. 32, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-c45fc1b526c642babae0fed1 (context by lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61)

```text
Art. 39. (Opgeheven) <KB 2005-01-19/31, art. 32, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-a2bab809481e2feeaeecc42e (cited by lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 40. De coördinator-verwezenlijking zit de coördinatiestructuur voor.
Hij roept ze samen op eigen initiatief of op het gemotiveerd verzoek van een lid of van de met het toezicht
belaste ambtenaar.
Afdeling V. - Bouwplaatsen waar de werken door één enkele aannemer worden uitgevoerd.
```

### royal-decree-2001-01-25 p-a7ed52e1eba652d83769d8a4 (cited by lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61, lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de
werken worden uitgevoerd door één enkele aannemer.
```

### royal-decree-2001-01-25 p-93ef710549dbb421bd71f71e (context by lk-e5d9eab7-449f-447f-a8af-c59e57b88337, lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
27-01-2005>
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
Pagina 4 van 37 Copyright Belgisch S taatsblad 18-04-2023
meerdere aannemers.) <KB 2005-01-19/31, art. 3, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-0c7d82b1610b5e55622f4b02 (cited by lk-e5d9eab7-449f-447f-a8af-c59e57b88337, lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
Art. 4. <KB 2005-01-19/31, art. 3, 004; Inwerkingtreding : 27-01-2005> § 1. De bepalingen van deze afdeling
zijn van toepassing op de tijdelijke of mobiele bouwplaatsen die betrekking hebben op bouwwerken waarvan de
totale oppervlakte kleiner is dan 500 m2 en waar werken worden uitgevoerd door ten minste twee aannemers,
die tegelijkertijd of achtereenvolgens tussenkomen.
```

### royal-decree-2001-01-25 p-2d8ef1a82ce644a9fe965346 (cited by lk-e5d9eab7-449f-447f-a8af-c59e57b88337, lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
§ 2. Het bouwen en het afbreken van bouwwerken opgenomen in de lijst vastgesteld in de bijlage V zijn van de
toepassing van de bepalingen van deze afdeling uitgesloten.
Onderafdeling I. - De coördinatie van het ontwerp van het bouwwerk. <Ingevoegd bij KB 2005-01-19/31, art. 3;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-8cd18be837c0324bcaffcc77 (cited by lk-e5d9eab7-449f-447f-a8af-c59e57b88337, lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
Art. 4bis. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Behalve indien met
zekerheid vaststaat dat de werken op de tijdelijke of mobiele bouwplaats door één enkele aannemer zullen
worden uitgevoerd, stelt de bouwdirectie belast met het ontwerp tijdens de studiefase van het ontwerp van het
bouwwerk één coördinator-ontwerp aan.
(In afwijking van vorig lid mag een opdrachtgever die werkgever is, de verplichting van de bouwdirectie belast
met het ontwerp te zijnen laste nemen. In dit geval vervult de opdrachtgever alle verplichtingen van de
bouwdirectie belast met het ontwerp bedoeld in deze onderafdeling.) <KB 2006-03-22/45, art. 1, 006;
Inwerkingtreding : 22-04-2006>
Indien het ontwerp van het bouwwerk de medewerking van een architect wettelijk vereist, wordt de functie van
coördinator-ontwerp uitgeoefend door :
1° hetzij een architect die voldoet aan de bepalingen van artikel 65ter, § 1;
2° hetzij een coördinator-ontwerp die voldoet aan de bepalingen van artikel 65ter, § 1;
3° hetzij een coördinator-verwezenlijking met een continue praktische beroepservaring van ten minste drie jaar
als coördinator-verwezenlijking en die voldoet aan de bepalingen van artikel 65ter, § 1.
Indien het ontwerp van het bouwwerk wettelijk niet de medewerking van een architect vereist, wordt de functie
van coördinator-ontwerp uitgeoefend door :
1° hetzij één van de in het tweede lid bedoelde personen;
2° hetzij een bouwdirectie belast met de uitvoering of een aannemer die voldoen aan de bepalingen van, al
naargelang het geval, artikel 65quater, § 2 of artikel 65quinquies, 3°.
```

### royal-decree-2001-01-25 p-924ca04c8059d3f6b78bc6a8 (cited by lk-e5d9eab7-449f-447f-a8af-c59e57b88337)

```text
Art. 4ter. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De bouwdirectie belast met
het ontwerp mag de uitwerking van het project niet aanvatten of verder zetten, zolang de coördinator-ontwerp
niet is aangesteld.
```

### royal-decree-2001-01-25 p-230ccca91d6f48cb49907e8e (context by lk-e5d9eab7-449f-447f-a8af-c59e57b88337)

```text
Art. 4quater. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> § 1. De bouwdirectie
belast met het ontwerp ziet erop toe dat de coördinator-ontwerp :
1° zijn opdrachten, bedoeld in artikel 4sexies, volledig en adequaat vervult;
2° betrokken wordt bij alle etappes van de werkzaamheden betreffende de uitwerking, wijzigingen en
aanpassingen van het ontwerp van het bouwwerk;
3° alle informatie krijgt die nodig is voor de uitvoering van zijn opdrachten; hiertoe wordt de coördinator
uitgenodigd op alle vergaderingen, georganiseerd door de bouwdirectie belast met het ontwerp, en ontvangt hij
alle door deze bouwdirectie verwezenlijkte studies binnen een termijn die hem toelaat zijn opdrachten uit te
voeren;
4° bij het einde van zijn opdracht een exemplaar van het geactualiseerde veiligheids- en gezondheidsplan, het
eventuele geactualiseerde coördinatiedagboek en het geactualiseerde postinterventiedossier aan de
opdrachtgever, of in het geval van meerdere opdrachtgevers, aan de opdrachtgevers overmaakt.
```

### royal-decree-2001-01-25 p-b27006bf5fe25ee48ff5b273 (cited by lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
Art. 42. § 1. Bij de toepassing van (de artikelen 4octies of 13) is de opdrachtgever ertoe gehouden een
exemplaar van het veiligheids- en gezondheidsplan aan de aannemer over te maken. <KB 2005-01-19/31, art.
33, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-6b45302ac7ae0b5313aa89e7 (cited by lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de
opdrachtgever ertoe gehouden : <KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>
1° bij de toepassing van (de artikelen 4octies of 13), de bepalingen van het veiligheids- en gezondheidsplan die
op hem, in de hoedanigheid van opdrachtgever, van toepassing zijn, na te leven; <KB 2005-01-19/31, art. 33,
004; Inwerkingtreding : 27-01-2005>
2° erover te waken dat de aannemer de nodige informatie ontvangt met betrekking tot de risico's inzake het
welzijn van de betrokken personen op de plaats waar de werken worden uitgevoerd;
3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten
op de plaats van uitvoering van de werken worden gecoördineerd en dat met de aannemer wordt samengewerkt
bij de uitvoering van de maatregelen inzake veiligheid en gezondheid van de personen betrokken bij het uitvoeren
van de werken;
4° in de andere dan de onder 3° bedoelde gevallen, de activiteiten op de plaats van uitvoering van de werken te
coördineren en met de aannemer samen te werken bij de uitvoering van de maatregelen inzake veiligheid en
gezondheid van de personen betrokken bij het uitvoeren van de werken.
Pagina 14 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-29476fafd3f85bfec811bf57 (cited by lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b, lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 3. De aannemer is ertoe gehouden :
1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan
die werken;
2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°.
```

### royal-decree-2001-01-25 p-9f3653943dfd66a9d9aa70fe (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe, lk-a75d3fb0-0fbe-41b0-925a-de231cae1166)

```text
§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe
gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking.
```

### royal-decree-2001-01-25 p-f11a9dd4aa60c311d85790ad (cited by lk-7e692a37-fa04-48c3-8cc4-e506703c1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 4octies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De coördinatie,
uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de verwezenlijking van het bouwwerk
niet verder gezet, wanneer alle werken door één enkele aannemer worden uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### royal-decree-2001-01-25 p-03673d47b0730b3e3aeafe67 (cited by lk-7e692a37-fa04-48c3-8cc4-e506703c1166, lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 4nonies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Wanneer de werken op
de tijdelijke of mobiele bouwplaats door één enkele aannemer worden uitgevoerd, moet, behalve in geval van
overmacht, de verplichting bedoeld in artikel 4decies worden nageleefd van zodra zich onvoorziene
omstandigheden voordoen die de aannemer of de opdrachtgever ertoe aanzetten beroep te doen op één of
meerdere bijkomende aannemers.
```

### royal-decree-2001-01-25 p-623820c552ae4b32b154f967 (cited by lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
Art. 4decies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> § 1. Vóór het begin van
de uitvoering van de werken op de tijdelijke of mobiele bouwplaats stelt de bouwdirectie belast met de controle
op de uitvoering één coördinator-verwezenlijking aan.
```

### royal-decree-2001-01-25 p-1a9b39c769ce1c083b251f97 (cited by lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
§ 2. Bij ontstentenis van een bouwdirectie belast met de controle op de uitvoering valt, de in § 1 bedoelde
verplichting ten laste van :
1° de bouwdirectie belast met de uitvoering;
2° ingeval er meerdere bouwdirecties belast met de uitvoering zijn, de bouwdirectie die als eerste een
overeenkomst afsluit met de opdrachtgevers;
3° ingeval er meerdere bouwdirecties belast met de uitvoering zijn, en waarbij geen bouwdirectie, noch haar
aannemers of haar onderaannemers gelijktijdig met andere bouwdirecties, hun aannemers of onderaannemers
op de bouwplaats tussenkomen, de bouwdirectie die als eerste op de bouwplaats tussenkomt; bij beëindiging
van haar tussenkomst gaat voormelde verplichting over naar de volgende bouwdirectie tot beëindiging van haar
tussenkomst en gaat alzo verder over van de ene bouwdirectie op de volgende, tot de beëindiging van het
project.
De in vorig lid, 3°, bedoelde bouwdirectie die haar tussenkomst beëindigt, maakt de instrumenten bij de
coördinatie met de nodige toelichtingen, over aan de bouwdirectie die haar opvolgt. Indien deze bouwdirectie
door haar niet gekend is, maakt zij de instrumenten bij de coördinatie met een schriftelijke toelichting over aan de
opdrachtgever, die deze bewaart en ter beschikking houdt van de volgende tussenkomende bouwdirectie.
Indien de instrumenten bij de coördinatie hen niet verstrekt worden, vragen de in het eerste lid, 3°, bedoelde
bouwdirecties die niet als eerste op de bouwplaats tussenkomen, deze op bij al naargelang het geval, de
voorgaande bouwdirectie of de opdrachtgever.
(§ 2bis. In afwijking van § 1 en § 2, mag een opdrachtgever die werkgever is, de verplichting van de
Pagina 6 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-2137592871ac992feaa1e6bb (cited by lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
bouwdirectie belast met de controle op de uitvoering, respectievelijk de bouwdirectie of de bouwdirecties belast
met de uitvoering te zijnen laste nemen. In dit geval vervult de opdrachtgever alle verplichtingen van deze
bouwdirectie of bouwdirecties bedoeld in deze onderafdeling.) <KB 2006-03-22/45, art. 2, 006; Inwerkingtreding
: 22-04-2006>
```

### royal-decree-2001-01-25 p-8b1c726b0d922265b3cde408 (context by lk-7e692a37-fa04-48c3-8cc4-e506703c1166)

```text
§ 3. De functie van coördinator-verwezenlijking wordt uitgeoefend door :
1° hetzij een architect die voldoet aan de bepalingen van artikel 65ter, § 1;
2° hetzij een coördinator-verwezenlijking die voldoet aan de bepalingen van artikel 65ter, § 1;
3° hetzij een bouwdirectie belast met de uitvoering of een aannemer die voldoen aan de bepalingen van artikel
65ter, § 2.
```

### royal-decree-2001-01-25 p-fda5297d4e5befc15e6e61c9 (cited by lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 13. De coördinatie, uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de
verwezenlijking van het bouwwerk niet verdergezet, wanneer alle werken door één enkele aannemer worden
uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### royal-decree-2001-01-25 p-69a981be0443adcdc99245c7 (context by lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6)

```text
Art. 14. Wanneer de werken op de tijdelijke of mobiele bouwplaatsen door één enkele aannemer worden
uitgevoerd, moet, behalve in geval van overmacht, de verplichting bedoeld in artikel 15 (...) worden nageleefd van
zodra zich onvoorziene omstandigheden voordoen die de aannemer of de opdrachtgever ertoe aanzetten
beroep te doen op één of meerdere bijkomende aannemers. <KB 2005-01-19/31, art. 11, 004; Inwerkingtreding
: 27-01-2005>
```

### royal-decree-2001-01-25 p-0102eba4f9d7fe3dbc01bd11 (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 2. Zonder afbreuk te doen aan de verantwoordelijkheden van de verschillende tussenkomende partijen, ziet
de bouwdirectie belast met het ontwerp erop toe dat de verschillende tussenkomende partijen samenwerken en
hun activiteiten coördineren, teneinde aan de coördinator-ontwerp de bevoegdheid, de middelen en de informatie
te verzekeren, nodig voor de goede uitvoering van zijn opdrachten.
```

### royal-decree-2001-01-25 p-8493796faffcaae0e8f763a8 (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 4quinquies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> § 1. Wanneer de
bouwdirectie belast met het ontwerp niet de functie van coördinator-ontwerp uitoefent, maakt de aanstelling van
deze laatste het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze beide partijen.
Wanneer de coördinator-ontwerp een werknemer is van de bouwdirectie belast met het ontwerp, maakt de
aanstelling van de coördinator het voorwerp uit van een document dat door deze bouwdirectie en de coördinator
is ondertekend.
```

### royal-decree-2001-01-25 p-2123fc282e3a900100481a2a (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 2. De overeenkomst of het document, bedoeld in § 1, eerste en tweede lid, bepalen de regels voor het
vervullen van de opdrachten van de coördinator-ontwerp en de hem ter beschikking gestelde middelen.
Deze overeenkomst, of dit document mogen geen clausules bevatten, die de verantwoordelijkheden, welke
krachtens de wet of dit besluit aan de andere tussenkomende partijen toekomen, geheel of gedeeltelijk aan de
coördinator overdragen.
```

### royal-decree-2001-01-25 p-efa76d54780fc12191356bef (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 3. De overeenkomst, of het document bepalen inzonderheid nader :
1° de taken die de coördinator-ontwerp in toepassing van artikel 4sexies moet vervullen;
2° het ogenblik waarop de coördinator-ontwerp zijn opdracht aanvangt;
3° de verplichtingen van de bouwdirectie belast met het ontwerp, voortvloeiend uit de bepalingen van artikel
Pagina 5 van 37 Copyright Belgisch S taatsblad 18-04-2023
4quater.
4° de momenten in de verschillende fases van het ontwerp waarop de coördinator-ontwerp met de
opdrachtgevers en de bouwdirectie belast met het ontwerp overlegt of kan overleggen en de door hen gemaakte
keuzen, bedoeld in artikel 17 van de wet, in het veiligheids- en gezondheidsplan vastlegt;
```

### royal-decree-2001-01-25 p-2201e6977a23f43f07854e84 (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 2. De overeenkomst of het document, bedoeld in § 1, eerste en tweede lid, bepalen de regels voor het
vervullen van de opdrachten van de coördinator-verwezenlijking en de hem ter beschikking gestelde middelen.
Deze overeenkomst, of dit document mogen geen clausules bevatten, die de verantwoordelijkheden, welke
krachtens de wet of dit besluit aan de andere tussenkomende partijen toekomen, geheel of gedeeltelijk aan de
coördinator overdragen.
```

### royal-decree-2001-01-25 p-553046f311c35a134f0e642f (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 3. De overeenkomst, of het document bepalen inzonderheid nader :
1° de taken die de coördinator-verwezenlijking in toepassing van artikel 4quinquies decies moet vervullen;
2° het ogenblik waarop de coördinator-verwezenlijking zijn opdracht aanvangt;
3° de verplichtingen van de bouwdirectie belast met de aanstelling van de coördinator-verwezenlijking,
voortvloeiend uit de bepalingen van artikel 4duodecies;
4° de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste op
de bouwplaats aanwezig zal zijn.
```

### royal-decree-2001-01-25 p-0a260e41219a0e34fb0d1b4f (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 4. Het document bedoeld in § 1, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-verwezenlijking;
2° de tijd die de coördinator-verwezenlijking en zijn eventuele medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-bb6ed46ec60bf4617e7304fb (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 10. § 1. De overeenkomst of het document, bedoeld in artikel 9, eerste en tweede lid, bepalen de regels
voor het vervullen van de opdrachten van de coördinator-ontwerp en de hem ter beschikking gestelde middelen.
Deze overeenkomst, of dit document mogen geen clausules bevatten, die de verantwoordelijkheden, welke
krachtens de wet of dit besluit aan de andere tussenkomende partijen toekomen, geheel of gedeeltelijk aan de
coördinator overdragen.
```

### royal-decree-2001-01-25 p-4eaf550efa0bcad7d1a9c70b (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 2. De overeenkomst, of het document bepalen inzonderheid nader :
1° de taken die de coördinator-ontwerp in toepassing van artikel 11 moet vervullen;
2° het ogenblik waarop de coördinator-ontwerp zijn opdracht aanvangt;
3° de verplichtingen van de (opdrachtgevers), voortvloeiend uit de bepalingen van artikel 7. <KB 2005-01-
19/31, art. 9, 004; Inwerkingtreding : 27-01-2005>
(4° de momenten in de verschillende fases van het ontwerp waarop de coördinator-ontwerp met de
opdrachtgevers en de bouwdirectie belast met het ontwerp overlegt of kan overleggen en de door hen gemaakte
keuzen, bedoeld in artikel 17 van de wet, in het veiligheids- en gezondheidsplan vastlegt.) <KB 2005-01-19/31,
```

### royal-decree-2001-01-25 p-62d4945510b937926acd899c (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
art. 9, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-54b92f14938a5472b095cb5e (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 21. § 1. De overeenkomst, of het document, bedoeld in artikel 20, eerste en tweede lid, bepalen de regels
voor het vervullen van de opdrachten van de coördinator-verwezenlijking en de hem ter beschikking gestelde
middelen.
Deze overeenkomst, of dit document mogen geen clausules bevatten, die de verantwoordelijkheden, welke
krachtens de wet of dit besluit aan de andere tussenkomende partijen toekomen, geheel of gedeeltelijk aan de
coördinator overdragen.
```

### royal-decree-2001-01-25 p-5c7495e63ffd951cda64e124 (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 2. De overeenkomst, of het document bepalen inzonderheid nader :
1° de taken die de coördinator-verwezenlijking in toepassing van artikel 22 moet vervullen;
2° het ogenblik waarop de coördinator-verwezenlijking zijn opdracht aanvangt;
3° de verplichtingen van de (opdrachtgevers), voortvloeiend uit de bepalingen van artikel 17. <KB 2005-01-
19/31, art. 15, 004; Inwerkingtreding : 27-01-2005>
(4° de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste op
de bouwplaats aanwezig zal zijn.) <KB 2005-01-19/31, art. 15, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-05a42618471562fa5f10d74c (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
§ 3. Het document bedoeld in artikel 20, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, het aantal adjuncten van de coördinator-verwezenlijking en de wijze waarop zij worden
aangesteld;
2° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-verwezenlijking;
3° de tijd die de coördinator-verwezenlijking en zijn eventuele adjuncten en medewerkers voor het vervullen van
de coördinatieopdracht ter beschikking gesteld wordt.
Pagina 10 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-471abab28fdb1cc188d0a930 (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 8. De aangeduide coördinator-ontwerp kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-ontwerp.
```

### royal-decree-2001-01-25 p-9f9e4f0e979d8de52f1c6fef (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 9. <KB 2005-01-19/31, art. 8, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
ontwerp maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en de
Pagina 8 van 37 Copyright Belgisch S taatsblad 18-04-2023
opdrachtgevers.
Wanneer de coördinator-ontwerp een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-63c7c0348ca4aa4489acd35d (context by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 19. De aangeduide coördinator-verwezenlijking kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-4d9deb5d2b9167ced6f4fabe (cited by lk-5bef1205-50f6-460c-bd8b-165c627945cf)

```text
Art. 20. <KB 2005-01-19/31, art. 14, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
verwezenlijking maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en
de opdrachtgevers.
Wanneer de coördinator-verwezenlijking een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```


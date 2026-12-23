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
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-15218c55-c49b-4153-8f07-45df833ba8ed

- inputSha256: `e0ec0e4910a73550d07b7c80cc173764c19a2fc4b61227a4cb4bc166483d230b`
- dependencyDigests: `{}`
- passages: e-invoicing-act-2024-02-06/p-e170a4554de73e6f41a2b130 (cited), e-invoicing-act-2024-02-06/p-d87d3365b15a57a74670e78f (cited), e-invoicing-act-2024-02-06/p-1324021cb3b7c19d3b0b302b (context), e-invoicing-act-2024-02-06/p-cdb45f336a50b1ec11c7c9fe (context), e-invoicing-act-2024-02-06/p-2dd6b3b1019db7057dcf42f5 (context), e-invoicing-act-2024-02-06/p-c19f7a0b73d1a65801fa0749 (cited), e-invoicing-act-2024-02-06/p-d9fc305190d6bf5f734416c2 (context), e-invoicing-act-2024-02-06/p-38022d1c9a73939346b63967 (context), e-invoicing-act-2024-02-06/p-319c7fd70fb47c8991670cf3 (cited), e-invoicing-act-2024-02-06/p-3836f7dbba274702a4f4308f (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context), vat-code-art-53/p-930807156088e5c12bd18567 (context), vat-code-art-53/p-4d2f6444f87e62a8312e3cf7 (cited), vat-code-art-53/p-64c2b918c9e2b7746d02a419 (context), vat-royal-decree-2025-12-17/p-58b4d3b92841bde9a7607a14 (context), vat-royal-decree-2025-12-17/p-4c03bd477a1f891072dcf986 (cited), vat-royal-decree-2025-12-17/p-9063aa21e38d8d60521a8afc (context), vat-circular-2026-c-65/p-0c707c999096dd70bcb42927 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (cited), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15218c55-c49b-4153-8f07-45df833ba8ed","kind":"obligation","title":"From 1 January 2026 a taxable person established in Belgium (not a taxable person to which the scheme of VAT Code art. 56 applies, which the archived texts distinguish as the flat-rate scheme from the small-enterprise exemption scheme of arts. 56bis to 56undecies, nor a bankrupt for the bankrupt activity) must issue, or have issued in its name, a structured electronic invoice for non-exempt supplies of goods or services to a taxable person that must give its Belgian VAT number (or a VAT-unit member), including invoices for advance payments (from 20 February 2026 only where the customer must give the VAT number of VAT Code art. 50, § 1, first paragraph, 1°, and not where the customer cannot receive it for technical reasons: Act of 10 February 2026 art. 4); a structured electronic invoice is one drawn up, sent and received in a structured electronic form allowing automatic processing (Act of 6 February 2024 arts. 2, 3 and 6; VAT Code arts. 1 § 13, 3° and 53 § 2bis)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"reikt de in Belgi"},{"id":"e2","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit"},{"id":"e3","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:"},{"id":"e4","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50,"},{"id":"e5","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1"},{"id":"e6","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-e170a4554de73e6f41a2b130","quote":"\"gestructureerde elektronische factuur\": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt."},{"id":"e7","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"Art. 6.Deze wet treedt in werking op 1 januari 2026."},{"id":"e8","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-319c7fd70fb47c8991670cf3","quote":"Inwerkingtreding : 1 januari 2026"},{"id":"e9","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:"},{"id":"e10","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"ofwel, een btw-eenheid in de zin van artikel 4,"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e12","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e13","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het eerste lid, 1°, a), worden de woorden \"of 3° \" opgeheven;"},{"id":"e14","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"de paragraaf wordt aangevuld met een lid, luidende:"},{"id":"e15","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1"},{"id":"e16","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e17","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"},{"id":"e18","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen"},{"id":"e19","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen"},{"id":"e20","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"In afwijking van het eerste lid is de in de artikelen 56bis tot en met 56undecies, bedoelde belastingplichtige gehouden tot de in het eerste lid, 1°, bepaalde verplichtingen."},{"id":"e21","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-4c03bd477a1f891072dcf986","quote":"de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen"},{"id":"e22","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-4c03bd477a1f891072dcf986","quote":"le régime forfaitaire prévu à l'article 56 du Code et d'autre part, le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code"},{"id":"e23","sourceId":"vat-circular-2026-c-65","passageId":"p-017285ab0be381d6a725d583","quote":"bijzondere vrijstellingsregeling van belasting waarin de artikelen 56bis tot en met 56undecies van het Btw-Wetboek voorzien"}],"actor":{"text":"Taxable person established in Belgium, excluding taxable persons to which the scheme of VAT Code art. 56 applies (the flat-rate scheme in the archived texts, which distinguish it from the small-enterprise exemption scheme of arts. 56bis to 56undecies; art. 56 itself is not archived) and bankrupt taxable persons for the bankrupt activity.","evidenceIds":["e1","e2","e20","e21","e22","e23"]},"action":{"text":"Issue (or have issued in its name by the customer or a third party) a structured electronic invoice for supplies not exempt under VAT Code art. 44 to a taxable person that must communicate its Belgian VAT number for the transaction, or to a VAT unit through a member's sub-number; also when VAT becomes chargeable on (part of) the price in advance.","evidenceIds":["e2","e3","e4","e5","e9","e10"]},"conditions":[{"text":"A structured electronic invoice is drawn up, sent and received in a structured electronic form allowing its automatic and electronic processing (new VAT Code art. 1 § 13, 3°).","evidenceIds":["e6"]}],"exceptions":[{"text":"The consolidated VAT Code art. 53 § 2bis (FisconetPlus copy, archived as vat-code-art-53) has a last paragraph that the Act of 6 February 2024 did not contain: no structured electronic invoice is due when the recipient cannot, for technical reasons, receive it itself or through a third party; an ordinary invoice under § 2 is then still due; the paragraph was added by the Act of 10 February 2026, art. 4, 4°, in force on its publication on 20 February 2026 (art. 22), so it did not apply from 1 January to 19 February 2026 (see also lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1).","evidenceIds":["e11","e12","e14","e15","e16","e17"]}],"timing":[{"text":"In force from 1 January 2026 (Act art. 6, first paragraph; Justel header).","evidenceIds":["e7","e8"]},{"text":"From 1 January to 19 February 2026 the customer condition of point a) covered a taxable person that must give its VAT number under VAT Code art. 50, § 1, first paragraph, 1° or 3°; from 20 February 2026 (Act of 10 February 2026, art. 4, 1°, in force on its publication under art. 22) it covers only the VAT number under 1°.","evidenceIds":["e19","e13","e15","e16","e17","e18"]}],"limitations":["Research package rq-fb45ed2cfe34533f4f5bd1488dfd73f8. Passages cited: p-319c7fd70fb47c8991670cf3, p-d87d3365b15a57a74670e78f, p-c19f7a0b73d1a65801fa0749. Context: art. 2 p-e170a4554de73e6f41a2b130 (outside the package).","Text read in the archived Justel copy of the Act of 6 February 2024 introducing structured e-invoicing (e-invoicing-act-2024-02-06, Dutch), with text updates to 20 February 2026 per its title note; it is an amending act, so the consolidated VAT Code and Income Tax Code articles it changes were not read in their current wording here. The force of the 2026 changes to § 2bis is recorded under timing and exceptions (LR5 improvement line). Some quotes stop before a character that an earlier extraction had decoded wrongly.","Art. 6 had a second paragraph that was removed by the Act of 10 February 2026 (in force 2 March 2026); its former content was not read, so any transitional tolerance it held is unknown here. The technical standards (Peppol by default) are in the royal decree of 8 July 2025, covered by existing propositions such as lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59 and lk-d7e5b888-c01e-4d13-b322-099301f2c4b0. The consolidated VAT Code art. 53 § 2bis (archived as vat-code-art-53, FisconetPlus, p-72f5aef3b5b710f5b8d1cbdc) was compared in the second-opinion review: its first paragraph matches the text quoted here except that point a) names only the VAT number of art. 50, § 1, first paragraph, 1° where the Act of 6 February 2024 says \"1° of 3°\" (this is the amendment by the Act of 10 February 2026, art. 4, 1°, in force 20 February 2026, not a discrepancy between copies; see timing and lk-99e8ade9-067c-49b8-9429-8d0eca0867d0), and it adds the technical-reasons paragraph stated under exceptions. For Flie: invoices to business customers need a structured e-invoice route (an export to the company's Peppol provider); Flie must not claim an invoice was delivered unless the provider confirms it.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-11: the Act of 10 February 2026 (vat-act-2026-02-10, art. 4, 1° and 4°, p-d9d5b6332b4e8f674b6b1eaa; art. 22, p-8bd2777ad890a4792ee54968; published 20 February 2026, p-4b897e01956cfb4b2be81cb2) settles the earlier open points: it deleted 'of 3°' from § 2bis, first paragraph, 1°, a), and added the technical-reasons paragraph, both in force on 20 February 2026, which FisconetPlus confirms (vat-code-art-53 history, p-c9b411e2e9d0e3a98e4a8e2c). Timing and exception now give both periods; the stale 'not verified' and 'copies differ' notes were replaced.","LR5 improvement 2026-12-11 (second round): the excluded group was mislabelled 'the small-business exemption scheme of VAT Code art. 56'. § 2bis excludes only taxable persons 'op wie de in artikel 56 bedoelde regeling van toepassing is'; the text of art. 56 is not archived. In the archived texts art. 56 is the flat-rate scheme: the government delegate's answer quoted in the Council of State opinion in the file of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17, p-4c03bd477a1f891072dcf986; the opinion itself lists 'de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen') distinguishes 'le régime forfaitaire prévu à l'article 56 du Code' from 'le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code'; VAT Code art. 53, § 1, second paragraph (vat-code-art-53, p-4d2f6444f87e62a8312e3cf7) places the small-enterprise taxable persons in arts. 56bis to 56undecies, as circular 2026/C/65 (guidance, not law; p-017285ab0be381d6a725d583) also does. Title and actor now say this. § 2bis names no exclusion for taxable persons under arts. 56bis to 56undecies; whether their supplies fall within § 2bis, first paragraph, 1° (supplies other than those exempt under art. 44) is not settled by the texts read and is left open here, not inferred. Arts. 56 and 56bis to 56undecies are to be archived before either reading is relied on.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-act-2024-02-06, vat-act-2026-02-10, vat-royal-decree-2025-12-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3

- inputSha256: `a2f68d4fb48d669730ff5de0112eb9a92b44a331ee0ef454379fa0b9cde357a7`
- dependencyDigests: `{}`
- passages: e-invoicing-act-2024-02-06/p-e170a4554de73e6f41a2b130 (context), e-invoicing-act-2024-02-06/p-d87d3365b15a57a74670e78f (cited), e-invoicing-act-2024-02-06/p-1324021cb3b7c19d3b0b302b (context), vat-code-art-53/p-fe67593fad1c912f204d1f6e (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (cited), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), e-invoicing-act-2024-02-06/p-2dd6b3b1019db7057dcf42f5 (context), e-invoicing-act-2024-02-06/p-c19f7a0b73d1a65801fa0749 (cited), e-invoicing-act-2024-02-06/p-d9fc305190d6bf5f734416c2 (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3","kind":"obligation","title":"A recipient of a structured e-invoice identified for VAT under VAT Code art. 50, § 1, first paragraph, 1° (1° or 3° until 19 February 2026) must be able to receive it, itself or through a third party, in the format issued, and cannot rely on art. 53 § 2, fourth paragraph (electronic invoices only with the customer's acceptance) (art. 53 § 2bis, fifth paragraph, amended by the Act of 10 February 2026 art. 4, 3°)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;"},{"id":"e2","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer."},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het vijfde lid, worden de woorden \"of 3° \" opgeheven;"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:"},{"id":"e6","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is ge"},{"id":"e7","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"Art. 6.Deze wet treedt in werking op 1 januari 2026."},{"id":"e8","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1"},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"}],"actor":{"text":"Recipient of a structured electronic invoice issued under art. 53 § 2bis that is identified for VAT under art. 50, § 1, first paragraph, 1° (from 1 January to 19 February 2026 also under 3°).","evidenceIds":["e5","e6","e4"]},"action":{"text":"Be able to receive the structured electronic invoice, itself or through a third party in its name and for its account, in the format in which it was issued.","evidenceIds":["e1","e5"]},"exceptions":[{"text":"The recipient cannot rely on art. 53 § 2, fourth paragraph, which in the consolidated text says that using an electronic invoice is allowed subject to the customer's acceptance; such a recipient cannot withhold that acceptance.","evidenceIds":["e2","e3"]}],"timing":[{"text":"From 1 January 2026 the duty covered recipients identified under art. 50, § 1, first paragraph, 1° or 3° (Act of 6 February 2024, art. 6); from 20 February 2026 the Act of 10 February 2026, art. 4, 3°, in force on its publication (art. 22; published 20 February 2026), deleted 'of 3°', so it covers only recipients identified under 1°.","evidenceIds":["e7","e6","e4","e5","e8","e9","e10"]}],"limitations":["Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Text read in the archived Justel copy of the Act of 6 February 2024 introducing structured e-invoicing (e-invoicing-act-2024-02-06, Dutch; an amending act, art. 3 inserting VAT Code art. 53 § 2bis) and in the consolidated VAT Code art. 53 (vat-code-art-53, FisconetPlus).","The consolidated § 2bis also has a technical-reasons paragraph under which the issuer need not issue a structured e-invoice when the recipient cannot receive it for technical reasons (lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1); its relation to the recipient duty here is not stated in the text. For Flie: a company identified for VAT must be able to receive structured e-invoices through its provider; Flie does not receive invoices in its current scope.","LR5 improvement 2026-12-11: split from the compound record lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf, which an LR5 review (ATOMICITY, MAJOR) found joined four rules of VAT Code art. 53 § 2bis, second to fifth paragraphs, with different actors, two of them amended separately by the Act of 10 February 2026. This successor records the recipient's duty to be able to receive and its loss of the § 2, fourth paragraph acceptance, as amended by the Act of 10 February 2026, art. 4, 3°. Its claims and quotations come from the original (evidence renumbered), with the entry into force of the Act of 6 February 2024 (art. 6, p-c19f7a0b73d1a65801fa0749) added; the original keeps all its evidence and history.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-act-2024-02-06, vat-act-2026-02-10 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7"],"note":"Act of 6 February 2024, art. 6, first paragraph: in force on 1 January 2026."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf","evidenceIds":["e1","e2"],"note":"Atomic successor: the recipient duty of § 2bis, fifth paragraph, which the original stated in its action and exception."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a

- inputSha256: `0927dacb35a506f9eefc3f58834d0ceaf6de128bae98d5ababf7a4190c727839`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a","kind":"obligation","title":"Industrial building fire-load class determination","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Client (bouwheer) of the industrial building","evidenceIds":["e1"]},"action":{"text":"Determine the fire-load class and, where applicable, the design fire load in which the industrial building or its parts are classified. Failing such a determination, the decree presumes that the building is not used solely for storage and belongs to class C; this presumption is a legal default, not an act of the client.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e4","e5","e6"]},{"text":"Where the industrial building has several compartments, the class or design fire load may be determined per compartment, and the related requirements then apply only to that compartment.","evidenceIds":["e3"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: actor translated as client (bouwheer), the commissioning principal of the works rather than the owner of the finished building; the class C presumption is stated as the default that applies when no determination is made, and the per-compartment option is added (point 2).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e4","e5","e6"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b

- inputSha256: `7418178c158fc18ad24a430cd379d4f76485a75d1568a9d0f9da526ab2f567bf`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (context), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (cited), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b","kind":"deadline","title":"Automatic industrial fire extinguishing system inspections","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 5.4 (passive wording)","evidenceIds":["e1","e2"]},"action":{"text":"Have the general automatic extinguishing installation inspected at commissioning and then periodically by an inspection body accredited under the Act of 20 July 1990 on the accreditation of conformity assessment bodies, or under an equivalent recognition procedure of another EU Member State, Turkey or an EFTA country party to the EEA Agreement.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"An industrial building or compartment is equipped with a general automatic extinguishing installation; point 5.4 sets conditions for such an installation and does not itself require one.","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"At commissioning, then every year; for sprinkler installations every six months.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: the duty-holder is marked as not stated, the installation trigger moved to conditions and the inspection intervals to timing. The decree still names the Act of 20 July 1990; accreditation of conformity assessment bodies is now organised in Book VIII, title 2 of the Code of Economic Law (art. VIII.30, p-534366025901de4129eb0ccd: the national accreditation body manages the accreditation procedure). The provisions that repealed the 1990 Act and redirect references to it are not archived, so the current legal basis of the decree's reference stays unverified; the decree's wording is kept as written. The regular checks and maintenance of point 5.1 are a separate requirement and do not replace these inspections.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c

- inputSha256: `dae61165320f91824c3a38cf6a8c164e7d2b9a7ace7add548292e3e6beb04a83`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (cited), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (cited), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-acb932ad25165e09fe3d178f (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c","kind":"obligation","title":"Industrial fire reporting and continuous alarm supervision","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-35038b3a021f7d4a09a86547","quote":"Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 5.5 (passive wording)","evidenceIds":["e1"]},"action":{"text":"Report every outbreak of fire to the territorially competent fire brigade; to that end, keep the signals of the fire detection control panel and of automatic extinguishing installations under continuous supervision by one or more competent persons, locally, remotely or by a combination of both.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"Supervision covers the signals of the installations actually present: the fire detection installation of point 5.2 (for class A industrial buildings of at most 2 000 m2 one with manual call points suffices) and any automatic extinguishing installation; point 5.5 does not itself require an extinguishing installation.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: the duty-holder is marked as not stated, the combined local and remote supervision option is kept explicit and the point 5.2 manual call point alternative is added as context. The separate sentence of point 5.5 that the fire brigade must on arrival be able to contact a responsible person of the industrial building is not covered by this record.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d

- inputSha256: `8e3d2df4035e44c022db5729bdec73b5efa97556aac6d8120d5349ba2ced760e`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d","kind":"threshold","title":"Industrial building distance to property boundary","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 6.2 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"When determining spacing from buildings on neighbouring plots, ensure distance to the property boundary is at least half the minimum required separation distance.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e4","e5","e6"]},{"text":"Separation from buildings on neighbouring plots. The minimum separation distance is the table 4 distance by which point 6.1 deems the 15 kW/m2 radiation limit met, depending on the fire resistance of the facade and its openings.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Distance to the plot boundary at least half of the minimum separation distance. No absolute distance follows from the archived text, because table 4 is not archived.","evidenceIds":["e1","e3"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: point 6.2 is now tied to the radiation criterion and table 4 method of point 6.1. Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Point 6.4 halves the table 4 minimum for facades of sprinkler-equipped buildings (lk-3a9b329e-89d8-4778-afec-8e8347b726ce); the text does not say expressly how that halving combines with point 6.2. Common walls of adjoining buildings follow point 6.5 (compartment walls of point 3.4), a separate rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e4","e5","e6"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `8b81d948dab514016fe1c779f156eeea39fb0ce491ab36ffc307d0e72a2d12cf`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (context), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anci"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden anci"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anci"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anci"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"}],"actor":{"text":"Employer or employee giving notice.","evidenceIds":["e1","e6"]},"action":{"text":"Must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules of that date; part two on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","The employee-notice scale continues in passages outside this package (only the first rows are in p-c31e1b75796fc2a909e390ed); arts. 37/1, 37/3, 37/4 and 37/6-37/9 not read.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added the entry-into-force footnotes from neighbouring passage p-338c65a89b82c464c2010fef (same article). The scales described here are the wording in force from 1 August 2026 (one week below six months of seniority); the scales that applied before that date and the Act of 3 June 2026 with its transitional rules (which notices or contracts the new scales apply to) were not found in the archive. Do not apply these figures to notices given before 1 August 2026 without reading that Act. The Act of 18 May 2026 is archived as source labour-act-2026-05-18 (art. 24, passage p-a0babd7ba82737b2e2054fbc) and matches § 1/1. The rest of the employee scale (up to thirteen weeks from eight years) and the § 3 counter-notice are in p-338c65a89b82c464c2010fef.","Update 2026-12-09: the Act of 3 June 2026 (notice-periods-act-2026-06-03) and the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023) are now archived and were read. They settle the point left open on 8 December: the Act of 3 June 2026 changes only the rows below six months of seniority (art. 37/2 § 1 first paragraph, § 2 and § 3 third paragraph: one week), and its art. 5 limits the new rows to contracts whose performance starts from 1 August 2026, not to notices given from that date. So the one-week figures in this proposition must not be applied to a contract that started before 1 August 2026. Two timing entries and one exception (two-part calculation for contracts from before 2014) were added with quotes. Still open: [settled by the second update of 2026-12-09 below] the Act of 26 March 2018 is not archived, so the employer periods below six months that apply to contracts started between 1 May 2018 and 31 July 2026 cannot be read from the archive (only the 2014 wording and the wording from 1 August 2026 can); whether art. 5 also keeps the old § 3 counter-notice rows for older contracts follows from its wording ('the changes provided by this Act') but was not tested against the parliamentary documents. Not described here: art. 68, third paragraph (white-collar workers earning more than EUR 32,254 on 31 December 2013); art. 70 of the Act of 26 December 2013, which set shorter periods until 31 December 2017 for sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note); art. 37/3 (no derogation by sector agreement).","Update 2026-12-09 (second): the Act of 26 March 2018 on the strengthening of economic growth and social cohesion is now archived (economic-growth-social-cohesion-act-2018-03-26, Justel Dutch text updated to 10 November 2022) and its title 2, chapter 1, section 1 (arts. 2 to 4, 'Wijziging opzeggingstermijnen') was read. It settles the point left open earlier that day: art. 2 replaced only the first paragraph of art. 37/2 § 1 (employer notice) and changed only the rows below six months of seniority, to one, three, four and five weeks (under three months, three to under four, four to under five, five to under six months); the section entered into force on 1 May 2018 (art. 4, publication of 30 March 2018) and applies by the date of the notice, since art. 3 only preserves notices notified before that date. The earlier statement that these periods 'cannot be read from the archive' is superseded, and its framing by contract start date was imprecise for the 2018 change: the 2018 rows applied to every employer notice given from 1 May 2018, whatever the start date of the contract, and since 1 August 2026 they continue to apply only to contracts whose performance started before that date (art. 5 of the Act of 3 June 2026). The timing entry on the earlier wording was corrected with quotes. The header date of the Act in Justel (9 April 2018) is the general commencement, not that of this section. Still open: the two-part calculation for contracts from before 2014 and the points listed as not described in the first update of 9 December are unchanged; the other sections of the 2018 Act were not read for this proposition.","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, still not described here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-1bd5a3d8-2465-4473-808c-daf7e71adea4

- inputSha256: `4b3b2ac880a6386e11ec4e34cfd3c95d359417e94d062cc9c3b7aad6941f5d35`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1bd5a3d8-2465-4473-808c-daf7e71adea4","kind":"obligation","title":"Archived dangerous-goods annex: IBC inspection authorisation prerequisites","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerciële- en/of productieafdeling."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."}],"actor":{"text":"Owner or holder of intermediate bulk containers seeking permission to conduct own periodic inspections under annex point 2.2.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain applicable ISO 9000-series certification, coverage for inspection-related damage and organisational independence of the inspection unit.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"These are only part of the conditions in point 2.2; other prerequisites and authorisation also apply.","evidenceIds":["e1","e2","e3"]},{"text":"Applicants for authorisation to perform the specified periodic tests and inspections themselves, not ordinary carriers. Read within the authorisation regime in the archived annex; current territorial applicability is not established by this record.","evidenceIds":["e4","e1","e2","e3"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","Product scope (REG-dc47db23-f224-4393-98da-28d731891051): retain as Belgian contextual research, conditional on the specialised authorised IBC self-inspection activity, not an ordinary construction carrier's duty. It is outside the present per-vehicle transport-document, equipment and exemption feature scope. Under LR7 (ADR 0061), product relevance is distinct from legal correctness; do not formally reject solely for this relevance limitation. The existing rejected annual-oversight proposition lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78 needs a separate authorised independent reassessment under the rejection-remediation process. Do not release this record as actionable current law without the requisite regional evidence and independent review.","Regional source follow-up: the Brussels 2009 annex was repealed on 27 October 2022; chapter 4 of the Brussels ministerial decree of 13 October 2023 (numac 2023046501, arts. 13–14, https://etaamb.openjustice.be/nl/ministerieel-besluit-van-13-oktober-2023_n2023046501.html) contains a corresponding road-transport provision. Text reproduction checked; official Justel retrieval was unavailable on 12 December 2026. Flemish Codex and Wallex versions retain annex 2.2–2.7. Archive and version-bind the applicable regional texts, verify commencement, amendments, transitional period and competent authority before any reactivation; no current nationwide or rail obligation is inferred.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from dangerous-goods-royal-decree-2009 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd

- inputSha256: `60680ea821c3b149d992e01c7449fccda0f44f43d436a945c5e79d307c51ef2a`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (cited), construction-works-act-1960/p-975d7e2cb4a7c33ccbc7c28b (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (cited), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","kind":"prohibition","title":"Ban on construction works on Saturdays, Sundays and public holidays (Act of 6 April 1960, art. 4, 2° to 4°, as in force from 1 June 2026): works covered by the Act may not be carried out on Saturday (or the part of Saturday on which construction workers have rest under the law or a generally binding joint-committee agreement), on Sunday, or on a public holiday or replacement day for which the person concerned is paid under the Public Holidays Act of 4 January 1974; derogations under working-time and rest-day legislation remain possible (art. 5) and infringements are handled under the Social Penal Code (art. 6); art. 4, 1° and art. 4bis were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026, which leave 2° to 4° unchanged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-66615fc5718399624c7d620f","quote":"De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"Afdeling 4. - Nachtarbeid"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-ee2ac9d30f1dd5f007cf45eb","quote":"Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Anyone carrying out works covered by the Act of 6 April 1960 (see its arts. 1-3).","evidenceIds":["e1"]},"action":{"text":"Do not carry out the covered works on Saturdays (or the part of Saturday that is rest time for construction workers by law or a generally binding collective agreement), on Sundays, or on public holidays or paid replacement days.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Infringements of the Act and its implementing decrees are detected, established and punished under the Social Penal Code.","evidenceIds":["e8"]}],"exceptions":[{"text":"Derogations in the laws and decrees on working time and rest days remain applicable (art. 5; see the separate proposition on notifying them).","evidenceIds":["e7"]}],"timing":[{"text":"Art. 4, 1° was repealed by art. 19 of the Act of 18 May 2026, which repeals point 1° only, so points 2° to 4° keep their wording. Art. 19 sits in section 4 (night work) of that Act, between the headings of sections 4 and 5, and art. 27 brings section 4 into force on 1 June 2026; the Justel note under art. 4 gives the same date. Art. 19 does not touch 2° to 4°; on the saved texts their wording, last amended in 1971 and 1978, is the one in force on 10 December 2026.","evidenceIds":["e6","e9","e10","e11","e12"]},{"text":"Art. 4bis was repealed by art. 20 of the same Act, in the same section, also from 1 June 2026.","evidenceIds":["e13","e14","e10"]}],"limitations":["Research package rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960). Assigned passages p-986609faabbe7913c762783c, p-fe1d1ca5e81626ec3fc990c0; art. 6 (p-66615fc5718399624c7d620f) is neighbouring context. Added on 10 December 2026 for the repeals: art. 4bis of the 1960 Act (p-971950b6d9bd33b7075df9f9) and arts. 19, 20 and 27 and the headings of sections 4 and 5 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-85e756603e1922d816b60b99, p-c7941fd8be18b89d8707f501, p-f8b8c21d2b3ecefc6036adf2, p-ee2ac9d30f1dd5f007cf45eb).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026; its list of amendments ends with the Act of 18 May 2026 (arts. 4 and 4bis). The wording of art. 4, 1° and art. 4bis before 1 June 2026 is not in the copy or in the Act of 18 May 2026; that the repeals sit in that Act's section on night work does not say what they provided, so no claim is made about them. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","The exemptions of art. 3 (owner, mutual help, household works, ancillary works, self-employed working alone) limit who the ban reaches. Joint-committee 124 agreements allow specific Saturday work (for example students and up to 96 hours a year in listed cases), already proposed from other sources; how they interact with art. 4 is outside this proposition. The level of sanction in the Social Penal Code was not read. The royal decree of 17 January 2002 (pc124-working-day-limits-royal-decree-2002), which makes binding the PC 124 agreement extending the start and end limits of the working day, cites art. 4 of this Act as its basis; since the Saturday, Sunday and holiday points remain and point 1° is gone, whether those working-day limits still rest on the Act after 1 June 2026 was not checked here.","For Flie: an office warning when work is planned, or a worker records time, on a Saturday, Sunday or public holiday on a site the administrator marked as covered. The warning must not block the worker or rewrite the record, and must say that derogations may apply.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72

- inputSha256: `c8e4f31176d85bb39f7798d7104463899051382ec63c0d4a64806965e240679d`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72","kind":"obligation","title":"Pellet silo toxic gas isolation or outdoor ventilation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de silo luchtdicht zijn;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."}],"actor":{"text":"Covered pellet silo and fuel storage installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Ensure either the silo is airtight or the fuel storage room is airtight relative to the rest of the building and ventilated outdoors directly or by ducts to prevent toxic gas accumulation.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Point 4.6.3 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Point 4.6.3.3.2 and 4.9; the alternative is not a general permission to omit other safety measures. Verify current requirements and professional design.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-33da59a3-4f82-48a5-b687-7b995771d11a

- inputSha256: `4e403268fd63f8bbbb46bef720356ee88362da63a73f55184276d32f46019a36`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33da59a3-4f82-48a5-b687-7b995771d11a","kind":"prohibition","title":"Permitted lines and ducts in large boiler rooms and fuel storage rooms","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Elke andere leiding is verboden in deze stookafdelingen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."}],"actor":{"text":"Covered boiler room or fuel storage installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Permit the listed service lines and ducts only when serving equipment installed in these heating departments; other lines are prohibited except water supply and drainage lines.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Boiler rooms with combustion appliances having aggregate combustion input at least 75 kW, and fuel storage rooms.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Water and water drainage pipes are permitted.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"Point 4.7 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Point 4.7 and 4.9; verify the exact scope of the annex and service categories.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-3a9b329e-89d8-4778-afec-8e8347b726ce

- inputSha256: `48cc38fe11d9e64af17c555e362ee660ff579d1ef9cf2eba95cb09d1d25ccefd`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a9b329e-89d8-4778-afec-8e8347b726ce","kind":"exception","title":"Industrial building table 4 separation halved for sprinklered facades","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 6.4 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"The minimum separation distance of table 4 is halved for the facades of buildings equipped with a sprinkler installation.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e2","e3","e4"]},{"text":"The facade belongs to a building equipped with a sprinkler installation (other automatic extinguishing installations do not trigger this relief).","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Archived Dutch consolidated Royal Decree (annex 6 point 6.4). Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Confirm the classification, permit date and the fire authority's interpretation. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: split from lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e. The relief only reduces the table 4 distance of point 6.1; no record of point 6.1 exists yet, so no EXCEPTION_TO link is set. It does not remove the compartment-wall rule for common walls (point 6.5).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e","evidenceIds":["e1"],"note":"Atomic successor: the first sentence of annex 6 point 6.4 (halving for sprinklered facades)."},{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e2","e3","e4"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad

- inputSha256: `9c4680d96852b3246f4397454f597075c535772fa23c36767e445b4662ae3769`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-3493bfdcd7320d734aac9e7c (context), e-invoicing-royal-decree-2025-07-08/p-30c96474815fe956e63b1e7c (cited), e-invoicing-royal-decree-2025-07-08/p-a9427ac4fee4c078a29760f0 (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (cited), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad","kind":"reference","title":"Structured invoicing for intra-VAT-unit transactions: explanatory report","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-30c96474815fe956e63b1e7c","quote":"Er wordt in herinnering gebracht dat overeenkomstig artikel 53, § 3, tweede lid, van het Wetboek de leden van een btw-eenheid de facturen of bijzondere stukken voor hun handelingen ten aanzien van andere leden van die btw-eenheid overeenkomstig de in dit besluit opgenomen normen moeten uitreiken, als zij er overeenkomstig artikel 53, § 2bis, van het Wetboek gehouden waren geweest om voor die handeling een gestructureerde elektronische factuur uit te reiken wanneer de bestemmeling geen lid was geweest van dezelfde btw-eenheid."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2."}],"actor":{"text":"Members of a VAT unit issuing invoices or special documents to other members.","evidenceIds":["e1"]},"action":{"text":"The report recalls, and VAT Code art. 53, § 3, third paragraph provides, that the conditions of § 2bis, second to fourth paragraphs (the standards for structured invoices) apply to invoices and special documents between members of a VAT unit when a structured electronic invoice would have been due under § 2bis, first paragraph, had the recipient not belonged to the same VAT unit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Counterfactual obligation under VAT Code art. 53, § 2bis, first paragraph; the rule for intra-unit documents is art. 53, § 3, third paragraph, in the consolidated text (the report cites the second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Verify implementing decrees and applicability; distinguish the operative text from the explanatory report.","The report to the King (e1) is context; the operative rule is VAT Code art. 53, § 3, third paragraph (e2, vat-code-art-53, FisconetPlus text from 20 February 2026). The report's paragraph reference ('tweede lid') does not match the consolidated numbering.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the archived VAT Code art. 53, § 3, third paragraph is cited as the binding source; the report remains context and its paragraph number is flagged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-61abf022-af54-4387-833c-667afbb277c7

- inputSha256: `8fd79872d925f5f69c3a05c8ba617bc6c50dc71f0444076913b240b5182e7480`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-fr/p-5be6f579d881e0acb628296a (cited), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61abf022-af54-4387-833c-667afbb277c7","kind":"threshold","title":"PC 124 posting sheet (FR): working day between 06:00 and 19:00 by derogation from art. 4 of the 1960 Act, read as a derogation up to 31 May 2026; whether the limits bind from 1 June 2026 is unknown","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"1er, sont fixées à 6 heures et à 19 heures."},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"}],"actor":{"text":"PC 124 undertakings covered by art. 1 of the working-time agreement 78810 (as reproduced in the sheet).","evidenceIds":["e1","e2"]},"action":{"text":"Up to 31 May 2026: may set working days within the limits of 06:00 (start) and 19:00 (end), by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works. From 1 June 2026 art. 4, 1° and art. 4bis of that Act are repealed and the remaining art. 4, 2° to 4° concern Saturdays, Sundays and public holidays; whether the agreement's 06:00-19:00 limits still bind from that date (for example as the agreement's own sectoral limits) is unknown and is not inferred either way.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"timing":[{"text":"Derogation reading only for periods up to 31 May 2026. Art. 19 of the Act of 18 May 2026 repeals art. 4, 1° of the Act of 6 April 1960 and art. 20 repeals its art. 4bis; both sit in section 4 of that Act, which art. 27 brings into force on 1 June 2026, and the consolidated 1960 Act gives the same date for both repeals.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"From 1 June 2026: whether the 06:00 and 19:00 limits still bind is unknown; no saved text settles it.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Start no earlier than 06:00; end no later than 19:00.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The sheet's § 2 (not in this passage) widens the limits to 05:00-19:30 from 1 April to 31 October for building-materials delivery staff on request to the committee. Art. 4 of the 1960 Act and the royal decree of 30 May 1960 are not in this source.","Flie may show a note, never a block, for entries outside these limits; for dates from 1 June 2026 the note must say that whether the limits still bind is unknown.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader note 2026-12-10: art. 4, 1° of the Act of 6 April 1960, from which this article derogates, was repealed from 1 June 2026 by the Act of 18 May 2026 (arts. 19 to 21; see the source catalogue and the saved copy of the 1960 Act). Whether the agreement's 06:00-19:00 limits still bind after that date is not settled by the saved texts.","LR5 improvement 2026-12-11: both initial reviews of package lp-3f3ed7dbdf28701e7cb7a7fa (MAJOR CURRENCY) found the claim stated as a current derogation. Verified in the archive: labour-act-2026-05-18 art. 19 (p-f3bbac31fd30bbde2ace9ece), art. 20 (p-85e756603e1922d816b60b99) and art. 27 (p-c7941fd8be18b89d8707f501), and the consolidated construction-works-act-1960 art. 4 and 4bis notes (p-986609faabbe7913c762783c, p-971950b6d9bd33b7075df9f9). Title, action and timing now limit the derogation reading to 31 May 2026 and state the position from 1 June 2026 as unknown. The wording of art. 4, 1° and art. 4bis before repeal is not archived, so no claim is made about what they provided; whether the royal decree of 30 May 1960 or the binding decree of the agreement keeps the limits in force was not checked. An open-question register entry may be warranted; the company administrator, not Flie, would settle the value the company applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-61fd2755-c590-4499-aa69-d5eb053452ee

- inputSha256: `f3bf88a6687392e85f3b133b89aca7301ff8a37e9db79c750c3828582dd7cc98`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-caf4d4a6eeb52bebc51dfd50 (context), programme-act-2006-12-27/p-0df49b78a6cb1871f3009edd (cited), programme-act-2006-12-27/p-2a38b990d780981e521ab4a1 (context), programme-act-2006-12-27/p-58162a7a82afb4bd40b67b7e (context), programme-act-2006-12-27/p-9912590ecdf3cdf7e7c6c9c8 (cited), programme-act-2006-12-27/p-4e84af92c8e933a18cd81fc3 (context), programme-act-2006-12-27/p-9d1620120a39b1354ce7c13f (context), programme-act-2006-12-27/p-52dce2271fd71f484fe6887e (cited), programme-act-2006-12-27/p-768a0016687e84f1f369a677 (context), programme-act-2006-12-27/p-23ccee812a94e833752b33fc (context), programme-act-2006-12-27/p-cb58e1ec79060b9f94d07978 (cited), programme-act-2006-12-27/p-d8d3c239079c87437b07109d (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), crb-advice-2009-251-overtime/p-ab668bfa5e54c8386748a9f4 (context), crb-advice-2009-251-overtime/p-84b6fe4fcaec6a6881cf7a8e (cited), crb-advice-2009-251-overtime/p-a590e1cac968a37981deba01 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (context), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), overtime-relief-royal-decree-2007-06-03/p-ae054213380b9ec6e21b711c (context), overtime-relief-royal-decree-2007-06-03/p-0c1bac979f2179df77bb909f (cited), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-86031c5a47cc1d060c36754c (cited), overtime-relief-royal-decree-2007-06-03/p-8b29dc49d17896e2b6988025 (cited), overtime-relief-royal-decree-2007-06-03/p-982e29d9f8252501730e834b (context), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-aba1c70fe273a338891fde44 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-9504e9a4b9f985a06ec1827c (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-80303f4e118cef660fda1e06 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-0c4d5b2afda4dcdb2e719987 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-3d62ced32e91da3e51776444 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-92fc22681b94d62dee593507 (context), programme-act-2021-12-27/p-637c682ae033f739bd1e6fb7 (cited), programme-act-2021-12-27/p-a0af64248d64cfa3dad0af99 (cited), programme-act-2021-12-27/p-175f4dd429b22af85842fd88 (context), programme-act-2021-12-27/p-610517e4eca67fc1add67d90 (context), programme-act-2021-12-27/p-8be443140378026aa6df444b (cited), programme-act-2021-12-27/p-3d7b85927e176037f2c721c8 (context), programme-act-2021-12-27/p-29fcd3891b4383075a9c614c (context), programme-act-2021-12-27/p-5f85f986d4076aaa19d064ab (cited), programme-act-2021-12-27/p-f5980bc9c551900a32d95106 (context), programme-act-2021-12-27/p-9d03b8c85f28540622e675c7 (cited), programme-act-2021-12-27/p-79f7c1877baa52218983276c (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-42dc782a01486f35056ebeee (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-c670dd090bf980ef5c383224 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-857c1b7e9234d5b6206593a1 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-b99e8f917fc38605f4d2fff3 (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-1b6417bc15d4a5ae474b7b52 (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-173810881d834f68cfe38140 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-3a37e4cad5885b0e91d5c042 (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-1611ba7051076f482b65eccf (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-0ce0492b50e592325a275b21 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-7cf1609f412a9397b96143a3 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-5073f3d39c8137716182c962 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-faecca2eecdf8f0418df3bc2 (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-4f9d5854940a290722b73f65 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-bd2b8e477ee46cb1982ab8ba (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-e2990f408795af468e62be22 (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-1ac1c333fd725d8ede375b4b (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-75a0b750a250cbb6e7bbdde8 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-89ca3ce45c2150085a4c4caa (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-4ff04951998b26b9ac6de852 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-a6e85c513d63b221849a88e7 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-c0350bf8662e3c271f27311c (cited), kb-wib-92-amendment-royal-decree-2006-12-21/p-7b7b5d80202153964728944d (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-e5412347ebbc9f46c05bab40 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-4f22390be21bea1cf64145f4 (cited), kb-wib-92-amendment-royal-decree-2006-12-21/p-56a4618f82c0864ba65af116 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-f986c661bacc0905f34e1944 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-e5b251a8fd65f1583262d7d6 (cited), kb-wib-92-amendment-royal-decree-2006-12-21/p-0a0bcc61f5d9fffcef298d25 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-28ab7d1e7a3ed9bc34961445 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-5529ea169779d1b50c7bd178 (cited), kb-wib-92-amendment-royal-decree-2007-03-12/p-962f3a7457943a2a0c50ff54 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-ccf23802684a7be4c84a3ce2 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-f5640e3b5b954946ba07bab9 (cited), kb-wib-92-amendment-royal-decree-2007-03-12/p-ebcbf7daee0fc91b2655d305 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-0e31bb750c40eb7d219a8603 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-a34c140b863be9b979d4692a (cited), kb-wib-92-amendment-royal-decree-2007-03-12/p-a16c453acb71f35502c13ad7 (context), kb-wib-92-justel-amendments-table/p-befc98b646563e75c06092e6 (cited), kb-wib-92-justel-amendments-table/p-e401684a9c285542754ef96e (cited), kb-wib-92-justel-amendments-table/p-f26c6b98433a2049b5c3c717 (context), kb-wib-92-justel-amendments-table/p-761866335f2046628da10f7a (context), kb-wib-92-justel-amendments-table/p-99689e13f11c81c85addf485 (context), kb-wib-92-justel-amendments-table/p-e676f0a62fcc60558a32385b (cited), kb-wib-92-justel-amendments-table/p-e85a396702bd87098fbaa91c (context), kb-wib-92-justel-amendments-table/p-75fb8dfb1fa47b521ee9486a (context), kb-wib-92-justel-amendments-table/p-9349892d0c5273f648db08e7 (cited), kb-wib-92-justel-amendments-table/p-24e76ee6725a21f6e208f7d7 (context), kb-wib-92-justel-amendments-table/p-d690192518967edb3d9539f6 (context), kb-wib-92-justel-amendments-table/p-c125e85f7d5511e372b7b872 (cited), kb-wib-92-justel-amendments-table/p-2a12733e0d5f25a9415c364c (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-784360f1e6a5e827adfc4b9e (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-d5564cdd0e6f1fb3eab3f73b (cited), kb-wib-92-amendment-royal-decree-2009-01-27/p-20cf1ee2b8a5ae8cbe5d8b88 (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-8349e7ccef76bc4f31bae5d9 (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-d1f630c8eeeacbd6f4a9d04d (cited), kb-wib-92-amendment-royal-decree-2009-01-27/p-e0dec10e324c5ee0f3d997a4 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-89d03a8a800021245061b349 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-cb98186d7c1ead97d14ac893 (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-304e032e0a0ea1b908fcbf07 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-6fba318b7af19f482ee8f3f9 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-d1976c874f7b01da8b2d9251 (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-480168d92a0ce9bfadf8f3dc (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-b2b1a04a4e8f8b7c877f18d4 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-9e3fff57ecf47f1a6bfe2c8b (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-84d8492b3cf133e0f92a2c81 (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-9a2682b40731cf875f5c93da (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-8fb4a7ae03c4a5379f72d552 (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-4763b365fb558cb0da1958e2 (cited), kb-wib-92-amendment-royal-decree-2013-12-15/p-e8ecace01317732f1a15d249 (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-8e163917917a9b019ec42988 (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-0897c7cefd32fbd04dde4cbc (cited), kb-wib-92-amendment-royal-decree-2013-12-15/p-a254ba360536125c67365536 (context), various-tax-provisions-act-2019-05-02/p-7460d3ece6238f60c905f806 (context), various-tax-provisions-act-2019-05-02/p-d129f24acb3f24d0fe739ce5 (cited), various-tax-provisions-act-2019-05-02/p-bf9322b8d0a05b9bdf47399f (context), various-tax-provisions-act-2019-05-02/p-56e5a75e53f9542cf971052a (context), various-tax-provisions-act-2019-05-02/p-27c8916ac20dee3dbaaed549 (cited), various-tax-provisions-act-2019-05-02/p-4b22df216c10b14af68241b3 (cited), various-tax-provisions-act-2019-05-02/p-8fb217376051adab7e16c6de (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-5641dc07f98f2b29c4951b0b (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-49c4a3e44e1a56a5f4626314 (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-9f6d88cfc18e27fd3d4be745 (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-d36c9ee5ee80d9d50bb73c53 (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-051f55f879736a7d941eebdc (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-2de193728b59a63ce0cbedde (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-69d2120bf66c50dbdc5aea26 (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-0cb9f9b17e19f2dd95ae11ab (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-0af2d68189765ef562fd078b (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-b8b0b9cb2c7718687cc7de22 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61fd2755-c590-4499-aa69-d5eb053452ee","kind":"amendment","title":"Historical: Programme Act (I) 2006 arts. 16, 18 and 29, 33: the King may raise the overtime tax reduction for workers (art. 154bis ITC 1992) to at most 66.81% and the employer's partial exemption from remitting withholding tax on overtime (art. 275.1 ITC) to at most 32.19%, for overtime pay paid from 1 April 2007 (not used in this single-ceiling form; the Act of 17 May 2007 introduced two-tier maxima, which the royal decree of 3 June 2007 applied: 66.81/57.75% and 32.19/41.25%)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-9912590ecdf3cdf7e7c6c9c8","quote":"Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-cb58e1ec79060b9f94d07978","quote":"Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"In artikel (275.1)"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Publicatie: 28 december 2006"},{"id":"e9","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"Dit koninklijk besluit werd evenwel nooit genomen."},{"id":"e10","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"De Koning heeft van deze mogelijkheid effectief gebruik gemaakt"},{"id":"e11","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e15","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e16","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e17","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Publicatie: 19 juni 2007"},{"id":"e18","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Inwerkingtreding : 29 juni 2007"},{"id":"e19","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-0c1bac979f2179df77bb909f","quote":"In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd"},{"id":"e20","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e21","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e22","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e23","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In artikel 95.1 van hetzelfde koninklijk besluit"},{"id":"e24","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e25","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e26","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e27","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e28","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007"},{"id":"e29","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag"},{"id":"e30","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"Wet van 24-07-2008 gepubliceerd op 07-08-2008"},{"id":"e31","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"GEWIJZ. ART: BEKRACHTIGD"},{"id":"e32","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e33","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e34","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e35","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e36","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e37","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e38","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e39","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e40","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e41","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Publicatie: 6 juni 2017"},{"id":"e42","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"},{"id":"e43","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-9504e9a4b9f985a06ec1827c","quote":"Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan."},{"id":"e44","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-3d62ced32e91da3e51776444","quote":"In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden."},{"id":"e45","sourceId":"programme-act-2021-12-27","passageId":"p-a0af64248d64cfa3dad0af99","quote":"tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven."},{"id":"e46","sourceId":"programme-act-2021-12-27","passageId":"p-8be443140378026aa6df444b","quote":"De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend."},{"id":"e47","sourceId":"programme-act-2021-12-27","passageId":"p-5f85f986d4076aaa19d064ab","quote":"Afdeling 1. - Hervorming van fiscale voordelen voor sportbeoefenaars en sportclubs"},{"id":"e48","sourceId":"programme-act-2021-12-27","passageId":"p-5f85f986d4076aaa19d064ab","quote":"Onderafdeling 1. - Hervorming van de bedrijfsvoorheffing"},{"id":"e49","sourceId":"programme-act-2021-12-27","passageId":"p-637c682ae033f739bd1e6fb7","quote":"In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007"},{"id":"e50","sourceId":"programme-act-2021-12-27","passageId":"p-9d03b8c85f28540622e675c7","quote":"Publicatie: 31 december 2021"},{"id":"e51","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007"},{"id":"e52","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-c670dd090bf980ef5c383224","quote":"Art. 2. In hoofdstuk II, van hetzelfde besluit wordt een afdeling IIbis ingevoegd, die de artikelen 95.1 en 95.2 omvat, luidende :"},{"id":"e53","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-857c1b7e9234d5b6206593a1","quote":"Art. 95.1. In uitvoering van artikel 275.3, laatste lid, van het Wetboek van de inkomstenbelastingen 1992, wordt, voor de in het eerste lid van dat artikel bedoelde universiteiten, hogescholen, het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen, het percentage van 50 pct. verhoogd tot 65 pct."},{"id":"e54","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-173810881d834f68cfe38140","quote":"Publicatie: 28 augustus 2006"},{"id":"e55","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-0ce0492b50e592325a275b21","quote":"Art. 7. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2006"},{"id":"e56","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"het eerste lid wordt het volgende lid toegevoegd :"},{"id":"e57","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"in het tweede lid worden de woorden \" van het Wetboek van de inkomstenbelastingen 1992 \" vervangen door de woorden \" van hetzelfde Wetboek \"."},{"id":"e58","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-faecca2eecdf8f0418df3bc2","quote":"20 DECEMBER 2007. - Koninklijk besluit tot wijziging van het KB/WIB 92 in uitvoering van artikel 275.6, laatste lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e59","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-faecca2eecdf8f0418df3bc2","quote":"Publicatie: 31 december 2007"},{"id":"e60","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-e2990f408795af468e62be22","quote":"Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluiten van 21 december 2006, 12 maart 2007 en 3 juni 2007, wordt aangevuld met het volgende lid :"},{"id":"e61","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-e2990f408795af468e62be22","quote":"In uitvoering van artikel 275.6, laatste lid, van hetzelfde Wetboek, wordt het in het eerste lid van datzelfde artikel vermelde percentage van 70 pct. verhoogd tot 80 pct."},{"id":"e62","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-1ac1c333fd725d8ede375b4b","quote":"Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2008 betaalde of toegekende inkomsten."},{"id":"e63","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-89ca3ce45c2150085a4c4caa","quote":"dat de bezoldigingen die de sportclubs aan hun spelers uitbetalen in het seizoen 2007-2008 vanaf 1 januari 2008 dus reeds onder de nieuwe maatregel vallen"},{"id":"e64","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-c0350bf8662e3c271f27311c","quote":"Publicatie: 29 december 2006"},{"id":"e65","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-4f22390be21bea1cf64145f4","quote":"Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006, wordt aangevuld als volgt :"},{"id":"e66","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-4f22390be21bea1cf64145f4","quote":"van hetzelfde Wetboek wordt, voor de in het eerste lid van die paragraaf bedoelde ondernemingen, het percentage van 5,63 pct. verhoogd tot 10,7 pct."},{"id":"e67","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-e5b251a8fd65f1583262d7d6","quote":"Art. 6. De artikelen 1 en 2 zijn van toepassing op de vanaf 1 april 2007 betaalde of toegekende ploegen- en nachtpremies."},{"id":"e68","sourceId":"kb-wib-92-amendment-royal-decree-2007-03-12","passageId":"p-5529ea169779d1b50c7bd178","quote":"Publicatie: 20 maart 2007"},{"id":"e69","sourceId":"kb-wib-92-amendment-royal-decree-2007-03-12","passageId":"p-f5640e3b5b954946ba07bab9","quote":"Art. 6. In artikel 95.1 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006, worden de woorden \" artikel 275.3, laatste lid, \" vervangen door de woorden"},{"id":"e70","sourceId":"kb-wib-92-amendment-royal-decree-2007-03-12","passageId":"p-a34c140b863be9b979d4692a","quote":"Art. 10. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2007."},{"id":"e71","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e401684a9c285542754ef96e","quote":"Koninklijk Besluit van 27-01-2009 gepubliceerd op 03-02-2009"},{"id":"e72","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e401684a9c285542754ef96e","quote":"63.13; 63.15; 63.16; 95.1; 95.2"},{"id":"e73","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-befc98b646563e75c06092e6","quote":"Koninklijk Besluit van 31-07-2009 gepubliceerd op 07-08-2009"},{"id":"e74","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-befc98b646563e75c06092e6","quote":"95.1; 95.2.N3bis; N3ter"},{"id":"e75","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e676f0a62fcc60558a32385b","quote":"Koninklijk Besluit van 15-12-2013 gepubliceerd op 20-12-2013\nGewijzigd artikel :95.1"},{"id":"e76","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e676f0a62fcc60558a32385b","quote":"Koninklijk Besluit van 15-12-2013 gepubliceerd op 18-12-2013\nGewijzigd artikel :N3"},{"id":"e77","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-9349892d0c5273f648db08e7","quote":"Wet van 02-05-2019 gepubliceerd op 15-05-2019\nGewijzigd artikel :951"},{"id":"e78","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-c125e85f7d5511e372b7b872","quote":"Wet van 27-12-2021 gepubliceerd op 31-12-2021\nGewijzigd artikel :95.1"},{"id":"e79","sourceId":"kb-wib-92-amendment-royal-decree-2009-01-27","passageId":"p-d5564cdd0e6f1fb3eab3f73b","quote":"Publicatie: 3 februari 2009"},{"id":"e80","sourceId":"kb-wib-92-amendment-royal-decree-2009-01-27","passageId":"p-d5564cdd0e6f1fb3eab3f73b","quote":"Inwerkingtreding : 13 februari 2009"},{"id":"e81","sourceId":"kb-wib-92-amendment-royal-decree-2009-01-27","passageId":"p-d1f630c8eeeacbd6f4a9d04d","quote":"Art. 12. In artikel 95.1, tweede lid, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007 en 20 december 2007, worden de woorden \"het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen,\" vervangen door de woorden"},{"id":"e82","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-cb98186d7c1ead97d14ac893","quote":"31 JULI 2009. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het stuk van de vrijstelling van doorstorting van bedrijfsvoorheffing"},{"id":"e83","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-cb98186d7c1ead97d14ac893","quote":"Publicatie: 7 augustus 2009"},{"id":"e84","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-d1976c874f7b01da8b2d9251","quote":"Artikel 1. In artikel 95.1 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 20 december 2007 en 27 januari 2009, worden de volgende wijzigingen aangebracht :"},{"id":"e85","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-d1976c874f7b01da8b2d9251","quote":"het tweede lid wordt opgeheven;"},{"id":"e86","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-d1976c874f7b01da8b2d9251","quote":"het derde lid wordt opgeheven."},{"id":"e87","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-9e3fff57ecf47f1a6bfe2c8b","quote":"Artikel 1, 1°, en artikel 2, B, 6°, b, hebben uitwerking met ingang van 1 januari 2009."},{"id":"e88","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-84d8492b3cf133e0f92a2c81","quote":"Artikel 1, 2°, artikel 2, A, 2° tot 4°, B, 1°, 8°, 10°, b, en C, 1°, en artikel 4, 1° en 4°, hebben uitwerking met ingang van 1 juni 2009."},{"id":"e89","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15","passageId":"p-4763b365fb558cb0da1958e2","quote":"Publicatie: 18 december 2013"},{"id":"e90","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15","passageId":"p-0897c7cefd32fbd04dde4cbc","quote":"Artikel 1. Bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 11 december 2012 en gewijzigd bij de koninklijke besluiten van 4 maart 2013 en 23 mei 2013, wordt vervangen door de bijlage van dit besluit."},{"id":"e91","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-d129f24acb3f24d0fe739ce5","quote":"Publicatie: 15 mei 2019"},{"id":"e92","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-d129f24acb3f24d0fe739ce5","quote":"Inwerkingtreding : 25 mei 2019"},{"id":"e93","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-27c8916ac20dee3dbaaed549","quote":"TITEL 8. - OPHEFFING VAN EEN BIJ WET BEKRACHTIGDE BEPALING IN HET KB/WIB 92"},{"id":"e94","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-4b22df216c10b14af68241b3","quote":"wordt het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014, opgeheven."},{"id":"e95","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-4b22df216c10b14af68241b3","quote":"(1)<W 2021-06-27/02, art. 11, 002; Inwerkingtreding : 10-07-2021>"},{"id":"e96","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"15 DECEMBER 2013. - Koninklijk besluit tot wijziging van het KB/WIB 92 inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in toepassing van artikel 2757, vierde lid, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e97","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"Publicatie: 20 december 2013"},{"id":"e98","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"Nummer: 2013003421"},{"id":"e99","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2014-12-19/07, art. 63, 1"},{"id":"e100","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-051f55f879736a7d941eebdc","quote":"Artikel 1. Artikel 951 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 28 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 8 juni 2007, 20 december 2007, 27 januari 2009 en 31 juli 2009, wordt aangevuld met een lid, luidende :"},{"id":"e101","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-051f55f879736a7d941eebdc","quote":"\"In uitvoering van artikel 2757, vierde lid, van hetzelfde Wetboek wordt het in artikel 2757, derde lid, van hetzelfde Wetboek bedoelde percentage van niet te storten bedrijfsvoorheffing gebracht op 1,12 pct. voor deze werkgevers.\""},{"id":"e102","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-2de193728b59a63ce0cbedde","quote":"Art. 2. Dit besluit treedt in werking op 1 januari 2014."},{"id":"e103","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-0af2d68189765ef562fd078b","quote":"Wet van 19-12-2014 gepubliceerd op 29-12-2014"}],"actor":{"text":"The King (by decree deliberated in the Council of Ministers), with effects for workers who perform overtime and their employers.","evidenceIds":["e2","e5"]},"action":{"text":"Art. 16 inserts in art. 154bis of the Income Tax Code 1992 a power for the King to raise the percentage of its second paragraph (the tax reduction for overtime pay) to at most 66.81%; art. 29 inserts in art. 275.1 of the same Code a power to raise the percentage of its third paragraph (the part of withholding tax on overtime pay the employer need not remit) to at most 32.19%.","evidenceIds":["e1","e2","e4","e5","e7"]},"timing":[{"text":"Both changes apply to pay for hours performed as overtime that is paid or granted from 1 April 2007 (art. 18, third paragraph, and art. 33). Act published 28 December 2006.","evidenceIds":["e3","e6","e8"]},{"text":"Historical: according to the Central Economic Council (advice 2009-251), no royal decree was taken under the 2006 single-ceiling power; the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007, which implements art. 154bis, third paragraph, and art. 275.1, fourth paragraph, as inserted by the Programme Act 2006 and amended by the Act of 17 May 2007, raised the 24.75% base to those maxima: worker 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), employer 32.19% and 41.25%, for overtime pay paid or granted from 1 April 2007. It was published on 19 June 2007, entered into force on 29 June 2007 and was confirmed by the Act of 24 July 2008 (art. 12) with effect from its entry into force. The current Income Tax Code (version for income 2026) keeps 57.75% (worker) and 41.25% (employer) for hours with a 50 or 100% surcharge; from income 2027 the employer's non-remitted amount is reduced in proportion to a correction factor.","evidenceIds":["e9","e10","e11","e15","e16","e17","e18","e20","e21","e22","e24","e25","e26","e27","e28","e29","e12","e13","e14","e19","e23","e30","e31"]},{"text":"Current text (FisconetPlus, version for income 2026): art. 63/19 KB/WIB 92 still raises the worker's 24.75% to 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), now citing art. 154bis, fifth paragraph (art. 7 of the royal decree of 22 May 2017, Gazette 6 June 2017, in force 16 June 2017, only replaced 'artikel 154bis, derde lid' by 'artikel 154bis, vijfde lid'); art. 95/1 still raises the employer's 24.75% to 32.19% and 41.25%, citing art. 275/1, fourth paragraph; its second paragraph was repealed for remuneration paid or granted from 1 January 2022 (Programme Act of 27 December 2021, arts. 3 and 12, Gazette 31 December 2021); that paragraph was the one added by the royal decree of 20 December 2007 (from 1 January 2008), which raised the non-remitted withholding tax for paid sports practitioners (art. 275/6 ITC) from 70% to 80%; it never carried the overtime rates. The 'second paragraph' that the royal decree of 3 June 2007 attributes to the decree of 22 August 2006 is a different paragraph: the original art. 95/1 on scientific research (50% raised to 65%), which became the second paragraph when the overtime paragraph was put before it; a paragraph on shift and night premiums added by the royal decree of 21 December 2006 (5.63% raised to 10.7%) then became the third, and the royal decree of 12 March 2007 only updated a cross-reference in the research paragraph. The percentages set in 2007 are unchanged; what changed since are the hour ceilings in the Code (see lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7). Later history, read 9 December 2026 from the Justel table of amending acts (kb-wib-92-justel-amendments-table) and the amending texts: the table lists for art. 95/1, after 2007, only the royal decrees of 27 January 2009 and 31 July 2009, a royal decree of 15 December 2013 published 20 December 2013, the Act of 2 May 2019 and the Act of 27 December 2021. The royal decree of 27 January 2009 (art. 12; Gazette 3 February 2009, in force 13 February 2009) only renamed the research funds in the second (research) paragraph. The royal decree of 31 July 2009 (art. 1; Gazette 7 August 2009) repealed the second (research) paragraph with effect from 1 January 2009 and the third (shift/night) paragraph with effect from 1 June 2009 (art. 5), which left overtime and sports. The royal decree of 15 December 2013 (numac 2013003421; Gazette 20 December 2013; in force 1 January 2014, art. 2; confirmed by the Act of 19 December 2014, art. 63, 1°, with effect from its entry into force), art. 1, then added a third paragraph: under art. 275/7, fourth paragraph, ITC (the general exemption from remitting withholding tax), the percentage of art. 275/7, third paragraph, was set at 1.12% for those employers. That paragraph, not overtime, is the one art. 48 of the Act of 2 May 2019 (Title 8, 'repeal of a provision of the KB/WIB 92 confirmed by law'; Gazette 15 May 2019, in force 25 May 2019) repealed, describing it as 'het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014'. Paragraph sequence: from 1 January 2006 research; from 1 April 2007 overtime, research, shift/night; from 1 January 2008 overtime, research, shift/night, sports; from 1 January 2009 overtime, (research repealed), shift/night, sports; from 1 June 2009 overtime, sports; from 1 January 2014 overtime, sports, general exemption under art. 275/7 (1.12%); from 25 May 2019 overtime, sports; from 1 January 2022 overtime only. The Programme Act's 'tweede lid, ingevoegd bij het koninklijk besluit van 20 december 2007' was therefore accurate: in 2021 the sports paragraph was the second paragraph.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71","e72","e73","e74","e75","e77","e78","e79","e80","e81","e82","e83","e84","e85","e86","e87","e88","e91","e92","e93","e94","e76","e89","e90","e95","e96","e97","e98","e99","e100","e101","e102","e103"]}],"quantities":[{"text":"Ceilings: 66.81% (art. 154bis, worker's tax reduction) and 32.19% (art. 275.1, employer's non-remittance).","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-fca341f97a988aecb432fc237dd789b0 (arts. 16 and 18) and rq-925921b940429a637779fcc659b1ccbc (arts. 29 and 33). The index labels p-9912590ecdf3cdf7e7c6c9c8 'Art. 16'; it is the third paragraph of art. 18 (application rule for art. 16). The royal decree of 3 June 2007 confirms that the percentage in art. 154bis, second paragraph (worker's tax reduction), and in art. 275.1, third paragraph (employer's non-remittance), was 24.75% in 2007; the 2006 wording of the amended articles themselves was not read.","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","Historical provision. The 2006 power was not used in its single-ceiling form (CRB advice no. 1.671, doc. CRB 2009-251, footnote 3, archived as crb-advice-2009-251-overtime; the advice misdates the Programme Act as '27 december 2007'). Arts. 25-26 of the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007 (overtime-relief-royal-decree-2007-06-03, Justel consolidation) confirms the CRB: its art. 1 inserts section XXVduodecies with art. 63^19 in the royal decree implementing the ITC 1992 (worker 66.81% / 57.75%) and its art. 2 adds a first paragraph to the existing art. 95^1 (employer 32.19% / 41.25%), for hours with a 20% and with a 50 or 100% statutory surcharge, applying to overtime pay paid or granted from 1 April 2007; its preamble cites arts. 154bis and 275.1 as amended by the Programme Act (I) 2006 and the Act of 17 May 2007, and the interprofessional agreement 2007-2008 that set the rates at the legal maxima. The CRB's 'arts. 63/19 and 95/1' is correct, except that art. 95^1 was amended, not inserted. Justel lists no amendment of the 2007 decree itself, only its confirmation by the Act of 24 July 2008 (art. 12) with effect from its entry into force on 29 June 2007; the current arts. 63^19 and 95^1 were read on 9 December 2026 in their FisconetPlus versions for income 2026 (itc-royal-decree-art-63-19-income-2026, itc-royal-decree-art-95-1-income-2026): the four percentages are unchanged since 2007; art. 63^19 now cites art. 154bis, fifth paragraph (from 16 June 2017, art. 7 of the royal decree of 22 May 2017, archived as kb-wib-92-amendment-royal-decree-2017-05-22: a cross-reference update only), and art. 95^1's second paragraph was repealed from 1 January 2022 (arts. 3 and 12 of the Programme Act of 27 December 2021, archived as programme-act-2021-12-27). Settled from the two decrees, read 9 December 2026 (kb-wib-92-amendment-royal-decree-2006-08-22, kb-wib-92-amendment-royal-decree-2007-12-20, both Justel, LEGISLATION, VERIFIED): the royal decree of 22 August 2006 (art. 2; Gazette 28 August 2006; remuneration paid or granted from 1 January 2006) inserted art. 95/1 with a single paragraph that raised, under art. 275/3, last paragraph, ITC, the non-remitted withholding tax of universities, colleges, the FNRS and the FWO from 50% to 65% (scientific research). The royal decree of 3 June 2007 (art. 2) put the overtime paragraph before it and edited 'het tweede lid', so that research paragraph became the second paragraph: that is the paragraph the 2007 overtime decree attributes to the decree of 22 August 2006. The royal decree of 20 December 2007 (art. 1; Gazette 31 December 2007; income paid or granted from 1 January 2008) then added a further paragraph raising, under art. 275/6, last paragraph, ITC (paid sports practitioners; the preamble speaks of the wages sports clubs pay their players), the non-remitted 70% to 80%. That sports paragraph is the one art. 3 of the Programme Act of 27 December 2021 calls 'tweede lid ... ingevoegd bij het koninklijk besluit van 20 december 2007' and repealed for remuneration paid or granted from 1 January 2022, in the subsection reforming withholding tax for sports practitioners. The two sources therefore describe different paragraphs and do not contradict each other; the 2022 repeal did not concern overtime, and the first paragraph with the overtime rates (32.19% / 41.25%) was not touched. The two intermediate decrees, now archived and read (kb-wib-92-amendment-royal-decree-2006-12-21, kb-wib-92-amendment-royal-decree-2007-03-12, Justel, LEGISLATION), remove nothing: the royal decree of 21 December 2006 (art. 1; Gazette 29 December 2006; shift and night premiums paid or granted from 1 April 2007) added a paragraph raising, under art. 275/5, § 1, last paragraph, ITC, the non-remitted withholding tax on shift and night premiums from 5.63% to 10.7%; the royal decree of 12 March 2007 (art. 6; Gazette 20 March 2007; remuneration from 1 January 2007) only replaced 'artikel 275.3, laatste lid' by 'artikel 275.3, § 1, laatste lid' in the research paragraph. Paragraph order therefore was: August 2006 research; December 2006 research, shift/night; June 2007 overtime, research (the 'tweede lid' the June 2007 decree edits, the only one still reading 'van het Wetboek van de inkomstenbelastingen 1992'), shift/night; from 2008 overtime, research, shift/night, sports. Answered (read 9 December 2026; kb-wib-92-justel-amendments-table, kb-wib-92-amendment-royal-decree-2009-01-27, kb-wib-92-amendment-royal-decree-2009-07-31, various-tax-provisions-act-2019-05-02, all Justel, LEGISLATION): the research and shift/night paragraphs were both repealed by art. 1 of the royal decree of 31 July 2009 (Gazette 7 August 2009), the research paragraph ('het tweede lid') with effect from 1 January 2009 and the shift/night paragraph ('het derde lid') with effect from 1 June 2009 (art. 5); the royal decree of 27 January 2009 (art. 12, in force 13 February 2009) had just renamed the research funds in that second paragraph, so its change was overtaken retroactively. Between the two repeals the decree speaks of the paragraphs by their numbers at the time it was made; the two-paragraph article that remained (overtime, sports) is consistent with what followed: a royal decree of 15 December 2013 inserted a 'derde lid', and art. 48 of the Act of 2 May 2019 (in force 25 May 2019) repealed that third paragraph by that name. In 2021 the sports paragraph was therefore the second paragraph, and the Programme Act's 'tweede lid' was accurate, not a miscount. The third paragraph came from the royal decree of 15 December 2013 published 20 December 2013 (kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7, Justel, LEGISLATION, read 9 December 2026): art. 1 added it ('wordt aangevuld met een lid'), setting the non-remitted percentage of art. 275/7, third paragraph, ITC at 1.12% under art. 275/7, fourth paragraph; it applied from 1 January 2014 (art. 2). Its amending formula says art. 95/1 was inserted by a decree of '28 augustus 2006' (the publication date of the decree of 22 August 2006) and lists a decree of 8 June 2007 that the Justel table does not show for art. 95/1; neither point changes the sequence. The other royal decree of that date (kb-wib-92-amendment-royal-decree-2013-12-15, published 18 December 2013) only replaces Annex III (the withholding-tax scales) and does not touch art. 95/1. Remaining gaps: The wording of art. 48 of the 2019 Act before its correction by art. 11 of the Act of 27 June 2021 (in force 10 July 2021) was not read; the corrected text names art. 95/1 of the KB/WIB 92. The FisconetPlus version for income 2026 shows the overtime paragraph followed by '(...)' and a note only on the second paragraph's repeal; it does not show the 2019 repeal. The current rule is recorded in lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. The current ITC (income-tax-code-art-154bis-income-2026, income-tax-code-art-275-1-income-2026) keeps the 24.75% base, these maxima and the rule that a raising decree lapses unless confirmed by law within 12 months; from 1 January 2027 the employer's non-remittance is reduced by the correction factor of art. 275^0/2 (income-tax-code-art-275-1-income-2027; inserted by the Programme Act of 30 May 2026, arts. 20 and 33). The yearly hour caps have changed several times (180, 280 or 360 hours in the version for income 2026). These are tax rules, not employment-law rules; they do not change the overtime premium owed under the Labour Act of 16 March 1971.","Some quotes were cut short where an earlier extraction had decoded characters wrongly.","For Flie, overtime hours recorded in time entries feed payroll; the tax relief is computed by the payroll provider, not by Flie.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from kb-wib-92-amendment-royal-decree-2009-07-31 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73

- inputSha256: `ae7f250a51acefe5f10dfdc2d0f2bf4b1849b3ecd938cc894c497b748860e907`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-676237caa4f6d0aa10833fab (context), construction-works-act-1960/p-65c89598b89d2464a4f3e90a (cited), construction-works-act-1960/p-fee80bd5b667f5d08508ac73 (context), construction-works-act-1960/p-1cf998ca07adf6d29e91b4d9 (context), construction-works-act-1960/p-429078831b051d27fa3e9ae8 (cited), construction-works-act-1960/p-2c69dabf6c1f15420fa59e66 (cited), construction-works-act-1960/p-4a521767c701965a47644925 (cited), construction-works-act-1960/p-0c102377645fc933f9e8f671 (cited), construction-works-act-1960/p-986609faabbe7913c762783c (context), construction-works-royal-decree-1960-05-30/p-2d45b8b46753ec4f7c5cbf22 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (cited), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","kind":"definition","title":"Scope of the Act of 6 April 1960 on the execution of construction works (arts. 1-3; royal decree of 30 May 1960 art. 1): the Act covers the listed works, from ground, foundation, road, masonry and concrete, demolition, roofing, carpentry, glazing, painting, heating, ventilation and sanitary works, scaffolding and underground pipes to electrical installations and metal construction in the building industry, and the King may change the list; it does not apply to works by the owner alone or with spouse or relatives up to the fourth degree, unpaid mutual help or social service, occasional household works within royal maxima (four days a year per owner), ancillary works by own staff of a non-construction business not for third parties, and self-employed persons working alone or with family helpers who are registered or present themselves as contractors","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-65c89598b89d2464a4f3e90a","quote":"6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het aanleggen van verwarming, verluchting en luchtverversing;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-4a521767c701965a47644925","quote":"kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"Art. 3. Deze wet is niet van toepassing op :"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;"},{"id":"e11","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;)"},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze."},{"id":"e13","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-7f5d2994b4b36454c4b1b754","quote":"mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden."}],"actor":{"text":"Anyone carrying out the construction works listed in art. 1 of the Act of 6 April 1960.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to the works listed in art. 1, 1° to 25° (for example ground works, heating and ventilation works, electrical installations and metal construction in the building industry).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The King may remove works from the list or add other works within the competence of the joint committee for construction, after the proposal or advice of the listed bodies.","evidenceIds":["e6"]}],"exceptions":[{"text":"Works by the owner (meester van het werk) alone or helped only by spouse or relatives up to the fourth degree.","evidenceIds":["e7","e8"]},{"text":"Occasional works with unpaid help as mutual aid for one's own home or as social service.","evidenceIds":["e9"]},{"text":"Occasional household works within the maxima set by the King: four days a year per owner (royal decree of 30 May 1960, art. 1).","evidenceIds":["e10","e13"]},{"text":"Ancillary works in a business whose main activity is not listed construction works, carried out by its own staff and not for third parties.","evidenceIds":["e11"]},{"text":"Work by a self-employed person alone or with family helpers, if registered as contractor or presenting itself as such to the public.","evidenceIds":["e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passages p-65c89598b89d2464a4f3e90a, p-4a521767c701965a47644925, p-0c102377645fc933f9e8f671) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30). Art. 1 (p-429078831b051d27fa3e9ae8, p-2c69dabf6c1f15420fa59e66) and the decree's art. 1 (p-7f5d2994b4b36454c4b1b754) are neighbouring context.","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Force on 9 December 2026 and later amendments were not verified.","Only some of the 25 listed works are quoted; the full list is in art. 1. The reference to the 'handels- of ambachtsregister' is historic (now the Crossroads Bank for Enterprises); how that maps today was not verified. Wording '(en het geen werken betreft voor rekening van derden;)' was inserted by royal decree no. 5 of 23 October 1978.","For Flie: the company administrator could mark which work types or sites fall under the Act, as the company's own value, so that Flie can warn (never block) when work is planned or recorded on a Saturday, Sunday or public holiday.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-works-act-1960 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a3cc658-5185-4cf5-8127-a0fc990bc731

- inputSha256: `506824ac4412c0345ae4128758d638e2aace82c64646734c50c8d77c9f4ea237`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-086da93baca3684ce27ff62c (context), e-invoicing-royal-decree-2025-07-08/p-83555dafe009e9aae7826c73 (cited), e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), vat-royal-decree-1-1992/p-df4126039c4e159c195e1fea (context), vat-royal-decree-1-1992/p-a0031e0ab454b41e5ed8269e (cited), vat-royal-decree-1-1992/p-abdad900221c584351f5d345 (cited), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (context), vat-royal-decree-1-1992/p-d6795ae1143340511547914e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a3cc658-5185-4cf5-8127-a0fc990bc731","kind":"obligation","title":"Royal decree no. 1, art. 1: a taxable person issues an invoice to a private individual for the listed supplies, including all work in immovable property (art. 20, § 2) and supplies and services for erecting a building (VAT Code art. 64, § 4), when they take place in Belgium or tax becomes chargeable in advance","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-83555dafe009e9aae7826c73","quote":"De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"3° de in artikel 20, § 2, vermelde handelingen;"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"4° de leveringen van goederen en de diensten bestemd voor de oprichting van een gebouw bedoeld in artikel 64, § 4, van het Wetboek;"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"van voor personen- of goederenvervoer bestemde nieuwe of tweedehandse landvoertuigen"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"b) van jachten en plezierboten;"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"c) van vliegtuigen, watervliegtuigen, hefschroefvliegtuigen, zweefvliegtuigen"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"2° de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"5° de verkopen op afbetaling en de huurkopen;"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"6° de leveringen die betrekking hebben op goederen die, gelet op de aard ervan, de wijze waarop zij worden aangeboden, de verkochte hoeveelheden of de toegepaste prijzen, kennelijk bestemd zijn voor een economisch gebruik, alsook de leveringen van goederen van de soort waarin de verkrijger handel drijft of die hij normaal bestemt voor de uitoefening van zijn economische activiteit;"},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"7° de leveringen verricht in inrichtingen of op plaatsen die normaal niet toegankelijk zijn voor particulieren;"},{"id":"e12","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"8° de leveringen verricht door voortbrengers- of grossiersbedrijven;"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"9° de leveringen van onderdelen, toebehoren en uitrustingsstukken voor de onder 1° vermelde goederen"},{"id":"e14","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"wanneer de prijs, met inbegrip van de belasting over de toegevoegde waarde, meer bedraagt dan 125 euro;"},{"id":"e15","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"10° de verrichtingen van verhuizing of meubelbewaring en de bij die handelingen behorende prestaties;"},{"id":"e16","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"11° de in artikel 42, § 3, eerste lid, 1° tot 8°, van het Wetboek bedoelde leveringen van goederen en diensten;"},{"id":"e17","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"12° leveringen van beleggingsgoud, gedefinieerd in artikel 1, § 8, van het Wetboek, waarvan het bedrag meer dan 2.500 euro bedraagt"},{"id":"e18","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"is de belastingplichtige bedoeld in artikel 50, § 4, van het Wetboek ervan ontheven een factuur uit te reiken voor de diensten die hij verricht."},{"id":"e19","sourceId":"vat-royal-decree-1-1992","passageId":"p-abdad900221c584351f5d345","quote":"(4)<KB 2025-07-08/02, art. 2, 054; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Taxable person performing the listed supplies of goods or services for natural persons who use them for private purposes.","evidenceIds":["e1"]},"action":{"text":"Issues an invoice for the listed supplies (royal decree no. 1, art. 1, first paragraph, 1° to 12°).","evidenceIds":["e1"]},"conditions":[{"text":"Only supplies not exempt under VAT Code art. 44 and not covered by art. 135(1)(a) to (g) of Directive 2006/112/EC, made for natural persons for their private use, which take place in Belgium under VAT Code arts. 14, 14bis, 15 and 21bis, or for which the tax becomes chargeable before the transaction on all or part of the price under VAT Code arts. 17, § 1, third paragraph, and 22bis, § 1, third paragraph.","evidenceIds":["e1"]},{"text":"Construction items: 3° the operations listed in art. 20, § 2 of the decree, which covers all work in immovable property within VAT Code art. 19, § 2 (and further listed operations to the extent they are not work in immovable property); 4° supplies of goods and services intended for the erection of a building within VAT Code art. 64, § 4.","evidenceIds":["e2","e3","e4"]},{"text":"The other listed supplies: 1° new or second-hand land vehicles (above the engine thresholds), yachts and pleasure boats, and aircraft; 2° supplies of goods within VAT Code art. 1, § 9, and the creation, transfer and re-transfer of rights in rem in them not exempt under art. 44, § 3, 1°; 5° hire-purchase and instalment sales; 6° supplies of goods evidently intended for economic use, or of a kind the customer trades in or normally uses in his economic activity; 7° supplies in establishments or places not normally open to private persons; 8° supplies by producers or wholesalers; 9° parts, accessories and equipment for the goods under 1°, and work on them other than washing, above EUR 125 including VAT; 10° removals and furniture storage; 11° the supplies within VAT Code art. 42, § 3, first paragraph, 1° to 8°; 12° supplies of investment gold above EUR 2,500.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]}],"exceptions":[{"text":"A taxable person referred to in VAT Code art. 50, § 4 is relieved of issuing an invoice for the services it performs (art. 1, second paragraph).","evidenceIds":["e18"]}],"timing":[{"text":"The introductory sentence of art. 1, first paragraph, was replaced by the royal decree of 8 July 2025, art. 2, in force 1 January 2026.","evidenceIds":["e19"]}],"quantities":[{"text":"EUR 125 including VAT (item 9°) and EUR 2,500 (investment gold, item 12°).","evidenceIds":["e14","e17"]}],"limitations":["Verify the current VAT Code, implementing decrees and applicability; distinguish the operative text from the explanatory report.","This is a distinct invoicing obligation, not a general B2C structured electronic invoicing mandate. The list of art. 1, first paragraph, 1° to 12°, and the second paragraph are quoted from the consolidated royal decree no. 1 (vat-royal-decree-1-1992, Justel updates to 31 December 2025); the passages have no version ID and later amendments were not checked. VAT Code arts. 19, § 2, 64, § 4 and 50, § 4 were not read for this proposition, so the exact reach of items 3° and 4° and of the exemption is not set out here; the 3° summary rests on the first sentences of art. 20, § 2.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the listed supplies of art. 1, first paragraph, 1° to 12° (with 3°, work in immovable property under art. 20, § 2, and 4°, erection of a building, stated separately), the second-paragraph exemption and the 1 January 2026 date of the new introductory sentence were added from the archived royal decree no. 1; the advance-chargeability branch moved from timing to conditions. The original evidence e1 is kept.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08, vat-royal-decree-1-1992 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf

- inputSha256: `f86fbb2e09b7b4570f1f6e260040d448beaa10a26d041798a70c54a042495a76`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (context), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (cited), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf","kind":"exception","title":"Act of 9 May 2019 art. 8 first paragraph: the insurances under this Act covering the liability of architects, surveyor-experts, safety and health coordinators and other construction service providers may be taken out either as an annual policy or as a policy per project","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-1f7017abbd18c125a0c5a22c","quote":"De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Architects, surveyor-experts, safety and health coordinators and other construction service providers whose liability is insured under the Act of 9 May 2019, each within the art. 2 definitions (for 'other service providers': mainly immaterial services for a third party in full independence for immovable works in Belgium).","evidenceIds":["e1","e2"]},"action":{"text":"May take out the insurance required by the Act either as an annual policy or as a policy per project.","evidenceIds":["e1"]},"conditions":[{"text":"Whichever form is chosen, the cover for civil liability under art. 3 may not be lower than the minimum amounts per claim and per year set in art. 4.","evidenceIds":["e4"]}],"timing":[{"text":"Act in force on 1 July 2019 (art. 33); art. 32 governs its application to existing contracts.","evidenceIds":["e5"]}],"limitations":["This is a permission on the form of the policy. The schema's kind list has no 'permission' kind; 'exception' is kept for that reason only and does not mean that art. 8 derogates from another rule.","The form of the policy does not establish adequate cover: whichever form is chosen, the cover must meet the minimum amounts of art. 4 and the claims-made rules of art. 6. Art. 8, second paragraph, separately allows these insurances to form part of a global insurance for all persons obliged to insure on a given site, in which the policyholder is always insured unless agreed otherwise (proposition lk-16dc3810-a96d-4289-b17c-1d82ea145608).","Whether the tariff bureau (chapter 4) or an implementing royal decree restricts the policy forms it offers was not researched; the archived text of art. 8 does not say so.","Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Research proposition, not validated; empty claim arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-2fa04a03a9093e49f404b3f8), the title names the instrument and article, the actor names the four professions with the art. 2 definitions, the permission nature is stated, and art. 8 second paragraph, art. 4 minimum cover and the entry into force are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## lk-ad49bad6-2270-4b3b-b268-50cc670ed884

- inputSha256: `5092f9f5cc64dbd2697f9cc8095d2e1be091beeb50703fb8f8f66351f31d67f5`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-25b1c79d5bd067feb800188f (context), e-invoicing-royal-decree-2025-07-08/p-b3ca8a9011ff5ff7bdc8e2a9 (cited), e-invoicing-royal-decree-2025-07-08/p-c8c45c93000381fff7711ee3 (context), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), e-invoicing-royal-decree-2025-07-08/p-4867f58bde16a3b16bc21d9e (cited), e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (context), vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (context), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (cited), vat-royal-decree-2025-12-17/p-1818cdd815e78e481c157441 (cited), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context), vat-royal-decree-2025-12-17/p-97d4ad30523fd3fb1f7690ea (context), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad49bad6-2270-4b3b-b268-50cc670ed884","kind":"reference","title":"Structured e-invoice VAT rounding: original explanatory report and repeal marker","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-b3ca8a9011ff5ff7bdc8e2a9","quote":"Overeenkomstig de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger) is er voor gestructureerde elektronische facturen die aan die normen voldoen evenwel alleen afronding mogelijk van het totaalbedrag van de belasting dat op die facturen is opgenomen, en niet per lijn (per handeling) van de gestructureerde elektronische factuur."},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-4867f58bde16a3b16bc21d9e","quote":"<Opgeheven bij KB 2025-12-17/06, art. 11, 002; Inwerkingtreding : 01-01-2026>"},{"id":"e3","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen."},{"id":"e4","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e5","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e6","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-1818cdd815e78e481c157441","quote":"Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven."},{"id":"e8","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Taxable person issuing structured electronic invoices under VAT Code art. 53, § 2bis.","evidenceIds":["e3"]},"action":{"text":"The original explanatory report describes total-VAT rather than line-level rounding for conforming structured invoices. Article 4 of the royal decree of 8 July 2025, which the report explains, never applied: article 11 of the royal decree of 17 December 2025 repealed it before the decree of 8 July 2025 entered into force on 1 January 2026, so the report is explanation of a provision that was never in force. The current rule is royal decree no. 8, art. 1, fourth paragraph, added by the royal decree of 17 December 2025, art. 10: structured electronic invoices issued under VAT Code art. 53, § 2bis follow the rounding rules that form part of the standards referred to in art. 13ter of royal decree no. 1.","evidenceIds":["e1","e7","e8","e3"]},"timing":[{"text":"The repeal of article 4 by article 11 of the royal decree of 17 December 2025 enters into force on the day that decree is published in the Belgian Official Gazette (art. 33, second paragraph), which is 31 December 2025. The Justel annotation on article 4 gives 1 January 2026 instead; the decree's own text governs. Either date is no later than 1 January 2026, when the royal decree of 8 July 2025 enters into force, so article 4 never applied.","evidenceIds":["e5","e6","e2","e8"]},{"text":"Chapter 4 of the royal decree of 17 December 2025, which includes art. 10, enters into force on 1 January 2026.","evidenceIds":["e4"]}],"limitations":["Archived explanatory report and amendment marker. The current rule is read from the amending royal decree of 17 December 2025 (vat-royal-decree-2025-12-17); a consolidated text of royal decree no. 8 is not archived. Rounding rules inside EN 16931 and Peppol BIS are not archived.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the 'verify' note was replaced by a pointer to the current rule (royal decree no. 8, art. 1, fourth paragraph, inserted by the royal decree of 17 December 2025, art. 10, from 1 January 2026) and the actor changed from 'Researcher' to the taxable person.","Remote factory improvement 2026-12-12 (session claude-p1-002-pilot): after reviews run-lr5-opus-r82-a and -b, the repeal date now follows art. 33, second paragraph, of the royal decree of 17 December 2025 (publication day, 31 December 2025) instead of the Justel annotation (1 January 2026), and article 4 is described as never having applied. The difference between the two dates changes no behaviour, because both precede or coincide with the decree's commencement; it is recorded here and in lk-d7e5b888 as documentation only.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vat-royal-decree-2025-12-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df

- inputSha256: `ac3adb5055d938ccfb49a6b9d44fa315dcb74728eb60ebb5e635bda60ce3cb39`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1ab08ef04c7d6548a44cd2fe (context), construction-liability-insurance-act-2019/p-298eb01129cc73b233636f84 (cited), construction-liability-insurance-act-2019/p-7df450e3d77f812b244fc45a (context), ten-year-liability-insurance-act-2017/p-5be9be1bc982d0615d1d9626 (context), ten-year-liability-insurance-act-2017/p-d87a78c3d14a5479465333df (cited), ten-year-liability-insurance-act-2017/p-59a3a09c342fa6efc29dc8be (context), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-51e5a2e95055e78541b07969 (context), ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (cited), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (context), ten-year-liability-insurance-act-2017/p-fad626b986c95ac0bc2691fa (context), ten-year-liability-insurance-act-2017/p-9f11a10424ff3fdb970c429d (cited), ten-year-liability-insurance-act-2017/p-cfb8434f6b28a7693cba052f (cited), ten-year-liability-insurance-act-2017/p-64f0c51dda17d33bd532aaa8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df","kind":"exception","title":"Act of 31 May 2017 art. 9 (replaced by art. 24 of the Act of 9 May 2019, applicable from 1 July 2018): by derogation from art. 5, a contractor, architect or other construction service provider who acts as an official of a public authority or of a body dependent on it need not be covered by ten-year civil liability insurance if that authority or body covers the liability; failing insurance, the authority or body is liable towards injured parties under the same conditions as the insurer","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-298eb01129cc73b233636f84","quote":"In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-298eb01129cc73b233636f84","quote":"Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming"},{"id":"e3","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-d87a78c3d14a5479465333df","quote":"In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.\nBij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet."},{"id":"e4","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-d87a78c3d14a5479465333df","quote":"W 2019-05-09/16, art. 24, 003; Inwerkingtreding : 01-07-2018"},{"id":"e5","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."},{"id":"e6","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;"},{"id":"e7","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-9f11a10424ff3fdb970c429d","quote":"Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet."},{"id":"e8","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-cfb8434f6b28a7693cba052f","quote":"treedt deze wet in werking op 1 juli 2018."}],"actor":{"text":"A contractor, architect or other construction service provider within the 2017 Act (work on dwellings situated in Belgium for which an architect is compulsory under art. 4 of the Act of 20 February 1939) who carries out the activity as an official of a public authority or of a body dependent on it; and that authority or body.","evidenceIds":["e3","e6"]},"action":{"text":"The professional need not be covered by the ten-year civil liability insurance otherwise required by art. 5. Failing insurance, the authority or body is liable towards injured parties under the same conditions as the insurer, within the limits of the guarantee set by the Insurance Act of 4 April 2014, and the detailed insurance rules and conditions that the King set in implementation of the 2017 Act apply to it.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The professional carries out the activity as an official of the public authority or of a body dependent on it.","evidenceIds":["e3"]},{"text":"The ten-year liability is covered by that authority or body.","evidenceIds":["e3"]}],"timing":[{"text":"The replaced art. 9 applies from 1 July 2018 (Justel note to art. 9), the date the 2017 Act entered into force (art. 22). The Act applies to works whose final planning permission was issued after its entry into force (art. 21).","evidenceIds":["e4","e7","e8"]}],"limitations":["Scope: the 2017 Act concerns ten-year liability for work on dwellings in Belgium for which an architect is compulsory (art. 2 definitions of contractor, architect, other service provider and dwelling; art. 3 limits the insured liability to the solidity, stability and watertightness of the closed shell where these endanger the dwelling's solidity or stability). Works on non-residential buildings are outside it. Art. 21 has further transitional rules for insurance contracts and, for one year, Breyne contracts.","Primary evidence is the consolidated art. 9 of the Act of 31 May 2017 (ten-year-liability-insurance-act-2017, Justel text); e1 and e2 quote the replacing art. 24 of the Act of 9 May 2019, whose wording matches. Not to be confused with art. 9 of the Act of 9 May 2019, which is the corresponding public-official derogation for professional liability insurance.","The Act of 22 July 2026 (in force 1 September 2027) amends arts. 3 and 7 of the 2017 Act according to the Justel change list; art. 9 is not listed as amended.","Implementing royal decrees on the detailed insurance rules were not read; the extent of the authority's liability beyond the quoted wording stays unknown. Research proposition, not validated; empty arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-2fa04a03a9093e49f404b3f8), the consolidated art. 9 of the 2017 Act is cited and named in the title; the authority's liability is stated as the consequence of the derogation (with the 2014 Insurance Act limits and the royal-decree rules) rather than as an exception; the art. 2 dwelling/architect scope and the 1 July 2018 start are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb

- inputSha256: `16e00f3b0ff92a914eee2446dcad5cc3e4b8abac68a322951c6ad04b9246738f`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-c474b06adb60ed23f2a2ad83 (context), construction-works-royal-decree-1960-05-30/p-a53ac31fc13dec29f4f3b1f5 (cited), construction-works-royal-decree-1960-05-30/p-f35ed04b5c8416c6b4d1eb87 (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (cited), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (cited), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (context), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (cited), construction-works-royal-decree-1960-05-30/p-00683501716cb6211dd8b5f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","kind":"obligation","title":"Notice of construction work on Saturdays, Sundays or public holidays under a working-time derogation (Act of 6 April 1960, art. 5; royal decree of 30 May 1960, art. 2): when a derogation from working-time and rest-day rules is used to work outside the limits of art. 4, the Minister of Labour is informed by a letter to the social inspector of the district where the works take place, at the latest the day before the derogation is used, or within 24 hours after the works start when that was not possible; no notice is needed for a regime provided in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e3","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a53ac31fc13dec29f4f3b1f5","quote":"30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken"},{"id":"e4","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e5","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid"},{"id":"e6","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-76ba830dd18525c1bbaad57c","quote":"Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven."},{"id":"e11","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-9c57da9b23a6f8e43487692d","quote":"<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>"},{"id":"e12","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-0b8d738afd672004d74faf9d","quote":"Gewijzigd artikel :1bis"}],"actor":{"text":"An employer carrying out covered construction works outside the limits of art. 4 under a working-time or rest-day derogation.","evidenceIds":["e1","e2"]},"action":{"text":"Inform the Minister of Labour by a letter addressed to the social inspector of the district where the works are carried out.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies when, under the derogating working-time or rest-day provisions, work is carried out outside the limits of art. 4. From 1 June 2026 those limits are only Saturdays, Sundays and public holidays (art. 4, 2° to 4°), because art. 19 of the Act of 18 May 2026 repealed art. 4, 1°.","evidenceIds":["e1","e7","e8"]},{"text":"An employer without work rules available at the place of the works cannot rely on the derogations.","evidenceIds":["e2"]}],"exceptions":[{"text":"No notice is required where the working arrangement is provided for in the work rules (arbeidsreglement).","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day before the day on which the derogation is used.","evidenceIds":["e4"]},{"text":"Where that was not possible (notably in the cases of Labour Act arts. 24 § 1, 1° and 25), within 24 hours after the works start.","evidenceIds":["e5","e6"]},{"text":"The limits of art. 4 that trigger the notice are 2° to 4° only from 1 June 2026, the date on which art. 27 of the Act of 18 May 2026 brings art. 19 (section 4) into force; before that date work outside art. 4, 1° also counted. Art. 1bis of the royal decree was repealed by art. 21 of the same Act from the same date; arts. 2 to 5 of the decree, including the notice rule, were not amended by it (the decree's list of amendments names the Act of 18 May 2026 for art. 1bis only).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passage p-fe1d1ca5e81626ec3fc990c0) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30; assigned passages p-a53ac31fc13dec29f4f3b1f5, p-786add300069e82447109033). Added on 10 December 2026 for the repeals: art. 4 of the Act (p-986609faabbe7913c762783c), art. 1bis and the list of amendments of the decree (p-9c57da9b23a6f8e43487692d, p-0b8d738afd672004d74faf9d) and arts. 19, 21 and 27 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-76ba830dd18525c1bbaad57c, p-c7941fd8be18b89d8707f501); that arts. 19 and 21 sit in section 4 was read in its headings (see lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","Source: Justel consolidated Dutch text of the royal decree of 30 May 1960 implementing the Act of 6 April 1960, updated to 1 June 2026; its only listed amendment is the repeal of art. 1bis by the Act of 18 May 2026, whose earlier wording is not in the copy. The Act of 18 May 2026 does not amend Labour Act arts. 24 or 25, to which art. 2 refers. Which office is 'de sociale inspecteur van het distrikt' today and whether e-mail counts as a letter are not stated in the text.","The cases of Labour Act arts. 24 § 1, 1° and 25 are quoted only by reference; the decree's text in brackets was inserted by the royal decree of 20 May 1980. Which derogations exist and whether a joint-committee agreement counts as 'provided in the work rules' were not verified.","For Flie: when the office plans weekend or holiday work on a covered site, Flie could remind it of the notice deadline (day before, or 24 hours after start) and keep a dated copy of the letter. Flie sends nothing to the inspectorate and never claims the notice was received.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c262bc5d-131c-4f9a-beb4-cc456398b539

- inputSha256: `905bbb8c4c288aed69c8b5faffda3e6562e6100fbfa17d9783e4d370bbad3bc2`
- dependencyDigests: `{"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b": "a5ba28137966279c092dc09685a64fca90e1a1a39f4d9375205e67563072c296", "lk-0745d4b2-4a64-4082-a7e4-e1139f45080e": "829ef03b1339d4c3a7e707dcbb3e42feb172f6c542469ebd335be4f838c3f47c", "lk-94810186-055a-4d8a-a7c7-746f658d6a32": "97922d05eccac0dddc60fa67b4f1383500ace90b6df29bc715037f7725e9428d"}`
- passages: social-security-act-1969/p-b0d297c1dd06f51a184825ca (context), social-security-act-1969/p-a8b14b157371f09d0516f504 (cited), social-security-act-1969/p-cc097c730202681e7bde402c (context), social-security-act-1969/p-b5837831c730289f5e058f5b (context), social-security-act-1969/p-559b6ef63bb67b0fb5541810 (cited), social-security-act-1969/p-4d4abcb6c44a7d59ff4c1d85 (context), social-security-principles-act-1981/p-06b89f17a6307951b405bd32 (context), social-security-principles-act-1981/p-ad8c4ad75043c7a378639488 (cited), social-security-principles-act-1981/p-b887e2b013bf7a148b829bc9 (cited), social-security-principles-act-1981/p-860b323202ab71e1337e612e (context), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), decree-law-1944-12-28-social-security-workers-fr/p-12b2555e2867fd05ad9698a0 (context), decree-law-1944-12-28-social-security-workers-fr/p-cf85679bcf39073977dd561e (cited), decree-law-1944-12-28-social-security-workers-fr/p-0ab24d4b209466e0e18d27b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c262bc5d-131c-4f9a-beb4-cc456398b539","kind":"obligation","title":"Employer withholds the employee contribution at each wage payment and pays it to RSZ quarterly (art. 23)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De Koning kan de werkgevers of bepaalde categorie"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"wordt slechts jaarlijks op de door de Koning bepaalde datum gestort."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comit"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-559b6ef63bb67b0fb5541810","quote":"van het bedrag van zijn loon, bestemd voor de jaarlijkse vakantie van de werknemers"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt."},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"- 15,84 pct. vanaf het 1ste kwartaal 2018.]26"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze"},{"id":"e16","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. vis"},{"id":"e17","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi."},{"id":"e18","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:"},{"id":"e19","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971"},{"id":"e20","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;"},{"id":"e21","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018."},{"id":"e22","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine."},{"id":"e23","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Withholds the employee's contribution at every payment of wages and owes it to RSZ together with its own contribution.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The King may oblige (categories of) employers to pay part of the contributions as an advance before the quarterly due date.","evidenceIds":["e4"]}],"exceptions":[{"text":"Historical wording, art. 23, § 3, of the 1969 Act (percentages as set in 1977): a part (8.75 pct.) of the employer contribution of art. 17, § 2, 1°, f) (14.75 pct., intended for the annual holidays of the employees, in the employer contributions for the employment of a manual worker) is paid only yearly, on the date set by the King. The King may nevertheless prescribe quarterly payment of all or part of that part for all employers, after advice of the National Labour Council, or for certain sectors on a proposal of the joint committees concerned. The 8.75 and 14.75 pct. figures are superseded by art. 38, § 3, 8°, of the Act of 29 June 1981 (next exception); any royal decree prescribing quarterly payment is unknown here.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Rule in force, art. 38, § 3, 8°, of the Act of 29 June 1981: the employer contribution for the statutory holidays of manual workers (and of persons covered for artistic performances or works) is 16.27 pct. of their wage, replaced stepwise from the second quarter of 2015 and set at 15.84 pct. from the first quarter of 2018 (inserted by the royal decree of 7 June 2015, in force 1 April 2015). A part of 10.27 pct. included in this contribution is paid only yearly, in the course of the year following the holiday service year, on the date and under the modalities set by the King. The King may, by decree deliberated in the Council of Ministers and under the conditions of the same point, reduce the rate; no such decree is archived. The yearly payment date is unknown: it was not found in the archived royal decree of 28 November 1969 and no other archived instrument states it. For construction employers that pay into the subsistence fund, art. 65, § 2, of the annual holidays laws lets the King disapply part of the 10.27 pct. (see lk-94810186-055a-4d8a-a7c7-746f658d6a32 and the next exception).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"Rule in force for construction employers, art. 3 of the decree-law of 28 December 1944 (French consolidated text; article replaced by the Act of 5 November 2023, art. 13, with effect from 1 April 2015): § 1 restates that a part of 10.27 p.c. included in the 16.27 p.c. contribution of art. 38, § 3, 8°, of the Act of 29 June 1981 is paid to RSZ only yearly, in the course of the year following the holiday service year, on the date set by the King. By derogation, § 2 sets the 16.27 p.c. percentage at: (c) 6 p.c. 'dans le cas visé à l'article 65, § 2' of the coordinated annual holidays laws, for employers that must contribute to the subsistence fund of construction workers (Fonds de sécurité d'existence des ouvriers de la construction); (b) 10.27 or 8.27 p.c. in the case of art. 65, § 1, of those laws, depending on the allocation given to the contribution paid to the subsistence fund; (d) 16.10 p.c. from the second quarter of 2015, 15.92 p.c. from the first quarter of 2016, 15.88 p.c. from the first quarter of 2017 and 15.84 p.c. from the first quarter of 2018. Point (a) (8.27 p.c. where a part of 8 p.c. is paid to another body) was read but not recorded. § 3 lets the King, by decree deliberated in the Council of Ministers, reduce the rates of §§ 1 and 2. The 6 p.c. applies only 'dans le cas visé à l'article 65, § 2', that is, where the King has used his power under art. 65, § 2; no archived royal decree shows that he has, so whether a PC 124 employer pays 6 p.c. instead of 15.84 p.c. is unknown here. How § 2, c), and § 2, d), combine (whether the stepwise reduction of d) also applies in the case of c)) is not stated in the text and is not decided here.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Contributions are transferred to RSZ every three months, within the terms set by the King, subject to § 3 (see exceptions); the due dates and monthly advances are set in arts. 34 and 34bis of the royal decree of 28 November 1969 (see relationships).","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees are not part of this source. The due dates and advances of art. 34 and the PC 124 advances of art. 34bis of the royal decree of 28 November 1969 are recorded in lk-00bdb5bb-4c66-4473-995d-4ae635f6144b and lk-0745d4b2-4a64-4082-a7e4-e1139f45080e; that decree, searched for the yearly payment date of the holiday-contribution part, does not state it.","LR5 improvement 2026-12-11: added the § 3 exception (yearly payment of part of the annual-holiday contribution for manual workers) and qualified the quarterly timing with the reservation in § 2. The percentages in art. 17 and art. 23, § 3, are historical wording of the consolidated text (amended by the royal decree of 9 March 1977); the current rates are in art. 38, § 3, 8°, of the Act of 29 June 1981 (see the next line).","LR5 improvement 2026-12-11 (re-review): the earlier statement that the current rates, including those in the Act of 29 June 1981, and the royal decree of 28 November 1969 are not archived was wrong. Added the rule in force from art. 38, § 3, 8°, of the Act of 29 June 1981 (social-security-principles-act-1981, p-ad8c4ad75043c7a378639488 and p-b887e2b013bf7a148b829bc9, annotation 26 in p-55fc8a3e786fbe58d706d3a7): 15.84 pct. from the first quarter of 2018, of which 10.27 pct. is paid yearly in the year after the holiday service year; the 1969 figures are kept as historical wording. The yearly payment date stays unknown. Added DEPENDS_ON relationships to the art. 34 and art. 34bis royal-decree propositions. The 2001 to 2003 annotations on the 16.27 and 10.27 figures and the COVID-19 conditions and reduced percentages (5.57 and 0.00 pct.) of the King's reduction power in the same point were read but not recorded as claims; only the power itself is noted.","LR5 improvement 2026-12-11 (second re-review): added the construction-employer exception of art. 3 of the decree-law of 28 December 1944 (decree-law-1944-12-28-social-security-workers-fr, p-cf85679bcf39073977dd561e, French consolidated text; article replaced by the Act of 5 November 2023, art. 13, with effect from 1 April 2015): the yearly payment of the 10.27 p.c. part (§ 1), the 6 p.c. rate in the art. 65, § 2, case for employers contributing to the construction subsistence fund (§ 2, c)), the art. 65, § 1, rates (§ 2, b)), the stepwise rates to 15.84 p.c. (§ 2, d)) and the King's reduction power (§ 3), with a DEPENDS_ON link to lk-94810186-055a-4d8a-a7c7-746f658d6a32. The royal decree using art. 65, § 2, is not archived, so whether the 6 p.c. applies to a given construction employer stays unknown; the Dutch text of the decree-law was not obtained.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from decree-law-1944-12-28-social-security-workers-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","evidenceIds":["e3","e4"],"note":"Art. 23, § 2, leaves the quarterly terms ('binnen de door de Koning vastgestelde termijnen') and the advances to the King; art. 34 of the royal decree of 28 November 1969 (target) sets the four due dates, the monthly advances and the date of the balance."},{"type":"DEPENDS_ON","target":"lk-0745d4b2-4a64-4082-a7e4-e1139f45080e","evidenceIds":["e4"],"note":"The advance power of art. 23, § 2 ('De Koning kan de werkgevers of bepaalde categorie[e]n van werkgevers verplichten'), is used for PC 124 construction employers by art. 34bis of the royal decree of 28 November 1969 (target), 'In afwijking van artikel 34'."},{"type":"DEPENDS_ON","target":"lk-94810186-055a-4d8a-a7c7-746f658d6a32","evidenceIds":["e20"],"note":"Art. 3, § 2, c), of the decree-law of 28 December 1944 sets 6 p.c. only 'dans le cas visé à l'article 65, § 2' of the annual holidays laws; the target records that art. 65, § 2, power of the King for employers contributing to the construction workers' subsistence fund and, in its quantities, the same art. 3, § 2, c), rate."}]}
```

## lk-c3344835-16b1-417e-99c4-cffb595d03d0

- inputSha256: `149dee2ae5897d7d86c2758fe82f07e14067f3619744ba0a914da0f4e0735469`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (cited), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3344835-16b1-417e-99c4-cffb595d03d0","kind":"exception","title":"Agreed European-standard alternative to Peppol","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"In afwijking van het eerste lid en overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek, mag de in het eerste lid bedoelde belastingplichtige, mits akkoord tussen de betrokken partijen, een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en desgevallend op enigerlei andere digitale wijze dan via een in het eerste lid, 2°, bedoeld transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU."}],"actor":{"text":"Taxable person covered by article 13ter first paragraph.","evidenceIds":["e1"]},"action":{"text":"May issue in a different format and where appropriate another digital transmission method.","evidenceIds":["e1"]},"conditions":[{"text":"Agreement of the parties and conformity with European standard and syntax list.","evidenceIds":["e1"]}],"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59

- inputSha256: `6885be57450e0c1c1194b22887be301dca715ac88bb089eedd9ebfa1767f907a`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (cited), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59","kind":"obligation","title":"Default Peppol structured invoice format and network","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"De belastingplichtige die er overeenkomstig artikel 53, § 2bis, eerste lid, van het Wetboek toe gehouden is een gestructureerde elektronische factuur uit te reiken, reikt die factuur uit:"},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"in overeenstemming met de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU zoals geconcretiseerd in het formaat Peppol BIS in de UBL-versie;"},{"id":"e3","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"via het Peppol-transmissienetwerk."},{"id":"e4","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"mits akkoord tussen de betrokken partijen"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"}],"actor":{"text":"Taxable person required to issue structured invoices under VAT Code article 53 §2bis first paragraph.","evidenceIds":["e1"]},"action":{"text":"Issue in the European-standard Peppol BIS UBL format and via Peppol.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Article 13ter second paragraph allows alternatives by mutual agreement subject to European standard and syntax requirements; see separate proposition.","evidenceIds":["e4"]},{"text":"Under VAT Code art. 53, § 2bis, last paragraph, in the text from 20 February 2026 (law of 10 February 2026), the issuer need not issue a structured electronic invoice where the recipient cannot, for technical reasons, receive it itself or through a third party; an ordinary invoice under § 2 is still due. The duty that triggers this format rule is then absent.","evidenceIds":["e5","e6","e7"]}],"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the VAT Code art. 53, § 2bis, last-paragraph exception (recipient technically unable to receive) was added from the archived FisconetPlus text from 20 February 2026.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ee26f0d0-675e-4045-af0a-640105c83707

- inputSha256: `99e9896eb72a051a14045be93a51485432d200ea6af66ed95767015cbb79bfcd`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee26f0d0-675e-4045-af0a-640105c83707","kind":"obligation","title":"Act of 9 May 2019 art. 3 second paragraph: an architect, surveyor-expert, safety and health coordinator or other construction service provider (as defined in art. 2) must also take out insurance covering its liability for claims brought within three years from the day its registration on the roll of architects or of surveyor-experts ends or from the day the construction service provider ends its activities (not in the public-official cases of art. 9)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Each architect, surveyor-expert, safety and health coordinator or other construction service provider within the art. 2 definitions (intellectual services for immovable works in Belgium; 'other service providers' only for mainly immaterial services for a third party in full independence, not for services an enterprise performs for itself or its group when it carries out the building works itself).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Takes out insurance covering its liability for claims brought within three years from the day its registration on the roll of architects or of surveyor-experts is ended, or from the day the construction service provider ends its activities.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 9: a professional acting as an official of a public authority or of a body dependent on it is not obliged to take insurance cover insofar as that authority or body covers his liability.","evidenceIds":["e4"]}],"timing":[{"text":"Claims brought within three years from the end of the registration on the roll of architects or of surveyor-experts, or from the day the construction service provider ends its activities. The text names these two starting points only; it names no separate starting point for safety and health coordinators. The duty applies from the entry into force of the Act on 1 July 2019 (art. 33).","evidenceIds":["e1","e6"]}],"limitations":["Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Not to be confused with art. 6, second paragraph: under each policy, claims brought in writing within thirty-six months after the end of the insurance contract are also covered if they concern damage that occurred during the contract when no other insurer covers the risk at its end, or acts or facts that occurred and were declared during the contract. That is a feature of every policy measured from policy expiry; art. 3, second paragraph, is a separate duty measured from deregistration or cessation.","Whether a safety and health coordinator who stops working falls under the 'construction service provider ends its activities' starting point, or which date applies to him, is not stated in the archived text and stays unknown.","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","The Act of 22 July 2026 (civil-code-book-7-act-2026, art. 40; in force on 1 September 2027 under its art. 50, first paragraph, read with its publication on 23 September 2026 shown in the Justel header) replaces the words 'de artikelen 1792 en 2270' in art. 3 by 'artikel 7.4.57'. That reference sits in the first paragraph (exclusion of ten-year liability); the second and third paragraphs are not changed.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Research proposition, not validated; empty claim arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-00d9a429a4557b39e3cb80a1), the actor is bound to the art. 2 definitions, the art. 9 public-official exception is added, the two starting points are stated as worded, the art. 6 thirty-six-month reporting tail is distinguished, and the art. 32-33 transition and the 2027 amendment of art. 3 are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### e-invoicing-act-2024-02-06 p-e170a4554de73e6f41a2b130 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 2. Artikel 1, § 13, van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 17 december 2012 en vervangen bij de wet van 16 oktober 2022 wordt aangevuld met de bepaling onder 3°, luidende:
"3° "gestructureerde elektronische factuur": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt.".
```

### e-invoicing-act-2024-02-06 p-d87d3365b15a57a74670e78f (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 3. In artikel 53 van hetzelfde Wetboek, vervangen bij de wet van 28 januari 2004 en laatstelijk gewijzigd bij de wet van 27 december 2021, worden de volgende wijzigingen aangebracht:
1° de inleidende zin van paragraaf 2, eerste lid, wordt vervangen als volgt:
" § 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:";
2° een paragraaf 2bis wordt ingevoegd, luidende:
" § 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.";
3° paragraaf 3 wordt vervangen als volgt:
" § 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.".
```

### e-invoicing-act-2024-02-06 p-1324021cb3b7c19d3b0b302b (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
HOOFDSTUK 3. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992
```

### e-invoicing-act-2024-02-06 p-cdb45f336a50b1ec11c7c9fe (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijzigingen van het Wetboek van de belasting over de toegevoegde waarde
```

### e-invoicing-act-2024-02-06 p-2dd6b3b1019db7057dcf42f5 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 5. In artikel 194octies van hetzelfde Wetboek, ingevoegd bij de wet van 26 maart 2018 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "en 64ter" worden vervangen door de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid,";
2° het artikel wordt aangevuld met een lid, luidende:
"Artikel 64ter, eerste lid, 1°, is slechts van toepassing ten name van vennootschappen die als kleine vennootschap worden aangemerkt.";
3° in het eerste lid worden de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid" vervangen door de woorden "en 64ter";
4° het tweede lid wordt opgeheven.
HOOFDSTUK 4. - Inwerkingtreding
```

### e-invoicing-act-2024-02-06 p-c19f7a0b73d1a65801fa0749 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 6.Deze wet treedt in werking op 1 januari 2026.
[1 ...]1
In afwijking van het eerste lid, treden de artikelen 4, 1°, en 5, 1° en 2°, in werking op 1 januari 2024 en zijn van toepassing vanaf aanslagjaar 2025 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2024.
In afwijking van het eerste lid, treden de artikelen 4, 2°, en 5, 3° en 4°, in werking op 1 januari 2028 en zijn van toepassing vanaf aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
----------
(1)<W 2026-02-10/04, art. 6, 002; Inwerkingtreding : 02-03-2026>
```

### e-invoicing-act-2024-02-06 p-d9fc305190d6bf5f734416c2 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K55-3743 Integraal verslag: 1 februari 2024.
```

### e-invoicing-act-2024-02-06 p-38022d1c9a73939346b63967 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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
Dossiernummer : 2024020602
Naar boven
Naar boven
```

### e-invoicing-act-2024-02-06 p-319c7fd70fb47c8991670cf3 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Titel
2024001635
6 FEBRUARI 2024. - Wet tot wijziging van het Wetboek van de belasting over de toegevoegde waarde en het Wetboek van de inkomstenbelastingen 1992 wat de invoering van de verplichting tot elektronische facturering betreft(NOTA : Raadpleging van vroegere versies vanaf 20-02-2024 en tekstbijwerking tot 20-02-2026)
Bron: Financiën
Publicatie: 20 februari 2024
Nummer: 2024001635
bladzijde: 24025
Dossiernummer: 2024-02-06/02
Inwerkingtreding : 1 januari 2026
Deze tekst wijzigt de volgende tekst:
1969070305
1 gearchiveerde versie
```

### e-invoicing-act-2024-02-06 p-3836f7dbba274702a4f4308f (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3, lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3, lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### vat-act-2026-02-10 p-73004f4e18877244839cbedf (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 21. In de Nederlandse tekst van rubriek XXXVII, § 7, derde lid, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij de wet van 27 december 2006 en vervangen bij de wet van 18 juli 2025, worden de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project" vervangen door de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project".
HOOFDSTUK 8. - Inwerkingtreding
```

### vat-act-2026-02-10 p-8bd2777ad890a4792ee54968 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
```

### vat-act-2026-02-10 p-1bec9bfa82f88c052b0a04fe (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers ( www.dekamer.be ) Stukken : K56-1205 Integraal verslag: 5 februari 2026.
```

### vat-act-2026-02-10 p-d249ef38fefd9ee28450a294 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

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
Dossiernummer : 2026021004
Naar boven
Naar boven
```

### vat-act-2026-02-10 p-4b897e01956cfb4b2be81cb2 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Titel
2026001291
10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 20 februari 2026
Nummer: 2026001291
bladzijde: 8927
Dossiernummer: 2026-02-10/04
Inwerkingtreding : 2 maart 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969121005 2024001635 1970072012 1969070305
```

### vat-act-2026-02-10 p-90b4e65f5c88de141a3c65d9 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed, lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### vat-code-art-53 p-930807156088e5c12bd18567 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 53
Tekst met ingang van 20.02.2026 [historiek]
```

### vat-code-art-53 p-4d2f6444f87e62a8312e3cf7 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
§ 1. De belastingplichtige, met uitzondering van degene die geen enkel recht op aftrek heeft, is gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van zijn werkzaamheid;
2° iedere maand een aangifte in te dienen waarin hij vermeldt :
a) het bedrag der in dit Wetboek bedoelde handelingen die hij heeft verricht of die aan hem werden verstrekt gedurende de vorige maand in het kader van zijn economische activiteit;
b) het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen;
c) de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Gemeenschap uitgevaardigde regelgeving inzake statistieken en om de controle op de toepassing van de belasting te waarborgen;
3° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 2° voorgeschreven aangifte.
In afwijking van het eerste lid is de in de artikelen 56bis tot en met 56undecies, bedoelde belastingplichtige gehouden tot de in het eerste lid, 1°, bepaalde verplichtingen.
```

### vat-code-art-53 p-64c2b918c9e2b7746d02a419 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
§ 1bis. Paragraaf 1, eerste lid, 1°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 2 of 4, van de richtlijn 2006/112/EG.
Paragraaf 1, eerste lid, 2° en 3°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van een bijzondere regeling bedoeld in titel XII, hoofdstuk 6, van de richtlijn 2006/112/EG.
```

### vat-royal-decree-2025-12-17 p-58b4d3b92841bde9a7607a14 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 33, eerste lid, van dit besluit legt de datum van inwerkingtreding van hoofdstuk 4 van dit besluit vast op 1 januari 2026.
De keuze voor de inwerkingtreding van hoofdstuk 4 op 1 januari 2026 is een gevolg van het feit dat het uitvoeringsmaatregelen betreft met betrekking tot de wettelijke verplichting die is opgenomen in artikel 53, § 2bis, van het Wetboek en die in werking treedt op 1 januari 2026, zodat het noodzakelijk is dat die uitvoeringsmaatregelen op dezelfde datum in werking treden.
Ten slotte bepaalt artikel 33, tweede lid, van dit besluit dat artikel 11 van dit besluit in werking treedt op de datum van bekendmaking van dit besluit in het Belgisch Staatsblad, zodat de wijziging aangebracht bij artikel 4 van voormeld koninklijk besluit van 8 juli 2025 in geen geval in werking kan treden.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Financiën,
J. JAMBON
RAAD VAN STATE afdeling Wetgeving advies 78.498/3 van 15 december 2025
over een ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde'
Op 18 november 2025 is de Raad van State, afdeling Wetgeving, door de Minister van Financiën verzocht binnen een termijn van dertig dagen een advies te verstrekken over een ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde'.
Het ontwerp is door de derde kamer onderzocht op 9 december 2025. De kamer was samengesteld uit Jeroen VAN NIEUWENHOVE, kamervoorzitter, Koen MUYLLE en Elly VAN DE VELDE, staatsraden, Jan VELAERS en Bruno PEETERS, assessoren, en Yves DEPOORTER, griffier.
De verslagen zijn uitgebracht door Dries VAN EECKHOUTTE, eerste auditeur-afdelingshoofd, en Allan MAGEROTTE, adjunct-auditeur.
De overeenstemming tussen de Franse en de Nederlandse tekst van het advies is nagezien onder toezicht van Elly VAN DE VELDE, staatsraad.
Het advies, waarvan de tekst hierna volgt, is gegeven op 15 december 2025.
*
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
*
STREKKING VAN HET ONTWERP
```

### vat-royal-decree-2025-12-17 p-4c03bd477a1f891072dcf986 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed; excerpt; retrieve the complete passage with source.passages)

```text
2. Zoals uit het opschrift ervan blijkt, strekt het om advies voorgelegde ontwerp van koninklijk besluit `tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde' tot wijziging van veertien koninklijke besluiten met betrekking tot de belasting over de toegevoegde waarde (hierna: btw).
RECHTSGROND
3. Voor de bepalingen van het ontwerp kan rechtsgrond worden gevonden in de in de aanhef vermelde bepalingen, onder voorbehoud van wat volgt.
4. De artikelen 27 en 28 van het ontwerp hebben betrekking op de situatie van cumul tussen de bijzondere regeling voor landbouwondernemers en andere regelingen (zoals de normale regeling, de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen), waarbij wordt bepaald dat in dat geval de belastingplichtige wordt geacht de werkzaamheid onder twee sectoren uit te oefenen. Daartoe wordt telkens het eerste lid van artikel 6 respectievelijk artikel 7 van het koninklijk besluit nr. 22 van 15 september 1970 `met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde' (hierna: koninklijk besluit nr. 22) vervangen.
Blijkens de door de gemachtigde bezorgde rechtsgrondentabel wordt voor die bepalingen rechtsgrond gezocht in artikel 57, § 7, eerste lid, van het Wetboek van de belasting over de toegevoegde waarde (hierna: Btw-wetboek), dat de Koning machtigt om de toepassingsmodaliteiten te bepalen met betrekking tot de forfaitaire compensatiepercentages, de vermeldingen en de uitreikingsmodaliteiten van het door de belastingplichtige koper of ontvanger uitgereikte document aan de landbouwondernemer en de administratieve formaliteiten die noodzakelijk zijn om de toepassing van deze regeling doeltreffend te controleren.
Hierbij valt de volgende opmerking te maken.
Luidens het verslag aan de Koning is de ontworpen regeling onder meer het gevolg van de beoogde invoegingen van de ontworpen artikelen 56bis, § 4, en 57, § 1quater, van het Btw wetboek bij de artikelen 15 respectievelijk 18, 2°, van het wetsontwerp `houdende diverse bepalingen inzake belasting over de toegevoegde waarde' dat op 3 december 2025 werd ingediend in de Kamer van volksvertegenwoordigers.(1) Naar luid van he
[... 275 characters]
van de belasting, niet in aftrek brengen.(2) Luidens het ontworpen artikel 57, § 1quater, van het Btw-wetboek mag de landbouwondernemer andere handelingen verrichten wanneer hij voor die handelingen aan de in artikel 56ter, § 1, van het Btw-wetboek bedoelde bijzondere regeling is onderworpen, zonder het voordeel van de bijzondere regeling te verliezen voor de in paragraaf 1 bedoelde handelingen die hij in de uitoefening van zijn economische activiteit verricht.
De afdeling Wetgeving van de Raad van State had in haar advies 77.174/3 van 3 december 2024 bij het destijds ontworpen artikel 7 van het koninklijk besluit nr. 22 opgemerkt dat een beroep op artikel 57, § 7, van het Btw-wetboek als rechtsgrond hiervoor niet overtuigt, omdat een dergelijke regeling de draagwijdte van die bepaling te buiten gaat.(3) De afdeling Wetgeving concludeerde dat het principe van een cumul tussen de bijzondere regeling voor landbouwondernemers en elke andere regeling voldoende duidelijk uit het Btw-wetboek zelf moet voortvloeien. Het ontworpen artikel 57, § 1quater, van het Btw-wetboek komt aan die opmerking tegemoet. Hierover om nadere toelichting gevraagd, antwoordde de gemachtigde het volgende:
"Conformément aux points 5.3.2. à 5.3.4. de l'avis 77/174/3 précité relatif au projet d'arrêté royal `modifiant les arrêtés royaux nos 1, 2, 3, 4, 7, 22, 23, 41, 44 et 56 en matière de taxe sur la valeur ajoutée', le principe du cumul entre le régime agricole prévu à l'article 57 du Code et d'une part, le régime forfaitaire prévu à l'article 56 du Code et d'autre part, le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code sera ancré directement dans le Code. C'est en effet l'objet respectivement de l'article 57, § 1erter, du Code et du nouveau paragraphe 1erquater inséré à cet article 57 du Code (voir la question précédente) qui stipule que :
` § 1erquater. Sans pour autant perdre le bénéfice du présent régime particulier pour les opérations visées au paragraphe 1er qu'il réalise dans l'exercice de son activité économique, l'exploitant agricole peut réaliser d'autres opérations lorsque, pour ces opérations, il est soumis au régime particulier visé à l'article 56ter, § 1er.'.
Partant, comme vous le préconisez et dès lors qu'il existera une base légale au principe de ce double cumul, une référence à l'habilitation générale prévue à l'article 108 de la Constitution sera ajoutée au préambule du présent projet puisque l'habilitation prévue à l'article 57, § 7, alinéa 1er, du Code semble ne pas convaincre."
De rechtsgrond voor de bepalingen in de thans ontworpen artikelen 6, eerste lid, en 7, eerste lid, van het koninklijk besluit nr. 22 (artikelen 27 en 28 van het ontwerp) dient dan ook te worden gezocht in de algemene uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet, gelezen in samenhang met artikel 57, § 1ter, en de ontworpen artikelen 56bis, § 4, en 57, § 1quater, van het Btw-wetboek.
Die laatste bepalingen zijn evenwel nog niet aangenomen door de Kamer van volksvertegenwoordigers. Hierover bevraagd, gaf de gemachtigde de volgende toelichting:
"En raison de la deman
[... 1851 characters after]
```

### vat-royal-decree-2025-12-17 p-9063aa21e38d8d60521a8afc (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Aanhef
5. Artikel 57, § 7, eerste lid, van het Btw-wetboek dient als rechtsgrondbiedende bepaling uit de aanhef te worden weggelaten (opmerking 4).
6. Men schrijve in de aanhef de vermelding "Gelet op het advies nr. 126/2025 van 26 november 2025 van de Gegevensbeschermingsautoriteit;" in plaats van de vermelding "Gelet op de beslissing van de Gegevensbeschermingsautoriteit (referentie: CO-A-2025-XXX) van XX XX 2025[, waarin wordt verwezen naar het standaardadvies nr. 65/2023 van 24 maart 2023 betreffende de redactie van normatieve teksten];".
```

### vat-circular-2026-c-65 p-0c707c999096dd70bcb42927 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 31 van het koninklijk besluit van 17.12.2025 past de bepaling onder A van afdeling 2, II, van de bijlage bij het koninklijk besluit nr. 44 in de vereiste zin aan.
6.2.4. Vaststelling van de omzet voor de leveringen van goederen onderworpen aan de bijzondere regeling van belastingheffing over de winstmarge
```

### vat-circular-2026-c-65 p-017285ab0be381d6a725d583 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 4 van het koninklijk besluit nr. 53 bepaalt dat 'Voor de leveringen van goederen onderworpen aan de bijzondere regeling van belastingheffing over de winstmarge […] de omzet [wordt] gevormd door de totale winstmarge die de belastingplichtige wederverkoper realiseert in de loop van een jaar, verminderd met het bedrag van de belasting die in de winstmarge is begrepen.'. In werkelijkheid is deze opvatting van de omzet onjuist, omdat de omzet noodzakelijkerwijs bestaat uit het totale bedrag van de door de belastingplichtige verrichte uitgaande handelingen. Het feit dat deze omzet geheel of gedeeltelijk wordt gerealiseerd onder de regeling van de winstmarge, doet geen afbreuk aan dit beginsel.
De vaststelling van de omzet is bijzonder belangrijk in het kader van de toepassing van de bijzondere vrijstellingsregeling van belasting waarin de artikelen 56bis tot en met 56undecies van het Btw-Wetboek voorzien.
```

### vat-circular-2026-c-65 p-01ca55602f2ddb2e5fa8375c (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 56bis, § 1, 1°, van het Btw-Wetboek definieert overigens 'jaaromzet in België' als 'het totale jaarlijkse bedrag van de leveringen van goederen en diensten, exclusief btw, die door een belastingplichtige gedurende een kalenderjaar in België worden verricht', ongeacht welke belastingregeling de belastingplichtige geniet.
Het Hof van Justitie van de Europese Unie heeft deze analyse overigens bevestigd in zijn arrest van 29.07.2019, zaak C-388/18, B., EU:C:2019:642, waarin het voor recht heeft verklaard dat:
'Artikel 288, eerste alinea, punt 1, van richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde moet aldus worden uitgelegd dat het zich verzet tegen een nationale regeling of bestuurspraktijk op grond waarvan bij de berekening van de omzet die als maatstaf dient voor de toepasselijkheid van de bijzondere regeling voor kleine ondernemingen op een belastingplichtige die onder de bijzondere winstmargeregeling voor belastingplichtige wederverkopers valt, overeenkomstig artikel 315 van die richtlijn uitsluitend rekening wordt gehouden met de gerealiseerde winstmarge. Die omzet moet worden vastgesteld op basis van alle door die belastingplichtige wederverkoper ontvangen of te ontvangen bedragen, de belasting over de toegevoegde waarde niet inbegrepen, ongeacht de wijze waarop die bedragen daadwerkelijk zullen worden belast.'
De administratie past deze rechtspraak sindsdien ook toe.
Derhalve heft artikel 32 van het koninklijk besluit van 17.12.2025 artikel 4 van het koninklijk besluit nr. 53, dat irrelevant is geworden, op.
7. Inwerkingtreding
Het koninklijk besluit van 17.12.2025 treedt in werking op de tiende dag na de publicatie in het Belgisch Staatsblad, d.w.z. op 10.01.2026.
Hoofdstuk 4 ('Gestructureerde elektronische facturen') van dat besluit treedt evenwel in werking op 01.01.2026.
```

### vat-code-art-53 p-fe67593fad1c912f204d1f6e (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
§ 1ter. De administratie belast met de belasting over de toegevoegde waarde brengt aan de belastingplichtige die gehouden is tot het indienen van de in paragraaf 1, eerste lid, 2°, bedoelde aangifte een voorstel van vervangende aangifte ter kennis, na het verstrijken van een termijn van drie maanden volgend op het aangiftetijdvak, wanneer de in paragraaf 1, eerste lid, 2°, bedoelde aangifte niet binnen de vereiste termijn werd ingediend, behalve in de volgende gevallen:
1° wanneer de belastingplichtige niet als zodanig voor btw-doeleinden is geïdentificeerd overeenkomstig artikel 50;
2° wanneer de belastingplichtige de in de paragraaf 1, eerste lid, 2°, bedoelde aangifte heeft ingediend vóór de kennisgeving van deze vervangende aangifte;
3° wanneer de rechten van de Schatkist in gevaar zijn.
Het voorstel van vervangende aangifte bedoeld in het eerste lid herneemt het hoogste verschuldigde bedrag aan belasting opgenomen in de in paragraaf 1, eerste lid, 2°, bedoelde aangiften met betrekking tot de twaalf maanden voorafgaand aan het aangiftetijdvak van de niet binnen de vereiste termijn ingediende aangifte.
Bij gebrek aan een eerder ingediende aangifte in de loop van een aangiftetijdvak dat maximaal twaalf maanden aan het aangiftetijdvak van de niet-ingediende aangifte voorafgaat, of wanneer het in het tweede lid bedoelde bedrag lager is dan 2.100 euro, legt het in het eerste lid bedoelde voorstel van vervangende aangifte het verschuldigde bedrag aan belasting vast op 2.100 euro.
Het in het eerste lid bedoelde voorstel van vervangende aangifte wordt aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief, en heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst. Het bevat de volgende vermeldingen:
1° de vermelding "voorstel van vervangende aangifte";
2° het aangiftetijdvak waarvoor de belastingplichtige geen aangifte heeft ingediend;
3° het verschuldigde bedrag aan belasting die, al naargelang het geval, overeenstemt met:
a) het hoogste verschuldigde bedrag aan belasting opgenomen in de in het tweede lid bedoelde aangiften, wanneer dat bedrag hoger is of gelijk aan 2.100 euro;
b) 2.100 euro, bij gebrek aan in het tweede lid bedoelde aangiften of wanneer het hoogste verschuldigde bedrag aan belasting opgenomen in de in het tweede lid bedoelde aangiften lager is dan 2.100 euro;
4° de wettelijke grondslag waarop de administratie zich steunt om het bedrag van de verschuldigde belasting vast te stellen.
De in het eerste lid bedoelde belastingplichtige kan de in paragraaf 1, eerste lid, 2°, bedoelde niet ingediende aangifte indienen binnen een termijn van een maand vanaf de datum van uitwerking van de in het eerste lid bedoelde kennisgeving van het voorstel van vervangende aangifte om het voorstel van vervangende aangifte te betwisten. De indiening van die aangifte maakt een einde aan de procedure van voorstel van vervangende aangifte.
Wanneer de in het eerste lid bedoelde belastingplichtige de in het vijfde lid bedoelde aangifte niet heeft ingediend binnen de erin vermelde termijn, wordt de vervangende aangifte definitief en worden die aangifte en het verschuldigde bedrag aan belasting zoals vastgesteld in het in het eerste lid bedoelde voorstel van vervangende aangifte, aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief die de in het vierde lid bedoelde vermeldingen omvat. Die kennisgeving heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst.
De belastingplichtige kan bezwaar indienen tegen de in het zesde lid bedoelde definitieve vervangende aangifte op het elektronische adres, binnen de termijn en volgens de modaliteiten, zoals bepaald door de Koning.
De kennisgeving van de definitieve vervangende aangifte doet geen afbreuk aan het recht van de administratie belast met de belasting over de toegevoegde waarde om de correcte toepassing na te gaan van de verschuldigde belasting ten aanzien van het aangiftetijdvak dat betrekking heeft op de vervangende aangifte en om desgevallend het bedrag ervan te corrigeren.
De in het eerste lid bedoelde belastingplichtige, voldoet zonder uitstel het in het zesde lid bedoelde verschuldigde bedrag aan belasting alsook de overeenkomstig artikel 91, § 1, eerste lid, 1° verschuldigde nalatigheidsinteresten.
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-35038b3a021f7d4a09a86547 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c)

```text
4.1 Een industriegebouw dat opgedeeld is in verschillende delen met het oog op verschillende industriële activiteiten, is zo ontworpen en uitgevoerd dat de verschillende delen afzonderlijke compartimenten vormen.
Deze delen mogen samen een compartiment vormen, op voorwaarde dat :
- de gezamenlijke oppervlakte van het compartiment kleiner is dan of gelijk aan 2 000 m2;
- en de wanden tussen de verschillende delen doorlopen tot het dak en een brandweerstand EI 60 hebben.
4.2 Als de compartimentering tussen voormelde delen van het industriegebouw over verschillende bouwlagen loopt, maken de verticale compartimentwanden deel uit van hetzelfde verticale vlak.
5 ACTIEVE BRANDBEVEILIGING
5.1 Algemeenheden
Het ontwerp, de uitvoering, het gebruik en het nazicht van de actieve brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
5.2 Branddetectie, waarschuwing, melding
Industriegebouwen zijn uitgerust met een passende automatische branddetectie-installatie van het type [5 totale]5 bewaking. Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders.
5.2.1 Uitvoering van de branddetectie-installatie
De automatische [6 branddetectie-installatie]6 is ontworpen en uitgevoerd volgens de regels van goed vakmanschap. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
De [6 branddetectie-installatie]6 geeft automatisch een aanduiding van de brandmelding en de plaats ervan.
Deze installatie wordt bij de indienststelling en om de drie jaar gecontroleerd. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [6 erkenningsprocedure]6 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.3 Rook- en warmteafvoerinstallatie
Om de ontwikkeling en de verspreiding van brand en rook in het getroffen compartiment te beperken, is het industriegebouw uitgerust met een rook- en warmteafvoerinstallatie (RWA-installatie).
Dit voorschrift geldt niet voor :
1. een industriegebouw of compartiment dat in klasse A is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 10 000 m2;
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
2. een industriegebouw of compartiment dat in klasse B is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 500 m2;
3. compartimenten voorzien van een [7 automatische watermist-, schuim- of gasblusinstallatie]7 of een ESFR-sprinklerinstallatie.
5.3.1 Uitvoering van de RWA-installatie
De RWA-installatie voldoet aan de voorwaarden vastgelegd in de norm NBN S 21-208-1, behoudens punten 18 en 19 van deze norm.
Voor compartimenten waarvan de [8 totale]8 vloeroppervlakte kleiner is dan of gelijk is aan 2 000 m2 wordt evenwel de [8 geometrische]8 oppervlakte van de RWA-verluchters en de luchttoevoer berekend à rato van ten minste [8 3 %]8 van de [8 totale vloeroppervlakte]8, dit op voorwaarde dat de hoogte van de gestapelde goederen en de hoogte van de bovenkant van de luchttoevoeropeningen maximaal 70 % van de hoogte tot de RWA-verluchters bedragen.
5.3.2 Bediening van de RWA-installatie
De RWA-installatie wordt bediend door de automatische branddetectie-installatie, met uitzondering van die gevallen waarin het compartiment uitgerust is met een automatische blusinstallatie van het type sprinkler of ruimtebeveiliging. Ze moet eveneens handmatig kunnen worden bediend.
Indien een compartiment uitgerust is met een sprinklerinstallatie, wordt de RWA-installatie, in afwijking van NBN S 21-208-1, automatisch bediend door de alarmklep van de sprinklerinstallatie.
5.4 Automatische blusinstallatie
Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden.
1° De automatische blusinstallatie voldoet aan de regels van goed vakmanschap.
2° De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.5 Doormelding van de brand
Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide.
Bij de aankomst op de interventieplaats moet de brandweer in contact kunnen treden met een verantwoordelijke van het industriegebouw.
5.6 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties van het gebouw gebeuren vanuit een centrale controle- en bedieningspost. De wanden die dit lokaal scheiden van de rest van het gebouw hebben minstens EI 60.
De ligging van het lokaal wordt bepaald in overleg met de territoriaal bevoegde brandweer, zodat de maximale loopafstand van buiten tot het lokaal 15 m bedraagt. Het lokaal is van buiten toegankelijk ofwel rechtstreeks ofwel via een gang met wanden die minstens EI 60 hebben en deuren die minstens EI1 30 hebben.
Het lokaal is uitgerust met veiligheidsverlichting.
6. AFSTAND TUSSEN GEBOUWEN
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-acb932ad25165e09fe3d178f (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c)

```text
Tabel 2 - toelaatbare oppervlakte in m2 voor industriegebouwen met slechts één bouwlaag of voor de compartimenten daarvan.
De in tabel 2 met een asterisk aangeduide oppervlakten, mogen met 60 % vermeerderd worden als de compartimenten beschikken over een verbeterde bereikbaarheid overeenkomstig de bepalingen van punt 8.1.2.
3.4 Compartimentwand
3.4.1 De compartimentwanden, zowel horizontale als verticale, hebben een brandweerstand die ten minste gelijk is aan de brandweerstand vermeld in tabel 3 :
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 3 - Minimale brandweerstand van de compartimentwanden
Bij de bepaling van de brandweerstand van de compartimentwanden wordt rekening gehouden met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op de wand. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen en de wand ten gevolge van de blootstelling aan de brand.
3.4.2 De openingen in de compartimentwanden die noodzakelijk zijn voor de doorgang van gebruikers en voertuigen zijn afgesloten met zelfsluitende of bij brand zelfsluitende deuren met een brandweerstand EI1 60.
Doorvoeringen doorheen wanden van leidingen voor fluïda of voor elektriciteit en de uitzetvoegen mogen de vereiste weerstand tegen brand van de bouwelementen niet nadelig beïnvloeden.
3.4.3 De aansluiting van de compartimentwand met het dak of gevel is zo ontworpen en uitgevoerd dat in geval van brand het risico van verspreiding van brand en rook naar het aanpalend compartiment beperkt wordt.
Voor het dak kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 1 m boven het dakoppervlak uitsteken;
- ofwel de compartimentwand aansluiten met het dak dat [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 4 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van het dak, met uitzondering van de dakafdichting, is opgebouwd uit materialen [4 A1 en/of A2-s1, d0]4.
Voor de gevel kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 0.5 m uit het gevelvlak steken;
- ofwel de compartimentwand aansluiten met de gevel die [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 2 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van de gevel is opgebouwd uit [4 A1 en/of A2-s1, d0]4 materialen.
De plaats van de compartimentwanden wordt op de gevels aangeduid.
3.5 Stabiliteit bij brand van buiten- en compartimentswanden
De buiten- en compartimentswanden zijn zo ontworpen en uitgevoerd dat in geval van brand het risico dat de wanden van het geteisterde compartiment naar buiten toe bezwijken beperkt is.
4. INDUSTRIEGEBOUW MET VERSCHILLENDE DELEN
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-c31e1b75796fc2a909e390ed (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/2.[1 � 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anci�nniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anci�nniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anci�nniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen.]4]2
Vanaf vijf jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci�nniteit.
Vanaf twintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anci�nniteit.
Vanaf eenentwintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met ��n week per begonnen jaar anci�nniteit.
[3 � 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci�nniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
� 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anci�nniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anci�nniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anci�nniteit tellen;
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comit� of paritair subcomit�.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### notice-periods-act-2026-06-03 p-b57cc5ba3d42dee95cfef2d1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2026060304
Naar boven
Naar boven
```

### notice-periods-act-2026-06-03 p-5924b8ff13a9595089b4c1ac (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2026201577
3 JUNI 2026. - Wet tot wijziging van artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de opzeggingstermijnen betreft wanneer de werknemer niet meer dan zes maanden anciënniteit telt
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 15 juni 2026
Nummer: 2026201577
bladzijde: 31986
Dossiernummer: 2026-06-03/04
Inwerkingtreding : 1 augustus 2026
Deze tekst wijzigt de volgende tekst:
1978070303
```

### notice-periods-act-2026-06-03 p-a1c66ca599918dddd4a37320 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### notice-periods-act-2026-06-03 p-8f6ddfbd2569525680e0a833 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In artikel 37/2, § 3, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt het derde lid vervangen als volgt:
"De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.".
HOOFDSTUK 3. - Overgangsbepaling
```

### notice-periods-act-2026-06-03 p-d3c8f9a36e52ed883cc9a477 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anciënniteit telt, zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet.
HOOFDSTUK 4. - Inwerkingtreding
```

### notice-periods-act-2026-06-03 p-6ed6a3e11f7bc9913bb85ce6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### notice-periods-act-2026-06-03 p-5e2f9c5b1f177cf11446d2bf (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 56 1346/ (2025/2026): 001: Wetsontwerp. 002: Verslag van de eerste lezing. 003: Artikelen aangenomen in eerste lezing. 004: Verslag van de tweede lezing. 005: Tekst aangenomen in tweede lezing. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 21 mei 2026.
```

### notice-periods-act-2026-06-03 p-ecd43189223350b647dbfd44 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de opzeggingstermijnen
```

### notice-periods-act-2026-06-03 p-230115811614637416317aae (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### notice-periods-act-2026-06-03 p-1da7cae447e3176d6d4514e5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. Artikel 37/2, § 2, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:
" § 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.".
```

### unified-status-act-2013-12-26 p-cee909f21de8182fbac08cee (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 37/1 ingevoegd, luidende :
"Art. 37/1. De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.".
```

### unified-status-act-2013-12-26 p-127dbfd51e6ad65aef7922ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. In dezelfde wet wordt een artikel 37/2 ingevoegd, luidende :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
§ 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op :
- één week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
```

### unified-status-act-2013-12-26 p-143605cc87fbda2795384171 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
De opzeggingstermijn wordt vastgelegd op :
- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;
- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.".
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### economic-growth-social-cohesion-act-2018-03-26 p-05a8188a9f5958e25e091162 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Competitiviteit en Werk
Afdeling 1. - Wijziging opzeggingstermijnen
```

### economic-growth-social-cohesion-act-2018-03-26 p-32fa47e567caad6a41a17bc4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-6bee939b0777ada28605c66b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden.
```

### economic-growth-social-cohesion-act-2018-03-26 p-8a3a8d9bc83da0e0a96e7d51 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad.
Afdeling 2. - Opheffing van de bestaande sectorale verboden op de inzet van uitzendkrachten
```

### economic-growth-social-cohesion-act-2018-03-26 p-eb95eb4300233878edb21057 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. Artikel 23 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers wordt vervangen als volgt :
"Art. 23. Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.".
Afdeling 3. - Wijziging referteperiode waarborg Sluitingsfonds
```

### economic-growth-social-cohesion-act-2018-03-26 p-9c1dd34612dd5edbcf79a246 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2018032601
Naar boven
Naar boven
```

### economic-growth-social-cohesion-act-2018-03-26 p-6b5533515547a569f75a1064 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2018011490
26 MAART 2018. - Wet betreffende de versterking van de economische groei en de sociale cohesie(NOTA : Raadpleging van vroegere versies vanaf 30-03-2018 en tekstbijwerking tot 10-11-2022)
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 maart 2018
Nummer: 2018011490
bladzijde: 31620
Dossiernummer: 2018-03-26/01
Inwerkingtreding : 9 april 2018
Deze tekst heeft de volgende teksten gewijzigd:
1999012230 2012003119 1938092952 2017011012 2008003450 2003003146 2002012847 1965112350 2000012029 1936033102 1939113002 2005011238 1987022077 1987012597 1978070303 2006021363 1927030350 1969070305 2014003229
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### economic-growth-social-cohesion-act-2018-03-26 p-9e0a478e383b35ce0a15cdba (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (cited by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (cited by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerciële- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1° volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2° datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (context by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4)

```text
3° de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4° de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5° de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in België wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in België, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vóór 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-93c9305fa485157711dcf44f (context by lk-1bd5a3d8-2465-4473-808c-daf7e71adea4)

```text
Art. 33.De Minister van Binnenlandse Zaken, de Minister van Financiën en de Minister bevoegd voor het Vervoer te Land, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Art. 33_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
BIJLAGE.
Art. N. Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in België afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initiële controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initiële controle, vóór de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering geïnspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-act-1960 p-975d7e2cb4a7c33ccbc7c28b (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 7.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 15°, 004; Inwerkingtreding : 01-07-2011>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### e-invoicing-royal-decree-2025-07-08 p-3493bfdcd7320d734aac9e7c (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad)

```text
Artikel 3
```

### e-invoicing-royal-decree-2025-07-08 p-30c96474815fe956e63b1e7c (cited by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad)

```text
Artikel 3 voegt in hoofdstuk I van het koninklijk besluit nr. 1 een nieuwe afdeling 6 met betrekking tot gestructureerde elektronische facturen in, die twee onderscheiden artikelen omvat (de artikelen 13ter en 13quater).
Zoals aangegeven in de algemene toelichting van de wet van 6 februari 2024 is één van de belangrijkste struikelstenen voor de doorbraak van gestructureerde elektronische facturen het huidige gebrek aan semantische (inhoud van de factuur), syntactische (gebruikte formaat of taal) en technische (wijze van transmissie) interoperabiliteit, wat essentieel is om tussen bedrijfssystemen, ongeacht hun technologie, toepassing of platform, op consistente wijze informatie aan te bieden en te verwerken.
Semantische interoperabiliteit houdt in dat de elektronische factuur een bepaalde hoeveelheid vereiste informatie bevat, en dat de precieze betekenis van de uitgewisselde informatie behouden blijft en op ondubbelzinnige wijze wordt begrepen, onafhankelijk van de wijze waarop zij fysiek wordt weergegeven of doorgegeven. Syntactische interoperabiliteit houdt in dat de verschillende gegevensonderdelen van een elektronische factuur worden voorgesteld in een elektronisch formaat dat rechtstreekse uitwisseling tussen de zender en ontvanger en automatische verwerking ervan mogelijk maakt.
De wet van 6 februari 2024 neemt als uitgangspunt dat dit probleem moet worden opgelost door te kiezen voor gemeenschappelijke regels inzake semantiek, syntax en wijze van transmissie, die overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek in dit besluit meer in detail worden vastgelegd.
Er wordt in herinnering gebracht dat overeenkomstig artikel 53, § 3, tweede lid, van het Wetboek de leden van een btw-eenheid de facturen of bijzondere stukken voor hun handelingen ten aanzien van andere leden van die btw-eenheid overeenkomstig de in dit besluit opgenomen normen moeten uitreiken, als zij er overeenkomstig artikel 53, § 2bis, van het Wetboek gehouden waren geweest om voor die handeling een gestructureerde elektronische factuur uit te reiken wanneer de bestemmeling geen lid was geweest van dezelfde btw-eenheid.
```

### e-invoicing-royal-decree-2025-07-08 p-a9427ac4fee4c078a29760f0 (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 13ter, nieuw, van het koninklijk besluit nr. 1 legt de normen vast waaraan gestructureerde elektronische facturen moeten voldoen op het vlak van semantiek en syntax en op het vlak van transmissie.
Het eerste lid van dit artikel legt op dat belastingplichtigen die er overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek toe gehouden zijn een gestructureerde elektronische factuur uit te reiken, in principe gestructureerde elektronische facturen moeten uitreiken in overeenstemming met de Europese semantische en syntactische normen inzake elektronische facturering (zie hierna), zoals geconcretiseerd in het formaat Peppol BIS (Pan-european public procurement online - Business Interoperability Specification) in de UBL-versie en via het Peppol-transmissienetwerk. Peppol BIS omvat als formaat alle documenten in de aankoopketting, maar wordt hier uiteraard, overeenkomstig de wettelijke verplichting waarop het formaat betrekking heeft, uitsluitend als referentie gehanteerd voor facturen en documenten die aan die facturen wijzigingen aanbrengen, zoals in het bijzonder creditnota's.
Het tweede lid van dit artikel vult die basisregel aan met een voorwaardelijke en geleide flexibiliteit: mits akkoord tussen de betrokken partijen, mag een belastingplichtige een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en die desgevallend versturen op enigerlei andere digitale wijze dan over het Peppol-transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten (hierna: "Richtlijn 2014/55/EU"). Dit betreft concreet een dynamische verwijzing naar de Europese semantische en syntactische normen EN 16931 (meest recente versie momenteel EN 16931-1:2017+A1:2019/AC:2020).
Met betrekking tot punten 11 en 11.1. van het voormelde advies 77.769/3 van de Raad van State over de bekendmaking van deze normen, wordt verwezen naar het aan de Raad van State gegeven antwoord in het kader van dit advies.
In aanvulling op de basisregels inzake het formaat zoals opgenomen in artikel 13ter, nieuw, van het koninklijk besluit nr. 1 bepaalt artikel 13quater, nieuw, van het koninklijk besluit nr. 1 uitdrukkelijk dat een belastingplichtige die overeenkomstig artikel 53, § 2bis, van het Wetboek en artikel 13ter, tweede lid, van het koninklijk besluit nr. 1 gestructureerde elektronische facturen uitreikt in een ander formaat dan Peppol BIS dat weliswaar voldoet aan de voormelde Europese norm, moet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen in het formaat Peppol BIS.
Inzake semantiek en syntax van gestructureerde elektronische facturen zijn globaal genomen de Europese semantische en syntactische normen maatgevend en moeten die altijd worden gerespecteerd, waarbij er binnen de formaten die daaraan voldoen principieel de voorkeur moet uitgaan naar Peppol BIS in de UBL-versie (basisnorm), tenzij de betrokken partijen in onderlinge overeenstemming voor een alternatief formaat opteren dat ook voldoet aan de Europese norm (subsidiaire norm). Dit impliceert dat een belastingplichtige andere formaten kan hanteren dan degene die voldoen aan de Europese norm, maar enkel voor zover die worden omgezet in één van de formaten die voldoen aan de Europese norm vooraleer hij tot uitreiking overgaat in uitvoering van zijn wettelijke verplichting om een gestructureerde elektronische factuur uit te reiken, aangezien de bestemmeling altijd het recht heeft om een gestructureerde elektronische factuur te ontvangen in een formaat dat voldoet aan de Europese norm (dat vormt trouwens ook onderdeel van de basisfilosofie die zal gelden vanaf 1 juli 2030 krachtens de wijzigingen die worden aangebracht in Richtlijn 2006/12/EG door de ViDA-richtlijn met ingang van die datum).
Het is belastingplichtigen derhalve niet toegelaten zich volledig af te sluiten van de basisnorm inzake semantiek en syntax wat gestructureerde elektronische facturen betreft om zich exclusief te richten op de subsidiaire norm: belastingplichtigen mogen facturen uitreiken in een ander formaat (als dat voldoet aan de voormelde Europese norm en mits akkoord tussen de betrokken partijen), maar ze moeten wel technisch in staat zijn om gestructureerde elektronische facturen in het formaat Peppol BIS uit te reiken en te ontvangen.
Die benadering is een logisch gevolg van het feit dat een belastingplichtige, noch als uitreiker van een factuur, noch als ontvanger van een factuur, in principe nooit eenzijdig zal kunnen beslissen om de basisregel opzij te schuiven. A contrario moet hij dus in staat zijn om facturen overeenkomstig de basisregel uit te reiken of te ontvangen, met name telkens zijn medecontractant (al naar gelang het geval de bestemmeling van de factuur of de belastingplichtige die hem de factuur uitreikt) vasthoudt aan een gestructureerde elektronische factuur overeenkomstig de basisregel.
Wanneer belastingplichtigen op rechtmatige wijze, overeenkomstig het tweede spoor, onderling afspreken om tussen hen een van de basisregel afwijkend formaat te hanteren, wordt aldus gegarandeerd dat belastingplichtigen hun medecontractanten niet eenzijdig kunnen verplichten om dat afwijkende formaat over te nemen. Mocht dat laatste wel mogelijk zijn, zouden voor die laatsten immers bijkomende kosten ontstaan omdat tegelijkertijd facturen zouden moeten worden uitgereikt of ontvangen die aan uiteenlopende normen inzake semantiek en syntax voldoen. In dat verband is het immers aangewezen te vermijden dat bepaalde belastingplichtigen hun medecontracten zonder meer zouden kunnen dwingen om mee te stappen in het tweede spoor en zo het nuttige effect van de basisregel feitelijk uit te hollen.
Inzake transmissie moet in principe beroep
[... 4783 more characters]
```

### vat-code-art-53 p-c9b411e2e9d0e3a98e4a8e2c (cited by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-fr p-5be6f579d881e0acb628296a (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de
construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article
1er, sont fixées à 6 heures et à 19 heures.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### programme-act-2006-12-27 p-caf4d4a6eeb52bebc51dfd50 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 145.31. Een belastingvermindering wordt verleend voor de uitgaven die tijdens het belastbare tijdperk werkelijk zijn betaald voor de beveiliging van een woning tegen inbraak of brand waarvan de belastingplichtige eigenaar, bezitter, erfpachter, opstalhouder, vruchtgebruiker of huurder is.
De belastingvermindering is niet van toepassing op uitgaven die :
a) genomen zijn als werkelijke beroepskosten;
b) recht geven op de in artikel 69 bedoelde investeringsaftrek;
c) in aanmerking komen voor de toepassing van de artikelen 104, 8�, 145/24, 145/25 of 145/30.
De belastingvermindering is gelijk aan 50 pct. van de in het eerste lid bedoelde uitgaven.
Het totaal van de belastingvermindering mag per belastbaar tijdperk niet meer dan 130 EUR per woning bedragen.
Wanneer een gemeenschappelijke aanslag wordt gevestigd, wordt de belastingvermindering voor de uitgaven met betrekking tot de in het eerste lid bedoelde woning evenredig omgedeeld in functie van :
- het aandeel van elk der echtgenoten in het kadastraal inkomen van die woning, voor de echtgenoten die eigenaar, bezitter, erfpachter, opstalhouder of vruchtgebruiker zijn;
- het belastbaar inkomen van elk der echtgenoten ten opzichte van de som van de belastbare inkomsten van de beide echtgenoten, voor echtgenoten die huurder zijn.
De Koning bepaalt de voorwaarden waaraan de werken met betrekking tot de uitgaven bedoeld in het eerste lid moeten voldoen.
Hij zal bij de wetgevende kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De Koning bepaalt tevens de toepassingsmodaliteiten van de vermindering. "
```

### programme-act-2006-12-27 p-0df49b78a6cb1871f3009edd (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 16. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het tweede en derde lid, een nieuw lid ingevoegd, luidende :
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen. "
```

### programme-act-2006-12-27 p-2a38b990d780981e521ab4a1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 17. Artikel 494, � 6, van hetzelfde Wetboek, ingevoegd bij de wet van 8 april 2003, wordt vervangen als volgt :
" � 6. In afwijking van � 5 hebben, voor de toepassing van dit Wetboek, met uitzondering van de bepalingen van titel VI, hoofdstuk I, afdeling II, de uit een herschatting voortspruitende verhoging van de kadastrale inkomens slechts uitwerking :
- vanaf de eerste dag van het zesde jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen betreft die volledig zijn gelegen in een zone voor positief grootstedelijk beleid in de zin van artikel 145.25;
- vanaf de eerste dag van het negende jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen bedoeld in artikel 145.30.
Het eerste lid is slechts van toepassing op de herschattingen bedoeld in � 1, 2� en 3�.
Aan de periodes van 6 en 9 jaar komt een einde bij de eerstvolgende algemene perequatie. "
```

### programme-act-2006-12-27 p-58162a7a82afb4bd40b67b7e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 18. De artikelen 12 en 13 zijn van toepassing op de uitgaven gedaan vanaf 1 januari 2007 tot 31 december van het jaar voorafgaand aan het jaar in hetwelk de Europese Commissie de verplichting invoert dat alle voertuigen standaard moeten worden uitgerust met een roetfilter.
De artikelen 11, 14 en 15 zijn van toepassing vanaf aanslagjaar 2008.
```

### programme-act-2006-12-27 p-9912590ecdf3cdf7e7c6c9c8 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-4e84af92c8e933a18cd81fc3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 17 treedt in werking op 1 januari 2007.
Afdeling 2. - Vennootschapsbelasting.
```

### programme-act-2006-12-27 p-9d1620120a39b1354ce7c13f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 28. In artikel 67 van het Wetboek van de inkomstenbelastingen 1992, gewijzigd bij de wet van 27 oktober 1997 en bij de koninklijke besluiten van 20 juli 2000 en 13 juli 2001, worden de volgende wijzigingen aangebracht :
1� de � 1, 1�, en � 3 worden opgeheven;
2� � 5 wordt vervangen als volgt :
" � 5. De Koning regelt de wijze van uitvoering van dit artikel. ";
3� in � 6 worden de woorden " de in de �� 1 tot 3 vermelde bedragen " vervangen door de woorden " de in �� 1 en 2 vermelde bedragen ".
```

### programme-act-2006-12-27 p-52dce2271fd71f484fe6887e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 29. In artikel (275.1) van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd, luidende : <Erratum, zie B.St. 24-01-2007, p. 3067>
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen. "
```

### programme-act-2006-12-27 p-768a0016687e84f1f369a677 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 30. In artikel (275.3) van hetzelfde Wetboek, ingevoegd en gewijzigd bij de wet van 23 december 2005, worden de volgende wijzigingen aangebracht : <Erratum, zie B.St. 24-01-2007, p. 3067>
1� in de huidige tekst die � 1 wordt, wordt het derde lid, 3�, vervangen als volgt :
" 3� met dien verstande dat het percentage van 50 pct. wordt verminderd tot 25 pct., aan ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in � 2 bedoeld diploma hebben. ";
2� � 1 wordt aangevuld als volgt :
" Eenzelfde bezoldiging of eenzelfde deel ervan kan slechts in aanmerking komen voor ��n van de in deze paragraaf bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing. ";
3� het artikel wordt aangevuld met een � 2, luidende :
" � 2. De in � 1, derde lid, 3�, bedoelde diploma's zijn :
1� ofwel, een diploma van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde, in de diergeneeskunde of in de farmaceutische wetenschappen, of van burgerlijk ingenieur;
2� ofwel, een diploma van master of een gelijkwaardig diploma in de studiegebieden of combinaties van studiegebieden van :
a) voor de Vlaamse gemeenschap
- wetenschappen;
- toegepaste wetenschappen;
- toegepaste biologische wetenschappen;
- geneeskunde;
- diergeneeskunde;
- farmaceutische wetenschappen;
- biomedische wetenschappen;
- industri�le wetenschappen, technologie en nautische wetenschappen;
- biotechniek;
- architectuur;
```

### programme-act-2006-12-27 p-23ccee812a94e833752b33fc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 32. De artikelen 28 en 31 zijn van toepassing vanaf aanslagjaar 2008.
Elke wijziging die vanaf 17 oktober 2006 aan de afsluitingsdatum van de jaarrekening wordt aangebracht, is zonder uitwerking op de toepassing van de in het eerste lid vermelde bepalingen.
```

### programme-act-2006-12-27 p-cb58e1ec79060b9f94d07978 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 33. Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-d8d3c239079c87437b07109d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 34. Artikel 30 is van toepassing op de bezoldigingen die vanaf 1 januari 2007 worden betaald of toegekend.
Afdeling 4. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### crb-advice-2009-251-overtime p-ab668bfa5e54c8386748a9f4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
worpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 voor de toe-
passing van de structurele vermindering van de RSZ-werkgeversbijdragen;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking
stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten
worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij
overwerk presteren.
De niet te storten bedrijfsvoorheffing bedraagt een percentage van het bruto bedrag van de
bezoldigingen dat als berekeningsgrondslag heeft gediend voor de overwerktoeslag voor de
uren die als overuren gepresteerd werden (sociaal bruto). De berekeningsgrondslag voor de
overwerktoeslag omvat alle overuren, d.w.z. ook de uren die niet uitbetaald worden, maar wor-
den omgezet in inhaalrust.
Dat percentage bedraagt thans3 :
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van
toepassing is (bouwsector);
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 %.
van toepassing is.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 65 uren die hij als over-
werk presteert.
3 Oorspronkelijk bedroeg het percentage 24,75 %. De programmawet van 27 december 2007 liet de Koning toe om vanaf
1 april 2007 het voordeel te verhogen voor de werknemer tot maximaal 66,81 % en voor de werkgever tot maximaal
```

### crb-advice-2009-251-overtime p-84b6fe4fcaec6a6881cf7a8e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
32,19 %. Dit koninklijk besluit werd evenwel nooit genomen. De artikelen 25 en 26 van de wet van 17 mei 2007 hou-
dende de uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 past de artikelen 154bis, derde lid
en 275/1 van de WIB 1992 zoals gewijzigd door de programmawet aan en machtigt de Koning om vanaf 1 april 2007
het percentage voor de vrijstelling van de doorstortingsverplichting in hoofde van de werkgever te verhogen tot 32,19
% voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is en 41,25 % voor een
gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is en het percentage van de
belastingvermindering in hoofde van de werknemer te verhogen tot 66,81 % voor een gepresteerd uur waarop een
wettelijke overwerktoeslag van 20 % van toepassing is en 57,75 % voor een gepresteerd uur waarop een wettelijke
overwerktoeslag van 50 of 100 % van toepassing is. De Koning heeft van deze mogelijkheid effectief gebruik gemaakt
bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij
voormelde percentages werden ingeschreven in de artikelen 63/19 en 95/1 van het koninklijk besluit ter uitvoering van
de WIB 1992.
Advies nr. 1.671
- 12 - CRB 2009-251 DEF
CCR 10
Om de bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werk-
gever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de
werknemers voor wie de vrijstelling wordt gevraagd, overwerk hebben gepresteerd tijdens de
periode waarop die aangifte betrekking heeft.
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de
```

### crb-advice-2009-251-overtime p-a590e1cac968a37981deba01 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren
overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedu-
rende dewelke die werknemer overwerk heeft gepresteerd.
De werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op de door de
werknemer gepresteerd overwerk moeten twee aangiften in de bedrijfsvoorheffing indienen:
Een eerste aangifte die betrekking heeft op de aan al de werknemers betaalde of toegekende
bezoldigingen. Deze aangifte moet volgende vermeldingen bevatten:
- in het vak “belastbare inkomsten”: het bruto belastbaar inkomen;
- in het vak “verschuldigde bedrijfsvoorheffing”: de uiteindelijk verschuldigde bedrijfsvoorhef-
fing.
Een tweede aangifte heeft uitsluitend betrekking op bezoldigingen van werknemers waarvoor
vrijstelling van storting van de bedrijfsvoorheffing gevraagd wordt. Deze aangifte moet volgen-
de specifieke vermeldingen bevatten:
- in het vak “aard van de inkomsten”: een code 08 voor overuren van toepassing tot en met 31
maart 2007 en voor overuren van toepassing vanaf 1 april 2007 een code 44 als de vermin-
dering 41,25% bedraagt en een code 45 als de vermindering 32,19 % bedraagt;
- in het vak “belastbare inkomsten”: de berekeningsgrondslag die heeft gediend voor de bere-
kening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode. Hier
mogen enkel de eerste 65 uren overwerk van iedere werknemer worden vermeld;
- in het vak “verschuldigde bedrijfsvoorheffing”: een negatief bedrag gelijk aan 24,75 %, 32,19
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### overtime-relief-royal-decree-2007-06-03 p-ae054213380b9ec6e21b711c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### overtime-relief-royal-decree-2007-06-03 p-0c1bac979f2179df77bb909f (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd die luidt als volgt :
" Afdeling XXVduodecies - Vermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag (Wetboek van de inkomstenbelastingen 1992, artikel 154bis )
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-86031c5a47cc1d060c36754c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op de artikelen :
- 154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
- 275.1, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006 en 12 maart 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 17 april 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 20 april 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de wet van 17 mei 2007 houdende uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 bepaalt dat in het kader van de fiscale voordelen die worden verleend voor de uren die als overwerk worden gepresteerd, de Koning bij in Ministerraad overlegd besluit het percentage van de belastingvermindering voor de bezoldigingen van werknemers en het percentage van de vrijstelling inzake doorstorting van bedrijfsvoorheffing voor bepaalde werkgevers kan verhogen, rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag;
- dat in het interprofessioneel akkoord werd overeengekomen om deze percentages vast te stellen op de in de voormelde wet bepaalde maxima voor de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd;
- dat dit besluit louter het sluitstuk vormt op reglementair vlak van de omzetting in wettelijke bepalingen, zoals gewild door de wetgever, van wat werd overeengekomen in het interprofessioneel akkoord 2007-2008;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### overtime-relief-royal-decree-2007-06-03 p-8b29dc49d17896e2b6988025 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 24-07-2008 gepubliceerd op 07-08-2008
GEWIJZ. ART: BEKRACHTIGD
```

### overtime-relief-royal-decree-2007-06-03 p-982e29d9f8252501730e834b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/06/03/2007003204/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-ae536d830197768ff8f54646 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2017052210
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-242ce678ca2c1965df7c018d (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2017030371
22 MEI 2017. - Koninklijk besluit houdende diverse bepalingen tot wijziging van het KB/WIB 92
Bron: Financiën
Publicatie: 6 juni 2017
Nummer: 2017030371
bladzijde: 62026
Dossiernummer: 2017-05-22/10
Inwerkingtreding : 16 juni 2017
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-55c2505d86bcd254aec52d48 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-aba1c70fe273a338891fde44 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gelet op de akkoordbevinding van de Minister voor Begroting, gegeven op 23 januari 2017;
Gelet op het advies nr. 61.165/3 van de Raad van State, gegeven op 18 april 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-9504e9a4b9f985a06ec1827c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit dat ter ondertekening aan Uwe Majesteit wordt voorgelegd, strekt ertoe :
- verwijzingen naar artikelen van het Wetboek van de Inkomstenbelastingen 1992 (WIB 92) aan te passen ingevolge recente wijzigingen;
- verwijzingen naar bepaalde recent gewijzigde financiële wetgeving aan te passen;
- een technische wijziging aan te brengen die noodzakelijk is ingevolge de aanpassing van de terminologie in het WIB 92 en in het KB/WIB 92, en die sindsdien niet is gedaan.
In die zin voegen de artikelen 3, 11 tot 14, 15 tot 17, 19 tot 22 en 25 tot 26 in het KB/WIB 92 nieuwe verwijzingen naar artikel 90 van het WIB 92 in. Sinds de wet van 26 december 2015 houdende maatregelen inzake versterking van jobcreatie en koopkracht (wet op "Tax Shift") in artikel 90 van het WIB 92 immers onderverdeeld in leden. Het paste dus om de verwijzingen naar dit bestaand artikel in het KB/WIB 92 te herzien.
Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan.
De artikelen 5, 6, 18, 23 en 24 vervangen de verwijzingen naar de wet van 4 december 1990 op de financiële transacties en de financiële markten en de verwijzingen naar het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging door verwijzingen naar de nieuwe wetten van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders en van 3 augustus 2012 betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen.
Ingevolge de recente staatshervormingen heft artikel 1 de verwijzing naar het Instituut tot aanmoediging van het wetenschappelijk onderzoek in nijverheid en landbouw op en vervangt het door verwijzingen naar het Agentschap Innoveren en Ondernemen voor het Vlaamse Gewest en naar de Direction générale opérationnelle de l'Economie, de l'Emploi et de la Recherche (DGO6) voor het Waalse Gewest.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-80303f4e118cef660fda1e06 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 8 bevat enkel aanpassing van de terminologie ingevolge gelijkaardige aanpassingen in het WIB 92 en in het KB/WIB 92.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-0c4d5b2afda4dcdb2e719987 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2
5. Het in artikel 2 van het ontwerp vermelde te vervangen zinsdeel in artikel 49bis van het KB/WIB 92 ("in artikel 69, § 2") komt niet voor in de eerste paragraaf van dat artikel (daarin komt het zinsdeel "van artikel 69, § 2" voor). Doch ook in die paragraaf zou de verwijzing naar artikel 69, § 2, dat is opgeheven, vervangen moeten worden door een verwijzing naar artikel 201, § 2.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-3d62ced32e91da3e51776444 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 7
6. Artikel 7 van het ontwerp strekt ertoe om in artikel 6319 van het KB/WIB 92 het zinsdeel "artikel 154bis, derde lid" te vervangen door het zinsdeel "artikel 154bis, vierde lid". In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden.
De griffier,
A. Goossens
De voorzitter,
J. Baert
----------
(1) Wet van 3 augustus 2012 "betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen".
(2) Wet van 19 april 2014 "betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-92fc22681b94d62dee593507 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2017/05/22/2017030371/justel Link kopiëren
Beeld van de officiële publicatie
```

### programme-act-2021-12-27 p-637c682ae033f739bd1e6fb7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de wet van 11 februari 2019, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "70 pct." vervangen door de woorden "75 pct.";
b) het eerste lid wordt aangevuld met de woorden ", op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.";
c) in het tweede lid worden de woorden "de helft van deze vrijstelling" vervangen door de woorden "55 pct. van deze vrijstelling";
d) tussen het derde en het vierde lid wordt een lid ingevoegd, luidende:
"De in het eerste en tweede lid bedoelde bezoldigingen komen enkel in aanmerking in de mate dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie deze bezoldigingen werden betaald of toegekend sportprestaties hebben geleverd voor de in het eerste lid bedoelde schuldenaar.";
e) het zesde lid wordt opgeheven.
```

### programme-act-2021-12-27 p-a0af64248d64cfa3dad0af99 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Artikel 951, tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven.
Onderafdeling 2. - Harmonisatie van het begrip "jonge sportbeoefenaar"
```

### programme-act-2021-12-27 p-175f4dd429b22af85842fd88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. In artikel 171 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 24 december 2020, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 1°, i), eerste streepje, worden de woorden "26 jaar" vervangen door de woorden "23 jaar";
2° in de bepaling onder 4°, j), worden de woorden "26 jaar" vervangen door de woorden "23 jaar".
Onderafdeling 3. - Beperking van de sportmakelaarsvergoedingen
```

### programme-act-2021-12-27 p-610517e4eca67fc1add67d90 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In artikel 171, 3° bis, b), tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 24 december 2020, worden de woorden "zoals en voor zover het krachtens artikel 94, tweede en derde lid, van de programmawet van 27 december 2021 van kracht blijft," ingevoegd tussen de woorden "in artikel 27, § 3, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake Sociale Zekerheid," en de woorden "vóór het bereiken van de leeftijd van 61 jaar".
Onderafdeling 5. - Inwerkingtreding
```

### programme-act-2021-12-27 p-8be443140378026aa6df444b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12.Deze afdeling is van toepassing vanaf 1 januari 2022.
De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend.
In afwijking van het eerste lid blijft voor de sportbeoefenaars die op [1 1 januari 2023]1 de leeftijd van 23 jaar hebben bereikt doch jonger zijn dan 26 jaar en die bezoldigingen ontvangen als bedoeld in artikel 30, 1°, WIB 92, artikel 171, 4°, j), WIB 92 van toepassing zoals het bestond vooraleer het door artikel 4 werd gewijzigd.
----------
(1)<W 2022-07-05/03, art. 52, 003; Inwerkingtreding : 01-01-2022>
Afdeling 2. - Regeling houdende invoering van een bijzonder belastingstelsel voor ingekomen belastingplichtigen en ingekomen onderzoekers
```

### programme-act-2021-12-27 p-3d7b85927e176037f2c721c8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee; excerpt; retrieve the complete passage with source.passages)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling I, onderdeel F, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 32/1 ingevoegd, luidende:
"Art. 32/1. § 1. In hoofde van ingekomen belastingplichtigen die in artikel 30, 1° of 2°, bedoelde bezoldigingen verkrijgen, wordt het ten laste nemen van bepaalde kosten door de werkgever of de vennootschap beschouwd als een terugbetaling van eigen kosten van de werkgever binnen de voorwaarden en binnen de grenzen voorzien in dit artikel.
Voor de toepassing van dit artikel wordt onder "eigen kosten van de werkgever" verstaan, in het geval van een werknemer, de eigen kosten van de werkgever en, in het geval van een bedrijfsleider, de eigen kosten van de vennootschap waarbinnen een mandaat of soortgelijke functies worden uitgeoefend.
Voor de toepassing van dit artikel wordt onder "bedrijfsleider" een natuurlijke persoon verstaan, die een mandaat of soortgelijke functies zoals bedoeld in artikel 32, eerste lid, 1°, uitoefent en belast is met het dagelijks bestuur van de onderneming of in de onderneming een functie of werkzaamheid als bedoeld in artikel 32, eerste lid, 2° uitoefent, uitgezonderd een natuurlijke persoon die een dergelijk mandaat, functie of werkzaamheid uitoefent in de eigen onderneming waarvan hij oprichter of medeoprichter is of waarin hij aandelen bezit die 30 pct. of meer van het kapitaal van die vennootschap vertegenwoordigen.
§ 2. Voor de toepassing van dit artikel wordt onder "ingekomen belastingplichtige", verstaan:
1° de werknemer of bedrijfsleider die rechtstreeks wordt aangeworven in het buitenland door een binnenlandse vennootschap, door een Belgische inrichting van een buitenlandse vennootschap of door een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, met het doel er een in België belastbare bezoldigde activiteit uit te oefenen;
2° de werknemer of bedrijfsleider die door een buitenlandse onderneming die deel uitmaakt van een multinationale groep ter beschikking wordt gesteld van één of meer binnenlandse vennootschappen, van één of meer Belgische inrichtingen van een buitenlandse vennootschap die tot dezelfde multinationale groep behoren, of van een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, teneinde een bezoldigde activiteit in België uit te oefenen.
Voor de toepassing van dit artikel wordt onder "multinationale groep", elke groep verstaan die twee of meer ondernemingen omvat die inwoner zijn van verschillende rechtsgebieden, of die een onderneming omvat die inwoner is van het ene rechtsgebied en in een ander rechtsgebied aan belasting onderworpen is ter zake van de werkzaamheden die met behulp van een Belgische of buitenlandse inrichting worden uitgeoefend.
§ 3. De volgende voorwaarden moeten bovendien cumulatief worden vervuld in hoofde van de in paragraaf 2 bedoelde belastingplichtige:
1° in de loop van de 60 maanden voorafgaand aan de indiensttreding in België, geen rijksinwoner zijn geweest, noch gewoond hebben binnen een afstand van 150 kilometer van de grens, noch onderworpen zijn geweest aan de belasting van niet-inwoners voor beroepsinkomsten in België;
2° van de in paragraaf 2, eerste lid, 1° of 2°, bedoelde werkgever of vennootschap, een bezoldiging ontvangen voor de in België geleverde prestaties die meer bedraagt dan 75 000 euro per kalenderjaar;
3° het akkoord verkrijgen van de administratie in het kader van de bij paragraaf 8 bepaalde procedure.
De in het eerste lid, 2°, bedoelde bezoldiging omvat de brutobezoldiging, vóór aftrek van sociale zekerheidsbijdragen, met uitsluiting van de opzeggingsvergoedingen, de vergoedingen tot herstel van een tijdelijke derving van bezoldigingen en de bij toepassing van artikel 38 vrijgestelde bezoldigingen en met uitsluiting van de terugbetalingen van de in paragraaf 5 bedoelde terugkerende uitgaven.
Voor het jaar van aankomst in België, alsook voor het jaar van vertrek uit België of het jaar waarin dit stelsel overeenkomstig paragraaf 7 een einde neemt, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen dat de arbeidsverhouding in België dat jaar heeft bestaan en aan de voorwaarden van dit artikel is voldaan.
In het geval dat de ingekomen belastingplichtige zijn werkzaamheid moet onderbreken en zijn bezoldiging niet wordt doorbetaald, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen waarop de ingekomen belastingplichtige zijn beroepswerkzaamheid wel kon uitoefenen.
Onverminderd de toepassing van paragraaf 4, wordt het voldoen aan de in het eerste lid, 2°, bedoelde voorwaarde beoordeeld op het moment van de indiening van de in paragraaf 8 bedoelde aanvraag.
De Koning kan het in het eerste lid, 2°, vermelde bedrag om de drie jaar en voor het eerst voor het inkomstenjaar 2024 aanpassen aan de stijging van de afgevlakte gezondheidsindex bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen. Hiertoe wordt het in het eerste lid, 2°, vermelde bedrag vermenigvuldigd met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarvoor het nieuwe bedrag voor het eerst van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2020 (107,85). Het aldus bekomen bedrag wordt afgerond tot het hogere of lagere honderdtal naargelang het cijfer van de tientallen al dan niet 5 bereikt.
Ten laatste op 31 januari van elk kalenderjaar deelt de werkgever of de vennootschap een nominatieve lijst van de werknemers en bedrijfsleiders, die in de loop van het voorafgaande jaar dit stelsel genoten, mee aan de administratie die belast is met de ves
[... 765 more characters]
```

### programme-act-2021-12-27 p-29fcd3891b4383075a9c614c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
TITEL 1. - Algemene bepaling
```

### programme-act-2021-12-27 p-5f85f986d4076aaa19d064ab (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Financiën
HOOFDSTUK 1. - Inkomstenbelastingen
Afdeling 1. - Hervorming van fiscale voordelen voor sportbeoefenaars en sportclubs
Onderafdeling 1. - Hervorming van de bedrijfsvoorheffing
```

### programme-act-2021-12-27 p-f5980bc9c551900a32d95106 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2021122701
Naar boven
Naar boven
```

### programme-act-2021-12-27 p-9d03b8c85f28540622e675c7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2021043625
27 DECEMBER 2021. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 31-12-2021 en tekstbijwerking tot 26-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2021
Nummer: 2021043625
bladzijde: 126438
Dossiernummer: 2021-12-27/01
Inwerkingtreding :
1 oktober 2021 (Art.106) (Art.106-Art.108) (Art.109) (Art.111-Art.112) (Art.113) (Art.113-Art.115)
31 december 2021 (Art.151) (Art.151-Art.153) (Art.152) (Art.24) (Art.26-Art.28) (Art.32) (Art.37) (Art.56-Art.63) (Art.62)
1 januari 2022 (Art.118-Art.120) (Art.121) (Art.121-Art.123) (Art.122) (Art.124) (Art.124-Art.130) (Art.125) (Art.126) (Art.127) (Art.128) (Art.129) (Art.13-Art.16) (Art.131) (Art.131-Art.138) (Art.132) (Art.134) (Art.135) (Art.136) (Art.139-Art.148) (Art.149) (Art.154) (Art.154-Art.155) (Art.2-Art.12) (Art.20-Art.22) (Art.34-Art.35) (Art.36) (Art.38) (Art.38-Art.43) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.45-Art.47) (Art.48-Art.51) (Art.52-Art.55) (Art.64) (Art.64-Art.66) (Art.65) (Art.72) (Art.72-Art.73) (Art.74-Art.79) (Art.75) (Art.80) (Art.80-Art.94) (Art.81) (Art.82) (Art.83) (Art.84) (Art.85) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.95) (Art.95-Art.96) (Art.98-Art.102)
10 januari 2022 (Art.104) (Art.105) (Art.116) (Art.117) (Art.67) (Art.68) (Art.69) (Art.70) (Art.71) (Art.97)
1 juli 2022 (Art.110)
onbepaald (Art.29-Art.31)
Erratum :Publicatie van 24 januari 2022, nummer 2022200302, bladzijde 3008, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1969110710 1977030302 2020043771 2021040211 2020044510 2020020937 1967102410 1971041001 2003022481 2021033910 2006021362 2000022052 1969062710 1984022160 1997022010 1965041214 1967111030 1999011160 2002021488 1969070305 2004021170 1967072702
12 gearchiveerde versies
17 uitvoeringbesluiten
```

### programme-act-2021-12-27 p-79f7c1877baa52218983276c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-42dc782a01486f35056ebeee (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In artikel 90, § 1, KB/WIB 92, gewijzigd bij de koninklijke besluiten van 3 januari 1995, 10 januari 1997, 3 mei 1999, 5 december 2000, 3 april 2003, 28 september 2003, 16 juni 2004, 11 maart 2005, 4 augustus 2005 en 8 januari 2006 worden het vierde tot het achtste lid, opgeheven.
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-c670dd090bf980ef5c383224 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In hoofdstuk II, van hetzelfde besluit wordt een afdeling IIbis ingevoegd, die de artikelen 95.1 en 95.2 omvat, luidende :
"Afdeling IIbis
Vrijstelling van doorstorting van bedrijfsvoorheffing
(Wetboek van de inkomstenbelastingen 1992, artikelen 2751 tot 2755)
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-857c1b7e9234d5b6206593a1 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 95.1. In uitvoering van artikel 275.3, laatste lid, van het Wetboek van de inkomstenbelastingen 1992, wordt, voor de in het eerste lid van dat artikel bedoelde universiteiten, hogescholen, het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen, het percentage van 50 pct. verhoogd tot 65 pct.
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-b99e8f917fc38605f4d2fff3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 95.2. § 1. De in het tweede lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn :
1° de werkgevers beoogd in artikel 275.1 van het Wetboek van de inkomstenbelastingen 1992 die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die :
- ofwel onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- ofwel erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voor zover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voor zover zij overwerk presteren;
2° de werkgevers beoogd in artikel 275.2 van hetzelfde wetboek die behoren tot de koopvaardij, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 275.3, eerste lid, van hetzelfde wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Nationaal Fonds voor Wetenschappelijk Onderzoek alsmede het "Fonds voor Wetenschappelijk Onderzoek-Vlaanderen" die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 275.3, tweede lid, van hetzelfde wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 275.3, derde lid, 1°, van hetzelfde wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 275.3, derde lid, 2°, van hetzelfde wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 275.3, derde lid, 3°, van hetzelfde wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die een diploma hebben van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde of in de diergeneeskunde of van burgerlijk ingenieur en die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's;
4° de werkgevers beoogd in artikel 275.4 van hetzelfde wetboek, die behoren tot de sector van de zeevisserij;
5° de ondernemingen beoogd in artikel 275.5 van hetzelfde wetboek, waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen.
§ 2. De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen en moet de volgende specifieke vermeldingen bevatten :
a) in het vak "belastbare inkomsten" : de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
b) in het vak "verschuldigde bedrijfsvoorheffing" : de ingehouden bedrijfsvoorheffing.
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten :
a) in het vak "aard der inkomsten" : de code die is opgenomen in bijlage IIIbis ;
b) in het vak "belastbare inkomsten" :
1° voor de in § 1, tweede lid, 1° en 3° tot 5°, bedoelde schuldenaars : de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-1b6417bc15d4a5ae474b7b52 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006082234
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-173810881d834f68cfe38140 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006003400
22 AUGUSTUS 2006. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het stuk van de aangifte in de bedrijfsvoorheffing. (NOTA : raadpleging van vroegere versies vanaf 28-08-2006 en tekstbijwerking tot 18-12-2006)
Bron: Financiën
Publicatie: 28 augustus 2006
Nummer: 2006003400
bladzijde: 42566
Dossiernummer: 2006-08-22/34
Inwerkingtreding :
1 januari 2006 (ART. (7))
1 juli 2006 (ART. (7))
Deze tekst heeft de volgende teksten gewijzigd:
2003003224 2003003497 2004003259 2005003086 2005003625 2005003847 2004021065 2000003746
1 gearchiveerde versie
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-3a37e4cad5885b0e91d5c042 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-1611ba7051076f482b65eccf (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. Worden opgeheven :
- het koninklijk besluit van 5 december 2000;
- het koninklijk besluit van 3 april 2003;
- het koninklijk besluit van 28 september 2003;
- het koninklijk besluit van 4 mei 2004;
- het koninklijk besluit van 16 juni 2004;
- het koninklijk besluit van 4 juli 2004;
- het koninklijk besluit van 11 maart 2005;
- het koninklijk besluit van 4 augustus 2005;
- het koninklijk besluit van 24 augustus 2005;
- het koninklijk besluit van 8 december 2005;
- het koninklijk besluit van 8 januari 2006.
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-0ce0492b50e592325a275b21 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2006 behalve de bepalingen betreffende de in (artikel 275.3, derde lid, 2°), van het Wetboek van de inkomstenbelastingen 1992 bedoelde Young Innovative Companies die uitwerking hebben vanaf 1 juli 2006. <KB 2006-12-11/31, art. 25, 002; Inwerkingtreding : 01-01-2006 en 01-07-2006>
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-7cf1609f412a9397b96143a3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 22 augustus 2006.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-5073f3d39c8137716182c962 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007122034
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-faecca2eecdf8f0418df3bc2 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003618
20 DECEMBER 2007. - Koninklijk besluit tot wijziging van het KB/WIB 92 in uitvoering van artikel 275.6, laatste lid, van het Wetboek van de inkomstenbelastingen 1992.
Bron: Financiën
Publicatie: 31 december 2007
Nummer: 2007003618
bladzijde: 66271
Dossiernummer: 2007-12-20/34
Inwerkingtreding :
1 januari 2008 (ART. (2))
10 januari 2008
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-4f9d5854940a290722b73f65 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-bd2b8e477ee46cb1982ab8ba (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-e2990f408795af468e62be22 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluiten van 21 december 2006, 12 maart 2007 en 3 juni 2007, wordt aangevuld met het volgende lid :
" In uitvoering van artikel 275.6, laatste lid, van hetzelfde Wetboek, wordt het in het eerste lid van datzelfde artikel vermelde percentage van 70 pct. verhoogd tot 80 pct. "
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-1ac1c333fd725d8ede375b4b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2008 betaalde of toegekende inkomsten.
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-75a0b750a250cbb6e7bbdde8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-89ca3ce45c2150085a4c4caa (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op artikel 275.6, ingevoegd bij de wet van 4 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006, 12 maart 2007 en 3 juni 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 16 juli 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 3 augustus 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de verhoging van het percentage inzake vrijstelling van doorstorten van bedrijfsvoorheffing zoals voorzien in dit besluit van toepassing is op de vanaf 1 januari 2008 betaalde of toegekende bezoldigingen;
- dat de bezoldigingen die de sportclubs aan hun spelers uitbetalen in het seizoen 2007-2008 vanaf 1 januari 2008 dus reeds onder de nieuwe maatregel vallen;
- dat de sportclubs zich aan deze nieuwe maatregel moeten aanpassen en hun bestaande contracten erop moeten afstemmen of ermee moeten kunnen rekening houden bij het afsluiten van nieuwe contracten;
- dat de spelerscontracten voor het volgende seizoen zo snel mogelijk moeten kunnen worden afgesloten of aangepast;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-4ff04951998b26b9ac6de852 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/12/20/2007003618/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-a6e85c513d63b221849a88e7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006122140
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-c0350bf8662e3c271f27311c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006003599
21 DECEMBER 2006. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het vlak van de bedrijfsvoorheffing, de roerende voorheffing en het minimum van de belastbare winst of baten van ondernemingen of beoefenaars van een vrij beroep.
Bron: Financiën
Publicatie: 29 december 2006
Nummer: 2006003599
bladzijde: 76357
Dossiernummer: 2006-12-21/40
Inwerkingtreding :
1 januari 2006 (ART. 5)
1 januari 2007 (ART. 3 - ART. 4)
8 januari 2007 (ART. (6))
1 april 2007 (ART. 1 - ART. 2)
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-7b7b5d80202153964728944d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
HOOFDSTUK I. - Wijzigingen inzake vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-e5412347ebbc9f46c05bab40 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
HOOFDSTUK I. - Wijzigingen inzake vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-4f22390be21bea1cf64145f4 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006, wordt aangevuld als volgt :
"In uitvoering van artikel 275.5, § 1, laatste lid, van hetzelfde Wetboek wordt, voor de in het eerste lid van die paragraaf bedoelde ondernemingen, het percentage van 5,63 pct. verhoogd tot 10,7 pct.".
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-56a4618f82c0864ba65af116 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.2, § 3, c, 7°, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006, worden de woorden "gelijk aan 5,63 pct." vervangen door de woorden "gelijk aan 10,7 pct.".
HOOFDSTUK II. - Wijzigingen inzake de inning van de roerende voorheffing op de dividenden.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-f986c661bacc0905f34e1944 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 5. In artikel 182, § 2, van het KB/WIB 92, gewijzigd bij de koninklijke besluiten van 20 mei 1997, 20 juli 2000, 13 juli 2001 en 2 september 2005, worden de woorden "9.500 EUR" vervangen door de woorden "19.000 EUR".
HOOFDSTUK IV. - Inwerkingtreding.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-e5b251a8fd65f1583262d7d6 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. De artikelen 1 en 2 zijn van toepassing op de vanaf 1 april 2007 betaalde of toegekende ploegen- en nachtpremies.
De artikelen 3 en 4 zijn van toepassing op dividenden die zijn toegekend of betaalbaar gesteld vanaf 1 januari 2007.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-0a0bcc61f5d9fffcef298d25 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 5 is van toepassing met ingang van aanslagjaar 2007.
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-28ab7d1e7a3ed9bc34961445 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007031230
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-5529ea169779d1b50c7bd178 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003134
12 MAART 2007. - Koninklijk besluit tot wijziging van het KB/WIB 92 inzake de vrijstelling van doorstorting van bedrijfsvoorheffing en houdende diverse bepalingen.
Bron: Financiën
Publicatie: 20 maart 2007
Nummer: 2007003134
bladzijde: 15070
Dossiernummer: 2007-03-12/30
Inwerkingtreding : 1 januari 2007
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-962f3a7457943a2a0c50ff54 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-ccf23802684a7be4c84a3ce2 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 5. In artikel 76, eerste lid, 2°, van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 11 december 2006, worden de volgende wijzigingen aangebracht :
1° in het punt a worden de woorden " wegens zijn aanwending voor bijkomend personeel voor wetenschappelijk onderzoek " geschrapt;
2° in het punt abis worden de woorden " wegens zijn aanwending voor personeel waarvoor de werkgever een stagebonus verkrijgt " geschrapt.
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-f5640e3b5b954946ba07bab9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 95.1 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006, worden de woorden " artikel 275.3, laatste lid, " vervangen door de woorden " artikel 275.3, § 1, laatste lid ".
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-ebcbf7daee0fc91b2655d305 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. Aan artikel 95.2 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 11 en 21 december 2006, worden de volgende wijzigingen aangebracht :
1° in § 1, tweede lid, 3°, a tot d worden de woorden " artikel 275.3, " telkens vervangen door de woorden " 275.3, § 1, ";
2° § 1, tweede lid, 3°, e, wordt vervangen als volgt :
" e) de ondernemingen beoogd in artikel 275.3, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 275.3, § 2, vermeld diploma hebben. ";
3° in § 5 worden de woorden " artikel 275.3, " vervangen door de woorden " 275.3, § 1, ".
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-0e31bb750c40eb7d219a8603 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 9. Bijlage IIIter, III, f, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006, wordt vervangen als volgt :
" f) voor elke in artikel 95.2, § 1, tweede lid, 3°, e, bedoelde werknemer :
- het bewijs dat de betrokken werknemer, onderzoeker is die een diploma heeft als voorzien in artikel 275.3, § 2, 1° of 2°, WIB 92;
- het bewijs dat hij tewerkgesteld is in onderzoeks- en ontwikkelingsprogramma's; ".
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-a34c140b863be9b979d4692a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 10. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2007.
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-a16c453acb71f35502c13ad7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 12 maart 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-justel-amendments-table p-befc98b646563e75c06092e6 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 10-08-2009 gepubliceerd op 18-08-2009
Gewijzigd artikel :63.11bis
Koninklijk Besluit van 31-07-2009 gepubliceerd op 07-08-2009
Gewijzigde artikelen :
95.1; 95.2.N3bis; N3ter
Koninklijk Besluit van 12-07-2009 gepubliceerd op 17-07-2009
Gewijzigde artikelen :
63.11ter; N2bis
Koninklijk Besluit van 22-06-2009 gepubliceerd op 26-06-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 15-06-2009 gepubliceerd op 22-06-2009
Gewijzigd artikel :73.4ter
Koninklijk Besluit van 12-06-2009 gepubliceerd op 18-06-2009
Gewijzigd artikel :63.14
Koninklijk Besluit van 10-06-2009 gepubliceerd op 18-06-2009
Gewijzigd artikel :207
Koninklijk Besluit van 13-05-2009 gepubliceerd op 02-06-2009
Gewijzigd artikel :N3quater
Koninklijk Besluit van 14-04-2009 gepubliceerd op 20-04-2009
Gewijzigde artikelen :
```

### kb-wib-92-justel-amendments-table p-e401684a9c285542754ef96e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
87; N3
Koninklijk Besluit van 06-04-2009 gepubliceerd op 10-04-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 03-02-2009 gepubliceerd op 10-02-2009
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 02-02-2009 gepubliceerd op 06-02-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 27-01-2009 gepubliceerd op 03-02-2009
Gewijzigde artikelen :
19; 46; 57; 58; 63.3; 63.11; 63.12
Gewijzigde artikelen :
63.13; 63.15; 63.16; 95.1; 95.2
Gewijzigde artikelen :
204; 256; N2QUATER
Koninklijk Besluit van 20-01-2009 gepubliceerd op 26-01-2009
Gewijzigd artikel :N1
Koninklijk Besluit van 11-01-2009 gepubliceerd op 15-01-2009
Gewijzigde artikelen :
77/1; 77BIS
```

### kb-wib-92-justel-amendments-table p-f26c6b98433a2049b5c3c717 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 10-12-2008 gepubliceerd op 30-12-2008
Gewijzigd artikel :N3QUATER
Koninklijk Besluit van 07-12-2008 gepubliceerd op 22-12-2008
Gewijzigd artikel :2
Koninklijk Besluit van 07-12-2008 gepubliceerd op 12-12-2008
Gewijzigd artikel :35
Koninklijk Besluit van 05-12-2008 gepubliceerd op 09-12-2008
Gewijzigd artikel :N3
Koninklijk Besluit van 28-11-2008 gepubliceerd op 04-12-2008
Gewijzigd artikel :63.11BIS
Koninklijk Besluit van 09-09-2008 gepubliceerd op 15-09-2008
Gewijzigd artikel :N3
Koninklijk Besluit van 30-07-2008 gepubliceerd op 05-08-2008
Gewijzigd artikel :2
Wet van 16-07-2008 gepubliceerd op 30-07-2008
Gewijzigde artikelen :
3; 4; 5
Koninklijk Besluit van 18-06-2008 gepubliceerd op 23-06-2008
Gewijzigd artikel :N3
Koninklijk Besluit van 11-03-2008 gepubliceerd op 18-03-2008
```

### kb-wib-92-justel-amendments-table p-761866335f2046628da10f7a (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
18; N1
Koninklijk Besluit van 11-02-2010 gepubliceerd op 19-02-2010
Gewijzigd artikel :1
Koninklijk Besluit van 08-02-2010 gepubliceerd op 12-02-2010
Gewijzigd artikel :63.11
Koninklijk Besluit van 01-02-2010 gepubliceerd op 12-02-2010
Gewijzigde artikelen :
139; 142
Koninklijk Besluit van 10-01-2010 gepubliceerd op 15-01-2010
Gewijzigd artikel :N3
Koninklijk Besluit van 10-01-2010 gepubliceerd op 15-01-2010
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 03-12-2009 gepubliceerd op 11-12-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 03-12-2009 gepubliceerd op 10-12-2009
Gewijzigd artikel :18
Koninklijk Besluit van 31-07-2009 gepubliceerd op 21-08-2009
Gewijzigde artikelen :
106; 107
```

### kb-wib-92-justel-amendments-table p-99689e13f11c81c85addf485 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 25-04-2014 gepubliceerd op 02-06-2014
Gewijzigd artikel :N3quater
Koninklijk Besluit van 19-05-2014 gepubliceerd op 26-05-2014
Gewijzigd artikel :1
Koninklijk Besluit van 25-04-2014 gepubliceerd op 14-05-2014
Gewijzigd artikel :46quater
Koninklijk Besluit van 25-04-2014 gepubliceerd op 14-05-2014
Gewijzigd artikel :46ter
Koninklijk Besluit van 04-04-2014 gepubliceerd op 14-04-2014
Gewijzigde artikelen :
144/2; 144/6
Koninklijk Besluit van 26-03-2014 gepubliceerd op 11-04-2014
Gewijzigd artikel :53
Koninklijk Besluit van 23-03-2014 gepubliceerd op 31-03-2014
Gewijzigde artikelen :
95.3; 95.4; N3ter
Koninklijk Besluit van 24-02-2014 gepubliceerd op 27-02-2014
Gewijzigd artikel :64
Koninklijk Besluit van 21-02-2014 gepubliceerd op 26-02-2014
Gewijzigd artikel :178
```

### kb-wib-92-justel-amendments-table p-e676f0a62fcc60558a32385b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 21-02-2014 gepubliceerd op 26-02-2014
Gewijzigde artikelen :
95.2; N3; N3bis
Koninklijk Besluit van 21-02-2014 gepubliceerd op 26-02-2014
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 07-02-2014 gepubliceerd op 14-02-2014
Gewijzigde artikelen :
127/1; 127/2
Koninklijk Besluit van 24-01-2014 gepubliceerd op 29-01-2014
Gewijzigd artikel :18
Besluit Vlaamse Regering van 20-12-2013 gepubliceerd op 31-12-2013
Gewijzigd artikel :OPHEFFING
Koninklijk Besluit van 26-12-2013 gepubliceerd op 31-12-2013
Gewijzigde artikelen :
56/1; 60
Koninklijk Besluit van 15-12-2013 gepubliceerd op 20-12-2013
Gewijzigd artikel :95.1
Koninklijk Besluit van 15-12-2013 gepubliceerd op 18-12-2013
Gewijzigd artikel :N3
```

### kb-wib-92-justel-amendments-table p-e85a396702bd87098fbaa91c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 07-11-2013 gepubliceerd op 14-11-2013
Gewijzigde artikelen :
164; 165
Koninklijk Besluit van 24-10-2013 gepubliceerd op 31-10-2013
Gewijzigd artikel :53
Koninklijk Besluit van 24-09-2013 gepubliceerd op 30-09-2013
Gewijzigd artikel :229/1-229/4
Koninklijk Besluit van 21-09-2013 gepubliceerd op 27-09-2013
Gewijzigd artikel :2
Koninklijk Besluit van 18-07-2013 gepubliceerd op 24-07-2013
Gewijzigd artikel :1
Koninklijk Besluit van 23-05-2013 gepubliceerd op 30-05-2013
Gewijzigd artikel :N3
Koninklijk Besluit van 30-04-2013 gepubliceerd op 08-05-2013
Gewijzigd artikel :106
Besluit Vlaamse Regering van 15-03-2013 gepubliceerd op 06-05-2013
Gewijzigde artikelen :
133; 139; 142; 145; 160; 164; 165
Koninklijk Besluit van 19-04-2013 gepubliceerd op 26-04-2013
Gewijzigde artikelen :
```

### kb-wib-92-justel-amendments-table p-75fb8dfb1fa47b521ee9486a (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
73.4quater/1; 73.4quater/2
Koninklijk Besluit van 11-09-2019 gepubliceerd op 25-09-2019
Gewijzigde artikelen :
136/1; 136/2
Koninklijk Besluit van 23-06-2019 gepubliceerd op 25-09-2019
Gewijzigde artikelen :
136/1; 136/2
Koninklijk Besluit van 05-09-2019 gepubliceerd op 17-09-2019
Gewijzigd artikel :19
Koninklijk Besluit van 29-08-2019 gepubliceerd op 16-09-2019
Gewijzigd artikel :N3
Koninklijk Besluit van 29-08-2019 gepubliceerd op 13-09-2019
Gewijzigde artikelen :
3; 12; 15; 16; 35; 53; 63.6; 73.4/2; 73.4septies; 73.7; 74; 87; 95.2; 101bis; 106; ; 107; 111bis; 117; 180; 220; N3. N3ter
Koninklijk Besluit van 29-07-2019 gepubliceerd op 26-08-2019
Gewijzigd artikel :182
Koninklijk Besluit van 16-07-2019 gepubliceerd op 29-07-2019
Gewijzigd artikel :63.18/17
Koninklijk Besluit van 28-06-2019 gepubliceerd op 12-07-2019
Gewijzigd artikel :63.18/18
```

### kb-wib-92-justel-amendments-table p-9349892d0c5273f648db08e7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 03-07-2019 gepubliceerd op 12-07-2019
Gewijzigde artikelen :
53/2; 53/3; 86; 87; 92/1
Koninklijk Besluit van 28-06-2019 gepubliceerd op 08-07-2019
Gewijzigde artikelen :
2bis; 63.5; 63.12/1; 63.12/2; 63.12/3
Koninklijk Besluit van 13-06-2019 gepubliceerd op 04-07-2019
Gewijzigd artikel :46quater
Koninklijk Besluit van 06-06-2019 gepubliceerd op 19-06-2019
Gewijzigd artikel :N3
Koninklijk Besluit van 06-06-2019 gepubliceerd op 14-06-2019
Gewijzigd artikel :79/1-79/2
Wet van 02-05-2019 gepubliceerd op 15-05-2019
Gewijzigd artikel :951
Koninklijk Besluit van 02-05-2019 gepubliceerd op 14-05-2019
Gewijzigd artikel :63/18/16
Koninklijk Besluit van 02-05-2019 gepubliceerd op 13-05-2019
Gewijzigd artikel :63.1/1
Koninklijk Besluit van 28-04-2019 gepubliceerd op 09-05-2019
Gewijzigd artikel :204
```

### kb-wib-92-justel-amendments-table p-24e76ee6725a21f6e208f7d7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 13-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
90; 95.2; 95.5; 95.6; N3
Koninklijk Besluit van 28-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
123; 178/2; 206/1
Koninklijk Besluit van 22-04-2019 gepubliceerd op 07-05-2019
Gewijzigde artikelen :
1bis; 105; 107
Koninklijk Besluit van 13-04-2019 gepubliceerd op 03-05-2019
Gewijzigde artikelen :
95.2; N3bis; N3TER
Wet van 13-04-2019 gepubliceerd op 30-04-2019
Gewijzigde artikelen :
164-166; 211-219; 220-224
Koninklijk Besluit van 07-04-2019 gepubliceerd op 29-04-2019
Gewijzigde artikelen :
63.18/1; 63.18/5
Koninklijk Besluit van 03-04-2019 gepubliceerd op 19-04-2019
Gewijzigd artikel :1
```

### kb-wib-92-justel-amendments-table p-d690192518967edb3d9539f6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 19-05-2022 gepubliceerd op 30-05-2022
Gewijzigde artikelen :
95.2; N3bis; N3ter
Koninklijk Besluit van 10-04-2022 gepubliceerd op 26-04-2022
Gewijzigd artikel :30
Koninklijk Besluit van 28-03-2022 gepubliceerd op 31-03-2022
Gewijzigd artikel :N3
Koninklijk Besluit van 23-03-2022 gepubliceerd op 31-03-2022
Gewijzigd artikel :N3
Koninklijk Besluit van 21-02-2022 gepubliceerd op 11-03-2022
Gewijzigd artikel :53
Koninklijk Besluit van 16-02-2022 gepubliceerd op 11-03-2022
Gewijzigde artikelen :
95²; IIIter
Koninklijk Besluit van 01-02-2022 gepubliceerd op 01-03-2022
Gewijzigde artikelen :
8; 9; 10; 63
Koninklijk Besluit van 01-02-2022 gepubliceerd op 21-02-2022
Gewijzigde artikelen :
53/2; 204
```

### kb-wib-92-justel-amendments-table p-c125e85f7d5511e372b7b872 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 06-02-2022 gepubliceerd op 14-02-2022
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 23-12-2021 gepubliceerd op 31-12-2021
Gewijzigd artikel :N3
Wet van 27-12-2021 gepubliceerd op 31-12-2021
Gewijzigd artikel :95.1
Koninklijk Besluit van 23-12-2021 gepubliceerd op 31-12-2021
Gewijzigd artikel :63.18/3
Koninklijk Besluit van 23-12-2021 gepubliceerd op 30-12-2021
Gewijzigd artikel :53/3
Koninklijk Besluit van 17-12-2021 gepubliceerd op 28-12-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 19-12-2021 gepubliceerd op 27-12-2021
Gewijzigd artikel :18
Koninklijk Besluit van 19-12-2021 gepubliceerd op 27-12-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 17-12-2021 gepubliceerd op 24-12-2021
Gewijzigd artikel :N3bis
Koninklijk Besluit van 09-12-2021 gepubliceerd op 23-12-2021
```

### kb-wib-92-justel-amendments-table p-2a12733e0d5f25a9415c364c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gewijzigd artikel :N3
Koninklijk Besluit van 12-12-2021 gepubliceerd op 21-12-2021
Gewijzigd artikel :133
Koninklijk Besluit van 07-12-2021 gepubliceerd op 13-12-2021
Gewijzigd artikel :18
Koninklijk Besluit van 29-09-2021 gepubliceerd op 01-10-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 24-07-2021 gepubliceerd op 03-08-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 18-07-2021 gepubliceerd op 23-07-2021
Gewijzigd artikel :1
Wet van 27-06-2021 gepubliceerd op 30-06-2021
Gewijzigd artikel :74-79
Koninklijk Besluit van 20-06-2021 gepubliceerd op 23-06-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 07-06-2021 gepubliceerd op 17-06-2021
Gewijzigde artikelen :
73.4/9; 73.4/10; 73.4/11
Koninklijk Besluit van 02-05-2021 gepubliceerd op 07-05-2021
Gewijzigd artikel :63.18/18
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-784360f1e6a5e827adfc4b9e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2009012730
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-d5564cdd0e6f1fb3eab3f73b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2009003049
27 JANUARI 2009. - Koninklijk besluit houdende wijziging van sommige bepalingen van het KB/WIB 92.
Bron: Financiën
Publicatie: 3 februari 2009
Nummer: 2009003049
bladzijde: 7627
Dossiernummer: 2009-01-27/30
Inwerkingtreding : 13 februari 2009
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-20cf1ee2b8a5ae8cbe5d8b88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-8349e7ccef76bc4f31bae5d9 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In de artikelen 63.15 en 63.16 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 25 februari 2007 wordt het woord "privé-woningen" vervangen door het woord "woningen".
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-d1f630c8eeeacbd6f4a9d04d (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12. In artikel 95.1, tweede lid, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007 en 20 december 2007, worden de woorden "het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen," vervangen door de woorden "het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS".
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-e0dec10e324c5ee0f3d997a4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 13. In artikel 95.2, § 1, tweede lid, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 11 december 2006, 21 december 2006 en 12 maart 2007, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 3°, a, worden de woorden "het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen," vervangen door de woorden "het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS".
b) in de bepaling onder 3°, e, wordt in de Franse tekst de woorden "des programmes de recherche ou de développement" vervangen door de woorden "des programmes de recherche et de développement".
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-89d03a8a800021245061b349 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2009073104
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-cb98186d7c1ead97d14ac893 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2009003292
31 JULI 2009. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het stuk van de vrijstelling van doorstorting van bedrijfsvoorheffing
Bron: Financiën
Publicatie: 7 augustus 2009
Nummer: 2009003292
bladzijde: 52513
Dossiernummer: 2009-07-31/04
Inwerkingtreding : 17 augustus 2009
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-304e032e0a0ea1b908fcbf07 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-6fba318b7af19f482ee8f3f9 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-d1976c874f7b01da8b2d9251 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In artikel 95.1 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 20 december 2007 en 27 januari 2009, worden de volgende wijzigingen aangebracht :
1° het tweede lid wordt opgeheven;
2° het derde lid wordt opgeheven.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-480168d92a0ce9bfadf8f3dc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.2 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 11 december 2006, 21 december 2006, 12 maart 2007, 8 juni 2007 en 27 januari 2009, worden de volgende wijzigingen aangebracht :
A. in § 1 worden de volgende wijzigingen aangebracht :
1° het woord "wetboek" wordt telkens vervangen door het woord "Wetboek";
2° in het eerste lid, worden de woorden "het tweede lid" vervangen door de woorden "het derde lid";
3° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende :
"De in artikel 275.7 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.";
4° in het tweede lid, 1°, dat het derde lid, 1°, wordt, worden de woorden "van het Wetboek van de inkomstenbelastingen 1992" vervangen door de woorden "van hetzelfde Wetboek";
5° in het tweede lid, 2°, dat het derde lid, 2°, wordt, worden de woorden "de koopvaardij, de bagger- en de sleepvaartsector" vervangen door de woorden "de koopvaardij-, de bagger- en de sleepvaartsector";
6° in het tweede lid, 6°, dat het derde lid, 6°, wordt, worden de woorden "beoogd in artikel 171, 1°, i en 4°, j, van dat Wetboek" opgeheven;
7° het tweede lid, 7°, dat het derde lid, 7°, wordt, wordt vervangen als volgt :
"7° de werkgevers beoogd in artikel 275.7 van hetzelfde Wetboek die bezoldigingen betalen of toekennen en die :
- ofwel onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- ofwel erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen;";
8° het tweede lid, 8°, dat het derde lid, 8°, wordt, wordt geschrapt;
B. in § 3 worden de volgende wijzigingen aangebracht :
1° de woorden "voor de in § 1, tweede lid," en het woord "wetboek" worden telkens respectievelijk vervangen door de woorden "voor de in § 1, derde lid," en door het woord "Wetboek";
2° in de Franse tekst van de bepaling opgenomen onder b, 2°, worden de woorden "muni d'une lettre de mer" vervangen door de woorden "pour lesquels une lettre de mer est produite";
3° in de bepaling opgenomen onder b, 3°, worden de woorden "3° tot 8° vervangen door de woorden "3° tot 6°";
4° de bepaling opgenomen onder b, wordt aangevuld als volgt :
"4° voor de schuldenaars bedoeld in § 1, derde lid, 7° :
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-b2b1a04a4e8f8b7c877f18d4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2, B, 6°, a, en 7° heeft uitwerking met ingang van 1 juli 2008.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-9e3fff57ecf47f1a6bfe2c8b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1, 1°, en artikel 2, B, 6°, b, hebben uitwerking met ingang van 1 januari 2009.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-84d8492b3cf133e0f92a2c81 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1, 2°, artikel 2, A, 2° tot 4°, B, 1°, 8°, 10°, b, en C, 1°, en artikel 4, 1° en 4°, hebben uitwerking met ingang van 1 juni 2009.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-9a2682b40731cf875f5c93da (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2, B, 10°, c, en C, 2°, treedt in werking op 1 januari 2010.
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-8fb4a7ae03c4a5379f72d552 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2013121501
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-4763b365fb558cb0da1958e2 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2013003416
15 DECEMBER 2013. - Koninklijk besluit tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2014-05-15/02, art. 54)
Bron: Financiën
Publicatie: 18 december 2013
Nummer: 2013003416
bladzijde: 99254
Dossiernummer: 2013-12-15/01
Inwerkingtreding : 1 januari 2014
Deze tekst wijzigt de volgende tekst:
2012A03367
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-e8ecace01317732f1a15d249 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-8e163917917a9b019ec42988 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-0897c7cefd32fbd04dde4cbc (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 11 december 2012 en gewijzigd bij de koninklijke besluiten van 4 maart 2013 en 23 mei 2013, wordt vervangen door de bijlage van dit besluit.
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-a254ba360536125c67365536 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2014 betaalde of toegekende inkomsten.
```

### various-tax-provisions-act-2019-05-02 p-7460d3ece6238f60c905f806 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2019050210
Naar boven
Naar boven
```

### various-tax-provisions-act-2019-05-02 p-d129f24acb3f24d0fe739ce5 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2019012436
2 MEI 2019. - Wet houdende diverse fiscale bepalingen 2019-I(NOTA : Raadpleging van vroegere versies vanaf 15-05-2019 en tekstbijwerking tot 30-06-2021)
Bron: Financiën
Publicatie: 15 mei 2019
Nummer: 2019012436
bladzijde: 46579
Dossiernummer: 2019-05-02/10
Inwerkingtreding : 25 mei 2019
Deze tekst heeft de volgende teksten gewijzigd:
2017014414 1936033102 1969070305
1 gearchiveerde versie
3 uitvoeringbesluiten
```

### various-tax-provisions-act-2019-05-02 p-bf9322b8d0a05b9bdf47399f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### various-tax-provisions-act-2019-05-02 p-56e5a75e53f9542cf971052a (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 46. In artikel 84, c, 5°, van dezelfde wet, vervangen bij de wet van 30 juli 2018, worden de woorden ",zoals het bestond voor het is opgeheven bij artikel 31, 2°, van de wet van 25 december 2017 tot hervorming van de vennootschapsbelasting," opgeheven.
```

### various-tax-provisions-act-2019-05-02 p-27c8916ac20dee3dbaaed549 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 47. In artikel 86, B2, van dezelfde wet, gewijzigd bij de wetten van 30 juli 2018 en 11 februari 2019, worden de woorden "5, 2°, 6, 2°, " en de woorden "31, 2°, " opgeheven.
TITEL 8. - OPHEFFING VAN EEN BIJ WET BEKRACHTIGDE BEPALING IN HET KB/WIB 92
```

### various-tax-provisions-act-2019-05-02 p-4b22df216c10b14af68241b3 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 48.[1 In artikel 95', KB/WIB 92]1 wordt het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014, opgeheven.
----------
(1)<W 2021-06-27/02, art. 11, 002; Inwerkingtreding : 10-07-2021>
```

### various-tax-provisions-act-2019-05-02 p-8fb217376051adab7e16c6de (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 49. De Koning kan artikel 952, § 3, c, 7° en 9°, van het KB/WIB 92 zoals gewijzigd bij het koninklijk besluit van 21 februari 2014 tot wijziging van het KB/WIB 92 op het stuk van de bedrijfsvoorheffing, dat met uitwerking op de datum van zijn inwerkingtreding werd bekrachtigd bij de wet van 19 december 2014, evenals de onderdelen 51, 52, 53 en 54 van de bijlage IIIbis bij het KB/WIB 92, ingevoegd bij het voormelde besluit van 21 februari 2014, wijzigen. Deze wijzigingen kunnen uitwerking hebben vanaf een datum voorafgaand aan de inwerkingtreding van deze bepaling.
TITEL 9. - BTW-VRIJSTELLING MET BETREKKING TOT DIPLOMATIEK EN CONSULAIR PERSONEEL
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-5641dc07f98f2b29c4951b0b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2013121508
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-49c4a3e44e1a56a5f4626314 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2013003421
15 DECEMBER 2013. - Koninklijk besluit tot wijziging van het KB/WIB 92 inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in toepassing van artikel 2757, vierde lid, van het Wetboek van de inkomstenbelastingen 1992 (NOTA : bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2014-12-19/07, art. 63, 1°)
Bron: Financiën
Publicatie: 20 december 2013
Nummer: 2013003421
bladzijde: 101282
Dossiernummer: 2013-12-15/08
Inwerkingtreding : 1 januari 2014
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-9f6d88cfc18e27fd3d4be745 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-d36c9ee5ee80d9d50bb73c53 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-051f55f879736a7d941eebdc (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Artikel 951 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 28 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 8 juni 2007, 20 december 2007, 27 januari 2009 en 31 juli 2009, wordt aangevuld met een lid, luidende :
"In uitvoering van artikel 2757, vierde lid, van hetzelfde Wetboek wordt het in artikel 2757, derde lid, van hetzelfde Wetboek bedoelde percentage van niet te storten bedrijfsvoorheffing gebracht op 1,12 pct. voor deze werkgevers.".
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-2de193728b59a63ce0cbedde (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2014.
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-69d2120bf66c50dbdc5aea26 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. De minister die bevoegd is voor Financiën, is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 december 2013.
FILIP
Van Koningswege :
De Minister van Financiën,
K. GEENS
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-0cb9f9b17e19f2dd95ae11ab (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, artikel 2757, vierde lid, ingevoegd bij de wet van 30 juli 2013;
Gelet op het KB/WIB 92;
Gelet op het advies van de Inspecteur van Financiën gegeven op 12 november 2013;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 20 november 2013;
Gelet op het verzoek om spoedbehandeling gemotiveerd door de omstandigheid :
- dat de bepalingen van dit ontwerp uitvoering geeft aan de beslissingen genomen in het kader van de Begrotingscontrole 2013, de Begroting 2014 en het Relanceplan;
- dat de uitvoering van deze begrotingsmaatregel vanaf 1 januari 2014 dient van kracht te worden;
- dat met het oog op het tijdig kunnen toepassen van het voorgestelde percentage in de aangiften van de bedrijfsvoorheffing voor de maand januari 2014, de belastingplichtigen zo snel mogelijk dienen ingelicht te worden;
- dat tevens rechtszekerheid over de effectieve toepassing van het bepaalde tarief dient gegeven te kunnen worden door een publicatie in het Belgisch Staatsblad voor 31 december 2013;
- dat het overleg met en de informatie naar de organisaties betrokken bij het stelsel van de bedrijfsvoorheffing nog dit jaar en zo spoedig mogelijk na de publicatie dient opgestart te worden;
- dat dit besluit dus dringend moet worden getroffen;
Gelet op advies nr. 54.591/3 van de Raad van State, gegeven op 2 december 2013, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Financiën en op het advies van de in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-0af2d68189765ef562fd078b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 19-12-2014 gepubliceerd op 29-12-2014
Gewijzigd artikel :BEVESTIGING
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-b8b0b9cb2c7718687cc7de22 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2013/12/15/2013003421/justel Link kopiëren
Beeld van de officiële publicatie
```

### construction-works-act-1960 p-676237caa4f6d0aa10833fab (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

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
Dossiernummer : 1960040601
Naar boven
Naar boven
```

### construction-works-act-1960 p-65c89598b89d2464a4f3e90a (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Titel
1960040602
6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Publicatie: 7 mei 1960
Nummer: 1960040602
bladzijde: 3394
Dossiernummer: 1960-04-06/01
Inwerkingtreding : 17 mei 1960
Erratum :Publicatie van 25 mei 1960, nummer 1960040603, ERRATUM
4 gearchiveerde versies
3 uitvoeringbesluiten
```

### construction-works-act-1960 p-fee80bd5b667f5d08508ac73 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Inhoudstafel
```

### construction-works-act-1960 p-1cf998ca07adf6d29e91b4d9 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-act-1960 p-429078831b051d27fa3e9ae8 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :
1° De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;
2° De funderingswerken, daaronder begrepen heipalen, paalplanken en werken tot versteviging van de grond door alle stelsels;
3° De werken aan wegen, fietspaden, voeging van bestrating en aanlegging van verkeerssignalen;
4° De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;
5° De slopings- en effeningswerken;
6° De werken voor het bestrijken met asfalt en aardpek;
7° De tegel- en mozaïekvloering en alle andere werken voor muur- en grondbedekking, hout uitgezonderd;
8° Het stukadoors- en pleisterwerk;
9° Het voegwerk;
10° Het stuc- en staffwerk;
11° De thermische en acoustische isoleringswerken;
12° De werken voor het bedekken van gebouwen;
13° De timmerwerken, uitgezonderd het monteren van metalen gebinten;
14° De glazenmakerij, het plaatsen van spiegels en van gebrande glasramen;
15° Het schilder-, decoratie- en behangerswerk;
16° De marmerbewerking, voor zover zij niet ressorteert onder het Nationaal Paritair Comité van de groefbedrijven en voor zover het geen bewerkingen in groeven en fabrieken geldt;
17° De werken voor het aanleggen van verwarming, verluchting en luchtverversing;
18° De werken voor sanitaire inrichtingen, de inrichtingen voor waterzuivering inbegrepen;
19° De werken voor het plaatsen van stellingen;
```

### construction-works-act-1960 p-2c69dabf6c1f15420fa59e66 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
(20° De werken voor het aanleggen, inplanten en onderhouden van wegbermen, speel- en sportpleinen, vliegpleinen, parken en tuinen;) <KBN5 23-10-1978, art. 19.>
21° De werken voor het aanleggen van allerlei ondergrondse leidingen en inzonderheid van watervoorziening, elektrische kabels, enz.;
22° Het plaatsen van alle houten voorwerpen;
23° De werken voor het houwen van steen, uitgenomen die welke onder de bevoegdheid van het Nationaal Paritair Comité van de groefbedrijven vallen;
24° De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.) <KBN5 23-10-1978, art. 20.>
```

### construction-works-act-1960 p-4a521767c701965a47644925 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 2. Op voorstel of na advies van de Centrale Raad voor het bedrijfsleven van het Nationaal Paritair Comité van het bouwbedrijf en van de Bedrijfsraad van het bouwbedrijf, kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comité van het bouwbedrijf vallen.
Het besluit moet met redenen omkleed zijn, wanneer van die voorstellen of adviezen afgeweken wordt.
De geraadpleegde organismen beschikken over een termijn van twee maanden om hun advies uit te brengen. Na het verstrijken van die termijn, is het advies niet meer vereist.
```

### construction-works-royal-decree-1960-05-30 p-2d45b8b46753ec4f7c5cbf22 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### e-invoicing-royal-decree-2025-07-08 p-086da93baca3684ce27ff62c (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
```

### e-invoicing-royal-decree-2025-07-08 p-83555dafe009e9aae7826c73 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 2. Artikel 1, eerste lid, inleidende zin, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij koninklijk besluit van 19 december 2012 en gewijzigd bij koninklijk besluit van 18 december 2015, wordt vervangen als volgt:
"De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek : ".
```

### e-invoicing-royal-decree-2025-07-08 p-41f6ccd18aa15f7864c2368c (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 3. In hoofdstuk I van hetzelfde besluit, laatstelijk gewijzigd bij het koninklijk besluit van 15 december 2024, wordt een afdeling 6 ingevoegd die de artikelen 13ter en 13quater bevat, luidende:
"Afdeling 6. - Gestructureerde elektronische facturen
```

### vat-royal-decree-1-1992 p-df4126039c4e159c195e1fea (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Tekst
Eerste hoofdstuk. - [1 Facturering]1
----------
(1)<KB 2012-12-19/03, art. 1, 033; Inwerkingtreding : 01-01-2013>
Afdeling 1. [1 - Uit te reiken facturen en op te stellen stukken]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 2, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a0031e0ab454b41e5ed8269e (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Artikel 1.[1 [4 De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek :]4
1° de leveringen :
a) van voor personen- of goederenvervoer bestemde nieuwe of tweedehandse landvoertuigen, voorzien van een motor met een cilinderinhoud van meer dan 48 kubieke centimeter of met een vermogen van meer dan 7,2 kilowatt, alsmede hun aanhangwagens, met inbegrip van de auto's voor dubbel gebruik en de kampeerwagens;
b) van jachten en plezierboten;
c) van vliegtuigen, watervliegtuigen, hefschroefvliegtuigen, zweefvliegtuigen, vrije of bestuurbare luchtballons en andere dergelijke luchtvaartuigen, ongeacht of ze zwaarder of lichter zijn dan de lucht, met of zonder motor;
2° de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
3° de in artikel 20, § 2, vermelde handelingen;
4° de leveringen van goederen en de diensten bestemd voor de oprichting van een gebouw bedoeld in artikel 64, § 4, van het Wetboek;
5° de verkopen op afbetaling en de huurkopen;
6° de leveringen die betrekking hebben op goederen die, gelet op de aard ervan, de wijze waarop zij worden aangeboden, de verkochte hoeveelheden of de toegepaste prijzen, kennelijk bestemd zijn voor een economisch gebruik, alsook de leveringen van goederen van de soort waarin de verkrijger handel drijft of die hij normaal bestemt voor de uitoefening van zijn economische activiteit;
7° de leveringen verricht in inrichtingen of op plaatsen die normaal niet toegankelijk zijn voor particulieren;
8° de leveringen verricht door voortbrengers- of grossiersbedrijven;
9° de leveringen van onderdelen, toebehoren en uitrustingsstukken voor de onder 1° vermelde goederen, alsook de werken, het wassen uitgezonderd, verricht aan deze goederen, met inbegrip van de levering van de goederen die worden verbruikt voor de uitvoering van deze werken, wanneer de prijs, met inbegrip van de belasting over de toegevoegde waarde, meer bedraagt dan 125 euro;
10° de verrichtingen van verhuizing of meubelbewaring en de bij die handelingen behorende prestaties;
11° de in artikel 42, § 3, eerste lid, 1° tot 8°, van het Wetboek bedoelde leveringen van goederen en diensten;
12° leveringen van beleggingsgoud, gedefinieerd in artikel 1, § 8, van het Wetboek, waarvan het bedrag meer dan 2.500 euro bedraagt, waaronder beleggingsgoud dat belichaamd is in certificaten voor toegewezen of niet-toegewezen goud of dat verhandeld wordt op goudrekeningen, en waaronder, in het bijzonder, goudleningen en swaps, die een eigendoms- of vorderingsrecht op beleggingsgoud belichamen, evenals voor handelingen betreffende beleggingsgoud bestaande in future- en termijncontracten die leiden tot de overdracht van een eigendoms- of vorderingsrecht met betrekking tot beleggingsgoud.]1
[3 In afwijking van het eerste lid, is de belastingplichtige bedoeld in artikel 50, § 4, van het Wetboek ervan ontheven een factuur uit te reiken voor de diensten die hij verricht.]3
----------
(1)<KB 2012-12-19/03, art. 3, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-12-18/13, art. 1, 042; Inwerkingtreding : 01-01-2016>
```

### vat-royal-decree-1-1992 p-abdad900221c584351f5d345 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
(3)<KB 2019-11-07/03, art. 1, 045; Inwerkingtreding : 05-12-2019>
(4)<KB 2025-07-08/02, art. 2, 054; Inwerkingtreding : 01-01-2026>
```

### vat-royal-decree-1-1992 p-2100b2b27bd83043d5e82ec8 (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 19.
<Opgeheven bij KB 2021-03-29/01, art. 1, 047; Inwerkingtreding : 10-04-2021>
```

### vat-royal-decree-1-1992 p-f8b1565de284a285ec7c2821 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 20.§ 1. [2 In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.]2
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn :
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw :
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
§ 3. [2 De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.]2
§ 4. [3 De in paragraaf 1 bedoelde medecontractant neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.]3
----------
(1)<KB 2012-12-19/03, art. 22, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a7574ae21846d3b590af5bbc (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
(2)<KB 2022-10-26/04, art. 13, 049; Inwerkingtreding : 01-01-2023>
(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>
```

### vat-royal-decree-1-1992 p-d6795ae1143340511547914e (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 2.[1 De belastingplichtige stelt een stuk en een kopie daarvan op voor de in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen van goederen.]1
----------
(1)<KB 2012-12-19/03, art. 4, 033; Inwerkingtreding : 01-01-2013>
```

### construction-liability-insurance-act-2019 p-bb5ccf567c763a8aab1a16c3 (context by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf)

```text
Art. 7. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, het beroep van landmeter-expert, of de functie van veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, alsook hun aangestelden.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon onderworpen aan de verzekeringsplicht bepaald bij artikel 3.
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (cited by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (cited by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-7c49996d36bcd2c6bee63f4d (context by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Definities
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (cited by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
2° landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
3° veiligheids- en gezondheidscoördinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidscoördinator uit te oefenen in de zin van artikel 3, § 1, 12° of 13°, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
4° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateriële prestaties te verrichten in het kader van onroerende werken uitgevoerd in België; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5° verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6° en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;
6° de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7° België: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van België in de Noordzee;
8° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
9° de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt.
Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (cited by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1° 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2° 500 000 euro voor het totaal van de materiële en immateriële schade;
3° 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1° van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2° en 3°, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-b0700d21ca9adac7f4d0f627 (context by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf)

```text
Art. 5. Mogen enkel uitgesloten worden van de dekking:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels ingevolge de blootstelling aan wettelijk verboden producten;
3° schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:
a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;
b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;
c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;
4° de contractuele, administratieve of economische boeten;
5° de vorderingen betreffende de adviezen die werden verstrekt in verband met:
a) keuze en plaats van een installatie, voor zover die vorderingen betrekking hebben op het financiële of economische nadeel dat volgt uit die keuze en niet op de intrinsieke kwaliteiten van de installatie, inzonderheid haar stabiliteit of haar werking;
b) conjunctuur of marktsituatie, financiële verrichtingen;
6° de vorderingen betreffende overschrijdingen van kostenramingen of budgetten, het ontbreken van controles of het maken van fouten in de kostenberekening alsook iedere vordering betreffende betwistingen of inhoudingen van honoraria en kosten;
7° schade ten gevolge van financiële verrichtingen, misbruik van vertrouwen, oplichting, verduistering of alle dergelijke handelingen, alsook oneerlijke concurrentie of aantasting van intellectuele rechten zoals uitvindingsoctrooien, handelsmerken, tekeningen of modellen en auteursrechten;
8° de vorderingen tot schadeloosstelling wegens milieuaantasting en de schade die hier het gevolg van is;
9° de burgerrechtelijke aansprakelijkheid van de maatschappelijke lasthebbers van de verzekerde onderneming krachtens de geldende wetgeving betreffende de fouten in het beheer die zij zouden begaan in hun hoedanigheid van bestuurder of zaakvoerder;
10° schade veroorzaakt door motorrijtuigen in de gevallen van aansprakelijkheid als beoogd door de wetgeving op de verplichte verzekering van motorrijtuigen;
11° schade voor dewelke de regelgeving in een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.
Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien.
De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
```

### construction-liability-insurance-act-2019 p-24d3860568eda151a45c8b84 (context by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 32. De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.
Zij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en haar uitvoeringsbesluiten, uiterlijk op de datum van de wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
```

### construction-liability-insurance-act-2019 p-0009584c04967a8b5aef8a0b (cited by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 33. Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019.
```

### construction-liability-insurance-act-2019 p-c8ab0e063341233e5b6b1bb3 (context by lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 54 3602 Integraal Verslag : 24 en 25 april 2019
```

### e-invoicing-royal-decree-2025-07-08 p-25b1c79d5bd067feb800188f (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
De in België gevestigde dienstverleners die toegang aanbieden tot het netwerk Peppol (de Access point providers) verkrijgen het statuut van erkende dienstverlener in het kader van een met de Federale Overheidsdienst Beleid & Ondersteuning gesloten dienstverleningsovereenkomst, waarin de rollen en verantwoordelijkheden met betrekking tot het beheer van het transmissienetwerk worden vastgelegd. Sinds maart 2016 treedt FOD BOSA immers op als Belgische Peppol-autoriteit. In die hoedanigheid houdt FOD BOSA bovendien het toezicht op de naleving van de voorwaarden van deze overeenkomsten en van de regels, normen en procedures die erop betrekking hebben, vergemakkelijkt ze de oplossing van eventuele uitwisselingsproblemen en handhaaft ze een klimaat van samenwerking tussen de operatoren die samen het netwerk exploiteren.
In dit kader wordt de erkenningsprocedure voor zover het in België gevestigde dienstverleners betreft, beschreven op de website van de FOD BOSA op de volgende link: https://bosa.belgium.be/ nl/themas/digitale-overheid/interoperabiliteit-en-integratie/ veralgemening-van-elektronische.
Deze erkenningsprocedure, in haar huidige vorm, omvat de volgende stappen:
- contact opnemen met de Belgische Peppol-autoriteit binnen de FOD BOSA;
- lid worden van de IVZW OpenPeppol;
- de Peppol-dienstverlenersovereenkomst ondertekenen met de Belgische Peppol-autoriteit (FOD BOSA);
- slagen voor de conformiteitstesten van de IT-toepassing na het bekomen van een certificaat voor deze testen van de Peppol Service Desk;
- in gebruik nemen na het verkrijgen van een certificaat van de Peppol Service Desk.
Aan het einde van deze procedure en bij het slagen voor de testen wordt de dienstverlener gecertificeerd door de Belgische Peppol-autoriteit (SPF BOSA) en opgenomen als Peppol dienstverlener op de website van FOD BOSA. Deze dienstverlener wordt bovendien opgenomen in de lijst van gecertificeerde dienstverleners die door OpenPeppol wordt opgesteld (deze lijst is beschikbaar op de volgende link: https://peppol.org/members/peppol-certified-service-providers/).
De niet in België gevestigde dienstverleners die toegang aanbieden tot het netwerk Peppol in België verkrijgen dat statuut van erkende dienstverlener in het kader van een gelijkwaardige dienstovereenkomst gesloten met de bevoegde administratie van de plaats van vestiging van die dienstverlener die aldaar optreedt als Peppol-autoriteit.
De erkende dienstverlener die optreedt als Peppol Access Point (met inbegrip van de belastingplichtige zelf die als dusdanig is erkend - cf. supra) valideert in die hoedanigheid de correcte toepassing van de vereiste semantische en syntactische normen vooraleer die factuur wordt verzonden. Door de toegang tot het netwerk te laten verlopen via dergelijke erkende dienstverleners, worden garanties ingebouwd dat facturen die over het netwerk worden verzonden wel degelijk voldoen aan de vereiste semantische en syntactische normen. Deze controle wordt niet op een gecentraliseerde wijze uitgeoefend door de overheid (bv. door een voorafgaandelijke validatie van de factuur middels gebruik van een overheidsplatform), maar wel op een gedecentraliseerde wijze door daartoe erkende gespecialiseerde dienstverleners.
Het Peppol-netwerk is tot slot op een zodanige manier beveiligd dat de onweerlegbaarheid, de authenticiteit van de herkomst, de vertrouwelijkheid en de integriteit van de inhoud van de gestructureerde elektronische facturen gewaarborgd zijn.
Door dergelijke beveiliging wordt aldus gegarandeerd aan de uitreiker van de gestructureerde elektronische factuur dat de factuur die hij heeft uitgereikt de bestemmeling bereikt en die niet kan ontkennen de betrokken factuur te hebben ontvangen. Daarnaast zal de verzending en de ontvangst van gestructureerde elektronische facturen kunnen gebeuren op een manier die de betrokken partijen garanties verschaft dat derden zich geen toegang kunnen verschaffen tot de betrokken gegevens en die gegevens tijdens de verzending ook niet kunnen manipuleren.
```

### e-invoicing-royal-decree-2025-07-08 p-b3ca8a9011ff5ff7bdc8e2a9 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Artikel 4
Het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 8") legt de afrondingsregels vast inzake btw.
Aldus bepaalt artikel 1 van het voormelde besluit dat wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, die fractie op de hogere of op de lagere cent wordt afgerond, naargelang de derde decimaal al dan niet 5 bereikt.
Overeenkomstig artikel 1, tweede lid, 1°, van dat besluit moet dergelijke afronding van de verschuldigde btw opgenomen op facturen "per stuk" worden verricht telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur. Dit houdt in dat de afronding aldus enkel gebeurt op het totale bedrag van de verschuldigde btw opgenomen op de factuur, ook als er daarnaast nog andere bedragen aan verschuldigde btw zijn opgenomen, bv. per tarief of per productgroep.
Tot slot voorziet artikel 1, derde lid, van het koninklijk besluit nr. 8 in een afwijking op de principiële verplichting om enkel het totale bedrag aan verschuldigde btw op een factuur af te ronden: om redenen van boekhoudorganisatie mag het verschuldigde btw-bedrag met name worden afgerond per goed of per dienst, per tarief of anderszins, als die afronding maar gebeurt overeenkomstig de basisregel opgenomen in artikel 1, eerste lid, van het koninklijk besluit nr. 8.
Overeenkomstig de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger) is er voor gestructureerde elektronische facturen die aan die normen voldoen evenwel alleen afronding mogelijk van het totaalbedrag van de belasting dat op die facturen is opgenomen, en niet per lijn (per handeling) van de gestructureerde elektronische factuur.
Om die reden past artikel 4 van dit besluit artikel 1, derde lid, van het koninklijk besluit nr. 8 in die zin aan dat de mogelijkheid om de verschuldigde btw af te ronden anders dan op het totaalbedrag niet geldt voor een gestructureerde elektronische factuur uitgereikt in een formaat dat voldoet aan de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger).
```

### e-invoicing-royal-decree-2025-07-08 p-c8c45c93000381fff7711ee3 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 5
De invoering van de verplichtingen met betrekking tot het uitreiken en ontvangen van gestructureerde elektronische facturen heeft niet alleen een intrinsieke waarde op zich, maar zal op termijn ook een cruciale rol vervullen als grondslag van een systeem van elektronische rapportering. Het is derhalve belangrijk dat belastingplichtigen dergelijke cruciale verplichtingen correct vervullen. Daarom is het essentieel dat er een adequaat sanctioneringsmechanisme wordt ingesteld om belastingplichtigen effectief aan te moedigen die verplichtingen correct te vervullen en, zo nodig, te sanctioneren wanneer dat niet het geval is.
De sanctionering van de verplichtingen met betrekking tot het uitreiken en ontvangen van gestructureerde elektronische facturen zullen nagenoeg volledig gegrond zijn op de reeds bestaande bepalingen inzake de sanctionering van overtredingen met betrekking tot facturen. Gestructureerde elektronische facturen zijn immers een specifieke verschijningsvorm (subgroep) van facturen. Overtredingen met betrekking tot de verplichtingen inzake gestructureerde elektronische facturen zijn dus tegen die achtergrond, behoudens de specifieke uitzondering die hierna wordt toegelicht, onderworpen aan de fiscale geldboeten en de schalen voor vermindering of vaststelling van die geldboeten die al voorzien zijn voor facturen, zonder dat de bestaande bepalingen ter zake daarvoor specifiek moeten worden aangepast.
Voor de overtredingen bedoeld in artikel 70, § 2, van het Wetboek, is, wanneer die betrekking hebben op gestructureerde elektronische facturen, aldus de in dat artikel bedoelde proportionele fiscale geldboete van toepassing, rekening houdend met de schalen voor de vermindering ervan zoals voorzien in tabel C van de bijlage van het koninklijk besluit nr. 41 van 30 januari 1987 tot vaststelling van het bedrag van de proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde.
Voor de overtredingen bedoeld in artikel 70, § 4, van het Wetboek, is, wanneer die betrekking hebben op gestructureerde elektronische facturen, aldus de in dat artikel bedoelde niet-proportionele fiscale geldboete van toepassing, rekening houdend met de schalen voor de vaststelling ervan zoals voorzien in rubriek I (Factuur en als zodanig geldend stuk) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde hierna : " koninklijk besluit nr. 44 ") en rekening houdend met de hierna toegelichte wijziging van die rubriek voorzien bij dit besluit (toevoeging van een bepaling onder punt C).
De aangepaste rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 omvat, ingevolge de toevoeging van het punt C zoals voorzien in dit besluit, voortaan drie categorieën van inbreuken waardoor qua structuur en basisfilosofie wordt aangesloten bij rubriek II (Kasticket en rekening of ontvangstbewijs) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44.
Vooreerst sanctioneert de nieuwe bepaling onder het eerste lid van punt C van rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 de overtreding die erin bestaat dat een belastingplichtige in het geheel niet zou beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen. Deze overtreding verwijst naar het ontbreken van de technische middelen die noodzakelijk maar voldoende zijn om effectief uitvoering te geven aan de eigenlijke wettelijke verplichting om een gestructureerde elektronische factuur uit te reiken of te ontvangen: de afwezigheid van dergelijke middelen staat er immers structureel aan in de weg dat een belastingplichtige zich op transactionele basis kwijt van de wettelijk voorgeschreven verplichtingen inzake gestructureerde elektronische facturen.
De schaal voor vaststelling van de niet-proportionele fiscale geldboeten voor die overtreding is identiek aan die voorzien voor de overtreding opgenomen onder punt A van de voormelde rubriek II van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 ("Het niet houden van een kassasysteem dat voldoet aan het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen"). Deze fundamentele overtreding wordt gesanctioneerd met een fiscale geldboete die verhoogt in functie van de graad van de overtreding, overeenkomstig de principes vastgelegd in artikel 3 van het koninklijk besluit nr. 44, opgenomen in een nieuwe bepaling onder C van rubriek I (Factuur en als zodanig geldend stuk) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44.
Bij een eerste overtreding zal aldus een geldboete van 1.500 euro verschuldigd zijn, bij een tweede overtreding een geldboete van 3.000 euro en bij volgende overtredingen een geldboete van 5.000 euro.
Het is anderzijds ook van belang dat na een vaststelling en sanctionering van dergelijke fundamentele inbreuk de belastingplichtige een redelijke termijn wordt toegekend om hem in staat te stellen het nodige te doen om zich in regel te stellen en er zich dus concreet van te verzekeren dat hij kan beschikken over de noodzakelijke en voldoende technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen. Om die reden wordt in de voormelde nieuwe bepaling in het tweede lid onder punt C voorzien dat een inbreuk slechts als een tweede of volgende inbreuk kan worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een a
[... 2808 more characters]
```

### e-invoicing-royal-decree-2025-07-08 p-3524c84a6cabb8144b60d526 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 13quater. De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid.".
```

### e-invoicing-royal-decree-2025-07-08 p-4867f58bde16a3b16bc21d9e (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 4.
<Opgeheven bij KB 2025-12-17/06, art. 11, 002; Inwerkingtreding : 01-01-2026>
```

### e-invoicing-royal-decree-2025-07-08 p-de072463f7d587d8321cb110 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 5. Rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, wordt aangevuld met de bepaling onder C, luidende:
" C. Non-disposition des moyens techniques permettant d'émettre et de recevoir une facture électronique structurée - 1ère infraction : 1.500 EUR
- 2ème infraction : 3.000 EUR
- infractions suivantes : 5.000 EUR "C. Het niet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen - 1ste overtreding: 1.500 EUR - 2de overtreding: 3.000 EUR
- volgende overtredingen: 5.000 EUR
Voor de toepassing van het eerste lid kan een inbreuk slechts als een tweede of volgende inbreuk worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een administratieve geldboete, door de administratie is vastgesteld.".
```

### vat-royal-decree-2025-12-17 p-6ad713955179c29b278b6615 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 9. In artikel 3, § 1, van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 18 december 2015, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 1°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2";
b) in de bepaling onder 7°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2".
```

### vat-royal-decree-2025-12-17 p-8327c79033a12f2ce2455064 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".
```

### vat-royal-decree-2025-12-17 p-1818cdd815e78e481c157441 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 11. Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
```

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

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
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-2025-12-17 p-97d4ad30523fd3fb1f7690ea (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 12. Artikel 2 van het koninklijk besluit nr. 18 van 29 december 1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde wordt vervangen als volgt:
"Art. 2. De verkoper die zich beroept op de in artikel 39, § 1, 1°, van het Wetboek bedoelde vrijstelling, neemt in de overeenkomstig de douanereglementering inzake uitvoer ingediende aangifte ten uitvoer een referentie op naar de verkoopfactuur of, bij ontstentenis van een verkoopfactuur, naar een verzendingsstuk met betrekking tot de uitgevoerde goederen dat alle gegevens van een verkoopfactuur bevat.
De in het eerste lid bedoelde verkoper legt op ieder verzoek van de ambtenaren van de administratie belast met douane en accijnzen, de factuur of het verzendingsstuk, bedoeld in het eerste lid, voor.".
```

### e-invoicing-royal-decree-2025-07-08 p-71399a57e858cec7c46288aa (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 6. Dit besluit treedt in werking op 1 januari 2026.
```

### e-invoicing-royal-decree-2025-07-08 p-537b3b9f6fbbc93c22c2d25d (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 7. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Nota's
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 3 juli 1969, Belgisch Staatsblad van 17 juli 1969;
Programmawet van 22 juni 2012, Belgisch Staatsblad van 28 juni 2012;
Wet van 17 december 2012, Belgisch Staatsblad van 21 december 2012, ed. 2;
Wet van 15 december 2013, Belgisch Staatsblad van 31 december 2013, ed. 1;
Wet van 30 juli 2018, Belgisch Staatsblad van 10 augustus 2018;
Wet van 6 februari 2024, Belgisch Staatsblad van 20 februari 2024;
Koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, Belgisch Staatsblad van 31 december 1992, ed. 4;
Koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, Belgisch Staatsblad van 18 maart 1970;
Koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, Belgisch Staatsblad van 17 juli 2012;
Koninklijk besluit van 20 juli 2000, Belgisch Staatsblad van 30 augustus 2000, ed. 1;
Koninklijk besluit van 19 december 2012, Belgisch Staatsblad van 31 december 2012, ed. 1;
Koninklijk besluit van 18 december 2015, Belgisch Staatsblad van 28 december 2015, ed. 2;
Koninklijk besluit van 15 december 2024, Belgisch Staatsblad van 24 december 2024;
Gecoördineerde wetten op de Raad van State, koninklijk besluit van 12 januari 1973, Belgisch Staatsblad van 21 maart 1973.
```

### construction-liability-insurance-act-2019 p-1ab08ef04c7d6548a44cd2fe (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 23. In artikel 2 worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 7° worden de woorden "voor Verzekeringen." vervangen door de woorden "voor Verzekeringen;";
2° het artikel wordt aangevuld met een bepaling onder 8°, luidende:
"8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.".
In artikel 3, eerste lid, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 2° worden de woorden "ingevolge de blootstelling aan wettelijk verboden producten" opgeheven;
2° het lid wordt aangevuld met een bepaling onder 9°, luidende:
"9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.".
```

### construction-liability-insurance-act-2019 p-298eb01129cc73b233636f84 (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 24. Artikel 9 van dezelfde wet wordt vervangen als volgt:
"Art. 9. In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.".
```

### construction-liability-insurance-act-2019 p-7df450e3d77f812b244fc45a (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 25. In artikel 11 van dezelfde wet worden de volgende wijzigingen aangebracht:
1° in paragraaf 3 worden de woorden "de naam van de verzekeringsonderneming van de architect, diens polisnummer evenals" opgeheven;
2° artikel 11 wordt aangevuld met een paragraaf 4, luidende:
" § 4. Wanneer het beroep van architect uitgeoefend wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, werkende vennoten, bestuurders en leden van het directiecomité hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.".
```

### ten-year-liability-insurance-act-2017 p-5be9be1bc982d0615d1d9626 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de aannemers, architecten en andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
In het geval dat er een globale verzekering wordt onderschreven voor een project, zullen alle betrokkenen, die door deze globale verzekering worden gedekt, vrijgesteld zijn van een individuele verzekering voor dat project.
```

### ten-year-liability-insurance-act-2017 p-d87a78c3d14a5479465333df (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 9.[1 In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 24, 003; Inwerkingtreding : 01-07-2018>
Hoofdstuk 4. - Tariferingsbureau
```

### ten-year-liability-insurance-act-2017 p-59a3a09c342fa6efc29dc8be (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 10.§ 1. Met het oog op het verzekeren van de dekking voor de risico's bedoeld in deze wet, kan de Koning een Tariferingsbureau oprichten dat tot taak heeft het vaststellen van de premie en van de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de reguliere markt.
Het Tariferingsbureau wordt niet beschouwd als een verzekeringstussenpersoon in de zin van artikel 5, 20°, van de wet van 4 april 2014 betreffende de verzekeringen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. [1 Het kan voorwaarden opleggen ter beperking van het risico dat de verzekeringnemer vertoont. In het geval dat het Bureau weigert een premie vast te stellen, motiveert het zijn beslissing.]1
[1 De Koning legt de voorwaarden vast voor de werking van het Bureau, hierin begrepen de wijze van risicobeheer en de verplichtingen van de verzekeringsondernemingen.]1
§ 3. Het Tariferingsbureau bestaat uit vijf leden die de verzekeringsondernemingen vertegenwoordigen, twee leden die de architecten vertegenwoordigen, twee leden die de aannemers vertegenwoordigen en één lid dat de consumenten vertegenwoordigt. De leden worden door de Koning benoemd voor een termijn van zes jaar.
Zij worden gekozen [3 uit vier lijsten, één voorgesteld door de beroepsverenigingen van de verzekeringsondernemingen, één door de verenigingen die de architecten vertegenwoordigen, één door de verenigingen die de aannemers vertegenwoordigen en één door de verenigingen die de belangen vertegenwoordigen van de consumenten]3.
De Koning benoemt, voor een termijn van zes jaar, een voorzitter die geen deel uitmaakt van voorgaande categorieën.
De Koning legt de vergoedingen vast waarop de voorzitter en de leden van het Tariferingsbureau recht hebben.
De Koning duidt eveneens voor elk lid een plaatsvervanger aan. De plaatsvervangende leden worden op dezelfde manier gekozen als de effectieve leden.
Het Tariferingsbureau kan zich laten bijstaan door deskundigen, die geen stemrecht hebben.
De minister bevoegd voor Verzekeringen kan een waarnemer in het Tariferingsbureau afvaardigen.
[2 De voorzitter en de leden van het Tariferingsbureau, alsook de personen die voor het Tariferingsbureau taken uitoefenen zijn niet aansprakelijk voor hun beslissingen, handelingen of gedragingen in de uitoefening van hun wettelijke opdrachten behalve in geval van bedrog of zware fout.]2
§ 4. Het Tariferingsbureau rapporteert jaarlijks over haar werking. Dit rapport bevat eveneens een analyse van de tariefvoorwaarden toegepast door de verzekeraars. Dit wordt onverwijld overgemaakt aan de Kamer van volksvertegenwoordigers.
[1 § 5. Tenzij de Koning er anders over beslist, oefent het Bureau zijn activiteiten uit bij het Belgisch Gemeenschappelijk Waarborgfonds, bedoeld in artikel 19bis-2 van de wet van 21 november 1989 betreffende de verplichte aansprakelijkheidsverzekering inzake motorrijtuigen.".
§ 6. Het Bureau stelt zijn huishoudelijk reglement op en onderwerpt het aan de goedkeuring van de minister.
§ 7. Het Tariferingsbureau vertrouwt het beheer van de door hem getarifeerde risico's toe aan een of meer verzekeringsondernemingen die lid zijn van de Compensatiekas bedoeld in artikel 10/1.]1
----------
(1)<W 2018-07-30/47, art. 97, 002; Inwerkingtreding : 15-09-2018>
```

### ten-year-liability-insurance-act-2017 p-39c70c9b6991eb3d2e283cd4 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 4. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, evenals zijn aangestelden en onderaannemers.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefenen, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon in het kader van de uitoefening van het beroep van architect, van aannemer of van andere dienstverlener in de bouwsector.
Hoofdstuk 3. - Verplichting tot verzekering
```

### ten-year-liability-insurance-act-2017 p-1ae061e0838f27ad45322ee4 (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 5. Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3.
```

### ten-year-liability-insurance-act-2017 p-bcb68c6c6370f5c37696ad56 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 6. In de verzekeringsovereenkomst mag de dekking van de aansprakelijkheid bedoeld in artikel 3, per schadegeval, voor het totaal van de materiële en immateriële schade niet lager zijn dan :
1° 500 000 euro, ingeval de waarde van de wederopbouw van het gebouw bestemd voor bewoning 500 000 euro overstijgt;
2° de waarde van de wederopbouw van de woning, indien de waarde van de wederopbouw van het gebouw bestemd voor bewoning minder bedraagt dan 500 000 euro.
De bedragen bedoeld in het eerste lid zijn gekoppeld aan de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval.
```

### ten-year-liability-insurance-act-2017 p-51e5a2e95055e78541b07969 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
Hoofdstuk 2. - Toepassingsgebied
```

### ten-year-liability-insurance-act-2017 p-dacbaa59b1ff199b163302fa (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 2.Voor de toepassing van deze wet wordt verstaan onder:
1° aannemer: iedere natuurlijke of rechtspersoon, die zich er toe verbindt om voor rekening van een ander en tegen rechtstreekse of onrechtstreekse vergoeding, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
2° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect wanneer zijn tussenkomst wettelijk verplicht is krachtens artikel 4 van dezelfde wet en voor zover zijn of haar activiteit betrekking heeft op in België uitgevoerde werken en geleverde prestaties;
3° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, immateriële prestaties te verrichten die betrekking hebben op een bepaald onroerend werk op woningen die in België gelegen zijn. Het betreft onroerende werken waarvoor de tussenkomst van de architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
4° woning: gebouw bestemd voor bewoning;
Hieronder wordt verstaan een gebouw of het gedeelte van een gebouw, inzonderheid een eengezinswoning of een appartement, dat van bij de aanvang van de onroerende werken wegens zijn aard uitsluitend of hoofdzakelijk is bestemd voor bewoning door een gezin of door een alleenstaande, en waar de verschillende gezinsactiviteiten worden uitgeoefend.
Zijn geen woning in de zin van deze omschrijving: de kamers in gemeenschappelijke gebouwen, d.w.z. de gebouwen waarvan ten minste één woonplaats of een sanitair lokaal wordt gebruikt door meerdere personen die onderling geen familiale band met elkaar hebben.
De Koning kan specifieke vormen van bewoning uitsluiten van het begrip woning.
5° [1 verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6°, en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;]1
[1 6° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
7° de minister: de minister bevoegd [2 voor Verzekeringen;]2]1
[2 8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.]2
----------
(1)<W 2018-07-30/47, art. 96, 002; Inwerkingtreding : 15-09-2018>
(2)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-ed06e887faccc786deb35a7d (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 3.Voor de toepassing van deze wet wordt met verzekering van de tienjarige burgerlijke aansprakelijkheid bedoeld, de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels [1 ...]1;
3° de schade van esthetische aard;
4° de zuivere immateriële schade;
5° de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;
6° de schade ingevolge niet-accidentele pollutie;
7° de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;
8° de materiële en immateriële schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval;
[1 9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.]1
De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
----------
(1)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-fad626b986c95ac0bc2691fa (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 20/1. [1 Deze wet wordt ook "Wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector" genoemd.]1
----------
(1)<Ingevoegd bij W 2019-05-09/16, art. 29, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-9f11a10424ff3fdb970c429d (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 21.De bepalingen van deze wet en van haar uitvoeringsbesluiten zijn van toepassing op de verzekeringsovereenkomsten onderschreven vanaf de inwerkingtreding van deze wet en van haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de formele aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en van haar uitvoeringsbesluiten ten laatste op de datum van wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet.
[1 Gedurende een jaar te rekenen vanaf de inwerkingtreding van deze wet, is indien het gaat om een overeenkomst als bedoeld bij artikel 1 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, de wet van toepassing op onroerende werken voor dewelke de aanvraag tot stedenbouwkundige vergunning later valt dan de inwerkingtreding van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 30, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-cfb8434f6b28a7693cba052f (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 22. Met uitzondering van artikel 10 dat in werking treedt op 1 december 2017, treedt deze wet in werking op 1 juli 2018.
```

### ten-year-liability-insurance-act-2017 p-64f0c51dda17d33bd532aaa8 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers : (www.dekamer.be) Stukken : 54-2412 (2016/2017) Integraal Verslag : 11 mei 2017.
```

### construction-works-royal-decree-1960-05-30 p-c474b06adb60ed23f2a2ad83 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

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
Dossiernummer : 1960053001
Naar boven
Naar boven
```

### construction-works-royal-decree-1960-05-30 p-a53ac31fc13dec29f4f3b1f5 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Titel
1960053001
30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken(NOTA : Raadpleging van vroegere versies vanaf 01-06-2026 en tekstbijwerking tot 01-06-2026)
Publicatie: 3 juni 1960
Nummer: 1960053001
bladzijde: 4183
Dossiernummer: 1960-05-30/01
Inwerkingtreding : 3 juni 1960
1 gearchiveerde versie
```

### construction-works-royal-decree-1960-05-30 p-f35ed04b5c8416c6b4d1eb87 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Inhoudstafel
```

### construction-works-royal-decree-1960-05-30 p-786add300069e82447109033 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 2. In de door artikel 5, 2° lid, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken bepaalde gevallen moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt.
Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid, inzonderheid in de gevallen voorzien (in de artikelen 24, § 1, 1° en 25 van de arbeidswet van 16 maart 1971) moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken. <KB 20-05-1980, art. 2>
```

### construction-works-royal-decree-1960-05-30 p-df5fbebc44bc66b44d5a9b63 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Onverminderd de plichten welke de ambtenaren van de gerechtelijke politie zijn opgelegd, worden er mede belast te waken over de naleving van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en de inbreuken er op vast te stellen :
a) de sociale inspekteurs en kontroleurs van het Ministerie van Arbeid;
b) het personeel van de Rijkswacht;
c) de ambtenaren en agenten van de plaatselijke politie.
```

### construction-works-royal-decree-1960-05-30 p-a8ec6fa2ded1b9f9630fcd8f (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Aanhef
Gelet op de wet van 6 april 1960, betreffende de uitvoering van bouwwerken, inzonderheid op de artikelen 3, 5 en 6;
.....
Op de voordracht van Onze Minister van Arbeid,
.....
```

### construction-works-royal-decree-1960-05-30 p-0b8d738afd672004d74faf9d (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :1bis
```

### construction-works-royal-decree-1960-05-30 p-00683501716cb6211dd8b5f2 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1960/05/30/1960053001/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### social-security-act-1969 p-b0d297c1dd06f51a184825ca (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 22quater.<ingevoegd bijW 2008-12-22/32, art. 71; Inwerkingtreding : 01-01-2009> [1 Wanneer een sociaal controleur, inspecteur of een officier van gerechtelijke politie]1 vaststelt dat een werkgever de onmiddellijke aangifte van tewerkstelling bedoeld bij het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, voor een bepaalde werknemer niet heeft gedaan, brengt hij de Rijksdienst voor sociale zekerheid daarvan in kennis, volgens de nadere regels bepaald door de Rijksdienst.
Op deze basis bepaalt de Rijksdienst voor sociale zekerheid ambtshalve, in de vorm van een rechtzetting, het bedrag van een solidariteitsbijdrage berekend op een forfaitaire basis gelijk aan het drievoud van de basisbijdragen op het gemiddeld minimum maandinkomen bedoeld in artikel 3, eerste lid, van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.
Het aldus berekend bedrag mag niet kleiner zijn dan 2 500 euro. Dit bedrag is gekoppeld aan het gezondheidsindexcijfer van de maand september 2008 (111,15).
In afwijking van het tweede lid, moet de werkgever die de materiële onmogelijkheid om de voltijdse arbeidsprestaties uit te voeren inroept, de elementen overleggen die het mogelijk maken de door de werknemer werkelijk uitgevoerde prestaties vast te stellen. Het bedrag van de solidariteitsbijdrage wordt dan verhoudingsgewijs verminderd.
Het bedrag van de solidariteitsbijdrage wordt verminderd met de bijdragen verschuldigd voor de daadwerkelijk aangegeven prestaties van de betrokken werknemer.
Dit bedrag moet worden aangerekend op het kwartaal tijdens hetwelk de prestaties van de werknemer werden vastgesteld.
Het bedrag van de aldus vastgestelde schuldvordering wordt aan de werkgever meegedeeld per aangetekende brief.
----------
(1)<W 2009-12-23/04, art. 63, 039; Inwerkingtreding : 01-01-2010>
```

### social-security-act-1969 p-a8b14b157371f09d0516f504 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 23. § 1.De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden.
Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne.
§ 2. Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij § 3. (De Koning kan de werkgevers of bepaalde categorieën van werkgevers verplichten een deel van de verschuldigde bijdragen, op een door Hem te bepalen wijze, als voorschot te storten vóór de driemaandelijkse vervaldag. De modaliteiten van berekening van het voorschot kunnen verschillen volgens de categorie waartoe de werkgevers behoren of volgens hun activiteit.) <W 1989-07-06/30, art. 20, 003; Inwerkingtreding : 01-04-1990>
§ 3.(Een gedeelte van (8,75 pct.) begrepen in de bij letter f, 1°, van § 2 van artikel 17 bedoelde bijdrage van (14,75 pct.) wordt slechts jaarlijks op de door de Koning bepaalde datum gestort. <M.B. 9-03-1977, art. 2>
De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:
a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;
b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comités.) <W 26-03-1970, art. 23>
```

### social-security-act-1969 p-cc097c730202681e7bde402c (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 24. De door de werkgevers voor het nakomen van hun verplichtingen jegens de Rijksdienst voor maatschappelijke zekerheid aan te wenden wijze van betaling wordt bij koninklijk besluit vastgesteld.
```

### social-security-act-1969 p-b5837831c730289f5e058f5b (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 17. De bijdragevoeten en de grenzen ten belope waarvan het loon van de werknemer in aanmerking komt voor de berekening ervan, worden vastgesteld op de volgende wijze:
§ 1. Ten aanzien van de werknemersbijdrage:
1° indien het een handarbeider betreft:
a)(5,75 pct. van het bedrag van zijn loon bestemd voor de rust- en overlevingspensioenregeling voor werknemers; deze bijdragevoet wordt vanaf 1 juli 1970 op 6 pct. gebracht) <W 23-12-1969, art. 2, 1°>
b)(1,10 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling van de verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 1°> <W 08-08-1980, art. 124>
c)(1,20 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 2°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(1,80 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging) <W 20-12-1974, art. 51, 1°>
2° indien het een hoofdarbeider betreft:
a)(5,75 pct. van het bedrag van zijn tot (34 500) frank per maand begrensd loon, bestemd voor de rust- en overlevingspensioenregeling voor werknemers.) <KB 24-12-1980, art. 1, 2° en 3°>
Deze bijdragevoet wordt op 6 pct. gebracht vanaf 1 juli 1975. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 3°> <KB 24-12-1980, art. 1, 2° en 3°>
b)(0,70 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 2°> <W 08-08-1980, art. 124>
c)(1,20 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit. <W 24-12-1974, art. 2, 5°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(1,80 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)). <W 20-12-1974, art. 51, 2°>
§ 2. Ten aanzien van de werkgeversbijdrage:
1° voor de tewerkstelling van een handarbeider:
a)(7,50 pct. van het bedrag van zijn loon bestemd voor de rust- en overlevingspensioenregeling voor werknemers; deze bijdragevoet wordt vanaf 1 juli 1970 op 8 pct. gebracht) <W 23-12-1969, art. 4, 1°>
b)(1,80 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling van de verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt, vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 3°> <W 08-08-1980, art. 124>
c)(1,70 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 7°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(3,75 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)) <W 20-12-1974, art. 51, 3°>
e)(7,75 pct. van het bedrag van zijn loon, bestemd voor de regeling van de kinderbijslag voor werknemers;) (...) <W 05-01-1976, art. 107> <KBN131 30-12-1982, art. 11>
```

### social-security-act-1969 p-559b6ef63bb67b0fb5541810 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
f)(14,75 pct.) van het bedrag van zijn loon, bestemd voor de jaarlijkse vakantie van de werknemers <KB 09-03-1977, art. 1>
2° voor de tewerkstelling van een hoofdarbeider:
a)(8 pct. van het bedrag van zijn tot (34 500) frank per maand begrensd loon, bestemd voor de rust- en overlevingspensioenregeling voor werknemers. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 9°> <KB 24-12-1980, art. 1, 2° en 3°>
b)(1,80 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt, vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 5°> <W 08-08-1980, art. 124>
c)(1,70 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981) op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 11°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(3,75 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)) <W 20-12-1974, art. 51, 4°>
e)(7,72 pct. van het bedrag van zijn loon, bestemd voor de regeling van de kinderbijslag voor werknemers;) (...) <W 05-01-1976, art. 107> <KBN131 30-12-1982, art. 11>
De bijdrage van de werkgever wordt berekend op het geheel van de voor elke categorie van werknemers uitbetaalde lonen.
§ 3. Voor de inning van de bijdragen verschuldigd voor de handarbeiders en bestemd voor de rust- en overlevingspensioenregeling, kan de Koning, ten vroegste met ingang van 1 januari 1974, een loongrens invoeren welke gelijk is aan degene die op dat ogenblik van kracht is voor de hoofdarbeiders. Deze grens kan jaarlijks door de Koning worden aangepast, rekening houdend met de evolutie van de werkelijke lonen.
§ 4. De Koning kan bij een in Ministerraad overlegd besluit en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de grenzen van 16 375 frank en 27 075 frank vastgesteld in de artikelen 15 en 17, eenmaken door de eerste van deze grenzen te brengen tot het bedrag van de tweede.
Wanneer de Koning gebruik maakt van deze macht kan Hij, door hetzelfde besluit, de percentages verminderen, van de bijdragen die op de aldus verhoogde grens worden berekend) <W 24-12-1974, art. 2, 13°>
(§ 5. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, volledig of gedeeltelijk vrijstellen van één of meerdere bijdragen bedoeld bij § 2, 1°, van dit artikel.) <W 2007-04-27/35, art. 43, 031; Inwerkingtreding : 01-04-2007>
```

### social-security-act-1969 p-4d4abcb6c44a7d59ff4c1d85 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 18. De bijdragen worden berekend zonder dat rekening wordt gehouden met frankgedeelten van minder dan vijftig centiemen.
Frankgedeelten van vijftig centiemen of meer worden voor één frank gerekend.
De afronding op een frank naar boven of naar beneden geschiedt op het gezamenlijk te storten bedrag.
Afdeling 2. - Verdeling.
```

### social-security-principles-act-1981 p-06b89f17a6307951b405bd32 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 38.<KBN96 28-09-1982, art. 1>
§ 1.
De sociale zekerheidsbijdragen worden berekend op grond van het volledig loon van de werknemer, bedoeld bij artikel 23.
[60 De bijdragen bedoeld in artikel 38, § 3, 1° of 2° of 3°, en § 3bis, zijn niet verschuldigd op het deel van het basisloon dat een grensbedrag per kwartaal overschrijdt. Dit grensbedrag wordt verhoogd met 2 % voor elke verhoging van de loongrenzen bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ten gevolge van de koppeling aan de index zoals bedoeld in artikel 2, § 2, derde lid, van voornoemde wet van 20 december 1999, met ingang van het kwartaal dat volgt op het kwartaal waarin deze loongrenzen verhoogd worden of, indien deze verhoging samenvalt met het begin van een kwartaal, met ingang van dat kwartaal.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, wat wordt begrepen onder het begrip basisloon en legt eveneens het grensbedrag vast.
In geval voornoemde overschrijding een gevolg is van meerdere tewerkstellingen, zoals bepaald in artikel 2, eerste lid, 1°, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, bij eenzelfde werkgever, wordt het grensbedrag evenredig verdeeld over de tewerkstellingen volgens de verhouding van het basisloon van de tewerkstelling in het kwartaal en het totale basisloon van al de tewerkstellingen van de werknemer samen over het kwartaal.]60
[63 De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002.]63
§ 2.
De bijdragevoeten van de werknemersbijdragen worden vastgesteld als volgt :
1° (7,5 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) rust- en overlevingspensioenregeling van de werknemers; (Voor mijnwerkers en ermee gelijkgestelden tewerkgesteld in de ondergrond van de mijnen of steengroeven met ondergrondse winning wordt deze bijdragevoet op 8,50 pct. gebracht;) <KBN214. 30-9-1983, art. 1, 1°> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
2° 1,15 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen); (Voor mijnwerkers en ermee gelijkgestelden wordt deze bijdragevoet op 0,15 pct. gebracht;) <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
3° 0,87 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling inzake arbeidsvoorziening en werkloosheid; <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
4° (3,55 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging). <W 1992-06-26/30, art. 11, 023; Inwerkingtreding : 01-07-1992> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
(5° 1,00 pct. van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden;) <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
§ 3.
De bijdragevoeten van de werkgeversbijdragen worden vastgesteld als volgt :
1° [22 Een basiswerkgeversbijdrage van 24,92 % is verschuldigd voor alle werknemers met uitzondering van de werknemers bedoeld in de bepalingen onder 2° en 3° hieronder.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2° van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken.]22
2° [22 Voor de werknemers die tewerkgesteld zijn door een private persoon die een instelling voor onderwijs, een dienst voor school- en beroepsoriëntering of een psycho-medisch-sociaal centrum inricht en die niet met eigen middelen worden betaald, of die deel uitmaken van het academisch personeel van een universiteit, of die tewerkgesteld zijn door het Rijk, de Gemeenschappen, de Gewesten, alsmede de instellingen van openbaar nut en de autonome overheidsbedrijven die er van afhangen, met uitzondering van de autonome overheidsbedrijven bedoeld in artikel 1, § 4, van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, is een basiswerkgeversbijdrage van 24,82 % verschuldigd.
Indien zij evenwel vallen onder de toepassing van de artikelen 7, 8, 9 of 11 tot 14 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en zij vastbenoemd zijn of in sta-tutair verband werken, is een basiswerkgeversbijdrage verschuldigd van 17,82 % .
```

### social-security-principles-act-1981 p-ad8c4ad75043c7a378639488 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Hetzelfde percentage is van toepassing voor de personen die voldoen aan de voorwaarden van artikel 4 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
3° [22 Voor de werknemers die tewerkgesteld zijn door de provinciale en plaatselijke besturen die [34 ...]34, is een ba-siswerkgeversbijdrage van 23,07 % verschuldigd.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
4° [22 Voor de toepassing van de bepalingen onder 1°, 2° en 3° in fine worden de overeenkomstige bijdragevoeten als volgt bepaald :
Pensioenen : 8,86 %
ZIV-uitkeringen : 2,35 %
Werkloosheid : 1,46 %
Gezondheidszorg : 3,80 %
Beroepsziekten : 1,00 %
Arbeidsongevallen : 0,30 %;]22
5° [34 0,17 % van het bedrag van het loon van de werknemer bestemd voor de regeling van de beroepsziekten in de overheidssector; deze bijdrage bedoeld bij artikel 56, 3°, van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970, is verschuldigd door elke werkgever bedoeld bij artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De door het eerste lid bedoelde werkgeversbijdrage is niet verschuldigd voor de personen, bedoeld bij de artikelen 17 en 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]34
6° [22 ...]22;
7° [22 ...]22;
8° wat de handarbeiders (en de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken) betreft, (16,27) pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt. <W 2001-05-22/36, art. 9, 050; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/58, art. 9, 052; Inwerkingtreding : 01-01-2003> <W 2002-12-04/31, art. 174, 058; Inwerkingtreding : 01-07-2003>
[26 Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :
- 16,10 pct. vanaf het 2de kwartaal 2015;
- 15,92 pct. vanaf het 1ste kwartaal 2016;
- 15,88 pct. vanaf het 1ste kwartaal 2017;
```

### social-security-principles-act-1981 p-b887e2b013bf7a148b829bc9 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
- 15,84 pct. vanaf het 1ste kwartaal 2018.]26
[11 De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze [49 mits aan de volgende cumulatieve voorwaarden is voldaan:
1° de totale nominale waarde van de maatregelen die zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020 betreffende de tijdelijke kaderregeling inzake staatssteun ter ondersteuning van de economie vanwege de huidige COVID-19-uitbraak, laatstelijk gewijzigd op 28 januari 2021, onder het algemene plafond van 1,8 miljoen euro per onderneming blijft;
2° de onderneming is op 31 december 2019 geen "onderneming in moeilijkheden" in de zin van artikel 2, punt 18, van Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard.]49.]11
[49 In afwijking van paragraaf 3, 2°, kan de vervanging van het bijdragepercentage worden toegekend aan micro- of kleine ondernemingen in de zin van bijlage I bij Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 die op 31 december 2019 reeds in moeilijkheden verkeerden, op voorwaarde dat zij niet het voorwerp uitmaken van een collectieve insolventieprocedure overeenkomstig boek XX van het Wetboek van economisch recht en geen reddingssteun hebben ontvangen waarvoor de lening niet is terugbetaald of de garantie niet is vrijgegeven tegen 15 juni 2021, noch herstructureringssteun waarvoor het plan niet is voltooid tegen 15 juni 2021.
Voor de werkgevers voor wie de toepassing van het derde lid leidt tot een vermindering van de bijdragen met een bedrag dat, opgeteld bij de bedragen van de maatregelen die reeds zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020, gelijk is aan of groter is dan het algemene plafond bedoeld in het derde lid, 1°, worden de percentages van 5,57 p. c. en 0,00 p.c. verhoogd tot respectievelijk 15,84 p.c. en 10,27 p.c. voor de beloningen die, indien de in het eerste en tweede lid bedoelde bijdragepercentages waren toegepast, hoger zouden liggen dan de loonmassa waarvan is uitgegaan voor de berekening van het algemene maximum van 1,8 miljoen euro.
De krachtens het vorige lid verschuldigde bedragen worden aan de Rijksdienst betaald uiterlijk op de dertigste dag na de bekendmaking in het Belgisch Staatsblad van de wet van 23 november 2021 houdende wijziging van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voorvloeit, gecoördineerd op 3 juni 1970 en tot wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.]49
9° [12 1,60 procent van het bedrag van het loon van de werknemer; deze bijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers voor wie hij onder de toepassing van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971, valt [13 , met uitzondering van :
1° de gesubsidieerde contractuelen bedoeld in hoofdstuk II van titel III van de programmawet van 30 december 1988;
2° de gesubsidieerde contractuelen bedoeld in het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
3° de contractuele werknemers ter vervanging van ambtenaren die genieten van de onderbreking van de beroepsloopbaan ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de contractuele werknemers bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de contractuele werknemers tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn.]13
Van deze bijdrage zijn vrijgesteld de werkgevers die gemiddeld minder dan 10 werknemers tewerkstelden gedurende een te bepalen referteperiode
Deze referteperiode en de wijze waarop het gemiddelde van de tijdens deze referteperiode tewerkgestelde werknemers wordt berekend, worden bepaald door de Koning.
Evenmin is de bijdrage van 1,60 procent van het bedrag van het loon van de werknemers, verschuldigd door de Fondsen voor bestaanszekerheid die, vóór 30 september 1983, lonen uitbetaalden als derde betalers in toepassing van artikel 43 van de wet van 27 juni 1969 en die het voordeel, voorzien in artikel 35 van de wet van 29 juni 1981, niet genoten.
De opbrengst van de bijdrage van 1,60 procent wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.
Voor de toepassing van dit punt van het huidige lid, wordt onder werknemers verstaan de werknemers verbonden door een arbeidsovereenkomst alsmede de erkende leerlingen en de werknemers die uitsluitend aan de sector der geneeskundige verzorging onderworpen zijn. Bij het bepalen van het aantal werknemers dienen ook begrepen te worden de werknemers wiens arbeid geschorst is om een wettige oorzaak overeenkomstig de bepalingen van titel I, hoofdstuk III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, met uitzondering van de werknemers in volledige beroepsloopbaanonderbreking.
10° 1,00 procent van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden.
```

### social-security-principles-act-1981 p-860b323202ab71e1337e612e (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
[22 11° 1,40 % van het bedrag van het loon van de werknemer; deze bijzondere bijdrage is verschuldigd door elke werkgever voor de werknemers die beantwoorden aan de criteria van de bepaling onder 2°, lid 2.]22
Met uitzondering van 9° bepaalt de Koning voor de toepassing van lid 1 wat onder " werknemers " wordt verstaan.]12
[18 ...]18
(§ 3bis.
(Er wordt een loonmatigingsbijdrage ingevoerd die gelijk is aan de som van 5,67 % van het bedrag van het loon van de werknemer en 5,67 % van het bedrag van de [31 verschuldigde basiswerkgeversbijdrage]31.) <W 1988-12-30/31, art. 12, 014; Inwerkingtreding : 01-01-1989>
[31 Het percentage verkregen overeenkomstig het eerste lid wordt verhoogd met 0,40 pct. indien de werknemer [45 die niet valt onder categorie 1 of categorie 3 zoals bepaald bij artikel 330 van de programmawet (I) van 24 december 2002]45 onder de toepassing valt van de wetten op de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.]31
[45 Voor de categorieën 1 en 3 zoals bepaald in artikel 330 van de programmawet (I) van 24 december 2002 wordt de loonmatigingsbijdrage vastgesteld op de som van 4,27 % van het bedrag van het loon van de werknemer en 4,27 % van het bedrag van de verschuldigde basiswerkgeversbijdrage vanaf 1 januari 2018.]45
(De loonmatigingsbijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers op wie één van de onder § 2, 1° tot 4°, vermelde bijdragen van toepassing is, met uitsluiting evenwel van de werknemers of personeelsleden die rechtstreeks ten laste van de Rijksbegroting worden bezoldigd. De Koning kan bij in Ministerraad overlegd besluit, en na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, ook andere werknemers uitsluiten onder de voorwaarden die Hij bepaalt of in bijzondere berekeningsmodaliteiten voorzien van de bijdrage die door de werkgevers voor bepaalde werknemers verschuldigd is.) <W 1988-12-30/31, art. 13, 014; Inwerkingtreding : 01-01-1989>
(In afwijking van het [45 vierde]45 lid, is de loonmatigingsbijdrage eveneens verschuldigd door de universitaire instellingen bedoeld in artikel 25 van de wet van 27 juli 1971 op de financiering en de controle van de universitaire instellingen, en door de instellingen bedoeld in artikel 46 van dezelfde wet, voor al hun personeelsleden.
(De Koning stelt, bij in Ministerraad overlegd besluit en, na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, de bijzondere berekeningsmodaliteiten van de loonmatigingsbijdrage vast, verschuldigd aan de Rijksdienst voor Sociale Zekerheid voor het personeel bedoeld in het vorige lid.)) <W 1988-12-30/31, art. 14, 014; Inwerkingtreding : 01-01-1989> <KBN501 1986-12-31/48, art. 2, 011>
De loonmatigingsbijdrage is eveneens verschuldigd door [20 HR Rail]20 voor haar personeelsleden die niet beoogd worden bij het vorige lid. <KB 2004-10-18/32, art. 23, 062 ; Inwerkingtreding : 01-01-2005>
(De opbrengst van de loonmatigingsbijdrage wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.) <KB 1997-08-08/42, art. 10, 037; Inwerkingtreding : 01-07-1997>
(Voor de aangeslotenen bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten worden onder de verschuldigde werkgeversbijdragen eveneens begrepen [23 ...]23 de bijdrage voor beroepsziekten, bedoeld bij artikel 18bis van [23 het koninklijk besluit van 25 oktober 1985, tot uitvoering van hoofdstuk I, sectie 1, van de wet van 1 augustus 1985 houdende sociale bepalingen]23.) <W 1989-07-06/30, art. 6, 016; Inwerkingtreding : 01-01-1987>
[31 Voor de toepassing van deze paragraaf worden de bijdrage als bedoeld in § 3, eerste lid, 9°, en de bijdrage voor de sluiting van ondernemingen toegevoegd aan de basiswerkgeversbijdrage.]31 [45 Het verminderde percentage als bedoeld in het derde lid is niet van toepassing op deze bijdragen.]45
[23 ...]23.
(...) <Lid opgeheveben bij W 2001-07-19/38, art. 12, 051; Inwerkingtreding : 28-07-2001>
(§ 3ter.
[16 A.]16 (Met ingang van 1 januari 1989 wordt een bijzondere bijdrage ingevoerd, die gelijk is aan (8,86) pct. en berekend wordt op alle stortingen die door de werkgevers worden verricht om aan hun personeelsleden of aan hun rechtverkrijgende(n) buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood te verlenen. <W 1992-06-26/30, art. 57, 023; Inwerkingtreding : 01-07-1992>
Worden van de inningsgrondslag van de bijzondere bijdrage van [17 8,86 pct]17 uitgesloten :
1° het persoonlijk aandeel dat door de werknemer wordt betaald voor de samenstelling van buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood;
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### decree-law-1944-12-28-social-security-workers-fr p-12b2555e2867fd05ad9698a0 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 2. (abrogé) <L 27-06-1969, art. 50, 1°>
```

### decree-law-1944-12-28-social-security-workers-fr p-cf85679bcf39073977dd561e (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 3.[1 § 1er. Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. visée par l'article 38, § 3, 8°, de la loi du 29 juin 1981 établissant les principes généraux de la sécurité sociale des travailleurs salariés, n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi. Toutefois, le Roi peut, sur proposition de la commission paritaire compétente, prévoir d'autres modalités de versement pour une part de 8 p.c. comprise dans ces 10,27 p.c.
Il peut aussi, sur proposition de la commission paritaire compétente, décider que cette part de 8 p.c. de la cotisation sera versée à un organisme autre que l'Office national de sécurité sociale.
La cotisation de 16,27 p.c. susvisée est versée directement par l'employeur à la Caisse nationale de vacances pour l'industrie diamantaire pour ce qui concerne les travailleurs de l'industrie et du commerce du diamant.
§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:
a) de 8,27 p.c. lorsqu'une part de 8 p.c. est versée par l'employeur à un organisme autre que l'Office national de sécurité sociale conformément à un autre arrêté royal pris en exécution de l'article 3, § 1er, alinéa 2;
b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971, suivant l'affectation donnée selon cet article, à la cotisation versée au Fonds de sécurité d'existence;
c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;
d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018.
§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine.]1
----------
(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>
```

### decree-law-1944-12-28-social-security-workers-fr p-0ab24d4b209466e0e18d27b6 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 4.
<Abrogé par L 2023-11-05/04, art. 14, 069; En vigueur : 01-04-2015>
```

### e-invoicing-royal-decree-2025-07-08 p-cb2e19b764a62a143df717d4 (cited by lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 13ter. De belastingplichtige die er overeenkomstig artikel 53, § 2bis, eerste lid, van het Wetboek toe gehouden is een gestructureerde elektronische factuur uit te reiken, reikt die factuur uit:
1° in overeenstemming met de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU zoals geconcretiseerd in het formaat Peppol BIS in de UBL-versie;
2° via het Peppol-transmissienetwerk.
In afwijking van het eerste lid en overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek, mag de in het eerste lid bedoelde belastingplichtige, mits akkoord tussen de betrokken partijen, een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en desgevallend op enigerlei andere digitale wijze dan via een in het eerste lid, 2°, bedoeld transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU.
```

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (context by lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (context by lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 10. § 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
§ 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```


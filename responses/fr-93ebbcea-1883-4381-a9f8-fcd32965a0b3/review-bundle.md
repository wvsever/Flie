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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-99e8ade9-067c-49b8-9429-8d0eca0867d0

- inputSha256: `479a71c698cbc2fc84d35bfa32cdb19fd21d42c913cccf8221e252a739fa7b2c`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-fcdb6e0f72954cda261128b9 (context), vat-code-art-53/p-913fbbb3f03d7512a8f70c40 (cited), vat-code-art-53/p-9c6d0e72f87b0086e89bbd48 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (cited), vat-code-art-53/p-6e56090e44a1729b2f6b7b43 (context), vat-code-art-53/p-e98394d3092186eec0c55e8e (context), vat-code-art-53/p-f4bce07e4d4a1e9671870154 (cited), vat-code-art-53/p-357ac86d2ae359237d293e2f (context), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99e8ade9-067c-49b8-9429-8d0eca0867d0","kind":"amendment","title":"VAT Code art. 53, § 2bis amended on 20 February 2026 (Act of 10 February 2026, art. 4): parties may agree to deviate from the King's structured e-invoice standards if they respect 'the European e-invoicing standard and its list of syntaxes under Directive 2014/55/EU', where the text in force from 1 January 2026 named EN 16931-1 and CEN/TS 16931-2; art. 4 also deleted 'of 3°' (VAT numbers under art. 50, § 1, first paragraph, 3°) from the first paragraph, 1°, a) and the fifth paragraph, which the second FisconetPlus copy of the 20 February 2026 text still shows","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-913fbbb3f03d7512a8f70c40","quote":"op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-e4fca6f1cff90b5854bc330c","quote":"§ 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen"},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-f4bce07e4d4a1e9671870154","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°,moet meedelen"},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-913fbbb3f03d7512a8f70c40","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen"},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is"},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het eerste lid, 1°, a), worden de woorden \"of 3° \" opgeheven;"},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het vijfde lid, worden de woorden \"of 3° \" opgeheven;"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;"}],"actor":{"text":"A Belgian-established taxable person bound to issue structured electronic invoices under art. 53, § 2bis, and its customer.","evidenceIds":["e2"]},"action":{"text":"May agree with the customer to deviate from the King's standards only if the invoice respects the European e-invoicing standard and its list of syntaxes under Directive 2014/55/EU (from 20 February 2026); from 1 January 2026 until then the text named EN 16931-1 and CEN/TS 16931-2.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 4, 1° and 3° of the Act of 10 February 2026 delete the words 'of 3°' in the first paragraph, 1°, a) and in the fifth paragraph of § 2bis, so from 20 February 2026 item a) covers only taxable customers that must give a VAT number under art. 50, § 1, first paragraph, 1°. Item b), which the Act did not change, still covers a VAT unit one of whose members must give its sub-VAT number under art. 50, § 1, first paragraph, 6°. The first FisconetPlus copy of the 20 February 2026 text shows this; the second copy of the same date still reads '1° of 3°', like the 1 January 2026 text, and is not up to date on this point.","evidenceIds":["e5","e6","e7","e9","e10","e11"]}],"exceptions":[{"text":"The same amendment added the exception for recipients technically unable to receive a structured e-invoice (covered by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1).","evidenceIds":["e8"]}],"timing":[{"text":"§ 2bis applies from 1 January 2026 (Act of 6 February 2024, art. 3); the deviation wording changed on 20 February 2026 (Act of 10 February 2026, arts. 4 and 11).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69. Passages cited: p-72f5aef3b5b710f5b8d1cbdc and p-f4bce07e4d4a1e9671870154 (two copies dated 20.02.2026), p-913fbbb3f03d7512a8f70c40 (version from 1 January 2026), history lines p-c9b411e2e9d0e3a98e4a8e2c and p-e4fca6f1cff90b5854bc330c.","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The two FisconetPlus copies of the 20 February 2026 text differ in '1°' against '1° of 3°'. The archived Justel text of the Act of 10 February 2026 (vat-act-2026-02-10, art. 4, 1° and 3°) settles it: 'of 3°' was deleted, so the first copy is right. What art. 50, § 1, first paragraph, 3° covers was not read here.","For Flie: Peppol BIS Billing 3.0 is an EN 16931 syntax binding; a deviation agreement is the company's choice, not Flie's. Flie should keep producing EN 16931-conformant UBL.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vat-act-2026-02-10 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: item b) on VAT units is now stated next to item a)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-20","evidenceIds":["e3"],"note":"Start of the version of Art. 53 of the VAT Code that this record describes (Act of 10 February 2026). An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc71d830-9345-43a8-a665-f3b2988b97d0

- inputSha256: `6e0e15544afc9c4df363c11e4039e1d736d375656a1c1083942a5d9b84871c29`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-930807156088e5c12bd18567 (context), vat-code-art-53/p-4d2f6444f87e62a8312e3cf7 (cited), vat-code-art-53/p-64c2b918c9e2b7746d02a419 (cited), vat-code-art-53/p-fe67593fad1c912f204d1f6e (context), vat-code-art-53/p-7545645b3a82de6399955b74 (context), vat-code-art-53/p-c41820fd4d83f899da6a783e (cited), vat-code-art-53/p-d17f60cff0e425de42b80a04 (context), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (context), vat-code-art-53/p-6e56090e44a1729b2f6b7b43 (cited), vat-code-art-53/p-c452a7e9bffeeb8ff7462713 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc71d830-9345-43a8-a665-f3b2988b97d0","kind":"obligation","title":"VAT Code art. 53, § 1 (FisconetPlus text from 20 February 2026): a taxable person with any right to deduct files a declaration when its activity starts, changes or stops, files a monthly VAT return (operations of the previous month, VAT due, deductions and revisions) and pays the VAT due within the filing period; small-enterprise-scheme taxable persons only file the start, change and stop declaration","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"De belastingplichtige, met uitzondering van degene die geen enkel recht op aftrek heeft, is gehouden :"},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van zijn werkzaamheid;"},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"iedere maand een aangifte in te dienen waarin hij vermeldt :"},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"het bedrag der in dit Wetboek bedoelde handelingen die hij heeft verricht of die aan hem werden verstrekt gedurende de vorige maand in het kader van zijn economische activiteit;"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen;"},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"3° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 2° voorgeschreven aangifte."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"In afwijking van het eerste lid is de in de artikelen 56bis tot en met 56undecies, bedoelde belastingplichtige gehouden tot de in het eerste lid, 1°, bepaalde verplichtingen."},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-64c2b918c9e2b7746d02a419","quote":"Paragraaf 1, eerste lid, 2° en 3°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van een bijzondere regeling bedoeld in titel XII, hoofdstuk 6, van de richtlijn 2006/112/EG."},{"id":"e9","sourceId":"vat-code-art-53","passageId":"p-c41820fd4d83f899da6a783e","quote":"3° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 2° voorgeschreven aangifte."},{"id":"e10","sourceId":"vat-code-art-53","passageId":"p-6e56090e44a1729b2f6b7b43","quote":"Art. 53, met ingang van 01.01.2025"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-6e56090e44a1729b2f6b7b43","quote":"De tekst van art. 53, § 1, tweede lid, werd gewijzigd (Art. 7, W 21.03.2024, B.S. 09.04.2024, pg. 40955, Numac: 2024002757) eveneens met ingang van 01.01.2025"}],"actor":{"text":"A taxable person, except one with no right to deduct at all.","evidenceIds":["e1"]},"action":{"text":"Files a declaration at the start, change or end of its activity; files a monthly return stating its operations of the previous month, the VAT due, the deductions and the revisions; pays the VAT due within the filing period of that return.","evidenceIds":["e2","e3","e4","e5","e6","e9"]},"exceptions":[{"text":"Taxable persons under the small-enterprise exemption scheme (arts. 56bis to 56undecies) are only bound by the start, change and stop declaration.","evidenceIds":["e7"]},{"text":"Taxable persons that only perform operations under an EU special scheme of title XII, chapter 6 of Directive 2006/112/EC do not file the periodic return or pay under § 1 (§ 1bis).","evidenceIds":["e8"]}],"timing":[{"text":"Return: every month for the previous month; payment: within the return's filing period.","evidenceIds":["e3","e4","e6"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69. Passages cited: p-4d2f6444f87e62a8312e3cf7 (§ 1), p-64c2b918c9e2b7746d02a419 (§ 1bis), p-c41820fd4d83f899da6a783e (second copy of the same version).","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The statute says 'iedere maand'; quarterly filing for smaller taxable persons and the exact filing dates are set by royal decree (royal decree no. 1), which is not read here and is being researched in other batches.","For Flie: no product rule; VAT returns are filed by the company or its accountant outside Flie. Flie can at most export invoice totals per period.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e11"],"note":"Start of the present wording of Art. 53 § 1, second paragraph, of the VAT Code, with the reference to Arts. 56bis to 56undecies (Act of 21 March 2024). An earlier wording referred only to Art. 56bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5324149-c498-4254-8a72-dd5bed3a0142

- inputSha256: `aeafdf94e4cf47f063510da9c93005cf8051a201509695d4d02ca6fe5152ff82`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-64c2b918c9e2b7746d02a419 (context), vat-code-art-53/p-fe67593fad1c912f204d1f6e (cited), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-d17f60cff0e425de42b80a04 (context), vat-code-art-53/p-b4c4c3a9d83a7b1775b4fa7a (cited), vat-code-art-53/p-e98394d3092186eec0c55e8e (context), vat-code-art-53/p-9c6d0e72f87b0086e89bbd48 (context), vat-code-art-53/p-5766f9e23530289fb2855fc2 (cited), vat-code-art-53/p-abf00cb1ab354bc12599baed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5324149-c498-4254-8a72-dd5bed3a0142","kind":"deadline","title":"VAT Code art. 53, § 1ter (replacement return procedure, FisconetPlus text from 20 February 2026): when a periodic VAT return is not filed in time, the administration notifies after three months a proposed replacement return with the highest VAT due in the returns of the previous twelve months, at least EUR 2,100; filing the missing return within one month ends the procedure, otherwise the replacement return becomes final and the tax and late-payment interest are payable at once","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"een voorstel van vervangende aangifte ter kennis, na het verstrijken van een termijn van drie maanden volgend op het aangiftetijdvak, wanneer de in paragraaf 1, eerste lid, 2°, bedoelde aangifte niet binnen de vereiste termijn werd ingediend"},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"1° wanneer de belastingplichtige niet als zodanig voor btw-doeleinden is geïdentificeerd overeenkomstig artikel 50;"},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"3° wanneer de rechten van de Schatkist in gevaar zijn."},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"herneemt het hoogste verschuldigde bedrag aan belasting opgenomen in de in paragraaf 1, eerste lid, 2°, bedoelde aangiften met betrekking tot de twaalf maanden voorafgaand aan het aangiftetijdvak van de niet binnen de vereiste termijn ingediende aangifte."},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"legt het in het eerste lid bedoelde voorstel van vervangende aangifte het verschuldigde bedrag aan belasting vast op 2.100 euro."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"niet ingediende aangifte indienen binnen een termijn van een maand vanaf de datum van uitwerking van de in het eerste lid bedoelde kennisgeving van het voorstel van vervangende aangifte om het voorstel van vervangende aangifte te betwisten. De indiening van die aangifte maakt een einde aan de procedure van voorstel van vervangende aangifte."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"wordt de vervangende aangifte definitief"},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"De belastingplichtige kan bezwaar indienen tegen de in het zesde lid bedoelde definitieve vervangende aangifte op het elektronische adres, binnen de termijn en volgens de modaliteiten, zoals bepaald door de Koning."},{"id":"e9","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"voldoet zonder uitstel het in het zesde lid bedoelde verschuldigde bedrag aan belasting alsook de overeenkomstig artikel 91, § 1, eerste lid, 1° verschuldigde nalatigheidsinteresten."},{"id":"e10","sourceId":"vat-code-art-53","passageId":"p-fe67593fad1c912f204d1f6e","quote":"doet geen afbreuk aan het recht van de administratie belast met de belasting over de toegevoegde waarde om de correcte toepassing na te gaan"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-b4c4c3a9d83a7b1775b4fa7a","quote":"2° wanneer de belastingplichtige de in de paragraaf 1, eerste lid, 2°, bedoelde aangifte heeft ingediend vóór de kennisgeving van deze vervangende aangifte;"},{"id":"e12","sourceId":"vat-code-art-53","passageId":"p-5766f9e23530289fb2855fc2","quote":"De tekst van art. 53, § 1ter, werd ingevoegd (Art. 3, W 12.03.2023, B.S. 23.03.2023, pg. 33328, Numac: 2023041020) met ingang van 01.01.2024 (Art. 21, eerste lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025"}],"actor":{"text":"The VAT administration and a taxable person that did not file its periodic VAT return in time.","evidenceIds":["e1"]},"action":{"text":"After three months, the administration notifies a proposed replacement return; the taxable person can contest it by filing the missing return within one month, otherwise the replacement return becomes final and the tax plus late-payment interest must be paid without delay.","evidenceIds":["e1","e6","e7","e9"]},"conditions":[{"text":"The amount is the highest VAT due in the returns for the twelve months before the missed period, or EUR 2,100 when there is no such return or the highest amount is lower.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"No replacement return when the person is not VAT-identified under art. 50, when the return was filed before notification, or when the Treasury's rights are at risk.","evidenceIds":["e2","e3","e11"]},{"text":"A final replacement return can be challenged by an objection to the electronic address set by the King; the administration may still check and correct the period.","evidenceIds":["e8","e10"]}],"timing":[{"text":"Proposal after three months following the return period; one month from the effective date of the notification to file the missing return.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Minimum amount EUR 2,100.","evidenceIds":["e5"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69. Passages cited: p-fe67593fad1c912f204d1f6e and p-b4c4c3a9d83a7b1775b4fa7a (second copy of the same version, § 1ter).","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The notification method (ordinary letter since 20 February 2026, registered mail before) is covered by lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd and by the amendment proposition of this batch. The objection rules set by the King are in royal decree no. 1, art. 17bis, which is archived and covered by lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0; they are not cited here.","For Flie: no product rule; VAT returns are outside Flie's scope.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12"],"note":"Start of Art. 53 § 1ter of the VAT Code, inserted by the Act of 12 March 2023 and postponed by one year. All quotes stand in the version of 1 January 2025. Only since 20 February 2026 is the notification sent by ordinary letter. For returns due before 1 January 2024 the older procedure could still be used."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135

- inputSha256: `d140715c14df25363d65c46a4d5aa5ef85f55c72dd3ef0da8ff5810911c8b9b1`
- dependencyDigests: `{}`
- passages: vat-code-art-60/p-980d903237e5925a1e4c64f0 (context), vat-code-art-60/p-9189c3c233ec6c2bc69bbaff (cited), vat-code-art-60/p-ca566c5f261bc1ec94fb24ad (cited), vat-code-art-60/p-3b9a495fe9b11cc7f5085b77 (context), vat-code-art-60/p-1b399ea679bd04c5377368ef (context), vat-code-art-60/p-da6d38b3f78d13daf6ab8c2b (cited), vat-code-art-60/p-fdaf169e8db5d292b1e1ddba (cited), vat-code-art-60/p-ea06bc59dd309059c4fc2ab4 (context), vat-code-art-60/p-fa7863767a1d9b1f85e931b1 (context), vat-code-art-60/p-9540554057bb5ae8b91de7c6 (cited), vat-code-art-60/p-9506db20334ac2711a741e8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135","kind":"obligation","title":"VAT Code art. 60, §§ 1-2 (current FisconetPlus text): every taxable person keeps copies of the invoices issued by itself, by its customer or by a third party in its name, and everyone keeps the invoices received; the place of storage is free if the invoices are made available to the VAT administration on request without undue delay, but a taxable person established in Belgium keeps them in Belgium unless they are stored electronically with full online access from Belgium","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-code-art-60","passageId":"p-9189c3c233ec6c2bc69bbaff","quote":"Iedere belastingplichtige is ertoe gehouden de kopieën te bewaren van de facturen die door hemzelf, door zijn afnemer of zijn verkrijger of, in zijn naam en voor zijn rekening, door een derde worden uitgereikt."},{"id":"e2","sourceId":"vat-code-art-60","passageId":"p-9189c3c233ec6c2bc69bbaff","quote":"Eenieder is gehouden zijn ontvangen facturen te bewaren."},{"id":"e3","sourceId":"vat-code-art-60","passageId":"p-ca566c5f261bc1ec94fb24ad","quote":"De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen op voorwaarde dat hij deze op ieder verzoek en zonder onnodig uitstel ter beschikking stelt van de administratie belast met de belasting over de toegevoegde waarde."},{"id":"e4","sourceId":"vat-code-art-60","passageId":"p-ca566c5f261bc1ec94fb24ad","quote":"In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt."},{"id":"e5","sourceId":"vat-code-art-60","passageId":"p-da6d38b3f78d13daf6ab8c2b","quote":"Eenieder is gehouden zijn ontvangen facturen te bewaren."},{"id":"e6","sourceId":"vat-code-art-60","passageId":"p-fdaf169e8db5d292b1e1ddba","quote":"dat een volledige online toegang tot de betrokken gegevens in België waarborgt."},{"id":"e7","sourceId":"vat-code-art-60","passageId":"p-9540554057bb5ae8b91de7c6","quote":"Art. 60, met ingang van 16.05.2014 [§ 2, eerste lid, werd gewijzigd (Art. 42, W 25.04.2014, B.S. 16.05.2014, pg. 39621)]"}],"actor":{"text":"Every taxable person (copies of issued invoices) and everyone (invoices received).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Keeps copies of issued invoices, including those issued by the customer or a third party in its name, and keeps invoices received, available to the VAT administration on request without undue delay.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The place of storage is free, but a taxable person established in Belgium keeps its invoice copies and received invoices on Belgian territory unless stored electronically with full online access to the data in Belgium.","evidenceIds":["e3","e4","e6"]}],"limitations":["Research package rq-099c9920a590fb8097d962cfae4c0f06. Passages cited: p-9189c3c233ec6c2bc69bbaff, p-ca566c5f261bc1ec94fb24ad and the second copy p-da6d38b3f78d13daf6ab8c2b, p-fdaf169e8db5d292b1e1ddba.","Source: VAT Code art. 60 as published on FisconetPlus (vat-code-art-60): the current Dutch text '(Tekst met ingang van 01.01.2023)*retroactief' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","Royal decree no. 1 rules on keeping copies and digital archiving are not read here. The GDPR and any longer retention under other tax laws are not addressed.","For Flie: a self-hosted Flie keeps invoices in the company's own cloud account; where that storage is outside Belgium, the company must be able to give the administration full online access from Belgium. This is a deployment choice for the company, which Flie can document but not decide.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-16","evidenceIds":["e7"],"note":"FisconetPlus history of art. 60 of the VAT Code: § 2, first paragraph, was last amended with effect from 16 May 2014. The article as a whole was replaced from 1 January 2013, so most of this rule is older."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe

- inputSha256: `7644b1d21e3fcf1c97061135b6892d51681be86c0010d9ce54c7b69ac21ca131`
- dependencyDigests: `{}`
- passages: vat-code-art-60/p-02ad704a372a7ac3de990e11 (context), vat-code-art-60/p-742c41887cbf8c10fc4ad49b (cited), vat-code-art-60/p-d70f46437f8807ffc83d5db2 (context), vat-code-art-60/p-e84562c8f2b725129f86eb1b (context), vat-code-art-60/p-c66bbaab287c4aa6c26abe3c (cited), vat-code-art-60/p-074ed521df043d53791c5c01 (context), vat-code-art-60/p-33ee1ce89660bf55680647fa (context), vat-code-art-60/p-351c90fa5e97f3b07011d66a (cited), vat-code-art-60/p-74fef7298610040c0ac8c17e (context), vat-code-art-60/p-6697cdb82da9c761f540aa4d (context), vat-code-art-60/p-44adf669a6d6d6c3aba2154a (cited), vat-code-art-60/p-a5b9d5216912eb03317521fa (context), vat-code-art-60/p-08cfa81c821280b1f3446a76 (context), vat-code-art-60/p-c6162e436c70e076da3764e8 (cited), vat-code-art-60/p-fa7863767a1d9b1f85e931b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe","kind":"amendment","title":"VAT Code art. 60, § 5, second paragraph: from 11 December 2023 (Act of 23 November 2023, art. 13) 'authenticity of origin' means guaranteeing the identity of the supplier or the service provider or the issuer of the invoice; from 2013 until then it named only the supplier or the issuer","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-code-art-60","passageId":"p-742c41887cbf8c10fc4ad49b","quote":"wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur."},{"id":"e2","sourceId":"vat-code-art-60","passageId":"p-c66bbaab287c4aa6c26abe3c","quote":"wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur."},{"id":"e3","sourceId":"vat-code-art-60","passageId":"p-351c90fa5e97f3b07011d66a","quote":"wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur."},{"id":"e4","sourceId":"vat-code-art-60","passageId":"p-44adf669a6d6d6c3aba2154a","quote":"wordt verstaan het waarborgen van de identiteit van de leverancier of de dienstverrichter of de uitreiker van de factuur."},{"id":"e5","sourceId":"vat-code-art-60","passageId":"p-c6162e436c70e076da3764e8","quote":"Art. 60, met ingang van 11.12.2023 [§ 5, tweede lid, werd gewijzigd (Art. 13, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474)]"}],"actor":{"text":"Taxable persons guaranteeing the authenticity of origin of invoices.","evidenceIds":["e4"]},"action":{"text":"Guarantee the identity of the supplier of goods, the service provider or the issuer; before 11 December 2023 the definition named only the supplier or the issuer.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Amended with effect from 11 December 2023.","evidenceIds":["e5"]}],"limitations":["Research packages rq-099c9920a590fb8097d962cfae4c0f06 (p-44adf669a6d6d6c3aba2154a) and rq-abc810e872d30aa8804a6689043c16b0 (p-742c41887cbf8c10fc4ad49b, p-c66bbaab287c4aa6c26abe3c, p-351c90fa5e97f3b07011d66a); history line p-c6162e436c70e076da3764e8 for context.","Source: VAT Code art. 60 as published on FisconetPlus (vat-code-art-60): the current Dutch text '(Tekst met ingang van 01.01.2023)*retroactief' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","A wording clarification; the practical effect was not analysed.","For Flie: no product change.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-11","evidenceIds":["e5"],"note":"FisconetPlus history of art. 60 of the VAT Code: § 5, second paragraph, has its present wording from 11 December 2023 (art. 13 of the Act of 23 November 2023)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b

- inputSha256: `07f9213af0446e176c1c145b0bc9ad370bf5a9bc9710547766f755c4cddd052b`
- dependencyDigests: `{}`
- passages: vat-code-art-60/p-ca566c5f261bc1ec94fb24ad (context), vat-code-art-60/p-3b9a495fe9b11cc7f5085b77 (cited), vat-code-art-60/p-d5e79cc02cfada3b33c84c45 (cited), vat-code-art-60/p-c9cc5bd0b2bd5bdc1ebe6ef8 (context), vat-code-art-60/p-fdaf169e8db5d292b1e1ddba (context), vat-code-art-60/p-ea06bc59dd309059c4fc2ab4 (cited), vat-code-art-60/p-5fa257a8830612837bb0d37f (cited), vat-code-art-60/p-15db28420c5b6b68a246d112 (context), act-2025-12-18-various-tax/p-e3734cc48004cd128136ab4d (context), act-2025-12-18-various-tax/p-b252e33b81b28d78e54e75b3 (cited), act-2025-12-18-various-tax/p-57f3772def58430278b1579c (context), vat-code-art-60/p-652a93a5bb8e6f5ef3753e00 (context), vat-code-art-60/p-08cfa81c821280b1f3446a76 (cited), vat-code-art-60/p-c6162e436c70e076da3764e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b","kind":"deadline","title":"VAT Code art. 60, §§ 3-4 (current FisconetPlus text, seven years since the Act of 18 December 2025): invoices and invoice copies are kept for seven years from 1 January of the year after their issue; VAT books for seven years from 1 January after closing and other prescribed documents from their date; Belgian taxable persons also keep contracts, order, dispatch and delivery documents, bank statements, payment documents and other books and documents of the activity; data on computer systems run from the year after the system's last use","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-code-art-60","passageId":"p-3b9a495fe9b11cc7f5085b77","quote":"De facturen en kopieën van facturen bedoeld in paragraaf 1 dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking."},{"id":"e2","sourceId":"vat-code-art-60","passageId":"p-d5e79cc02cfada3b33c84c45","quote":"gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft"},{"id":"e3","sourceId":"vat-code-art-60","passageId":"p-d5e79cc02cfada3b33c84c45","quote":"Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van"},{"id":"e4","sourceId":"vat-code-art-60","passageId":"p-d5e79cc02cfada3b33c84c45","quote":"van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid."},{"id":"e5","sourceId":"vat-code-art-60","passageId":"p-d5e79cc02cfada3b33c84c45","quote":"te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt."},{"id":"e6","sourceId":"vat-code-art-60","passageId":"p-d5e79cc02cfada3b33c84c45","quote":"De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken."},{"id":"e7","sourceId":"vat-code-art-60","passageId":"p-ea06bc59dd309059c4fc2ab4","quote":"gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking."},{"id":"e8","sourceId":"vat-code-art-60","passageId":"p-5fa257a8830612837bb0d37f","quote":"gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting"},{"id":"e9","sourceId":"act-2025-12-18-various-tax","passageId":"p-b252e33b81b28d78e54e75b3","quote":"Art. 101. De artikelen 97 tot 99 zijn van toepassing op de belastingen die opeisbaar geworden zijn vanaf 1 januari 2023."},{"id":"e10","sourceId":"vat-code-art-60","passageId":"p-08cfa81c821280b1f3446a76","quote":"Art. 60, met ingang van 01.01.2023 *retroactief (Art. 97, W 18.12.2025, B.S. 30.12.2025, Numac: 2025009647)"}],"actor":{"text":"Taxable persons and non-taxable legal persons that keep, draw up, issue or receive invoices, VAT books and other prescribed documents.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep invoices and invoice copies for seven years from 1 January of the year after the invoice date, and books and other documents for seven years as stated; Belgian-established persons keep the listed commercial documents for the same period.","evidenceIds":["e1","e2","e3","e4","e7","e8"]},"exceptions":[{"text":"For data on the analysis, programs and operation of computer systems the period starts on 1 January after the last year the system was used. The King may extend the period to check deduction revisions (art. 49, 2° and 3°) and may shorten it for documents other than invoices and books.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Invoices: from 1 January of the year after the issue date. Books: from 1 January after closing. Other documents: from their date.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Seven years.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-099c9920a590fb8097d962cfae4c0f06. Passages cited: p-3b9a495fe9b11cc7f5085b77, p-d5e79cc02cfada3b33c84c45 and the second copies p-ea06bc59dd309059c4fc2ab4, p-5fa257a8830612837bb0d37f.","Source: VAT Code art. 60 as published on FisconetPlus (vat-code-art-60): the current Dutch text '(Tekst met ingang van 01.01.2023)*retroactief' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The special start for documents relating to art. 58, § 4, 7° is omitted. Longer periods apply to documents on immovable capital goods under royal decree no. 3, art. 11, §§ 4-5 (15 or 25 years; archived, see lk-2546ea74-f07b-4fe1-9372-66e6d8712618 and lk-dab51813-7748-4a65-8d75-0f5f42be934a); that decree is not cited here. The King's powers in § 4, fourth paragraph, are powers, not periods that apply by themselves.","The period was ten years for VAT chargeable from 1 January 2023 until the Act of 18 December 2025 restored seven years retroactively (see the amendment proposition of this batch). Income tax (ITC art. 315) and the Code of Economic Law (art. III.86) have their own periods.","For Flie: matches decision 184 in docs/decisions-details.md (seven years). The retention job should count from 1 January after the invoice date and treat project contracts, order and delivery documents (work orders, delivery notes) as VAT documents too.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9","e10"],"note":"Art. 101 of the Act of 18 December 2025: the seven-year period in art. 60 of the VAT Code applies to taxes that became due from 1 January 2023. This is retroactive: the Act was published on 30 December 2025, and until then the text in force said ten years. Taxes due before 2023 keep the earlier period."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22

- inputSha256: `e737dd71fba39a46caa7317e78b0fea9d90eb500034c1d237d44a499de18321e`
- dependencyDigests: `{}`
- passages: vat-code-art-60/p-d5e79cc02cfada3b33c84c45 (context), vat-code-art-60/p-c9cc5bd0b2bd5bdc1ebe6ef8 (cited), vat-code-art-60/p-652a93a5bb8e6f5ef3753e00 (cited), vat-code-art-60/p-08cfa81c821280b1f3446a76 (context), vat-code-art-60/p-5fa257a8830612837bb0d37f (context), vat-code-art-60/p-15db28420c5b6b68a246d112 (cited), vat-code-art-60/p-c97feeb26cf64a29bc2a24e2 (cited), vat-code-art-60/p-d2f92c0f46cda0cfa1346da7 (context), vat-code-art-60/p-c6162e436c70e076da3764e8 (cited), vat-code-art-60/p-fa7863767a1d9b1f85e931b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22","kind":"obligation","title":"VAT Code art. 60, §§ 5-6 (current FisconetPlus text): the authenticity of origin, integrity of content and legibility of an invoice, on paper or electronic, are guaranteed from issue to the end of the retention period; the taxable person chooses how, and any business control creating a reliable audit trail between an invoice and a supply may serve; invoices are kept either electronically (including digital compression) or on paper, in a way that guarantees authenticity and integrity","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-code-art-60","passageId":"p-c9cc5bd0b2bd5bdc1ebe6ef8","quote":"De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn."},{"id":"e2","sourceId":"vat-code-art-60","passageId":"p-c9cc5bd0b2bd5bdc1ebe6ef8","quote":"wordt verstaan het waarborgen van de identiteit van de leverancier of de dienstverrichter of de uitreiker van de factuur."},{"id":"e3","sourceId":"vat-code-art-60","passageId":"p-c9cc5bd0b2bd5bdc1ebe6ef8","quote":"wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan."},{"id":"e4","sourceId":"vat-code-art-60","passageId":"p-c9cc5bd0b2bd5bdc1ebe6ef8","quote":"De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren."},{"id":"e5","sourceId":"vat-code-art-60","passageId":"p-652a93a5bb8e6f5ef3753e00","quote":"Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard."},{"id":"e6","sourceId":"vat-code-art-60","passageId":"p-652a93a5bb8e6f5ef3753e00","quote":"Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie."},{"id":"e7","sourceId":"vat-code-art-60","passageId":"p-652a93a5bb8e6f5ef3753e00","quote":"De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen."},{"id":"e8","sourceId":"vat-code-art-60","passageId":"p-15db28420c5b6b68a246d112","quote":"Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont"},{"id":"e9","sourceId":"vat-code-art-60","passageId":"p-c97feeb26cf64a29bc2a24e2","quote":"De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen."},{"id":"e10","sourceId":"vat-code-art-60","passageId":"p-c6162e436c70e076da3764e8","quote":"Art. 60, met ingang van 11.12.2023 [§ 5, tweede lid, werd gewijzigd (Art. 13, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474)]"}],"actor":{"text":"The taxable person issuing or receiving invoices.","evidenceIds":["e4"]},"action":{"text":"Guarantees authenticity of origin (identity of the supplier, the service provider or the issuer), integrity of content (prescribed content unchanged) and legibility from issue to the end of retention, by means it chooses, and stores invoices either electronically or on paper.","evidenceIds":["e1","e2","e3","e4","e5","e7","e9"]},"conditions":[{"text":"Any business control establishing a reliable audit trail between an invoice and a supply of goods or services may provide the guarantee.","evidenceIds":["e4","e8"]},{"text":"Electronic storage means storage on electronic equipment for storing data, including digital compression.","evidenceIds":["e6"]}],"timing":[{"text":"From the moment the invoice is issued until the end of the retention period.","evidenceIds":["e1"]}],"limitations":["Research package rq-099c9920a590fb8097d962cfae4c0f06. Passages cited: p-c9cc5bd0b2bd5bdc1ebe6ef8, p-652a93a5bb8e6f5ef3753e00 and the second copies p-15db28420c5b6b68a246d112, p-c97feeb26cf64a29bc2a24e2.","Source: VAT Code art. 60 as published on FisconetPlus (vat-code-art-60): the current Dutch text '(Tekst met ingang van 01.01.2023)*retroactief' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The text does not say whether an electronically received invoice must be kept in the format received (the pre-2013 text did; see the history proposition of this batch). Royal decree no. 1 and administrative guidance on scanning paper invoices are not read here.","For Flie: append-only storage of the issued UBL file and its PDF rendering, with a hash and an audit trail from work order to invoice, fits this rule; Flie must not alter stored invoices and should keep received structured invoices as received.","LR5 improvement 2026-12-11: the action now names the service provider (\"de dienstverrichter\", e2) among the persons whose identity authenticity of origin guarantees.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-11","evidenceIds":["e10"],"note":"FisconetPlus history of art. 60 of the VAT Code: § 5, second paragraph, has its present wording from 11 December 2023, the latest start among the parts of this record. The other parts of §§ 5 and 6 are older."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e4071da-627e-41f9-9efe-eafec4d8edc5

- inputSha256: `c85c7d5c84bf2821167cf43a87ffc8a95f37114138d02365e4ad79a96266f3c4`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxi/p-1ecd43028101795a9c466bb7 (context), vat-rates-table-a-xxxi/p-02740017e0d7acb82b1d6a76 (cited), vat-rates-table-a-xxxi/p-8f708916146447fc63d156cd (cited), vat-rates-table-a-xxxi/p-e7fa609e487581416b13d179 (context), vat-rates-table-a-xxxi/p-cd3f908aa685a6f89a8a3c5c (cited), vat-rates-table-a-xxxi/p-8b482425cd3402278d457b06 (context), vat-rates-table-a-xxxi/p-38f357b67c0bef804433425a (context), vat-rates-table-a-xxxi/p-46af62060bca1e5b483d6dfb (cited), vat-rates-table-a-xxxi/p-2144de0e229a1102ce25ae51 (context), vat-rates-table-a-xxxi/p-3f1991b1e1796833d4657412 (context), vat-rates-table-a-xxxi/p-36c5f8d76cd5dd2b67b700f1 (cited), vat-rates-table-a-xxxi/p-9a1c91b3b72437c2a4ccce67 (context), vat-rates-table-a-xxxi/p-079960d7ab1d456e5e57db3a (context), vat-rates-table-a-xxxi/p-affca83915b94b5f2cce94e1 (cited), vat-rates-table-a-xxxi/p-31a046b4ece21292d35bed6e (context), vat-rates-table-a-xxxi/p-790ae06ec771e5bf323ee20f (context), vat-rates-table-a-xxxi/p-d91b77a305305a17ae70c23e (cited), vat-rates-table-a-xxxi/p-741684f4b6ac0f174d04a67f (context), vat-rates-table-a-xxxi/p-cc022031cc1ec265321bcdf7 (context), vat-rates-table-a-xxxi/p-2a9d15f1183088e8b294e4b8 (cited), vat-rates-table-a-xxxi/p-82ce7fa7a2c474343f4a40b3 (context), vat-rates-table-a-xxxi/p-e391cce40c9bf3f6df40641e (context), vat-rates-table-a-xxxi/p-a8abd406fcd3464df3d7c7a6 (cited), vat-rates-table-a-xxxi/p-c4a37fedc88148e3329036f9 (context), vat-rates-table-a-xxxi/p-79869f3f446665a7d4cbbaf2 (context), vat-rates-table-a-xxxi/p-99ba0d13c0d7014f955c9cd2 (cited), vat-rates-table-a-xxxi/p-03ad52474f1282ba2b56aaf9 (context), vat-rates-table-a-xxxi/p-d575a45a7a115e7629e94baa (context), vat-rates-table-a-xxxi/p-881e4c4f7e8594c0d1dcc756 (cited), vat-rates-table-a-xxxi/p-e1dcfd594d0bce03bcee30ed (context), vat-rates-table-a-xxxi/p-b8234317afcb46006e975329 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e4071da-627e-41f9-9efe-eafec4d8edc5","kind":"definition","title":"Rubric XXXI § 3 (operations covered by the 6% rate for private dwellings and referred to by other rubrics as 'rubriek XXXI, § 3, 3° tot 6°'): FisconetPlus shows the same wording in every version from 1 January 1993 to the current text of 29 July 2025, apart from punctuation","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxi","passageId":"p-02740017e0d7acb82b1d6a76","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e2","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cd3f908aa685a6f89a8a3c5c","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e3","sourceId":"vat-rates-table-a-xxxi","passageId":"p-46af62060bca1e5b483d6dfb","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e4","sourceId":"vat-rates-table-a-xxxi","passageId":"p-36c5f8d76cd5dd2b67b700f1","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e5","sourceId":"vat-rates-table-a-xxxi","passageId":"p-affca83915b94b5f2cce94e1","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e6","sourceId":"vat-rates-table-a-xxxi","passageId":"p-d91b77a305305a17ae70c23e","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e7","sourceId":"vat-rates-table-a-xxxi","passageId":"p-2a9d15f1183088e8b294e4b8","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e8","sourceId":"vat-rates-table-a-xxxi","passageId":"p-a8abd406fcd3464df3d7c7a6","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e9","sourceId":"vat-rates-table-a-xxxi","passageId":"p-99ba0d13c0d7014f955c9cd2","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e10","sourceId":"vat-rates-table-a-xxxi","passageId":"p-881e4c4f7e8594c0d1dcc756","quote":"6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e11","sourceId":"vat-rates-table-a-xxxi","passageId":"p-02740017e0d7acb82b1d6a76","quote":"1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;"},{"id":"e12","sourceId":"vat-rates-table-a-xxxi","passageId":"p-881e4c4f7e8594c0d1dcc756","quote":"1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;"},{"id":"e13","sourceId":"vat-rates-table-a-xxxi","passageId":"p-881e4c4f7e8594c0d1dcc756","quote":"c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e14","sourceId":"vat-rates-table-a-xxxi","passageId":"p-02740017e0d7acb82b1d6a76","quote":"c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e15","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Tabel A, rubriek XXXI, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 2, A t/m O, KB 29.12.1992)]"}],"actor":{"text":"Contractors and the VAT administration applying rubric XXXI and the rubrics that refer to its § 3, 3° to 6°.","evidenceIds":["e11"]},"action":{"text":"Read the same list of covered operations (conversion, finishing, fitting out, repair and maintenance of immovable property, fixed installations, wall and floor coverings, attaching and maintaining them, and making staff available) in every version shown since 1 January 1993.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"exceptions":[{"text":"Lighting fixtures and lamps have been excluded from electrical-installation parts since 1993.","evidenceIds":["e13","e14"]}],"limitations":["Research packages rq-b7d63c4bff3fd42a0444c03eaa9be19a (p-02740017e0d7acb82b1d6a76, p-cd3f908aa685a6f89a8a3c5c, p-46af62060bca1e5b483d6dfb, p-36c5f8d76cd5dd2b67b700f1, p-affca83915b94b5f2cce94e1, p-d91b77a305305a17ae70c23e, p-2a9d15f1183088e8b294e4b8, p-a8abd406fcd3464df3d7c7a6) and rq-9f3e11f52515b61aa0984cdff669e820 (p-99ba0d13c0d7014f955c9cd2, p-881e4c4f7e8594c0d1dcc756).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXI, as published on FisconetPlus (vat-rates-table-a-xxxi): the current text 'met ingang van 29.07.2025', a history list and earlier versions back to 1 January 1993. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","The 'same wording' claim rests on a line-by-line comparison of the extracted versions made for this batch; the quotes show only sample lines. The current list is described in lk-5d8421d8-40f0-417d-9327-46af04576cae; this proposition does not repeat it.","For Flie: Flie does not decide the VAT rate. A quote or invoice can carry the rate and the statement the office chooses, and a work order can hold the dwelling's first-occupation year as office-entered data; historical conditions matter only for corrections of old invoices.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-01-01","evidenceIds":["e15"],"note":"Table A, heading XXXI of Royal Decree no. 20 has had § 3 in this wording since 1 January 1993. The archived 1993 and 2025 texts of § 3 differ only in spacing. The date comes from the publisher's history of the text, not from the amending decree itself."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb1a8540-6cf1-46ae-b005-24149f7a0883

- inputSha256: `41c53e20bc11c31ab0b611b6ef6459fc3ce1c87df7f9af154bfd7e6e0679aa35`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxi/p-02740017e0d7acb82b1d6a76 (context), vat-rates-table-a-xxxi/p-8f708916146447fc63d156cd (cited), vat-rates-table-a-xxxi/p-b8234317afcb46006e975329 (context), vat-rates-table-a-xxxi/p-cd3f908aa685a6f89a8a3c5c (context), vat-rates-table-a-xxxi/p-8b482425cd3402278d457b06 (cited), vat-rates-table-a-xxxi/p-beb79c68739291b2cf236152 (context), vat-rates-table-a-xxxi/p-46af62060bca1e5b483d6dfb (context), vat-rates-table-a-xxxi/p-2144de0e229a1102ce25ae51 (cited), vat-rates-table-a-xxxi/p-882ed9a3959f88c9194da305 (context), vat-rates-table-a-xxxi/p-36c5f8d76cd5dd2b67b700f1 (context), vat-rates-table-a-xxxi/p-9a1c91b3b72437c2a4ccce67 (cited), vat-rates-table-a-xxxi/p-cb5712d214fb0e842bf45301 (context), programme-act-2025-07-18/p-616d332f59edda6873008295 (context), programme-act-2025-07-18/p-d52fa8469d04d41c6a755c85 (cited), programme-act-2025-07-18/p-d5d9fd25260ed5518fef12e2 (context), programme-act-2025-07-18/p-5822cc5ef2ee55a658158e93 (context), programme-act-2025-07-18/p-10c4cbbb5dddf19c2154d80e (cited), programme-act-2025-07-18/p-b5b8e06bad644db1dd7f71dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb1a8540-6cf1-46ae-b005-24149f7a0883","kind":"exception","title":"Rubric XXXI § 4, 3° (inserted from 29 July 2025 by the Act of 18 July 2025, art. 52): the 6% rate for work on private dwellings never applies to supplying and attaching the specific part of a central-heating installation running on fossil fuels, including burners and boiler controls; the 1 January 2024 version had only the exclusions for work not on the dwelling itself and for pools, saunas, mini-golf, tennis courts and similar","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel."},{"id":"e2","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Tabel A, Rubriek XXXI, met ingang van 29.07.2025 (actuele versie) [§ 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]"},{"id":"e3","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8b482425cd3402278d457b06","quote":"het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen"},{"id":"e4","sourceId":"vat-rates-table-a-xxxi","passageId":"p-2144de0e229a1102ce25ae51","quote":"2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties."},{"id":"e5","sourceId":"vat-rates-table-a-xxxi","passageId":"p-9a1c91b3b72437c2a4ccce67","quote":"1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e6","sourceId":"programme-act-2025-07-18","passageId":"p-d52fa8469d04d41c6a755c85","quote":"Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e7","sourceId":"programme-act-2025-07-18","passageId":"p-10c4cbbb5dddf19c2154d80e","quote":"handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel."},{"id":"e8","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Het verlaagd tarief is in geen geval van toepassing op:"},{"id":"e9","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e10","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties."}],"actor":{"text":"Contractors installing or replacing central heating in private dwellings.","evidenceIds":["e1"]},"action":{"text":"Apply the normal rate, not 6%, to the specific fossil-fuel part of a central-heating installation (burners, boiler controls) from 29 July 2025.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The current § 4 says the reduced rate applies in no case to three groups: 1° work not concerning the dwelling itself (such as landscaping, gardens and fences), 2° parts of swimming pools, saunas, mini-golf courses, tennis courts and similar installations, and 3° the fossil-fuel central-heating part.","evidenceIds":["e8","e9","e10","e1"]},{"text":"Before 29 July 2025 § 4 listed only the exclusions for work not on the dwelling itself (landscaping, gardens, fences) and for pools, saunas, mini-golf, tennis courts and similar installations.","evidenceIds":["e4","e5"]}],"timing":[{"text":"In force from 29 July 2025: art. 52 of the Programme Act of 18 July 2025 inserts 3°, and art. 55 puts the chapter into force on the day the Act is published in the Belgian Official Gazette, which FisconetPlus dates 29 July 2025.","evidenceIds":["e2","e6","e7"]}],"limitations":["Research package rq-b7d63c4bff3fd42a0444c03eaa9be19a. Passages cited: p-8f708916146447fc63d156cd (current § 4 and history), p-8b482425cd3402278d457b06 (second copy), p-2144de0e229a1102ce25ae51 (version from 1 January 2024) and p-9a1c91b3b72437c2a4ccce67 (version from 3 November 2022).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXI, as published on FisconetPlus (vat-rates-table-a-xxxi): the current text 'met ingang van 29.07.2025', a history list and earlier versions back to 1 January 1993. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","The Programme Act of 18 July 2025 is archived (programme-act-2025-07-18, Justel text); its chapter on the reduced rates (arts. 52 to 55) has no transitional rule for contracts or invoices from before its entry into force, and administrative comments on that point were not searched. Heat pumps fall under a separate 6% rule (lk-40a87494-ab3b-4944-a54e-fce900c88cbc). The unofficial FisconetPlus coordination of royal decree no. 20 (vat-rates-royal-decree-20-coordinated, a secondary source; § 4 in passage p-f28ccbca03deb6c33de4c2c9) shows the same three exclusions and the same note on 3°; a proposition from batch P1-063 that read § 4 there was merged here on 9 December 2026.","For Flie: a heating job may need two VAT rates on one invoice (the fossil-fuel boiler part at 21%, other work at 6%); Flie should allow a rate per line chosen by the office.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e2","e6"],"note":"Table A, heading XXXI, § 4, 3° of Royal Decree no. 20 was inserted from 29 July 2025 by article 52 of the Act of 18 July 2025; its article 55 sets the day of publication as the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2a54079a-88ee-4434-820a-5de1c195729e

- inputSha256: `ac1e45611f38b772f6b764e4b79243dfeda23e3ca17f5b88bd8f720d6cde7bad`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxvii/p-7c298ac1a855e1a0798606ab (cited), vat-rates-table-a-xxxvii/p-1135525c55e5b1b690116f4c (cited), vat-rates-table-a-xxxvii/p-69246dc966ebc7212daffd1d (cited), vat-rates-table-a-xxxvii/p-225234c235f26350929ef0cc (cited), vat-rates-table-a-xxxvii/p-473c2b368a4d43d946363959 (cited), vat-rates-table-a-xxxvii/p-477a2b4d77bc2cfed2d5dc88 (cited), vat-rates-table-a-xxxvii/p-a1e53191d248ed92eec8613e (context), vat-rates-table-a-xxxvii/p-d586ff676d760f603ca6d074 (cited), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (cited), vat-rates-table-a-xxxvii/p-bc1e19b22bf30e9411228bad (context), vat-rates-table-a-xxxvii/p-e7bb28bb26fd5925ad5f9943 (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-177521850729e59393f1deed (context), vat-rates-table-a-xxxvii/p-f29add83de881d3c91947dea (cited), vat-rates-table-a-xxxvii/p-a1fb30d9c776a8ab34df2c35 (context), vat-rates-table-a-xxxvii/p-1b2559a582d6332002ff18f1 (context), vat-rates-table-a-xxxvii/p-8f3c6b6a38ead4294675643a (cited), vat-rates-table-a-xxxvii/p-b8e3790f861f44d135a84c82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a54079a-88ee-4434-820a-5de1c195729e","kind":"amendment","title":"Rubric XXXVII replaced from 29 July 2025 (Act of 18 July 2025, art. 53): the 6% sale of a rebuilt dwelling (§ 3) now applies where VAT is chargeable from 1 July 2025 and the buyer uses it as own home of at most 175 m2, lets it under § 2 (social letting) or lets it to a natural person who takes up domicile there (at most 175 m2), instead of only where the permit was applied for before 1 July 2023 and VAT was chargeable by 30 June 2025, for an own home of at most 200 m2 or social letting; the declarations must now also give the filer's national register and telephone numbers, the building's address and cadastral data and, under §§ 1, 2 and 4, all owners and their shares or, under § 3, all sellers and buyers and the buyers' shares; and the specific fossil-fuel part of central heating is excluded","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-1135525c55e5b1b690116f4c","quote":"1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van een woning werd ingediend bij de bevoegde overheid vóór 1 juli 2023;"},{"id":"e2","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-1135525c55e5b1b690116f4c","quote":"2° de op die handelingen verschuldigde belasting uiterlijk op 30 juni 2025 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek."},{"id":"e3","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-1135525c55e5b1b690116f4c","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e4","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-473c2b368a4d43d946363959","quote":"wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025"},{"id":"e5","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-473c2b368a4d43d946363959","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;"},{"id":"e6","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-d586ff676d760f603ca6d074","quote":"Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning"},{"id":"e7","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-2b490b1a53ecb10ec4cf30ed","quote":"Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw"},{"id":"e8","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-7c298ac1a855e1a0798606ab","quote":"Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om gedurende een periode van ten minste vijftien jaar"},{"id":"e9","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-225234c235f26350929ef0cc","quote":"Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient"},{"id":"e10","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-69246dc966ebc7212daffd1d","quote":"Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben en is vergezeld van een afschrift van:"},{"id":"e11","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-477a2b4d77bc2cfed2d5dc88","quote":"Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient"},{"id":"e12","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-d586ff676d760f603ca6d074","quote":"3° gehele of gedeeltelijke reiniging van een woning."},{"id":"e13","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-2b490b1a53ecb10ec4cf30ed","quote":"4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel."},{"id":"e14","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"},{"id":"e15","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-f29add83de881d3c91947dea","quote":"Tabel A, Rubriek XXXVII, met ingang van 02.03.2026 (Art.21 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291) (taalfout in §7, wijziging enkel in de Nederlandse tekst)"},{"id":"e16","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-8f3c6b6a38ead4294675643a","quote":"Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient"},{"id":"e17","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-473c2b368a4d43d946363959","quote":"hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 2, tweede lid, 1°"},{"id":"e18","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-473c2b368a4d43d946363959","quote":"hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 4, tweede lid, 1°, a) en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2"},{"id":"e19","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-473c2b368a4d43d946363959","quote":"hetzij door de verkrijger aan een sociaal verhuurkantoor, dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, hetzij te worden verhuurd als woning aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2"},{"id":"e20","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-473c2b368a4d43d946363959","quote":"de identificatiegegevens van alle verkopers en kopers van het heropgerichte gebouw, de respectievelijke aandelen van de kopers in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw"},{"id":"e21","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-1135525c55e5b1b690116f4c","quote":"hetzij door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting wordt verhuurd of wordt verhuurd in het kader van een door de verkrijger aan hen toegekend beheersmandaat"}],"actor":{"text":"Builders selling rebuilt dwellings, clients of demolition-rebuild works and their contractors.","evidenceIds":["e4","e7"]},"action":{"text":"From 29 July 2025: the sale at 6% applies to sales with VAT chargeable from 1 July 2025 where the buyer (a) uses the dwelling as sole and mainly own home of at most 175 m2, (b) lets it under § 2, second paragraph, 1° (to or under a management mandate with a social rental agency, an approved social-housing company or another public- or private-law legal person with a social purpose), or (c) lets it under § 4, second paragraph, 1°, a) as a dwelling to a natural person who takes up domicile there without delay, of at most 175 m2; declarations under §§ 1, 2 and 4 carry the filer's identification, all owners and shares, address and cadastral data, and the § 3 declaration carries the filer's identification, all sellers and buyers, the buyers' shares, address and cadastral data; and the fossil-fuel heating part is excluded from the 6% rate. Before, the sale was a transitional case (permit before 1 July 2023, chargeable by 30 June 2025) limited to an own home of at most 200 m2 or letting to or under a management mandate with a social rental agency or approved social-housing company, and the declaration only stated the intended use.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e17","e18","e19","e20","e21"]},"timing":[{"text":"Replaced from 29 July 2025 (Act of 18 July 2025, arts. 53 and 55); a Dutch-language correction of § 7 followed from 2 March 2026 (Act of 10 February 2026, art. 21), which is the current text.","evidenceIds":["e14","e15","e16"]}],"limitations":["Research packages rq-808c02efe5c23fe8152f615d3324a9f6 (p-d586ff676d760f603ca6d074, p-7c298ac1a855e1a0798606ab, p-2b490b1a53ecb10ec4cf30ed, p-225234c235f26350929ef0cc, p-473c2b368a4d43d946363959, p-477a2b4d77bc2cfed2d5dc88, p-e88556ca91b989798839e4c7, p-f29add83de881d3c91947dea, p-8f3c6b6a38ead4294675643a) and rq-c940c09a356d9a5722f8768ca9abfe04 (p-1135525c55e5b1b690116f4c, p-69246dc966ebc7212daffd1d).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXVII, as published on FisconetPlus (vat-rates-table-a-xxxvii): the current text 'met ingang van 02.03.2026', a history list and earlier versions back to 1 January 2007. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","The current rules are covered by lk-48b177b4-479a-4123-899c-9115c414bd08 (§ 1), lk-5fa860c0-9733-4295-870d-02999252b09c (§ 2), lk-1a224089-6720-402f-91a9-4c781da4a435 (§ 3), lk-8defe6bf-980c-401c-b61d-2e3aa72976c5 (§ 4), lk-4b0ef572-e1c6-427a-a231-72c89909e111 (§ 5) and lk-22d0563e-29e3-45bf-bff8-1055426a6daf (§ 8); this proposition records only what changed. Whether the 175 m2 limit and the new declaration content apply to declarations sent before 29 July 2025 was not established.","The declaration content includes personal data (national register number); Flie should not collect it and should treat a stored declaration copy as a client document with restricted access.","For Flie: Flie does not decide the VAT rate or file the client's declaration. A project can hold the client's declaration copy and the permit-application date as office-entered documents, and the office chooses the rate per invoice line.","LR5 improvement 2026-12-11: added the letting routes of the replaced § 3 (b: letting under § 2; c: letting to a natural person who takes up domicile there, at most 175 m2), the narrower social-letting route of the old transitional § 3, and the § 3 declaration content (all sellers and buyers and the buyers' shares), after review finding f1 of run-lr5-opus-p110-b. The current § 3 is covered by lk-1a224089-6720-402f-91a9-4c781da4a435; lk-0cf5b9fc-8893-47ee-9453-cc79cd861603 and lk-4938592a-6af2-4579-abe0-8ff06626b44c describe the 2024 versions of §§ 2 and 4, not the 2025 text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e14"],"note":"Rubric XXXVII of table A (royal decree no. 20) was replaced from 29 July 2025 by the Act of 18 July 2025 (arts. 53 and 55). The change of 2 March 2026 only corrected the Dutch wording of § 7. Earlier versions of the rubric applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-274a43b0-ab6e-4d81-856e-1f95def255d2

- inputSha256: `94b718d860384502581fcfb1c88de7dc47caf6fd937cf4e569a451b4b8e1826e`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-0a7f7a2563a5a89ec905d164 (context), vat-royal-decree-1-1992/p-32b72a0c98fd312b8c980ca0 (cited), vat-royal-decree-1-1992/p-5278453bd38f25144ae6fa3b (context), vat-royal-decree-2025-12-17/p-b8bfd5b63d5d1d8617306c55 (context), vat-royal-decree-2025-12-17/p-f8accbbebd3b15bba74c3560 (cited), vat-royal-decree-2025-12-17/p-e2e461d262c23b930a855970 (context), vat-royal-decree-2025-12-17/p-67d2ac6cfb88a2af286cfe9e (context), vat-royal-decree-2025-12-17/p-41c9111f70cf081b42da8d26 (cited), vat-royal-decree-2025-12-17/p-f3208b7dd0601cd8775a1526 (context), vat-royal-decree-2025-12-17/p-d01c6a2dbfe54a1dc55ee96b (context), vat-royal-decree-2025-12-17/p-6a64b324bdcdd18e2ca2a171 (cited), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-274a43b0-ab6e-4d81-856e-1f95def255d2","kind":"deadline","title":"Royal decree no. 1 on VAT art. 17 (with art. 6 of the royal decree of 17 December 2025): the periodic VAT return is due by the twentieth day after the month it covers; a taxable person with annual turnover excluding VAT of at most EUR 2,500,000 may file quarterly by the twenty-fifth day of the month after the quarter (the extra EUR 250,000 condition for energy products, phones, computers and vehicles is removed by the 2025 decree, which the Justel copy does not yet show); a material error is corrected by a new return before the deadline or in the next return","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"dient die aangifte in bij de door de minister van Financi"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"uiterlijk de twintigste dag volgend op de maand waarop zij betrekking heeft."},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"mag de belastingplichtige een kwartaalaangifte indienen, uiterlijk de vijfentwintigste dag van de maand na ieder kalenderkwartaal, wanneer:"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"niet meer bedraagt dan 250.000 euro voor het geheel van de leveringen van de navolgende goederen:"},{"id":"e5","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-f8accbbebd3b15bba74c3560","quote":"mag de belastingplichtige een kwartaalaangifte indienen, uiterlijk de vijfentwintigste dag van de maand na ieder kalenderkwartaal, wanneer de jaaromzet, exclusief belasting over de toegevoegde waarde, voor de volledige economische activiteit niet meer bedraagt dan 2.500.000 euro."},{"id":"e6","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-41c9111f70cf081b42da8d26","quote":"algemene voorwaarde te behouden inzake de jaarlijkse omzetdrempel, namelijk de drempel van 2.500.000 euro voor de gehele economische activiteit van de belastingplichtige."},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-41c9111f70cf081b42da8d26","quote":"Belastingplichtigen (ongeacht of ze in die sectoren actief zijn of niet) blijven uiteraard vrij om er niet voor te kiezen hun periodieke aangiften per kwartaal in te dienen"},{"id":"e8","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-6a64b324bdcdd18e2ca2a171","quote":"in afwijking van de basisregel die in een maandelijkse indiening voorziet, per kwartaal kan indienen."},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"De belastingplichtige die krachtens artikel 53sexies"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"is uitgesloten van de regeling bedoeld in het eerste lid."},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"De overgang van de regeling kwartaalaangiften naar maandaangiften vindt plaats bij het verstrijken van het kalenderkwartaal waarin voor de eerste maal niet meer aan de in paragraaf 2 vermelde voorwaarden is voldaan."},{"id":"e12","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"dient hij, v"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"r het verstrijken van de indieningstermijn voor die aangifte, een nieuwe aangifte in voor dezelfde periode, die de vorige aangifte annuleert en vervangt."},{"id":"e14","sourceId":"vat-royal-decree-1-1992","passageId":"p-32b72a0c98fd312b8c980ca0","quote":"neemt de belastingplichtige een correctie op in de eerstvolgende aangifte die moet worden ingediend."},{"id":"e15","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"}],"actor":{"text":"A taxable person required to file the periodic VAT return of VAT Code art. 53, § 1, first paragraph, 2°.","evidenceIds":["e1"]},"action":{"text":"Files the periodic return with the service designated by the Minister of Finance, monthly as a rule or quarterly when allowed.","evidenceIds":["e1","e2","e3","e8"]},"conditions":[{"text":"Quarterly filing is allowed when annual turnover excluding VAT for the whole activity does not exceed EUR 2,500,000; under the amending decree this is the only remaining turnover condition, and a person below it may still choose monthly returns (for example to get monthly refunds).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"A taxable person that must file the monthly intra-Community listing under VAT Code art. 53sexies, § 1 is excluded from quarterly filing.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Monthly return: by the twentieth day after the month it covers. Quarterly return: by the twenty-fifth day of the month after each calendar quarter.","evidenceIds":["e2","e3"]},{"text":"A switch from quarterly to monthly returns takes effect at the end of the quarter in which the conditions are first no longer met.","evidenceIds":["e11"]},{"text":"A material error found after filing is corrected by a new return for the same period before the filing deadline, or otherwise by a correction in the next return.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"EUR 2,500,000 annual turnover excluding VAT. The Justel copy still adds a EUR 250,000 limit for energy products, mobile phones, computers and registered land vehicles, which art. 6 of the 2025 decree removes.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-32b72a0c98fd312b8c980ca0. Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-f8accbbebd3b15bba74c3560, p-6a64b324bdcdd18e2ca2a171, p-41c9111f70cf081b42da8d26.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","Conflict between sources: the Justel consolidation of royal decree no. 1 (updated to 31 December 2025) still shows art. 17, § 2 with the EUR 250,000 condition, while art. 6 of the royal decree of 17 December 2025 replaces that paragraph with the single EUR 2,500,000 condition. Justel's header gives 10 January 2026 as the decree's entry into force and art. 33 sets no other date for art. 6; the exact date from which art. 6 applies was not confirmed from an official text. The archived FisconetPlus collection of the VAT royal decrees (vat-royal-decrees-fisconet-collection-2026-02, a secondary copy in French) shows art. 17 as 'Texte à partir du 10.01.2026' with the single EUR 2,500,000 condition, which agrees with the amending decree; proposition lk-c4db21de-c974-4662-9163-303c64c1bd3b records that text. Both readings are recorded; the newer decree text is the later instrument.","Art. 17, § 3 notification deadlines (tenth day after the quarter), § 5 (bankruptcy trustee annual return) and the reporting of the monthly/quarterly choice under royal decree no. 10 are not summarised.","For Flie: Flie does not file VAT returns. A company setting could hold the office's own chosen return period to time invoice exports for its accountant; it must not be presented as a legal determination.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e15"],"note":"Art. 6 of the Royal Decree of 17 December 2025 is in chapter 3, for which Art. 33 gives no separate start; the archived header shows 10 January 2026 as the entry into force of the decree. The transitional position of earlier operations is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7eb9ae45-e540-4716-8705-ad7411eaf88f

- inputSha256: `54999caa983d5bb4004d4b02e63c5a3c9e45394b0f24be5fdf9d328bed4abd1b`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-bbcbd6451e0a7c5ce78c1cd4 (context), vat-royal-decree-1-1992/p-99401f32a346887e0af4c0a6 (cited), vat-royal-decree-1-1992/p-7d515bffaa82d4d782428ab9 (context), vat-royal-decree-2025-12-17/p-e2e461d262c23b930a855970 (context), vat-royal-decree-2025-12-17/p-706534472942a08b3606bbbe (cited), vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (context), vat-royal-decree-2025-12-17/p-d708c2969e60c9feed5823b2 (context), vat-royal-decree-2025-12-17/p-c4bb6d596aaa40bb947acde1 (cited), vat-royal-decree-2025-12-17/p-b90e52e3caeedf4b80665f62 (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7eb9ae45-e540-4716-8705-ad7411eaf88f","kind":"obligation","title":"Royal decree no. 1 on VAT art. 12 (with art. 8 of the royal decree of 17 December 2025, from 1 January 2026): when an invoice must be corrected after issue, a correcting document (credit or debit note) is issued, also for structured electronic invoices under VAT Code art. 53, § 2bis; it may be replaced by a correcting statement from the customer, must refer to the invoice it corrects, and the supplier keeps a copy","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-99401f32a346887e0af4c0a6","quote":"Er wordt een verbeterend stuk in de zin van artikel 53, "},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-99401f32a346887e0af4c0a6","quote":"uitgereikt of opgesteld wanneer de factuur of "},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-99401f32a346887e0af4c0a6","quote":"na de uitreiking of het opstellen ervan, moeten worden verbeterd."},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-99401f32a346887e0af4c0a6","quote":"mag dit stuk worden vervangen door een door de medecontractant opgestelde verbeterende afrekening."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-99401f32a346887e0af4c0a6","quote":"bedoeld verbeterend stuk bevat een verwijzing naar de te verbeteren factuur of naar het te verbeteren stuk."},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-99401f32a346887e0af4c0a6","quote":"De belastingplichtigen stellen een kopie op van de in paragraaf 1 bedoelde verbeterende stukken."},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-706534472942a08b3606bbbe","quote":"in het eerste lid, worden de woorden \"of "},{"id":"e8","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-c4bb6d596aaa40bb947acde1","quote":"Dat artikel legt de verplichting vast voor de leverancier of dienstverrichter (of zijn medecontractant, wanneer de partijen hebben gekozen voor het mechanisme van self billing) om een verbeterend document (\"creditnota\" of \"debetnota\") uit te reiken wanneer de oorspronkelijke factuur moet worden gewijzigd."},{"id":"e9","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-c4bb6d596aaa40bb947acde1","quote":"moet worden uitgebreid naar de gestructureerde elektronische facturen en naar de documenten die in dezelfde vorm worden uitgereikt om die te wijzigen"},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"The supplier or service provider (or the customer under self-billing) whose invoice or document must be corrected.","evidenceIds":["e1","e8"]},"action":{"text":"Issues or draws up a correcting document referring to the invoice or document it corrects, and keeps a copy.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"The invoice (or a document of VAT Code art. 53, § 3 or royal decree no. 1 arts. 2, 6, 7, § 1 or 10) must be corrected after it was issued or drawn up.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Under the conditions of VAT Code art. 53, § 2, second paragraph, the document may be replaced by a correcting statement drawn up by the customer.","evidenceIds":["e4"]}],"timing":[{"text":"From 1 January 2026 the rule also covers corrections of structured electronic invoices issued under VAT Code art. 53, § 2bis (third and fourth paragraphs).","evidenceIds":["e7","e9","e10"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-99401f32a346887e0af4c0a6. Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-c4bb6d596aaa40bb947acde1, p-5d92e9d8e6bb36917069d1f6. Context passages outside the package: p-706534472942a08b3606bbbe (art. 8).","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","The Justel text of art. 12, § 1 does not yet show the words inserted by art. 8 of the royal decree of 17 December 2025; the timing claim relies on the amending decree. Art. 12, §§ 2 and 5 (documents corrected after entry in the books, documents of art. 10) are not summarised. The Minister of Finance regulates how the correcting document is issued; that regulation was not read.","Existing circular proposition lk-7e4cb249-958d-4de6-be58-09be5efd730f (guidance) says credit and debit notes correcting structured invoices follow the same route; this proposition records the decree text.","For Flie: corrections to an invoice should be a new linked credit or debit note, never an edit of the sent invoice. This matches Flie's append-only correction model; Flie must not present its export as the legal correcting document unless an accepted invoicing ticket says so.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10"],"note":"Start of chapter 4 (Arts. 8 to 11) of the Royal Decree of 17 December 2025, set by its Art. 33. The record rests on Art. 8. The rest of the decree starts on 10 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86c317c7-628e-4764-a189-12531828f4a4

- inputSha256: `5914be2d624c29a6190d8a983c924c12f02ec9fe5d87ad947e48de7e5e608ce8`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-d6795ae1143340511547914e (context), vat-royal-decree-1-1992/p-3c7ceed4fc9758f002d7f62f (cited), vat-royal-decree-1-1992/p-9b7e31a2318b41c376be7cd1 (cited), vat-royal-decree-1-1992/p-52d28894f1f667fa2759a386 (context), vat-royal-decree-1-1992/p-58756a3877cc439b120ddf03 (cited), vat-royal-decree-1-1992/p-0c6661e27ad479735dad07e8 (cited), vat-royal-decree-1-1992/p-c6d9cad63ab2e334382ed70d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86c317c7-628e-4764-a189-12531828f4a4","kind":"obligation","title":"Royal decree no. 1 on VAT arts. 3 and 5, § 2: a taxable person carrying out an operation treated as a supply (VAT Code art. 12) or a service (art. 19), for example works for its own needs, must draw up a document recording it, with a sequential number entered in the outgoing-invoice book, its name, address and VAT number, the date of the operation, the description of the operation and, per rate, the taxable amount and the VAT due","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-3c7ceed4fc9758f002d7f62f","quote":"De belastingplichtige die een handeling verricht die door artikel 12 van het Wetboek met een levering of door artikel 19 van het Wetboek met een dienst wordt gelijkgesteld, dient een stuk op te maken dat de handeling vaststelt."},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"een opeenvolgend nummer, volgens "},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"dat het stuk op eenduidige wijze identificeert, waaronder het is ingeschreven in het boek voor uitgaande facturen;"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"het adres van zijn administratieve of maatschappelijke zetel en het in artikel 50 van het Wetboek bedoelde btw-identificatienummer;"},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"de datum van de handeling;"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"de naam of de maatschappelijke benaming van de belastingplichtige en van het lid van de btw-eenheid in de zin van artikel 4,"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-0c6661e27ad479735dad07e8","quote":"per tarief, de vermelding van de maatstaf van heffing en het totaalbedrag van de verschuldigde belasting."},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-9b7e31a2318b41c376be7cd1","quote":"De factuur en het in artikel 3 bedoeld stuk worden respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin het belastbare feit van de belasting heeft plaatsgevonden overeenkomstig de artikelen 16 en 22 van het Wetboek."},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-3c7ceed4fc9758f002d7f62f","quote":"(1)<KB 2015-12-18/13, art. 6, 042; Inwerkingtreding : 07-01-2016>"}],"actor":{"text":"A taxable person carrying out an operation assimilated to a supply by VAT Code art. 12 or to a service by art. 19.","evidenceIds":["e1"]},"action":{"text":"Draws up a document recording the operation.","evidenceIds":["e1"]},"conditions":[{"text":"The document contains a sequential number in one or more series, identifying it uniquely, under which it is entered in the outgoing-invoice book; the taxable person's name, office address and VAT number; the date of the operation; and the data of art. 5, § 1, 6° and 7° (description and quantity); and, per rate, the taxable amount and the total VAT due (5°).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Art. 4, § 1 (separate proposition) sets the deadline: the fifteenth day of the month after the chargeable event.","evidenceIds":["e8"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-3c7ceed4fc9758f002d7f62f, p-58756a3877cc439b120ddf03. Context passages added in the second-opinion review: p-0c6661e27ad479735dad07e8 (art. 5, § 2, 5°) and p-9b7e31a2318b41c376be7cd1 (art. 4, § 1).","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","Which operations VAT Code arts. 12 and 19 assimilate (for instance works in immovable property for the company's own needs) was not read in this batch; the example in the title is a reading to be confirmed against the Code.","Royal decree no. 3 art. 3, § 1, 2° (separate proposition) makes this document a condition for deducting the VAT on such an operation.","For Flie: not a worker feature. A company that builds or renovates for its own use may need this document from its accountant; Flie at most records the work order as internal.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-07","evidenceIds":["e9"],"note":"Latest marker in the quoted Arts. 3 to 5 of Royal Decree no. 1 on VAT (Royal Decree of 18 December 2015). Art. 4 has its wording since 1 January 2016; Art. 5 § 2 carries no later marker. Earlier wordings applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d

- inputSha256: `385e0b61ecf49b684287cba66f9d9e99f267131845c32fdd1bff70233ef5cf18`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-39fc7033851b7f23d42f3b7e (context), vat-royal-decree-1-1992/p-6418e5403fee69ee5c9286b0 (cited), vat-royal-decree-1-1992/p-d1cbfbf609afa97f377dc89e (context), vat-royal-decree-1-1992/p-d24ddd16318acb20805d8d09 (context), vat-royal-decree-1-1992/p-3f9f0aed0b613b66860dd029 (cited), vat-royal-decree-1-1992/p-8589b5990af066b697c67d2a (context), vat-royal-decree-1-1992/p-b7c9f0085da9d04408ab7e8b (context), vat-royal-decree-1-1992/p-1fc47cc36463a75d533e057b (cited), vat-royal-decree-1-1992/p-5e08b9ea55f5adc7cfaef049 (context), vat-royal-decree-2025-12-17/p-35f808d90113ec6067d56a1d (context), vat-royal-decree-2025-12-17/p-224d83d3a509d91fbc955463 (cited), vat-royal-decree-2025-12-17/p-6574a147cbc0c2d78947867c (context), vat-royal-decree-2025-12-17/p-0d8f8e40e8e126ddab7493e7 (context), vat-royal-decree-2025-12-17/p-df74c2e043eb546b29bc2102 (cited), vat-royal-decree-2025-12-17/p-9f631e7e630a8f337d9768e5 (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d","kind":"obligation","title":"Royal decree no. 1 on VAT arts. 23, 25 and 29 (with art. 3 of the royal decree of 17 December 2025): a taxable person must record goods it sends to another member state for a service it performs there or for temporary use (at most 24 months), and goods entrusted to it for contract work; registers are filled without blanks and may be kept electronically; since the 2025 decree, entering the required data in the accounts counts as keeping these registers","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-6418e5403fee69ee5c9286b0","quote":"moet een register houden waarin hij de goederen optekent die door hemzelf of voor zijn rekening zijn verzonden of vervoerd, voor bedrijfsdoeleinden, naar een andere Lid-Staat van de Gemeenschap, met het oog op :"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-6418e5403fee69ee5c9286b0","quote":"het tijdelijk gebruik van deze goederen op het grondgebied van de Lid-Staat van aankomst van de verzending of van het vervoer van deze goederen, ten behoeve van een dienst die door de belastingplichtige wordt verricht;"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-6418e5403fee69ee5c9286b0","quote":"het tijdelijk gebruik van deze goederen voor een periode van ten hoogste 24 maanden op het grondgebied van een andere Lid-Staat"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-3f9f0aed0b613b66860dd029","quote":"Iedere belastingplichtige moet een register houden van de goederen die hem door een belastingplichtige worden toevertrouwd met het oog op de oplevering aan laatstgenoemde van een maakloonwerk"},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-1fc47cc36463a75d533e057b","quote":"worden zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven."},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-1fc47cc36463a75d533e057b","quote":"bedoelde registers kunnen op ge"},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-224d83d3a509d91fbc955463","quote":"Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers."},{"id":"e8","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-df74c2e043eb546b29bc2102","quote":"Bijgevolg zullen de in de artikelen 23 en 25 bedoelde registers slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden."},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-6418e5403fee69ee5c9286b0","quote":"de verrichting voor de belastingplichtige van een dienst in verband met expertises of werkzaamheden betreffende deze goederen, die daadwerkelijk worden verricht in de lidstaat van aankomst van de verzending of het vervoer van de goederen"},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"}],"actor":{"text":"Every taxable person that sends goods to another member state for the listed purposes, or receives goods for contract work.","evidenceIds":["e1","e4"]},"action":{"text":"Records the goods in the register of art. 23 (non-transfers) or art. 25 (contract work), or, since the 2025 decree, records the required data in its accounts; according to the report, formal registers then remain only for taxable persons without accounts meeting current standards.","evidenceIds":["e1","e4","e7","e8"]},"conditions":[{"text":"Art. 23 covers goods sent for expert work or processing in the other member state and returned, for temporary use there for a service the taxable person performs, or for temporary use of at most 24 months where temporary import relief would apply.","evidenceIds":["e1","e9","e2","e3"]},{"text":"Entries are made without blanks or gaps and corrections stay legible; registers may be kept electronically under ministerial modalities.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Temporary use for at most 24 months (art. 23, 4°).","evidenceIds":["e3"]}],"limitations":["Research package rq-8436aa14e57efb99b27c7238e023dbe0. Assigned passages cited: p-6418e5403fee69ee5c9286b0, p-3f9f0aed0b613b66860dd029, p-1fc47cc36463a75d533e057b. Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-df74c2e043eb546b29bc2102. Context passages outside the package: p-224d83d3a509d91fbc955463 (art. 3).","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","Art. 29 also requires registers to be numbered and stamped by the VAT control office before use; how that fits with the new art. 27 and electronic keeping was not checked. The contents of arts. 24 and 26 were not read. Existing circular proposition lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c (guidance) covers the non-transfer register from the circular.","For Flie: relevant when a company takes its own equipment to a site in another member state. An equipment or vehicle assignment to a foreign site could remind the office to note the transfer for its accountant; Flie does not keep the VAT register.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10"],"note":"Art. 3 of the Royal Decree of 17 December 2025 is in chapter 2, for which Art. 33 gives no separate start; the archived header shows 10 January 2026 as the entry into force of the decree. The transitional position of earlier operations is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0

- inputSha256: `135590fa7901e8a5b58cefa5e6ac66b302603b090003374437802d939abdb92d`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-32b72a0c98fd312b8c980ca0 (context), vat-royal-decree-1-1992/p-5278453bd38f25144ae6fa3b (cited), vat-royal-decree-1-1992/p-366ad19dafc0ff1edb70a0f9 (context), vat-royal-decree-2025-12-17/p-f8accbbebd3b15bba74c3560 (context), vat-royal-decree-2025-12-17/p-e2e461d262c23b930a855970 (cited), vat-royal-decree-2025-12-17/p-706534472942a08b3606bbbe (context), vat-royal-decree-2025-12-17/p-d708c2969e60c9feed5823b2 (context), vat-royal-decree-2025-12-17/p-c4bb6d596aaa40bb947acde1 (cited), vat-royal-decree-2025-12-17/p-b90e52e3caeedf4b80665f62 (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0","kind":"deadline","title":"Royal decree no. 1 on VAT art. 17bis (with art. 7 of the royal decree of 17 December 2025): a taxable person notified of a final replacement VAT return may object within six months, at the electronic address set by the Minister of Finance; since the 2025 decree the objection only needs the amounts that the missing return should have contained (via Intervat according to the report to the King), and objecting does not stop forced recovery or court action","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-5278453bd38f25144ae6fa3b","quote":"een definitieve vervangende aangifte ter kennis is gebracht, kan tegen die aangifte een bezwaarschrift indienen binnen zes maanden vanaf de datum waarop de kennisgeving van die aangifte uitwerking heeft."},{"id":"e2","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-e2e461d262c23b930a855970","quote":"\"Het in het eerste lid bedoelde bezwaar wordt ingediend op het door de minister van Financi"},{"id":"e3","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-e2e461d262c23b930a855970","quote":"de bedragen die vermeld hadden moeten worden in de in artikel 53, "},{"id":"e4","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-e2e461d262c23b930a855970","quote":"het derde lid wordt opgeheven."},{"id":"e5","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-c4bb6d596aaa40bb947acde1","quote":"In concreto zal de belastingplichtige er zich derhalve kunnen toe beperken de correcte bedragen voor de betrokken periode in te geven via de toepassing INTERVAT"},{"id":"e6","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-c4bb6d596aaa40bb947acde1","quote":"Tot slot wordt erin voorzien dat de administratie geen specifieke ontvangstmelding meer verstuurt"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-5278453bd38f25144ae6fa3b","quote":"De indiening van het in paragraaf 1 bedoelde bezwaar laat het recht van de administratie onverlet om over te gaan tot gedwongen invordering van de belastingschuld"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-5278453bd38f25144ae6fa3b","quote":"Het al dan niet indienen van het in paragraaf 1 bedoelde bezwaar laat het recht van de belastingplichtige onverlet om in rechte op te komen tegen de definitieve vervangende aangifte"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-5278453bd38f25144ae6fa3b","quote":"indigt van rechtswege de in dit artikel bedoelde bezwaarprocedure."},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"}],"actor":{"text":"A taxable person to whom a final replacement VAT return was notified under VAT Code art. 53, § 1ter, sixth paragraph.","evidenceIds":["e1"]},"action":{"text":"May lodge an objection against the final replacement return at the electronic address set by the Minister of Finance, stating the amounts that the unfiled return should have contained.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Before the 2025 decree the objection also had to state identification data and a justification of the amounts, and the administration confirmed receipt; art. 7 replaced the second paragraph and repealed the third, and according to the report the amounts are entered in Intervat without further justification and no separate acknowledgement is sent.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"The objection does not prevent forced recovery of the tax debt, and the taxable person may still go to court; a court action ends the objection procedure.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Within six months from the date on which the notification of the final replacement return takes effect.","evidenceIds":["e1"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-5278453bd38f25144ae6fa3b. Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-e2e461d262c23b930a855970, p-c4bb6d596aaa40bb947acde1.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","The Justel text of art. 17bis still shows the former second and third paragraphs (identification data, justification, acknowledgement of receipt); the amending decree replaces them. The date from which art. 7 applies was not confirmed beyond Justel's general entry into force of 10 January 2026.","Related: an existing proposition from another source covers the notification of a proposal for a replacement return (VAT chain); this one covers only the objection.","For Flie: outside Flie's scope; no feature proposed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10"],"note":"Art. 7 of the Royal Decree of 17 December 2025 is in chapter 3, for which Art. 33 gives no separate start; the archived header shows 10 January 2026 as the entry into force of the decree. The transitional position of earlier operations is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f290fec1-fd88-4011-9384-27a354280b22

- inputSha256: `418833aa5e3a50a06a10b1ff32056c527cd7c1dfcd541fa0647bfd907a5d6952`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-99401f32a346887e0af4c0a6 (context), vat-royal-decree-1-1992/p-7d515bffaa82d4d782428ab9 (cited), vat-royal-decree-1-1992/p-831b63a13acece6bf722fa37 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f290fec1-fd88-4011-9384-27a354280b22","kind":"exception","title":"Royal decree no. 1 on VAT art. 13: a simplified invoice is allowed when the amount is at most EUR 100 excluding VAT, under ministerial conditions for sector practice, for documents treated as an invoice, and since 1 January 2025 under the small-business exemption scheme; it still needs date and sequential number, supplier identity and VAT number, the customer's VAT number or name and address, the nature of the goods or services and the taxable amount and VAT per rate, but is excluded when the customer owes the VAT under VAT Code art. 51, §§ 2 or 4","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"De belastingplichtigen mogen een vereenvoudigde factuur uitreiken in de volgende gevallen :"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"wanneer het bedrag van de factuur niet hoger dan 100 euro is, exclusief belasting over de toegevoegde waarde;"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"wanneer, onder de voorwaarden te bepalen door de Minister van Financi"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"wanneer de belastingplichtige gebruikmaakt van de vrijstellingsregeling van belasting bedoeld in de artikelen 56bis tot en met 56undecies van het Wetboek."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"De vereenvoudigde factuur moet in elk geval de volgende vermeldingen bevatten :"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"het in artikel 50 van het Wetboek bedoelde btw-identificatienummer van de verkrijger of de ontvanger, of bij gebreke hieraan, zijn naam of maatschappelijke benaming en volledig adres;"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"de identificatie van de aard van de geleverde goederen of verrichte diensten;"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"de aanduiding, per tarief, van de maatstaf van heffing en het bedrag van de verschuldigde belasting;"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"noch voor de handelingen waarvoor de belasting verschuldigd is door de medecontractant krachtens artikel 51"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-7d515bffaa82d4d782428ab9","quote":"(2)<KB 2024-12-15/05, art. 3, 052; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"A taxable person issuing an invoice.","evidenceIds":["e1"]},"action":{"text":"May issue a simplified invoice with the reduced set of mentions.","evidenceIds":["e1","e5","e6","e7","e8"]},"conditions":[{"text":"Invoice amount at most EUR 100 excluding VAT; or sector practices or technical conditions under ministerial conditions; or a document treated as an invoice (correction); or use of the small-business exemption scheme of VAT Code arts. 56bis-56undecies.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Not allowed for, among others, operations for which the customer owes the VAT under VAT Code art. 51, §§ 2 or 4 (which covers the art. 20 reverse charge for works in immovable property).","evidenceIds":["e9"]}],"timing":[{"text":"The small-business scheme case applies from 1 January 2025.","evidenceIds":["e4","e10"]}],"quantities":[{"text":"EUR 100 excluding VAT.","evidenceIds":["e2"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-7d515bffaa82d4d782428ab9.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","The exclusion also covers certain cross-border operations (VAT Code arts. 14, § 3, 15, §§ 1-2, 25ter and 39bis), not summarised. Royal decree no. 3 art. 3, § 2 lets the deduction follow ministerial conditions in these cases; those conditions were not read. That the art. 20 reverse charge falls under VAT Code art. 51, §§ 2 or 4 is a reading of the cross-reference, not quoted text.","The 1 January 2025 date of case 4° comes from Justel's amendment note (2) under the article, which also marks mention 2° as changed; the note is an annotation of the consolidation, not rule text, and the amending royal decree of 15 December 2024 was not read.","For Flie: small repair invoices of at most EUR 100 excluding VAT may use fewer mentions, but not for reverse-charge construction work between contractors. Flie should not reduce invoice fields automatically.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10"],"note":"Latest marker in the quoted parts of Art. 13 of Royal Decree no. 1 on VAT (Royal Decree of 15 December 2024). An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f4cdebe-8a22-4955-8226-21d8258280b7

- inputSha256: `c73407db587dfbb2e2dca91246c264919c6c4e5c0ed16b4f8f3c79c631435771`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-art-20/p-538e704a7b02a089a893a918 (context), vat-royal-decree-1-art-20/p-6bf980779106a5adeb6a37e7 (cited), vat-royal-decree-1-art-20/p-832fa2b5680f41fcc33433a2 (context), vat-royal-decree-1-art-20/p-5b039e3ac045e1786116d7cf (cited), vat-royal-decree-1-art-20/p-96652ff1cb860fa9d1f7da8e (context), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (cited), vat-royal-decree-1-1992/p-fe50738b995d867598a0d773 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f4cdebe-8a22-4955-8226-21d8258280b7","kind":"obligation","title":"Royal decree no. 1 on VAT art. 20, §§ 1, 3 and 4 (current text from 1 January 2024): for works in immovable property and assimilated operations supplied by a taxable person established in Belgium, the customer pays the VAT if it is itself a taxable person filing periodic VAT returns; a VAT-identified customer that does not file such returns must tell the provider; the provider's invoice states no rate or VAT amount, mentions the elements justifying the reverse charge and, when the customer gave no such information, the fixed text 'Verlegging van heffing ...' giving one month to contest in writing; the customer reports the VAT in the return for the period in which it becomes chargeable","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-art-20","passageId":"p-6bf980779106a5adeb6a37e7","quote":"In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte."},{"id":"e2","sourceId":"vat-royal-decree-1-art-20","passageId":"p-6bf980779106a5adeb6a37e7","quote":"De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult"},{"id":"e3","sourceId":"vat-royal-decree-1-art-20","passageId":"p-5b039e3ac045e1786116d7cf","quote":"maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:"},{"id":"e4","sourceId":"vat-royal-decree-1-art-20","passageId":"p-5b039e3ac045e1786116d7cf","quote":"\"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.\"."},{"id":"e5","sourceId":"vat-royal-decree-1-art-20","passageId":"p-5b039e3ac045e1786116d7cf","quote":"Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist."},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt."},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-a7574ae21846d3b590af5bbc","quote":"(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"The customer (medecontractant) of a taxable person established in Belgium that performs an operation of art. 20, § 2, when the customer is itself a taxable person required to file periodic VAT returns.","evidenceIds":["e1"]},"action":{"text":"Pays the VAT due on the operation instead of the provider and reports it in its periodic return.","evidenceIds":["e1","e6"]},"conditions":[{"text":"A customer identified for VAT under VAT Code art. 50, § 1, first paragraph, 1° but not required to file periodic returns tells the provider it does not meet the condition when it communicates its VAT number.","evidenceIds":["e2","e7"]},{"text":"The provider's invoice and kept copy mention the elements that justify applying art. 20, show no rate and no VAT amount, and carry the fixed text 'Verlegging van heffing ...' when the customer did not give that information.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Unless the parties colluded, the provider is released from liability for the customer's status when the customer does not contest the invoice in writing.","evidenceIds":["e5"]}],"timing":[{"text":"A written contest is possible within one month after receipt of the invoice; without it the customer is deemed to acknowledge that it files periodic returns and is liable for the VAT, interest and fines if it does not.","evidenceIds":["e4"]},{"text":"The customer reports the VAT in the return for the period in which it becomes chargeable.","evidenceIds":["e6"]}],"limitations":["Research package rq-d4b224720db3a80e7da05b03252a7ef0. Assigned passages cited: p-6bf980779106a5adeb6a37e7, p-5b039e3ac045e1786116d7cf. Research package rq-8436aa14e57efb99b27c7238e023dbe0. Assigned passages cited: p-f8b1565de284a285ec7c2821.","Source: FisconetPlus text of royal decree no. 1, art. 20, current text from 1 January 2024 with its version history. FisconetPlus is an unofficial consolidation; the Official Gazette texts of the amending decrees were not read.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","The Justel text of art. 20 (p-f8b1565de284a285ec7c2821) has the same wording as the FisconetPlus current text; § 4 is quoted from Justel because the FisconetPlus § 4 passage of the current text is not in the package. The list of operations of § 2 is a separate proposition.","Art. 5, § 1, 9° bis of the same decree (separate proposition) requires 'Btw verlegd' instead of rates and VAT where the customer owes the VAT; how the two mentions combine on a single invoice was not checked against administrative guidance.","For Flie: subcontracting between construction companies is the main case. An invoice preview could show the fixed reverse-charge text and leave VAT empty when the office marks a customer as a VAT-return filer; the office decides, Flie never infers the customer's status.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e8"],"note":"Latest marker in the quoted parts of Art. 20 of Royal Decree no. 1 on VAT: § 4, replaced by the Royal Decree of 17 December 2023. The quoted §§ 1 and 3 apply from 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9

- inputSha256: `44b8d43c6f8f25b1d12fcb2514140489cc7e2f7dffdc1b285e309c89e337b8d8`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-art-5/p-c3db806fb6ac5b98ce0da019 (context), vat-royal-decree-1-art-5/p-2e3df717c0f8bb4560e04240 (cited), vat-royal-decree-1-art-5/p-84d95018c3dbabcd5fa70654 (context), vat-royal-decree-1-1992/p-9b7e31a2318b41c376be7cd1 (context), vat-royal-decree-1-1992/p-52d28894f1f667fa2759a386 (cited), vat-royal-decree-1-1992/p-58756a3877cc439b120ddf03 (cited), vat-royal-decree-1-1992/p-0c6661e27ad479735dad07e8 (context), vat-royal-decree-1-art-5/p-c07b4c2bf1bcbfc2e461f4ea (context), vat-royal-decree-1-art-5/p-3f0e95cd12ee16873947767a (cited), vat-royal-decree-1-art-5/p-31f71a820357138bd63819fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9","kind":"obligation","title":"Royal decree no. 1 on VAT art. 5, § 1 (text from 1 January 2025): an invoice must state its issue date and a unique sequential number, the supplier's name, address and VAT number, the customer's name, address and VAT number, the chargeable-event or payment date if different, the usual description and quantity of goods or services, per rate or exemption the taxable amount and unit price excluding VAT with discounts, the rates and total VAT, 'Btw verlegd' instead when the customer owes the VAT, the exemption ground, and a reference to earlier invoices for the same operation","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"de datum waarop ze respectievelijk worden uitgereikt of opgesteld en een opeenvolgend nummer, volgens één of meer reeksen, dat deze stukken op eenduidige wijze identificeert"},{"id":"e2","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"de naam of de maatschappelijke benaming van de leverancier van de goederen of van de dienstverrichter, het adres van zijn administratieve of maatschappelijke zetel en zijn in artikel 50 van het Wetboek bedoeld btw-identificatienummer."},{"id":"e3","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"3° de naam of de maatschappelijke benaming, het adres en het in artikel 50 van het Wetboek bedoeld btw-identificatienummer van de medecontractant"},{"id":"e4","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"5° de datum waarop het belastbare feit voor de levering van de goederen of de dienstverrichting heeft plaatsgevonden of de datum van de ontvangst van de prijs of een deel ervan, voorzover die datum vastgesteld is en verschilt van de uitreikingsdatum van de factuur;"},{"id":"e5","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"6° de gegevens die nodig zijn om de handeling te determineren en om het tarief van de belasting vast te stellen, inzonderheid de gebruikelijke benaming van de geleverde goederen en van de verstrekte diensten en hun hoeveelheid alsook het voorwerp van de diensten;"},{"id":"e6","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"8° voor elk tarief of elke vrijstelling, de maatstaf van heffing, de eenheidsprijs exclusief belasting, evenals de eventuele vooruitbetalingskortingen, prijskortingen en -rabatten indien deze niet in de eenheidsprijs zijn begrepen;"},{"id":"e7","sourceId":"vat-royal-decree-1-art-5","passageId":"p-2e3df717c0f8bb4560e04240","quote":"9° de vermelding van de tarieven van de belasting en het totaalbedrag van de te betalen of te herziene belasting."},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-52d28894f1f667fa2759a386","quote":"Btw verlegd \" in de plaats van de vermelding van de tarieven en van het totaalbedrag van de verschuldigde belasting wanneer de belasting verschuldigd is door de medecontractant"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"factuur uitgereikt door afnemer \", wanneer de medecontractant de factuur uitreikt in naam en voor rekening van de leverancier of de dienstverrichter"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"op grond waarvan de handeling van de belasting is vrijgesteld, of enige andere vermelding dat de handeling is vrijgesteld"},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"een verwijzing naar het vroeger uitgereikte stuk of stukken indien voor dezelfde handeling meerdere facturen of stukken worden uitgereikt of opgesteld. De factuur mag de medecontractant niet debiteren voor een bedrag als belasting waarvoor hij reeds eerder werd gedebiteerd"},{"id":"e12","sourceId":"vat-royal-decree-1-1992","passageId":"p-58756a3877cc439b120ddf03","quote":"alle andere vermeldingen die worden voorgeschreven ter uitvoering van het Wetboek of de ter uitvoering ervan genomen besluiten."},{"id":"e13","sourceId":"vat-royal-decree-1-art-5","passageId":"p-3f0e95cd12ee16873947767a","quote":"Art. 5, met ingang van 01.01.2025 (actuele versie)"}],"actor":{"text":"The supplier or service provider issuing an invoice (or the customer issuing it in the supplier's name and for its account).","evidenceIds":["e2","e9"]},"action":{"text":"States on the invoice the mentions listed in art. 5, § 1.","evidenceIds":["e1"]},"conditions":[{"text":"Issue date and a sequential number in one or more series that identifies the invoice uniquely and under which it is entered in the outgoing-invoice book.","evidenceIds":["e1"]},{"text":"Supplier's name, address of its administrative or registered office and VAT identification number; customer's name, address and VAT identification number.","evidenceIds":["e2","e3"]},{"text":"Date of the chargeable event or of receipt of (part of) the price, where fixed and different from the issue date.","evidenceIds":["e4"]},{"text":"Data needed to determine the operation and the rate, in particular the usual description and quantity of goods and the object of services.","evidenceIds":["e5"]},{"text":"Per rate or exemption: taxable amount, unit price excluding VAT, and prepayment discounts, price reductions and rebates not included in the unit price; the rates and total VAT due or to be revised.","evidenceIds":["e6","e7"]},{"text":"'Btw verlegd' instead of rates and VAT total when the customer owes the VAT; 'factuur uitgereikt door afnemer' for self-billing; the exemption ground or another mention that the operation is exempt; any other mention required by the Code or its decrees.","evidenceIds":["e8","e9","e10","e12"]},{"text":"Where several invoices are issued for the same operation, a reference to the earlier ones; an invoice may not charge VAT already charged.","evidenceIds":["e11"]}],"limitations":["Research package rq-99edc6a598c56e06a074b5b1319c9de4. Assigned passages cited: p-2e3df717c0f8bb4560e04240. Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-52d28894f1f667fa2759a386, p-58756a3877cc439b120ddf03.","Source: FisconetPlus text of royal decree no. 1, art. 5, current text from 1 January 2025 with its version history. Unofficial consolidation; the Official Gazette texts of the amending decrees were not read.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","The two texts agree for the cited points (the Justel copy shows the same wording, including 10° quater for the small-business exemption scheme inserted from 1 January 2025). Mentions for foreign representatives, intra-Community operations, means of transport and special margin schemes are not summarised.","Other mentions can be required elsewhere, for example the client statement for reduced construction VAT rates (royal decree no. 20) or the structured-invoice format of art. 13ter (covered by existing propositions on the decree of 8 July 2025).","For Flie: an invoice export or preview could check that these fields are present before the office sends an invoice. A missing field is a warning for the office, not a block, and Flie must not claim an invoice is VAT-compliant.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e13"],"note":"Start of the version of Art. 5 § 1 of Royal Decree no. 1 on VAT that this record names. The items quoted here, checked against the FisconetPlus history, stand mostly unchanged since 1 January 2013, so they already applied before; the list as a whole was different."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eaa260c2-0acb-48bc-ab3b-689c533dba15

- inputSha256: `0e6dcb2c9ca19a55303cbf3dad211b6789d35eecca1dedf2e01ce61a32210a5b`
- dependencyDigests: `{}`
- passages: vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (context), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (cited), vat-royal-decree-2025-12-17/p-1818cdd815e78e481c157441 (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-2025-12-17/p-b90e52e3caeedf4b80665f62 (context), vat-royal-decree-2025-12-17/p-0a4a4576c251256c16cd56cd (cited), vat-royal-decree-2025-12-17/p-e8085d26270b2497e3e59e13 (cited), vat-royal-decree-2025-12-17/p-5fcd58e64d55b8ed2600482e (context), vat-royal-decree-2025-12-17/p-72723a4388f1eba94c127419 (context), vat-royal-decree-2025-12-17/p-0d8f8e40e8e126ddab7493e7 (cited), vat-royal-decree-2025-12-17/p-df74c2e043eb546b29bc2102 (context), vat-royal-decree-8-art-1/p-00cdf85b4d72557923b5a90c (cited), vat-royal-decree-8-art-1/p-2c0af8c9ef0f8b6980a2dbcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eaa260c2-0acb-48bc-ab3b-689c533dba15","kind":"obligation","title":"Royal decree of 17 December 2025 art. 10 (adds a paragraph to royal decree no. 8, art. 1, from 1 January 2026): for structured electronic invoices issued under VAT Code art. 53, § 2bis, VAT is rounded by the rules that are part of the standards of royal decree no. 1 art. 13ter (European e-invoicing standard and its syntaxes) instead of the general rules, which round the VAT amount to the nearest cent on the third decimal and, as a rule, per invoice","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"\"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, "},{"id":"e2","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.\"."},{"id":"e3","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e4","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-0a4a4576c251256c16cd56cd","quote":"wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, al naargelang de derde decimaal al dan niet vijf bereikt."},{"id":"e5","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-e8085d26270b2497e3e59e13","quote":"de in het eerste lid van dat artikel bedoelde afronding van de verschuldigde btw moet worden verricht \"per stuk\" (en dus per factuur) telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur."},{"id":"e6","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-0d8f8e40e8e126ddab7493e7","quote":"met name inzake het recht op aftrek en de afronding van op dergelijke facturen opgenomen verschuldigde btw-bedragen."},{"id":"e7","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"Wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, naargelang de derde decimaal 5 bereikt of 5 niet bereikt."},{"id":"e8","sourceId":"vat-royal-decree-8-art-1","passageId":"p-00cdf85b4d72557923b5a90c","quote":"1° per stuk, telkens wanneer het bedrag van de belasting moet worden vermeld ofwel op een factuur of een ander stuk dat is opgemaakt ter uitvoering van het Wetboek"}],"actor":{"text":"Issuers of structured electronic invoices under VAT Code art. 53, § 2bis.","evidenceIds":["e1","e2"]},"action":{"text":"Round the VAT due on such invoices according to the rounding rules of the European e-invoicing standards referred to in royal decree no. 1 art. 13ter.","evidenceIds":["e2","e6"]},"conditions":[{"text":"General rule (royal decree no. 8, art. 1, first and second paragraphs, FisconetPlus text from 1 January 2026, also described in the report to the King): a VAT amount with more than two decimals is rounded up or down to the cent depending on whether the third decimal reaches five, and rounding is done per document, so per invoice.","evidenceIds":["e7","e8","e4","e5"]}],"timing":[{"text":"From 1 January 2026 (chapter 4 of the decree).","evidenceIds":["e3"]}],"limitations":["Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-8327c79033a12f2ce2455064, p-5d92e9d8e6bb36917069d1f6, p-0a4a4576c251256c16cd56cd, p-e8085d26270b2497e3e59e13, p-0d8f8e40e8e126ddab7493e7.","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","The general rule is quoted from the archived FisconetPlus text of royal decree no. 8, art. 1 (vat-royal-decree-8-art-1, text from 1 January 2026, unofficial consolidation; added in the second-opinion review) and from the report to the King; that text already holds the new fourth paragraph, and proposition lk-7150f264-36d1-46d6-8c2c-81ca3895f62b records art. 1 as a whole from it. The rounding rules of EN 16931 and Peppol BIS are recorded in existing Peppol propositions (for example the two-decimal rounding proposition). Existing circular proposition lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068 (guidance) states the same from circular 2026/C/65; this one records the decree.","Art. 11 of the decree repeals art. 4 of the royal decree of 8 July 2025 (from publication day); what that art. 4 said was not read here.","For Flie: if Flie ever produces Peppol invoices, VAT rounding must follow the EN 16931 rules (line and document amounts at two decimals), not the per-invoice cent rule; a test fixture with half-cent cases would be needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Start of chapter 4 (Arts. 8 to 11) of the Royal Decree of 17 December 2025, set by its Art. 33, for the rounding rule this record states."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-code-art-53 p-fcdb6e0f72954cda261128b9 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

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

### vat-code-art-53 p-913fbbb3f03d7512a8f70c40 (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
```

### vat-code-art-53 p-9c6d0e72f87b0086e89bbd48 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0, lk-e5324149-c498-4254-8a72-dd5bed3a0142)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0, lk-e5324149-c498-4254-8a72-dd5bed3a0142)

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

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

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

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### vat-code-art-53 p-c9b411e2e9d0e3a98e4a8e2c (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0, lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### vat-code-art-53 p-6e56090e44a1729b2f6b7b43 (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0, lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

```text
Art. 53, met ingang van 01.01.2025 [1. § 1ter, werd ingevoegd (Art. 3, W 12.03.2023, B.S. 23.03.2023, pg. 33328, Numac: 2023041020) met ingang van 01.01.2024 (Art. 21, 1° lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025 (art. 35, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329). 2. De tekst van art. 53, § 1, tweede lid, werd gewijzigd (Art. 7, W 21.03.2024, B.S. 09.04.2024, pg. 40955, Numac: 2024002757) eveneens met ingang van 01.01.2025 (Art. 26, W 21.03.2024)]
```

### vat-code-art-53 p-e98394d3092186eec0c55e8e (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0, lk-e5324149-c498-4254-8a72-dd5bed3a0142)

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

### vat-code-art-53 p-f4bce07e4d4a1e9671870154 (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-code-art-53 p-357ac86d2ae359237d293e2f (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### vat-code-art-53 p-930807156088e5c12bd18567 (context by lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

```text
Artikel 53
Tekst met ingang van 20.02.2026 [historiek]
```

### vat-code-art-53 p-4d2f6444f87e62a8312e3cf7 (cited by lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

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

### vat-code-art-53 p-64c2b918c9e2b7746d02a419 (cited by lk-dc71d830-9345-43a8-a665-f3b2988b97d0, lk-e5324149-c498-4254-8a72-dd5bed3a0142)

```text
§ 1bis. Paragraaf 1, eerste lid, 1°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 2 of 4, van de richtlijn 2006/112/EG.
Paragraaf 1, eerste lid, 2° en 3°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van een bijzondere regeling bedoeld in titel XII, hoofdstuk 6, van de richtlijn 2006/112/EG.
```

### vat-code-art-53 p-fe67593fad1c912f204d1f6e (cited by lk-dc71d830-9345-43a8-a665-f3b2988b97d0, lk-e5324149-c498-4254-8a72-dd5bed3a0142)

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

### vat-code-art-53 p-7545645b3a82de6399955b74 (context by lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-code-art-53 p-c41820fd4d83f899da6a783e (cited by lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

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

### vat-code-art-53 p-d17f60cff0e425de42b80a04 (context by lk-dc71d830-9345-43a8-a665-f3b2988b97d0, lk-e5324149-c498-4254-8a72-dd5bed3a0142)

```text
§ 1bis. Paragraaf 1, eerste lid, 1°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 2 of 4, van de richtlijn 2006/112/EG.
Paragraaf 1, eerste lid, 2° en 3°, is niet van toepassing op de belastingplichtige die uitsluitend handelingen verricht waarvoor hij gebruikmaakt van een bijzondere regeling bedoeld in titel XII, hoofdstuk 6, van de richtlijn 2006/112/EG.
```

### vat-code-art-53 p-c452a7e9bffeeb8ff7462713 (context by lk-dc71d830-9345-43a8-a665-f3b2988b97d0)

```text
Art. 53, met ingang van 01.01.2022 [§ 2, eerste lid, 2°, werd gewijzigd (Art. 21, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779) met ingang van 01.01.2022 (Art. 22, W 27.12.2021)]
```

### vat-code-art-53 p-b4c4c3a9d83a7b1775b4fa7a (cited by lk-e5324149-c498-4254-8a72-dd5bed3a0142)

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

### vat-code-art-53 p-5766f9e23530289fb2855fc2 (cited by lk-e5324149-c498-4254-8a72-dd5bed3a0142)

```text
Artikel 53 (*)
(1. De tekst van art. 53, § 1ter, werd ingevoegd (Art. 3, W 12.03.2023, B.S. 23.03.2023, pg. 33328, Numac: 2023041020) met ingang van 01.01.2024 (Art. 21, eerste lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025 (art. 35, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329))
2. De tekst van art. 53, § 1, tweede lid, werd gewijzigd (Art. 7, W 21.03.2024, B.S. 09.04.2024, pg. 40955, Numac: 2024002757) eveneens met ingang van 01.01.2025 (Art. 26, W 21.03.2024))
```

### vat-code-art-53 p-abf00cb1ab354bc12599baed (context by lk-e5324149-c498-4254-8a72-dd5bed3a0142)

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

### vat-code-art-60 p-980d903237e5925a1e4c64f0 (context by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135)

```text
Artikel 60
(Tekst met ingang van 01.01.2023)*retroactief
```

### vat-code-art-60 p-9189c3c233ec6c2bc69bbaff (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135)

```text
§ 1. Iedere belastingplichtige is ertoe gehouden de kopieën te bewaren van de facturen die door hemzelf, door zijn afnemer of zijn verkrijger of, in zijn naam en voor zijn rekening, door een derde worden uitgereikt.
Eenieder is gehouden zijn ontvangen facturen te bewaren.
```

### vat-code-art-60 p-ca566c5f261bc1ec94fb24ad (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135, lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
§ 2. De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen op voorwaarde dat hij deze op ieder verzoek en zonder onnodig uitstel ter beschikking stelt van de administratie belast met de belasting over de toegevoegde waarde.
In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt.
```

### vat-code-art-60 p-3b9a495fe9b11cc7f5085b77 (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135, lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
§ 3. De facturen en kopieën van facturen bedoeld in paragraaf 1 dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking.
```

### vat-code-art-60 p-1b399ea679bd04c5377368ef (context by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135)

```text
Artikel 60
(De tekst van art. 60 werd gewijzigd met ingang van 01.01.2023 *retroactief (Art. 97, W 18.12.2025, B.S. 30.12.2025, Numac: 2025009647)
```

### vat-code-art-60 p-da6d38b3f78d13daf6ab8c2b (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135)

```text
§ 1. Iedere belastingplichtige is ertoe gehouden de kopieën te bewaren van de facturen die door hemzelf, door zijn afnemer of zijn verkrijger of, in zijn naam en voor zijn rekening, door een derde worden uitgereikt.
Eenieder is gehouden zijn ontvangen facturen te bewaren.
```

### vat-code-art-60 p-fdaf169e8db5d292b1e1ddba (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135, lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
§ 2. De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen op voorwaarde dat hij deze op ieder verzoek en zonder onnodig uitstel ter beschikking stelt van de administratie belast met de belasting over de toegevoegde waarde.
In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt.
```

### vat-code-art-60 p-ea06bc59dd309059c4fc2ab4 (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135, lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
§ 3. De facturen en kopieën van facturen bedoeld in paragraaf 1 dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking.
```

### vat-code-art-60 p-fa7863767a1d9b1f85e931b1 (context by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135, lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
Art. 60, met ingang van 01.01.2023 [§§ 3 en 4, werden gewijzigd (Art. 103, W 20.11.2022, B.S. 30.11.2022, pg. 88145, Numac: 2022034191) met ingang van 01.01.2023 (Art. 105, eerste lid, W 20.11.2022)]
```

### vat-code-art-60 p-9540554057bb5ae8b91de7c6 (cited by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135)

```text
Art. 60, met ingang van 16.05.2014 [§ 2, eerste lid, werd gewijzigd (Art. 42, W 25.04.2014, B.S. 16.05.2014, pg. 39621)]
```

### vat-code-art-60 p-9506db20334ac2711a741e8d (context by lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135)

```text
Art. 60, met ingang van 01.01.2013 [het artikel werd vervangen (Art. 36, W 17.12.2012 (I), B.S. 21.12.2012 – Ed. 2, erratum B.S. 22.01.2013)]
```

### vat-code-art-60 p-02ad704a372a7ac3de990e11 (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende tien jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-742c41887cbf8c10fc4ad49b (cited by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-d70f46437f8807ffc83d5db2 (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
(*) De wijziging bij artikel 103, W 20.11.2022 (bewaringstermijn van 10 jaar i.p.v. 7 jaar) is van toepassing op de belastingen die opeisbaar geworden zijn vanaf 1 januari 2023 (Art. 105, eerste lid, W 20.11.2022)
[Top]
```

### vat-code-art-60 p-e84562c8f2b725129f86eb1b (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-c66bbaab287c4aa6c26abe3c (cited by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-074ed521df043d53791c5c01 (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
[Top]
```

### vat-code-art-60 p-33ee1ce89660bf55680647fa (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-351c90fa5e97f3b07011d66a (cited by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-74fef7298610040c0ac8c17e (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
[Top]
```

### vat-code-art-60 p-6697cdb82da9c761f540aa4d (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende tien jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-44adf669a6d6d6c3aba2154a (cited by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de dienstverrichter of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-a5b9d5216912eb03317521fa (context by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
(*) De wijziging bij artikel 103, W 20.11.2022 (bewaringstermijn van 10 jaar i.p.v. 7 jaar) is van toepassing op de belastingen die opeisbaar geworden zijn vanaf 1 januari 2023 (Art. 105, eerste lid, W 20.11.2022)
[Top]
```

### vat-code-art-60 p-08cfa81c821280b1f3446a76 (cited by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe, lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
Art. 60, met ingang van 01.01.2023 *retroactief (Art. 97, W 18.12.2025, B.S. 30.12.2025, Numac: 2025009647)
```

### vat-code-art-60 p-c6162e436c70e076da3764e8 (cited by lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe, lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
Art. 60, met ingang van 11.12.2023 [§ 5, tweede lid, werd gewijzigd (Art. 13, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474)]
```

### vat-code-art-60 p-d5e79cc02cfada3b33c84c45 (cited by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-c9cc5bd0b2bd5bdc1ebe6ef8 (cited by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de dienstverrichter of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-5fa257a8830612837bb0d37f (cited by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-code-art-60 p-15db28420c5b6b68a246d112 (cited by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de dienstverrichter of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### act-2025-12-18-various-tax p-e3734cc48004cd128136ab4d (context by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
Art. 100. Artikel 84ter van hetzelfde Wetboek, vervangen bij de wet van 23 november 2023 en gewijzigd bij de wet van 12 mei 2024, wordt vervangen als volgt:
"Art. 84ter. Indien zij voornemens is de in artikel 81bis, § 1, derde lid, 4°, bepaalde verjaringstermijn toe te passen, moet de administratie belast met de belasting over de toegevoegde waarde, op straffe van nietigheid van de rechtzetting, voorafgaandelijk bij aangetekende zending en op nauwkeurige wijze aan de betrokkene kennis geven van de aanwijzingen van fraude die tegen hem bestaan in de betreffende periode."
```

### act-2025-12-18-various-tax p-b252e33b81b28d78e54e75b3 (cited by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
Art. 101. De artikelen 97 tot 99 zijn van toepassing op de belastingen die opeisbaar geworden zijn vanaf 1 januari 2023.
```

### act-2025-12-18-various-tax p-57f3772def58430278b1579c (context by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b)

```text
Art. 102. Artikel 100 treedt in werking op een datum te bepalen door de Koning, en ten laatste op 1 januari 2028.
HOOFDSTUK 3. - Wijziging van het Wetboek diverse rechten en taksen om bepaalde ambtenaren toegang te verlenen tot het centraal aanspreekpunt van de Nationale Bank van België
```

### vat-code-art-60 p-652a93a5bb8e6f5ef3753e00 (cited by lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b, lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
[Top]
Historiek van de wijzigingen
```

### vat-code-art-60 p-c97feeb26cf64a29bc2a24e2 (cited by lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
-----------------------------------------------------------------------------------------------------------
```

### vat-code-art-60 p-d2f92c0f46cda0cfa1346da7 (context by lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22)

```text
Artikel 60 (*)
(De tekst van art. 60, § 5, tweede lid, werd gewijzigd met ingang van 11.12.2023 (Art. 13, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474))
```

### vat-rates-table-a-xxxi p-1ecd43028101795a9c466bb7 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-02740017e0d7acb82b1d6a76 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-8f708916146447fc63d156cd (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
Historiek van de wijzigingen
Tabel A, Rubriek XXXI, met ingang van 29.07.2025 (actuele versie) [§ 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2024 [§ 2, werd gewijzigd (Art. 30, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)]
Tabel A, Rubriek XXXI, met ingang van 03.11.2022 [§ 1, eerste lid, werd gewijzigd (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2022 [§ 1, 3° en 5°, werden vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2020 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021)]
Tabel A, rubriek XXXI, met ingang van 01.01.2013 [§ 1, werd gewijzigd (Art. 24, KB 30.04.2013, B.S. 08.05.2013)]
Tabel A, rubriek XXXI, met ingang van 17.06.2010 [§ 1, 4°, werd gewijzigd (Art. 3, KB 02.06.2010, B.S. 07.06.2010)]
Tabel A, rubriek XXXI, met ingang van 01.01.2009 [§ 2, werd gewijzigd (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009)]
Tabel A, rubriek XXXI, met ingang van 01.11.1995 [§ 1, 3°, werd gewijzigd (Art. 2, A t/m C, KB 20.10.1995)]
Tabel A, rubriek XXXI, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 2, A t/m O, KB 29.12.1992)]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen. (actuele versie)
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxi p-e7fa609e487581416b13d179 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-cd3f908aa685a6f89a8a3c5c (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-8b482425cd3402278d457b06 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 2, werd gewijzigd (Art. 30, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)) (1)
```

### vat-rates-table-a-xxxi p-38f357b67c0bef804433425a (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-46af62060bca1e5b483d6dfb (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-2144de0e229a1102ce25ae51 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
(1) Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024. (Art. 33, W 23.11.2023)
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, eerste lid, werd gewijzigd met ingang van 03.11.2022 (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779) – De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021. Errata B.S. 10.02.2022, pg. 9775))
```

### vat-rates-table-a-xxxi p-3f1991b1e1796833d4657412 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-36c5f8d76cd5dd2b67b700f1 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-9a1c91b3b72437c2a4ccce67 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, 3° en 5°, werd vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021) – De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021))
```

### vat-rates-table-a-xxxi p-079960d7ab1d456e5e57db3a (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-affca83915b94b5f2cce94e1 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-31a046b4ece21292d35bed6e (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, werd gewijzigd met ingang van 01.01.2013 (Art. 24, KB 30.04.2013, B.S. 08.05.2013))
```

### vat-rates-table-a-xxxi p-790ae06ec771e5bf323ee20f (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-d91b77a305305a17ae70c23e (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-741684f4b6ac0f174d04a67f (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, 4°, werd gewijzigd met ingang van 17.06.2010 (Art. 3, KB 02.06.2010, B.S. 07.06.2010))
```

### vat-rates-table-a-xxxi p-cc022031cc1ec265321bcdf7 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-2a9d15f1183088e8b294e4b8 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-82ce7fa7a2c474343f4a40b3 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, § 2, werd gewijzigd met ingang van 01.01.2009 (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009))
```

### vat-rates-table-a-xxxi p-e391cce40c9bf3f6df40641e (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-a8abd406fcd3464df3d7c7a6 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-c4a37fedc88148e3329036f9 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, § 1, 3°, werd gewijzigd met ingang van 01.11.1995 (Art. 2, A t/m C, KB 20.10.1995))
```

### vat-rates-table-a-xxxi p-79869f3f446665a7d4cbbaf2 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen en personen in moeilijkheden, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
```

### vat-rates-table-a-xxxi p-99ba0d13c0d7014f955c9cd2 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-03ad52474f1282ba2b56aaf9 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, is van toepassing met ingang van 01.01.1993 (Art. 2, A t/m O, KB 29.12.1992))
```

### vat-rates-table-a-xxxi p-d575a45a7a115e7629e94baa (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen en personen in moeilijkheden, de publiekrechtelijke of privaatrechtelijke personen die beheren :
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
```

### vat-rates-table-a-xxxi p-881e4c4f7e8594c0d1dcc756 (cited by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 3. Worden beoogd :
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw :
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-e1dcfd594d0bce03bcee30ed (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op :
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
```

### vat-rates-table-a-xxxi p-b8234317afcb46006e975329 (context by lk-6e4071da-627e-41f9-9efe-eafec4d8edc5, lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-beb79c68739291b2cf236152 (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-882ed9a3959f88c9194da305 (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-cb5712d214fb0e842bf45301 (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste vijftien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste vijftien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### programme-act-2025-07-18 p-616d332f59edda6873008295 (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
Art. 54. Rubriek VIII van tabel B van de bijlage bij hetzelfde besluit, ingevoegd bij het koninklijk besluit van 28 maart 1992 bekrachtigd bij de wet van 28 juli 1992, wordt opgeheven.
Afdeling 2. - Inwerkingtreding
```

### programme-act-2025-07-18 p-d52fa8469d04d41c6a755c85 (cited by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
Art. 55. Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad.
HOOFDSTUK 7. - HERINVOERING VAN EEN PERMANENT SYSTEEM SOCIALE REGULARISATIE
```

### programme-act-2025-07-18 p-d5d9fd25260ed5518fef12e2 (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
Art. 56. § 1. De aangever in de zin van artikel 40, 8°, kan middels een definitieve betaling zonder enig voorbehoud van een aanvullende sociale heffing, zijn regularisatieaangifte bedoeld in artikel 40, 2°, uitbreiden met het oog op het bekomen van een sociaal regularisatieattest dat de beroepsinkomsten dekt die onderworpen hadden moeten worden aan de betaling van verschuldigde niet verjaarde sociale bijdragen met toepassing van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 2. De niet verjaarde sociale bijdragen in de zin van het voormelde koninklijk besluit nr. 38 verschuldigd op deze beroepsinkomsten worden echter enkel als geregulariseerd beschouwd na de definitieve betaling zonder enig voorbehoud van een aanvullende sociale heffing die overeenkomt met 20 pct. van deze beroepsinkomsten.
§ 3. Als de regularisatieaangifte werd gedaan conform de voorwaarden voorzien in dit hoofdstuk, heeft de betaling van de heffing vermeld in dit artikel tot gevolg dat de geregulariseerde beroepsinkomsten niet meer onderworpen kunnen worden aan de betaling:
- van de bijdragen bepaald bij het voormelde koninklijk besluit nr. 38;
- van de verhogingen bedoeld in artikel 11bis van het voormelde koninklijk besluit nr. 38;
- van de verhogingen bedoeld in de artikelen 44, § 1, en 44bis van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het voormelde koninklijk besluit nr. 38; en
- van de administratieve boetes bedoeld in artikel 17bis van het voormelde koninklijk besluit nr. 38.
De betaling van de heffing bedoeld in dit artikel opent geen rechten op de uitkeringen bedoeld in artikel 18 van het voormelde koninklijk besluit nr. 38.
```

### programme-act-2025-07-18 p-5822cc5ef2ee55a658158e93 (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
Art. 51. Er wordt bij de dienst "voorafgaande beslissingen in fiscale zaken", een "Contactpunt regularisaties" opgericht, belast met de opdrachten die aan het contactpunt zijn toegekend door dit hoofdstuk.
Het wordt onder toezicht geplaatst van het college bedoeld in artikel 2 van het koninklijk besluit van 13 augustus 2004 houdende oprichting van de dienst "voorafgaande beslissingen in fiscale zaken" bij de Federale Overheidsdienst Financiën.
De beslissingen die het college in het raam van dit artikel neemt, worden goedgekeurd overeenkomstig artikel 3, eerste lid, van het koninklijk besluit van 13 augustus 2004 houdende oprichting van de dienst "voorafgaande beslissingen in fiscale zaken" bij de Federale Overheidsdienst Financiën.
HOOFDSTUK 6. - WIJZIGINGEN BETREFFENDE DE BELASTING OVER DE TOEGEVOEGDE WAARDE
Afdeling 1. - Verlaagd btw-tarief met betrekking tot de renovatie van privéwoningen, de afbraak van gebouwen en heropbouw van woningen en de levering van sommige brandstoffen
```

### programme-act-2025-07-18 p-10c4cbbb5dddf19c2154d80e (cited by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
Art. 52. Rubriek XXXI, § 4, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij het koninklijk besluit van 18 juli 1986 en vernummerd bij het koninklijk besluit van 17 maart 1992, wordt aangevuld met een bepaling onder 3°, luidende:
"3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.".
```

### programme-act-2025-07-18 p-b5b8e06bad644db1dd7f71dd (context by lk-cb1a8540-6cf1-46ae-b005-24149f7a0883)

```text
Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:
"XXXVII. Afbraak en heropbouw van woningen
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
```

### vat-rates-table-a-xxxvii p-7c298ac1a855e1a0798606ab (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 2. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-1135525c55e5b1b690116f4c (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 3. Het verlaagd tarief van zes pct. is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van een woning werd ingediend bij de bevoegde overheid vóór 1 juli 2023;
2° de op die handelingen verschuldigde belasting uiterlijk op 30 juni 2025 opeisbaar is overeenkomstig artikel 17, § 1, van het Wetboek.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
b) hetzij door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting wordt verhuurd of wordt verhuurd in het kader van een door de verkrijger aan hen toegekend beheersmandaat;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbaar feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt dat het gebouw dat de leverancier heeft laten afbreken en heroprichten en het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, hetzij om door de verkrijger aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties.
```

### vat-rates-table-a-xxxvii p-69246dc966ebc7212daffd1d (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 4. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot zes°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-225234c235f26350929ef0cc (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-473c2b368a4d43d946363959 (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 3. Het verlaagd tarief is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
b) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 2, tweede lid, 1° ;
c) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 4, tweede lid, 1°, a) en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbare feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle verkopers en kopers van het heropgerichte gebouw, de respectievelijke aandelen van de kopers in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, hetzij door de verkrijger aan een sociaal verhuurkantoor, dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, hetzij te worden verhuurd als woning aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op:
1° zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
2° de specifieke elementen van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-477a2b4d77bc2cfed2d5dc88 (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 4. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2 en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-a1e53191d248ed92eec8613e (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(1. De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024). 2. Bij beslissing, opgenomen in de Circulaire 2025/C/2 van 08.01.2025, werden bepaalde data welke zijn vermeld in § 9 van deze rubriek, eveneens verder in de tijd geplaatst)
```

### vat-rates-table-a-xxxvii p-d586ff676d760f603ca6d074 (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-e88556ca91b989798839e4c7 (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxvii p-2b490b1a53ecb10ec4cf30ed (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-bc1e19b22bf30e9411228bad (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
```

### vat-rates-table-a-xxxvii p-e7bb28bb26fd5925ad5f9943 (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1° en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
```

### vat-rates-table-a-xxxvii p-fbe8718b968bf79978dadcc0 (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-177521850729e59393f1deed (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-f29add83de881d3c91947dea (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Historiek van de wijzigingen
Tabel A, Rubriek XXXVII, met ingang van 02.03.2026 (Art.21 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291) (taalfout in §7, wijziging enkel in de Nederlandse tekst)
Tabel A, Rubriek XXXVII, met ingang van 29.07.2025 [de rubriek werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]
Tabel A, Rubriek XXXVII, met ingang van 24.12.2024 [1. § 3, eerste lid, 2° en § 8, 2°, werd gewijzigd (Art. 2, W 10.12.2024, B.S. 24.12.2024, pg. 141323, Numac: 2024011074) met ingang van 24.12.2024 (Art. 3, W 10.12.2024). 2. Bij beslissing, opgenomen in de Circulaire 2025/C/2 van 08.01.2025, werden bepaalde data welke zijn vermeld in § 9 van deze rubriek, eveneens verder in de tijd geplaatst)]
Tabel A, Rubriek XXXVII, met ingang van 01.06.2024 [de rubriek werd vervangen (Art. 114, W 12.05.2024, B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422) met ingang van 01.06.2024 (Art. 115, W 12.05.2024)]
Tabel A, Rubriek XXXVII, met ingang van 01.01.2024 [de rubriek werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)]
Tabel A, Rubriek XXXVII, met ingang van 01.01.2013 [het tweede lid, 4°, a), en 5°, werd gewijzigd (Art. 27, KB 30.04.2013, B.S. 08.05.2013)]
Tabel A, Rubriek XXXVII, met ingang van 17.06.2010 [het tweede lid, 3°, werd opgeheven (Art. 7, KB 02.06.2010, B.S. 07.06.2010)]
Tabel A, Rubriek XXXVII, met ingang van 01.01.2007 [de rubriek werd ingevoegd (Art. 55 en 56, W 27.12.2006, B.S. 28.12.2006 en art. 132, W 27.04.2007, B.S. 08.05.2007)]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
Tabel A, Rubriek XXXVII, met ingang van 02.03.2026 (Art.21 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### vat-rates-table-a-xxxvii p-a1fb30d9c776a8ab34df2c35 (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-1b2559a582d6332002ff18f1 (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
Btw, KB nr. 20, Bijlage, Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
Tekst met ingang van 02.03.2026 [historiek]
```

### vat-rates-table-a-xxxvii p-8f3c6b6a38ead4294675643a (cited by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-table-a-xxxvii p-b8e3790f861f44d135a84c82 (context by lk-2a54079a-88ee-4434-820a-5de1c195729e)

```text
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-royal-decree-1-1992 p-0a7f7a2563a5a89ec905d164 (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Art. 16.§ 1. [3 De in België gevestigde belastingplichtigen die in artikel 15, § 2, tweede lid, van het Wetboek bedoelde leveringen van goederen of in artikel 21bis, § 2, 9°, tweede lid, van het Wetboek bedoelde diensten verrichten, delen op elk moment ten behoeve van de ambtenaren van de administratie belast met de belasting over de toegevoegde waarde, per kalenderjaar het totale bedrag mee van hun leveringen van goederen en van hun diensten die in aanmerking komen voor de berekening van de in de artikelen 15, § 2, tweede lid, 3°, en 21bis, § 2, 9°, tweede lid, c), van het Wetboek bedoelde drempels.
Tenzij ze het voorwerp uitmaken van een factuur, worden de handelingen bedoeld in het eerste lid afzonderlijk ingeschreven in het in artikel 14, § 2, eerste lid, 3°, bedoelde dagboek van ontvangsten, met aanduiding van de aard van de verkochte goederen of diensten, de maatstaf van heffing, het bedrag van de verschuldigde belasting en de lidstaat van aankomst van de verzending of het vervoer van de goederen of die waar de ontvanger is gevestigd of zijn woonplaats of gebruikelijke verblijfplaats heeft.]3
§ 2. Voor de toepassing van artikel 53bis, § 1, van het Wetboek geldt de [1 in paragraaf 1]1 bedoelde verplichting eveneens voor de in artikel 25ter, § 1, tweede lid, 2°, van het Wetboek bedoelde belastingplichtigen en niet-belastingplichtige rechtspersonen die niet de in het tweede lid van die bepaling voorziene keuze hebben uitgeoefend, wat betreft het totale bedrag, voor het lopende kalenderjaar, van hun in die bepaling beoogde intracommunautaire verwervingen van goederen.
§ 3. De toepassing van [1 paragrafen 1 en 2]1 kan worden geregeld door of vanwege de Minister van Financiën wanneer zij dit noodzakelijk achten om de toepassing van de belasting en het toezicht op de juiste heffing ervan te verzekeren.
----------
(1)<KB 2012-12-19/03, art. 20, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-01-24/03, art. 1, 039; Inwerkingtreding : 16-05-2014>
(3)<KB 2021-06-29/01, art. 2, 048; Inwerkingtreding : 01-07-2021>
Hoofdstuk III. [1 - Periodieke aangifte, vervangende aangifte en bijzondere aangifte]1
----------
(1)<KB 2024-09-29/05, art. 2, 053; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-32b72a0c98fd312b8c980ca0 (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Art. 17.[1 § 1. De belastingplichtige die gehouden is tot het indienen van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte dient die aangifte in bij de door de minister van Financiën aangewezen dienst, uiterlijk de twintigste dag volgend op de maand waarop zij betrekking heeft.
§ 2. In afwijking van paragraaf 1 mag de belastingplichtige een kwartaalaangifte indienen, uiterlijk de vijfentwintigste dag van de maand na ieder kalenderkwartaal, wanneer:
1° de jaaromzet, exclusief belasting over de toegevoegde waarde, voor de volledige economische activiteit niet meer bedraagt dan 2.500.000 euro;
2° de jaaromzet, exclusief belasting over de toegevoegde waarde, niet meer bedraagt dan 250.000 euro voor het geheel van de leveringen van de navolgende goederen:
a) in artikel 415, § 1, van de programmawet van 27 december 2004 bedoelde energieproducten;
b) toestellen voor mobiele telefonie en computers alsmede hun randapparatuur, toebehoren en onderdelen;
c) landvoertuigen uitgerust met een motor onderworpen aan de reglementering betreffende de inschrijving.
De belastingplichtige die krachtens artikel 53sexies, § 1, van het Wetboek gehouden is tot de maandelijkse indiening van de btw-opgave van de intracommunautaire handelingen, is uitgesloten van de regeling bedoeld in het eerste lid.
§ 3. De overgang van de regeling kwartaalaangiften naar maandaangiften vindt plaats bij het verstrijken van het kalenderkwartaal waarin voor de eerste maal niet meer aan de in paragraaf 2 vermelde voorwaarden is voldaan. De belastingplichtige is gehouden uiterlijk de tiende van de maand volgend op dat kalenderkwartaal kennis te geven van die overgang door middel van de aangifte bedoeld in artikel 2 of 7bis van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde.
Alle andere overgangen van een aangifteregeling naar een andere kunnen, op uitdrukkelijk verzoek van de belastingplichtige, door de administratie worden toegestaan en treden in werking de eerste dag van het aangiftetijdvak van de door de belastingplichtige gevraagde regeling volgend op de datum van aanvaarding van de aanvraag door de betrokken administratie. Het verzoek wordt gedaan door middel van de aangifte bedoeld in artikel 2 of 7bis van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde.
§ 4. Wanneer de belastingplichtige, na de indiening van de in paragraaf 1 of 2 bedoelde aangifte in die aangifte een materiële vergissing vaststelt, dient hij, vóór het verstrijken van de indieningstermijn voor die aangifte, een nieuwe aangifte in voor dezelfde periode, die de vorige aangifte annuleert en vervangt.
Wanneer er geen aangifte kan worden ingediend vóór het verstrijken van de indieningstermijn van de te corrigeren aangifte, neemt de belastingplichtige een correctie op in de eerstvolgende aangifte die moet worden ingediend.
Onder materiële vergissing in de zin van het eerste lid wordt verstaan elke vergissing of elke vergetelheid die geen aanleiding geeft tot het opmaken of uitreiken van een verbeterend stuk.
§ 5. In afwijking van de paragrafen 1 en 2 dient de curator van een gefailleerde belastingplichtige, uitgezonderd in de gevallen bedoeld in artikel XX.140 van het Wetboek van economisch recht, volgens de modaliteiten bepaald in artikel 18, § 1 en § 2, en ten laatste op 28 februari van het kalenderjaar volgend op dat waarop ze betrekking heeft, een jaaraangifte in voor de aan de belasting onderworpen handelingen die hij elk jaar verricht in naam van die belastingplichtige, met ingang van de dag van het vonnis van faillietverklaring.
De curator voldoet de verschuldigde belasting ten laatste op 30 april van het kalenderjaar volgend op dat waarop de in het eerste lid bedoelde aangifte betrekking heeft.
In afwijking van het eerste lid, dient de curator bij de sluiting van het faillissement de in het eerste lid bedoelde aangifte in ten laatste op de laatste dag van de tweede maand die volgt op de datum van het vonnis tot sluiting van het faillissement.
De curator voldoet de verschuldigde belasting ten laatste binnen de drie maanden volgend op het verstrijken van de termijn voor de indiening van de in het derde lid bedoelde aangifte.]1
----------
(1)<KB 2024-09-29/05, art. 3, 053; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-5278453bd38f25144ae6fa3b (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Art. 17bis. [1 § 1. De belastingplichtige aan wie overeenkomstig artikel 53, § 1ter, zesde lid, van het Wetboek een definitieve vervangende aangifte ter kennis is gebracht, kan tegen die aangifte een bezwaarschrift indienen binnen zes maanden vanaf de datum waarop de kennisgeving van die aangifte uitwerking heeft.
Op straffe van onontvankelijkheid wordt het in het eerste lid bedoelde bezwaar ingediend op het door de minister van Financiën of zijn gemachtigde bepaalde elektronische adres en bevat het minstens de volgende gegevens:
1° de naam of de maatschappelijke benaming, het adres van zijn administratieve of maatschappelijke zetel, het e-mailadres en het btw-identificatienummer van de belastingplichtige;
2° de betrokken aangifteperiode;
3° de bedragen die vermeld hadden moeten worden in de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte die niet werd ingediend en die aanleiding heeft gegeven tot de definitieve vervangende aangifte;
4° de verantwoording van de waarachtigheid van de in 3° bedoelde bedragen.
De administratie belast met de belasting over de toegevoegde waarde bevestigt de ontvangst van het in het eerste lid bedoelde bezwaar.
§ 2. De indiening van het in paragraaf 1 bedoelde bezwaar laat het recht van de administratie onverlet om over te gaan tot gedwongen invordering van de belastingschuld die voortvloeit uit de definitieve vervangende aangifte waarvan overeenkomstig artikel 53, § 1ter, zesde lid, van het Wetboek kennis is gegeven, in het bijzonder wanneer de rechten van de Schatkist in gevaar zijn.
Het al dan niet indienen van het in paragraaf 1 bedoelde bezwaar laat het recht van de belastingplichtige onverlet om in rechte op te komen tegen de definitieve vervangende aangifte waarvan overeenkomstig artikel 53, § 1ter, zesde lid, van het Wetboek kennis werd gegeven.
De overeenkomstig het tweede lid ingestelde rechtsvordering beëindigt van rechtswege de in dit artikel bedoelde bezwaarprocedure.
§ 3. De beslissing of de ontstentenis van een beslissing met betrekking tot het in paragraaf 1, eerste lid, bedoelde bezwaar laat het recht van de administratie belast met de belasting over de toegevoegde waarde onverlet om de juiste toepassing van de belasting die verschuldigd is ten aanzien van het aangiftetijdvak met betrekking tot de desbetreffende vervangende aangifte na te gaan, alsmede om, in voorkomend geval, het bedrag ervan te corrigeren.]1
----------
(1)<Ingevoegd bij KB 2024-09-29/05, art. 4, 053; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-2025-12-17 p-b8bfd5b63d5d1d8617306c55 (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Art. 5. Artikel 1, § 2, van het koninklijk besluit nr. 27 van 26 juni 1973 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, ten aanzien van vlees van slachtdieren, laatstelijk gewijzigd bij het koninklijk besluit van 24 januari 2015, wordt aangevuld met een lid, luidende:
"Het in het eerste lid bedoelde register mag op elektronische wijze worden gehouden, in welk geval het tweede lid niet van toepassing is.".
HOOFDSTUK 3. - Periodiciteit voor de indiening van de periodieke btw-aangifte en de bezwaarprocedure in het kader van de nieuwe btw-ketting
```

### vat-royal-decree-2025-12-17 p-f8accbbebd3b15bba74c3560 (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Art. 6. In artikel 17, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, hersteld bij het koninklijk besluit van 29 september 2024, wordt het eerste lid vervangen als volgt:
" § 2. In afwijking van paragraaf 1, mag de belastingplichtige een kwartaalaangifte indienen, uiterlijk de vijfentwintigste dag van de maand na ieder kalenderkwartaal, wanneer de jaaromzet, exclusief belasting over de toegevoegde waarde, voor de volledige economische activiteit niet meer bedraagt dan 2.500.000 euro.".
```

### vat-royal-decree-2025-12-17 p-e2e461d262c23b930a855970 (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Art. 7. In artikel 17bis, § 1, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 29 september 2024, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"Het in het eerste lid bedoelde bezwaar wordt ingediend op het door de minister van Financiën of zijn gemachtigde bepaalde elektronische adres en bevat, voor de betrokken aangifteperiode, de bedragen die vermeld hadden moeten worden in de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte die niet werd ingediend en die aanleiding heeft gegeven tot de definitieve vervangende aangifte.";
2° het derde lid wordt opgeheven.
HOOFDSTUK 4. - Gestructureerde elektronische facturen
```

### vat-royal-decree-2025-12-17 p-67d2ac6cfb88a2af286cfe9e (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Artikel 17, § 2, eerste lid, 2°, van het koninklijk besluit nr. 1 voorziet in een bijkomende drempelvoorwaarde wanneer de belastingplichtige actief is in bepaalde sectoren die historisch gezien geacht werden bovengemiddeld fraudegevoelig te zijn. De belastingplichtige mag aldus geen jaaromzet realiseren, exclusief belasting over de toegevoegde waarde, die meer bedraagt dan 250.000 euro voor het geheel van de leveringen van de volgende goederen:
- de in artikel 415, § 1, van de programmawet van 27 december 2004 bedoelde energieproducten;
- de toestellen voor mobiele telefonie en computers alsmede hun randapparatuur, toebehoren en onderdelen;
- de landvoertuigen uitgerust met een motor onderworpen aan de reglementering betreffende de inschrijving.
```

### vat-royal-decree-2025-12-17 p-41c9111f70cf081b42da8d26 (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Artikel 6 van dit besluit vereenvoudigt artikel 17, § 2, eerste lid, van het koninklijk besluit nr. 1 door voor de mogelijkheid om kwartaalaangiften in te dienen nog maar één algemene voorwaarde te behouden inzake de jaarlijkse omzetdrempel, namelijk de drempel van 2.500.000 euro voor de gehele economische activiteit van de belastingplichtige. Als die drempel wordt overschreden is de belastingplichtige er nog steeds toe gehouden zijn periodieke btw-aangiften maandelijks in te dienen. Deze vereenvoudiging zal zowel voor de administratie als voor de betrokken belastingplichtigen een vermindering van de administratieve lasten met zich meebrengen, zonder dat zulks, rekening houdend met de aangepaste methoden van risico-analyse, aanleiding geeft tot verhoging van het btw-frauderisico.
Belastingplichtigen (ongeacht of ze in die sectoren actief zijn of niet) blijven uiteraard vrij om er niet voor te kiezen hun periodieke aangiften per kwartaal in te dienen wanneer zij die drempel van 2.500.000 euro niet overschrijden. Op die manier kunnen ze aldus gebruik maken van de mogelijkheid maandelijks teruggaaf te verkrijgen van hun btw-tegoeden.
```

### vat-royal-decree-2025-12-17 p-f3208b7dd0601cd8775a1526 (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Artikel 7
```

### vat-royal-decree-2025-12-17 p-d01c6a2dbfe54a1dc55ee96b (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Artikel 6
```

### vat-royal-decree-2025-12-17 p-6a64b324bdcdd18e2ca2a171 (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2)

```text
Artikel 17, § 2, eerste lid, van het koninklijk besluit nr. 1 bepaalt de voorwaarden waaronder een krachtens artikel 53, § 1, eerste lid, 2°, van het Wetboek tot indiening van een periodieke btw-aangifte gehouden belastingplichtige, die aangifte, in afwijking van de basisregel die in een maandelijkse indiening voorziet, per kwartaal kan indienen.
Het basiscriterium op grond waarvan een dergelijke afwijkende aangifteperiodiciteit wordt toegelaten betreft het bedrag van de jaarlijkse omzet die door die belastingplichtige wordt gerealiseerd. Overeenkomstig artikel 17, § 2, eerste lid, 1°, van het koninklijk besluit nr. 1, is dit bedrag in principe vastgesteld op 2.500.000 euro voor de gehele economische activiteit van de belastingplichtige, ongeacht of die handelingen geheel of slechts gedeeltelijk (in het geval van een gemengde belastingplichtige) belast zijn.
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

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

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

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

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-274a43b0-ab6e-4d81-856e-1f95def255d2, lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-1-1992 p-bbcbd6451e0a7c5ce78c1cd4 (context by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f)

```text
Art. 11. De in artikel 11 van het Wetboek bedoelde overdracht van een algemeenheid van goederen of van een bedrijfsafdeling, evenals de in artikel 18, § 3, van het Wetboek bedoelde handelingen, moeten worden vastgesteld in een stuk dat door de bij de overdracht betrokken partijen wordt opgesteld en waarvan elke partij een exemplaar ontvangt.
Dit stuk moet inzonderheid de volgende vermeldingen bevatten :
1° de datum van de overdracht of van de handelingen;
2° de naam of de maatschappelijke benaming en het adres van de betrokken partijen en, in voorkomend geval, hun BTW-identificatienummer bedoeld in artikel 50 van het Wetboek;
3° een nauwkeurige beschrijving van het voorwerp van de overdracht of van de handeling;
4° de prijs.
```

### vat-royal-decree-1-1992 p-99401f32a346887e0af4c0a6 (cited by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-f290fec1-fd88-4011-9384-27a354280b22)

```text
Art. 12.[1 § 1. Er wordt een verbeterend stuk in de zin van artikel 53, § 2, derde lid, van het Wetboek, uitgereikt of opgesteld wanneer de factuur of één van de in artikel 53, § 3, eerste lid, van het Wetboek en de artikelen 2, 6, 7, § 1, en 10 bedoelde stukken, na de uitreiking of het opstellen ervan, moeten worden verbeterd.
Onder de in artikel 53, § 2, tweede lid, van het Wetboek bedoelde voorwaarden mag dit stuk worden vervangen door een door de medecontractant opgestelde verbeterende afrekening.
§ 2. De belastingplichtigen en de niet-belastingplichtige rechtspersonen stellen een verbeterend stuk op wanneer één van de in de artikelen 3, 9, 10 en 11 bedoelde stukken moet worden verbeterd na de inschrijving ervan in de door artikel 14 voorgeschreven boeken. De belastingplichtige vervult dezelfde verplichting wanneer het in artikel 7, § 2, bedoeld stuk moet worden verbeterd.
§ 3. Het in de paragrafen 1 en 2 bedoeld verbeterend stuk bevat een verwijzing naar de te verbeteren factuur of naar het te verbeteren stuk. De Minister van Financiën regelt hoe het verbeterend stuk moet worden uitgereikt of opgesteld.
§ 4. De belastingplichtigen stellen een kopie op van de in paragraaf 1 bedoelde verbeterende stukken.
§ 5. Voor de toepassing van artikel 10, moeten dit verbeterend stuk en de kopie ervan voor akkoord worden ondertekend door beide partijen met vermelding van de hoedanigheid van de ondertekenaars.]1
----------
(1)<KB 2012-12-19/03, art. 15, 033; Inwerkingtreding : 01-01-2013>
Afdeling 5. [1 - Vereenvoudigde facturen]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 16, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-7d515bffaa82d4d782428ab9 (cited by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-f290fec1-fd88-4011-9384-27a354280b22)

```text
Art. 13.[1 De belastingplichtigen mogen een vereenvoudigde factuur uitreiken in de volgende gevallen :
1° wanneer het bedrag van de factuur niet hoger dan 100 euro is, exclusief belasting over de toegevoegde waarde;
2° wanneer, onder de voorwaarden te bepalen door de Minister van Financiën, de handels- of administratieve praktijken van de betrokken bedrijfssector of de technische voorwaarden waaronder die facturen worden uitgereikt de naleving bemoeilijken van alle bedoelde verplichtingen;
3° wanneer het uitgereikt document of bericht met een factuur wordt gelijkgesteld, overeenkomstig artikel 53, § 2, derde lid, van het Wetboek;
[2 4° wanneer de belastingplichtige gebruikmaakt van de vrijstellingsregeling van belasting bedoeld in de artikelen 56bis tot en met 56undecies van het Wetboek.]2
De vereenvoudigde factuur moet in elk geval de volgende vermeldingen bevatten :
1° de datum waarop ze is uitgereikt en een opeenvolgend nummer, volgens één of meer reeksen, dat de factuur op eenduidige wijze identificeert, waaronder ze wordt ingeschreven in het boek voor uitgaande facturen van de leverancier of de dienstverrichter;
2° [2 de naam of de maatschappelijke benaming van de leverancier of van de dienstverrichter, het adres van zijn administratieve of maatschappelijke zetel en zijn in artikel 50 van het Wetboek bedoeld btw-identificatienummer of het individueel nummer dat hem overeenkomstig artikel 292 ter, tweede alinea, van Richtlijn 2006/112/EG door de lidstaat van vestiging werd toegekend of, in het kader van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek, de vermeldingen eigen aan het betrokken lid;]2
3° het in artikel 50 van het Wetboek bedoelde btw-identificatienummer van de verkrijger of de ontvanger, of bij gebreke hieraan, zijn naam of maatschappelijke benaming en volledig adres;
4° de identificatie van de aard van de geleverde goederen of verrichte diensten;
5° de aanduiding, per tarief, van de maatstaf van heffing en het bedrag van de verschuldigde belasting;
6° wanneer het uitgereikte document of bericht met een factuur wordt gelijkgesteld, overeenkomstig artikel 53, § 2, derde lid, van het Wetboek, een specifieke en ondubbelzinnige verwijzing naar de oorspronkelijke factuur, met specifieke vermelding van de aangebrachte wijziging.
Het eerste lid mag niet worden toegepast voor de in de artikelen 14, § 3, 15, §§ 1 en 2, 25ter en 39bis van het Wetboek bedoelde handelingen, noch voor de handelingen waarvoor de belasting verschuldigd is door de medecontractant krachtens artikel 51, §§ 2 of 4 van het Wetboek.]1
----------
(1)<KB 2012-12-19/03, art. 17, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2024-12-15/05, art. 3, 052; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-2025-12-17 p-706534472942a08b3606bbbe (cited by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Art. 8. In artikel 12, § 1, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij het koninklijk besluit van 19 december 2012, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "of § 2bis, derde lid," ingevoegd tussen de woorden "53, § 2, derde lid," en de woorden "van het Wetboek";
2° in de tweede lid, worden de woorden "of § 2bis, vierde lid," ingevoegd tussen de woorden "53, § 2, tweede lid," en de woorden "van het Wetboek".
```

### vat-royal-decree-2025-12-17 p-6ad713955179c29b278b6615 (context by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 9. In artikel 3, § 1, van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 18 december 2015, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 1°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2";
b) in de bepaling onder 7°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2".
```

### vat-royal-decree-2025-12-17 p-d708c2969e60c9feed5823b2 (context by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Artikel 7 brengt een kleine wijziging aan in de procedure van betwisting door de belastingplichtige voorzien bij kennisgeving van een in artikel 53, § 1ter, zevende lid, van het Wetboek bedoelde definitieve vervangende aangifte. Die procedure is de laatste fase in de nieuwe procedure van de vervangende btw-aangifte.
```

### vat-royal-decree-2025-12-17 p-c4bb6d596aaa40bb947acde1 (cited by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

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

### vat-royal-decree-2025-12-17 p-b90e52e3caeedf4b80665f62 (context by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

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

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-7eb9ae45-e540-4716-8705-ad7411eaf88f, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-royal-decree-1-1992 p-d6795ae1143340511547914e (context by lk-86c317c7-628e-4764-a189-12531828f4a4)

```text
Art. 2.[1 De belastingplichtige stelt een stuk en een kopie daarvan op voor de in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen van goederen.]1
----------
(1)<KB 2012-12-19/03, art. 4, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-3c7ceed4fc9758f002d7f62f (cited by lk-86c317c7-628e-4764-a189-12531828f4a4)

```text
Art. 3.De belastingplichtige die een handeling verricht die door artikel 12 van het Wetboek met een levering of door artikel 19 van het Wetboek met een dienst wordt gelijkgesteld, dient een stuk op te maken dat de handeling vaststelt.
[1 ...]1
----------
(1)<KB 2015-12-18/13, art. 6, 042; Inwerkingtreding : 07-01-2016>
Afdeling 2. [1 - Uitreikingstermijn]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 5, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-9b7e31a2318b41c376be7cd1 (cited by lk-86c317c7-628e-4764-a189-12531828f4a4, lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
Art. 4.[1 § 1. [2 De factuur en het in artikel 3 bedoeld stuk worden respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin het belastbare feit van de belasting heeft plaatsgevonden overeenkomstig de artikelen 16 en 22 van het Wetboek.
In afwijking van het eerste lid, worden de factuur en het in artikel 3 bedoeld stuk respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin de belasting overeenkomstig de artikelen 17, § 1, derde lid en § 4, en 22bis, § 1, derde lid en § 4, van het Wetboek opeisbaar wordt over het geheel of een deel van de prijs.]2
§ 2. Voor de onder de voorwaarden van artikel 39bis van het Wetboek verrichte leveringen van goederen worden de factuur en het in artikel 2 bedoeld stuk respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin de levering werd verricht.
§ 3. Voor de leveringen van goederen bedoeld in artikel 16, § 2, eerste lid en de diensten bedoeld in artikel 22, § 2, eerste lid, van het Wetboek die aanleiding geven tot opeenvolgende afrekeningen of betalingen, wordt de factuur uitgereikt uiterlijk de vijftiende dag van de maand na het verstrijken van de periode waarop de afrekening of de betaling betrekking heeft.
Voor doorlopende diensten die gedurende een periode langer dan één jaar geen aanleiding geven tot afrekeningen of betalingen in die periode, bedoeld in artikel 22, § 2, tweede lid, van het Wetboek, wordt de factuur uitgereikt uiterlijk de vijftiende dag van de maand na het verstrijken van elk kalenderjaar.
§ 4. Het in artikel 53, § 3, eerste lid, van het Wetboek bedoeld stuk wordt uitgereikt uiterlijk de vijftiende dag van de maand na die waarin het goed of de dienst aan een ander lid werd verschaft.
Evenwel, wanneer de prijs of een deel ervan werd ontvangen vóór de levering van het goed of het verrichten van de dienst, wordt het stuk uitgereikt uiterlijk de vijftiende van de maand na die van de ontvangst van de prijs of een deel ervan.]1
----------
(1)<KB 2013-04-30/08, art. 1, 035; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-12-18/13, art. 2, 042; Inwerkingtreding : 01-01-2016>
Afdeling 3. [1 - Vermeldingen]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 7, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-52d28894f1f667fa2759a386 (cited by lk-86c317c7-628e-4764-a189-12531828f4a4, lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
Art. 5.[1 § 1. De factuur en het in artikel 2 bedoeld stuk vermelden :
1° de datum waarop ze respectievelijk worden uitgereikt of opgesteld en een opeenvolgend nummer, volgens één of meer reeksen, dat deze stukken op eenduidige wijze identificeert, waaronder ze worden ingeschreven in het boek voor uitgaande facturen van de leverancier of de dienstverrichter;
2° de naam of de maatschappelijke benaming van de leverancier van de goederen of van de dienstverrichter, het adres van zijn administratieve of maatschappelijke zetel en zijn in artikel 50 van het Wetboek bedoeld btw-identificatienummer.
In het kader van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek, worden deze vermeldingen vervangen door de vermeldingen eigen aan het betrokken lid;
2° bis wanneer de schuldenaar de leverancier van de goederen of de dienstverrichter is die niet in België is gevestigd en :
a) hij heeft hier te lande een aansprakelijke vertegenwoordiger laten erkennen overeenkomstig artikel 55, § 1 of § 2, van het Wetboek, de identiteit en het adres van de aansprakelijke vertegenwoordiger en de aanduiding van zijn hoedanigheid;
b) hij wordt vertegenwoordigd door een vooraf erkende persoon overeenkomstig artikel 55, § 3, van het Wetboek, de identiteit, het adres en het btw-identificatienummer toegekend aan die persoon en de aanduiding van zijn hoedanigheid;
3° de naam of de maatschappelijke benaming, het adres en het in artikel 50 van het Wetboek bedoeld btw-identificatienummer van de medecontractant of, wanneer het in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen betreft, de naam of de maatschappelijke benaming, het adres en het btw-identificatienummer dat in de lidstaat van bestemming van de goederen aan de belastingplichtige is toegekend;
3° bis wanneer de schuldenaar de medecontractant is die niet in België is gevestigd en :
a) hij heeft hier te lande een aansprakelijke vertegenwoordiger laten erkennen overeenkomstig artikel 55, § 1 of § 2, van het Wetboek, de identiteit en het adres van de aansprakelijke vertegenwoordiger en de aanduiding van zijn hoedanigheid;
b) hij wordt vertegenwoordigd door een vooraf erkende persoon overeenkomstig artikel 55, § 3, van het Wetboek, de identiteit, het adres en het btw-identificatienummer toegekend aan die persoon en de aanduiding van zijn hoedanigheid;
4° a) voor de diensten bedoeld in artikel 21, § 2, van het Wetboek, het nummer waaronder de ontvanger voor btw-doeleinden is geïdentificeerd en waaronder hem de dienst werd verstrekt;
b) voor de handelingen bedoeld in artikel 39bis, eerste lid, 1°, van het Wetboek, het nummer waaronder de ontvanger in een andere lidstaat voor btw-doeleinden is geïdentificeerd;
c) in geval van toepassing van het bepaalde in artikel 25ter, § 1, tweede lid, 3°, van het Wetboek, een verwijzing naar de toepassing van die bepaling, het nummer waaronder de belastingplichtige voor btw-doeleinden in een andere lidstaat is geïdentificeerd en waaronder hij de intracommunautaire verwerving en de daarop aansluitende levering van goederen verricht heeft, en het nummer waaronder de bestemmeling van de levering voor btw-doeleinden is geïdentificeerd overeenkomstig artikel 50 van het Wetboek;
5° de datum waarop het belastbare feit voor de levering van de goederen of de dienstverrichting heeft plaatsgevonden of de datum van de ontvangst van de prijs of een deel ervan, voorzover die datum vastgesteld is en verschilt van de uitreikingsdatum van de factuur;
6° de gegevens die nodig zijn om de handeling te determineren en om het tarief van de belasting vast te stellen, inzonderheid de gebruikelijke benaming van de geleverde goederen en van de verstrekte diensten en hun hoeveelheid alsook het voorwerp van de diensten;
7° de in artikel 8bis, § 2, van het Wetboek opgesomde gegevens voor de leveringen van vervoermiddelen bedoeld in artikel 8bis, § 1, van het Wetboek, evenals het merk, het model, de cilinderinhoud, de motorsterkte en het chassisnummer in geval van levering van nieuwe of tweedehandse personenauto's of auto's voor dubbel gebruik en, wanneer het gaat om tweedehandse personenauto's en tweedehandse auto's voor dubbel gebruik, de datum van de eerste inverkeersstelling en, voor de werken, het wassen uitgezonderd, verricht aan motorvoertuigen, de vermelding van de nummerplaat van het voertuig;
8° voor elk tarief of elke vrijstelling, de maatstaf van heffing, de eenheidsprijs exclusief belasting, evenals de eventuele vooruitbetalingskortingen, prijskortingen en -rabatten indien deze niet in de eenheidsprijs zijn begrepen;
9° de vermelding van de tarieven van de belasting en het totaalbedrag van de te betalen of te herziene belasting. Het totaalbedrag van de te betalen of te herziene belasting dient te worden uitgedrukt in de nationale munteenheid van de lidstaat die de toe te passen regels bepaalt voor de uitreiking van de facturen, overeenkomstig artikel 53decies, § 1, van het Wetboek [3 en, wanneer de handeling plaatsvindt in een andere lidstaat van de Gemeenschap, de vermelding dat het tarief en de te betalen of te herziene belasting die lidstaat betreffen]3;
9° bis " Btw verlegd " in de plaats van de vermelding van de tarieven en van het totaalbedrag van de verschuldigde belasting wanneer de belasting verschuldigd is door de medecontractant;
```

### vat-royal-decree-1-1992 p-58756a3877cc439b120ddf03 (cited by lk-86c317c7-628e-4764-a189-12531828f4a4, lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
9° ter " factuur uitgereikt door afnemer ", wanneer de medecontractant de factuur uitreikt in naam en voor rekening van de leverancier of de dienstverrichter;
10° de vermelding van de betreffende bepaling van de richtlijn of van de overeenkomstige nationale bepaling op grond waarvan de handeling van de belasting is vrijgesteld, of enige andere vermelding dat de handeling is vrijgesteld;
10° bis " Bijzondere regeling - reisbureaus ", wanneer de bijzondere regeling voor reisbureaus wordt toegepast;
10° ter " Bijzondere regeling - gebruikte goederen ", " Bijzondere regeling - kunstvoorwerpen ", " Bijzondere regeling - voorwerpen voor verzamelingen of antiquiteiten ", wanneer respectievelijk één van de bijzondere regelingen voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen of antiquiteiten wordt toegepast;
[4 10° quater "Bijzondere vrijstellingsregeling van belasting", in plaats van de belasting, wanneer de bijzondere vrijstellingsregeling van belasting bedoeld in de artikelen 56bis tot en met 56undecies van het Wetboek wordt toegepast;]4
11° een verwijzing naar het vroeger uitgereikte stuk of stukken indien voor dezelfde handeling meerdere facturen of stukken worden uitgereikt of opgesteld. De factuur mag de medecontractant niet debiteren voor een bedrag als belasting waarvoor hij reeds eerder werd gedebiteerd;
12° alle andere vermeldingen die worden voorgeschreven ter uitvoering van het Wetboek of de ter uitvoering ervan genomen besluiten.
§ 1bis. Het in artikel 53, § 3, eerste lid, van het Wetboek bedoeld stuk dient te vermelden :
1° de datum waarop het goed of de dienst werd verstrekt, de prijs of een deel ervan werd ontvangen of voor de doorlopende diensten, de periode waarop de afrekening betrekking heeft;
2° de datum waarop het wordt opgesteld en het opeenvolgend nummer, volgens één of meer reeksen, dat dit stuk op eenduidige wijze identificeert en waaronder het wordt ingeschreven in het boek voor uitgaande facturen;
3° de naam of de maatschappelijke benaming van het lid van de btw-eenheid dat het goed of de dienst verschaft, het adres van zijn administratieve of maatschappelijke zetel en het sub-btw-identificatienummer dat hem krachtens artikel 50, § 1, eerste lid, 6°, van het Wetboek werd toegekend;
4° de naam of de maatschappelijke benaming van het lid van de btw-eenheid dat het goed of de dienst ontvangt, het adres van zijn administratieve of maatschappelijke zetel en het sub-btw-identificatienummer dat hem krachtens artikel 50, § 1, eerste lid, 6°, van het Wetboek werd toegekend;
5° de gegevens die nodig zijn om de handeling te bepalen, inzonderheid de gebruikelijke benaming van de verstrekte goederen en diensten en hun hoeveelheid alsook het voorwerp van de diensten en in voorkomend geval de in paragraaf 1, 7° bedoelde gegevens;
6° de eenheidsprijs evenals de eventuele vooruitbetalingskortingen, prijskortingen en -rabatten indien deze niet in de eenheidsprijs zijn begrepen;
7° het totaalbedrag van de handeling.
§ 2. Het in artikel 3, eerste lid, bedoeld stuk bevat de volgende vermeldingen :
1° een opeenvolgend nummer, volgens één of meer reeksen, dat het stuk op eenduidige wijze identificeert, waaronder het is ingeschreven in het boek voor uitgaande facturen;
2° de naam of de maatschappelijke benaming van de belastingplichtige en van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek, het adres van zijn administratieve of maatschappelijke zetel en het in artikel 50 van het Wetboek bedoelde btw-identificatienummer;
3° de datum van de handeling;
4° de in paragraaf 1, 6° en 7°, bedoelde gegevens;
```

### vat-royal-decree-1-1992 p-0c6661e27ad479735dad07e8 (cited by lk-86c317c7-628e-4764-a189-12531828f4a4, lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
5° per tarief, de vermelding van de maatstaf van heffing en het totaalbedrag van de verschuldigde belasting.
§ 2bis. [2 ...]2
§ 3. Bij een reeks elektronische facturen die aan dezelfde medecontractant worden overgemaakt of ter beschikking worden gesteld, hoeven de voor de verschillende facturen gelijke vermeldingen slechts één keer te worden opgenomen, voor zover voor elke factuur alle informatie toegankelijk is.]1
----------
(1)<KB 2012-12-19/03, art. 8, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-12-18/13, art. 7, 042; Inwerkingtreding : 07-01-2016>
(3)<KB 2019-11-07/03, art. 2, 045; Inwerkingtreding : 05-12-2019>
(4)<KB 2024-12-15/05, art. 2, 052; Inwerkingtreding : 01-01-2025>
Afdeling 4. [1 - Andere verplichtingen]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 9, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-c6d9cad63ab2e334382ed70d (context by lk-86c317c7-628e-4764-a189-12531828f4a4)

```text
Art. 6.[1 Bij openbare verkoop van roerende goederen van een gefailleerde belastingplichtige mag de factuur worden vervangen door een door de instrumenterende notaris of gerechtsdeurwaarder op basis van het proces-verbaal van toewijzing opgesteld stuk dat aan de koper wordt uitgereikt, onder de volgende voorwaarden :
1° per toegewezen lot bevatten het proces-verbaal en het stuk de vermeldingen bedoeld in artikel 5, § 1, met uitzondering van het volgnummer in het boek voor uitgaande facturen en, voor leveringen aan overeenkomstig artikel 50 van het Wetboek voor btw-doeleinden geïdentificeerde belastingplichtigen, hun btw-identificatienummer. In het proces-verbaal mogen deze vermeldingen evenwel worden vervangen door een refertenummer dat aan ieder stuk wordt toegekend;
2° een dubbel van het stuk wordt aan de curator overhandigd.]1
----------
(1)<KB 2012-12-19/03, art. 10, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-39fc7033851b7f23d42f3b7e (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
(2)<KB 2009-12-18/01, art. 2, 028; Inwerkingtreding : 01-01-2010>
(3)<KB 2009-12-18/01, art. 2, 028; Inwerkingtreding : 01-01-2013>
(5)<KB 2012-12-19/03, art. 26, 033; Inwerkingtreding : 01-01-2013>
(6)<KB 2013-12-15/07, art. 2, 036; Inwerkingtreding : 01-01-2014>
(7)<KB 2015-01-24/03, art. 3, 039; Inwerkingtreding : 16-05-2014>
(8)<KB 2016-06-16/06, art. 2, 043; Inwerkingtreding : 01-07-2016>
```

### vat-royal-decree-1-1992 p-6418e5403fee69ee5c9286b0 (cited by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 23.(§ 1.) Elke belastingplichtige moet een register houden waarin hij de goederen optekent die door hemzelf of voor zijn rekening zijn verzonden of vervoerd, voor bedrijfsdoeleinden, naar een andere Lid-Staat van de Gemeenschap, met het oog op : <KB 2007-05-17/35, art. 13, 025; Inwerkingtreding : 01-04-2007>
1° (...) <KB 1996-02-25/35, art. 5, A), 007; Inwerkingtreding : 01-01-1996>
2° [1 de verrichting voor de belastingplichtige van een dienst in verband met expertises of werkzaamheden betreffende deze goederen, die daadwerkelijk worden verricht in de lidstaat van aankomst van de verzending of het vervoer van de goederen, voor zover de goederen, na expertise of bewerking, opnieuw verzonden worden naar deze belastingplichtige in België van waar zij oorspronkelijk verzonden of vervoerd werden;]1
3° het tijdelijk gebruik van deze goederen op het grondgebied van de Lid-Staat van aankomst van de verzending of van het vervoer van deze goederen, ten behoeve van een dienst die door de belastingplichtige wordt verricht;
4° het tijdelijk gebruik van deze goederen voor een periode van ten hoogste 24 maanden op het grondgebied van een andere Lid-Staat, waar de invoer van dezelfde goederen uit een derde land, met het oog op tijdelijk gebruik, in aanmerking zou komen voor de regeling voor tijdelijke invoer met volledige vrijstelling van invoerrechten;
(5° de eventuele verkoop, indien de belastingplichtige een belastingplichtige wederverkoper is bedoeld in artikel 58, § 4, van het Wetboek, die de goederen onderwerpt aan de bijzondere regeling van belastingheffing over de winstmarge.) <KB 1994-12-23/33, art. 1, 005; Inwerkingtreding : 01-01-1995>
(§ 2. Wat de BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek betreft, moet elk lid het in [1 paragraaf 1]1 bedoelde register houden voor de handelingen die hem betreffen.) <AR 2007-05-17/35, art. 13, 025; Inwerkingtreding : 01-04-2007>
----------
(1)<KB 2012-12-19/03, art. 27, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-d1cbfbf609afa97f377dc89e (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 24. In het in artikel 23 bedoelde register vermeldt de belastingplichtige, voor elke handeling :
1° een volgnummer;
2° de datum van de handeling;
3° de naam en het adres van de bestemmeling van de betrokken goederen;
4° in voorkomend geval, het BTW-identificatienummer van die bestemmeling en, de plaats van bestemming van de betrokken goederen;
5° de hoeveelheid van de verzonden of de vervoerde goederen en de gebruikelijke benaming van deze goederen;
6° hun nummers of identificatiekentekens wanneer deze er van voorzien zijn;
7° de waarde van de verzonden of de vervoerde goederen, bepaald overeenkomstig artikel 33, 1°, van het Wetboek;
8° de datum van terugkeer van de goederen;
9° de hoeveelheid en de gebruikelijke benaming van de teruggekeerde goederen, wanneer deze verschillen van die der verzonden of vervoerde goederen;
10° de hoeveelheid van de goederen die niet zijn teruggekeerd, alsook de reden van niet terugkeer;
11° de datum en het inschrijvingsnummer in de factuurboeken van de facturen of de als zodanig geldende stukken en van de creditnota's die hij heeft ontvangen of uitgereikt met betrekking tot deze handelingen.
```

### vat-royal-decree-1-1992 p-d24ddd16318acb20805d8d09 (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 24ter. [1 § 1. Overeenkomstig artikel 54bis, § 1, vierde lid, van het Wetboek, houdt elke belastingplichtige die in België bestemmeling is van goederen in het kader van de regeling voor voorraden op afroep bedoeld in artikel 17bis van de richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde, een register waarin hij de goederen optekent die hem werden geleverd in het kader van die regeling.
In het register bedoeld in het eerste lid, tekent de belastingplichtige, voor elke handeling, de gegevens op bedoeld in artikel 54bis, lid 2, van de uitvoeringsverordening (EU) nr. 282/2011 van de Raad van 15 maart 2011 houdende vaststelling van maatregelen ter uitvoering van Richtlijn 2006/112/EG betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
§ 2. Elk lid van een btw-eenheid bedoeld in artikel 4, § 2, van het Wetboek, houdt het in paragraaf 1 bedoelde register voor de handelingen die hem betreffen.]1
----------
(1)<Ingevoegd bij KB 2019-12-11/14, art. 3, 046; Inwerkingtreding : 01-01-2020>
```

### vat-royal-decree-1-1992 p-3f9f0aed0b613b66860dd029 (cited by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 25.<KB 1996-02-25/35, art. 6, 007; Inwerkingtreding : 01-01-1996> § 1. Iedere belastingplichtige moet een register houden van de goederen die hem door een belastingplichtige worden toevertrouwd met het oog op de oplevering aan laatstgenoemde van een maakloonwerk in de zin van [1 artikel 1, § 22]1, van het Wetboek.
§ 2. In het in § 1 bedoelde register vermeldt de belastingplichtige eveneens de goederen die hem vanuit een andere Lid-Staat werden toegezonden door of voor rekening van een in die andere Lid-Staat voor BTW-doeleinden geïdentificeerde belastingplichtige en die het voorwerp uitmaken van een expertise of van een materieel werk, ander dan een maakloonwerk in de zin van [1 artikel 1, § 22]1, van het Wetboek.
(§ 3. De bepalingen van §§ 1 en 2 zijn van toepassing op elk lid van de BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek voor de handelingen die hem betreffen.) <KB 2007-05-17/35, art. 14, a), 025; Inwerkingtreding : 01-04-2007>
((§ 4.) De bepalingen van de (§§ 1, 2 en 3) zijn niet van toepassing op de handelingen die in het register bedoeld in artikel 28, § 1 moeten worden ingeschreven.) <KB 2002-02-06/31, art. 7, 017; Inwerkingtreding : 01-04-2002> <KB 2007-05-17/35, art. 14, a) en b), 025; Inwerkingtreding : 01-04-2007>
----------
(1)<KB 2022-10-26/04, art. 18, 049; Inwerkingtreding : 01-12-2022>
```

### vat-royal-decree-1-1992 p-8589b5990af066b697c67d2a (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 26. In het in artikel 25 bedoelde register vermeldt de belastingplichtige :
1° een volgnummer;
2° de datum van ontvangst van de (goederen); <KB 1996-02-25/35, art. 7, A), 007; Inwerkingtreding : 01-01-1996>
3° de naam en het adres van de opdrachtgever;
4° het BTW-identificatienummer van de opdrachtgever;
5° de hoeveelheid der (goederen) die hem zijn toevertrouwd; <KB 1996-02-25/35, art. 7, A), 007; Inwerkingtreding : 01-01-1996>
6° de gebruikelijke benaming van die (goederen) en hun nummers of identificatiekentekens wanneer ze er van voorzien zijn; <KB 1996-02-25/35, art. 7, A), 007; Inwerkingtreding : 01-01-1996>
7° (dadelijk na de voltooiing van de expertise of van het werk, de datum van de verzending of van het vervoer van de goederen die het voorwerp hebben uitgemaakt van de dienstverrichting;) <KB 1996-02-25/35, art. 7, B), 007; Inwerkingtreding : 01-01-1996>
8° per verzending, de hoeveelheid van de verzonden goederen alsook de gebruikelijke benaming ervan;
9° de hoeveelheid en de gebruikelijke benaming van de goederen die hem zijn toevertrouwd en die niet aan de opdrachtgever worden teruggegeven;
10° de datum en het inschrijvingsnummer in het boek voor uitgaande facturen van de facturen en de creditnota's die hij met betrekking tot de (verrichte dienst) heeft uitgereikt. <KB 1996-02-25/35, art. 7, C), 007; Inwerkingtreding : 01-01-1996>
```

### vat-royal-decree-1-1992 p-b7c9f0085da9d04408ab7e8b (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 28.<KB 2002-02-06/31, art. 8, 017; Inwerkingtreding : 01-04-2002> § 1. Per bedrijfszetel dient elke belastingplichtige die, in het kader van zijn economische activiteit regelmatig één of meerdere van de volgende handelingen verricht, een register bij te houden van de motorvoertuigen [2 , met uitzondering van de bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs,]2 die in zijn inrichting aanwezig zijn :
1° elke levering en/of dienstverrichting betreffende een motorvoertuig, met uitzondering van het wassen van goederen bedoeld in artikel 22, § 1, 3°;
2° elke levering van tweedehandse motorvoertuigen;
3° elke tussenkomst als tussenpersoon in de levering van tweedehandse motorvoertuigen.
De in het eerste lid bedoelde bepaling is evenwel niet van toepassing op de belastingplichtigen die uitsluitend handelingen van montage, assemblage of constructie van motorvoertuigen verrichten.
§ 2. De betrokken belastingplichtige dient het register bedoeld in § 1 aan te vullen door het inschrijven van :
1° zodra een voertuig binnenkomt in zijn inrichting teneinde er het voorwerp uit te maken van een handeling bedoeld in § 1, een volgnummer, de datum van binnenkomst van het voertuig in zijn inrichting, de nummerplaat of, bij gebrek daaraan, het chassisnummer van het voertuig en, in voorkomend geval, het identificatienummer van de opdrachtgever toegekend door een andere lidstaat en de door of vanwege de Minister van Financiën te bepalen code die de aard van de handeling identificeert;
2° wanneer het voertuig zijn inrichting verlaat, de uitgaande datum;
3° ten laatste op het einde van de maand volgend op die waarin het voertuig zijn inrichting heeft verlaten, een verwijzing naar de factuur of, bij gebrek daaraan, naar een ander verantwoordingsstuk bedoeld in artikel 15, § 2, of de reden waarom geen enkel stuk werd opgemaakt.
§ 3. Voor de toepassing van onderhavig artikel dient te worden verstaan onder :
1° motorvoertuigen, de landvoertuigen uitgerust met een motor onderworpen aan de reglementering betreffende de inschrijving;
2° tweedehandse motorvoertuigen, de hiervoor bedoelde voertuigen, met inbegrip van de voertuigen bedoeld in artikel 8bis, § 2, eerste lid, 2°, van het Wetboek welke als zodanig of na herstelling geschikt zijn om opnieuw te worden gebruikt.
(§ 4. Wat de BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek betreft, moet elk lid het in § 1 bedoelde register houden voor de handelingen die hem betreffen.) <KB 2007-05-17/35, art. 15, 025; Inwerkingtreding : 01-04-2007>
(§ 5.) De registers bijgehouden voor de toepassing van dit artikel, andere dan die welke sinds meer dan drie maanden zijn afgesloten, moeten zich op de bedrijfszetel bevinden. <KB 2007-05-17/35, art. 15, 025; Inwerkingtreding : 01-04-2007>
Op uitdrukkelijk verzoek van de ambtenaren van [1 de administratie belast met de belasting over de toegevoegde waarde, van de administratie belast met de vestiging van de inkomstenbelastingen en van de Algemene Administratie van de Douane en Accijnzen]1, dient de belastingplichtige de in het vorig lid bedoelde registers op de bedrijfszetel ter inzage voor te leggen.
----------
(1)<KB 2015-01-24/03, art. 4, 039; Inwerkingtreding : 16-05-2014>
(2)<KB 2025-12-17/06, art. 4, 055; Inwerkingtreding : 10-01-2026>
```

### vat-royal-decree-1-1992 p-1fc47cc36463a75d533e057b (cited by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 29.De inschrijvingen in de registers bedoeld in de artikelen 23, 25 en 28 worden zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven. Voor elk gebruik moeten de registers genummerd worden en vervolgens voorgelegd worden (om geviseerd en geparafeerd te worden) op het controlekantoor van de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert.
(De in de artikelen 23, [1 24bis, 24ter,]1 25 en 28 bedoelde registers kunnen op geïnformatiseerde wijze worden gehouden overeenkomstig de modaliteiten bepaald [1 door de Minister van Financiën of zijn gemachtigde]1.) <KB 2007-05-17/35, art. 16, 025; Inwerkingtreding : 01-04-2007>
----------
(1)<KB 2019-12-11/14, art. 4, 046; Inwerkingtreding : 01-01-2020>
```

### vat-royal-decree-1-1992 p-5e08b9ea55f5adc7cfaef049 (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 30.[1 Voor zover het BTW-identificatienummer krachtens artikel 53quater van het Wetboek dient te worden medegedeeld, moet dit nummer worden vermeld op alle contracten, facturen, bestelbons, verzendingsnota's en andere stukken met betrekking tot de economische activiteit van de betrokken persoon.
De leden van een BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek, mogen op de in het eerste lid bedoelde stukken die zij uitreiken, enkel het sub-BTW-identificatienummer vermelden dat hen werd toegekend krachtens artikel 50, §§ 1, eerste lid, 6° of 2, tweede lid, van het Wetboek.]1
----------
(1)<KB 2009-12-09/10, art. 8, 027; Inwerkingtreding : 01-01-2010>
HOOFDSTUK V. [1 - Tijdelijke bepaling]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 28, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-2025-12-17 p-35f808d90113ec6067d56a1d (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 2. In artikel 15, § 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden "250 EUR" vervangen door de woorden "500 euro".
```

### vat-royal-decree-2025-12-17 p-224d83d3a509d91fbc955463 (cited by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 3. Artikel 27 van hetzelfde besluit wordt vervangen als volgt:
"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers.".
```

### vat-royal-decree-2025-12-17 p-6574a147cbc0c2d78947867c (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Art. 4. In artikel 28, § 1, eerste lid, inleidende zin, van hetzelfde besluit, vervangen bij het koninklijk besluit van 6 februari 2002, worden de woorden ", met uitzondering van de bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs," ingevoegd tussen de woorden "de motorvoertuigen" en de woorden "die in zijn inrichting aanwezig zijn".
```

### vat-royal-decree-2025-12-17 p-0d8f8e40e8e126ddab7493e7 (cited by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Dit besluit brengt bovendien een aantal wijzingen aan met betrekking tot de verplichting om gestructureerde elektronische facturen uit te reiken, met name inzake het recht op aftrek en de afronding van op dergelijke facturen opgenomen verschuldigde btw-bedragen.
Dit besluit brengt daarnaast een aantal wijzigingen aan in het koninklijk besluit nr. 18 om rekening te houden met de digitalisering van de uitvoerprocedure inzake douane.
Dit besluit verlengt ook de maximale termijn tussen het tijdstip van onttrekking van levensmiddelen voor liefdadigheidsdoeleinden en de uiterste datum waarop het goed nog kan worden verhandeld om liefdadigheidsorganisaties toe te laten over voldoende voedselvoorraden te beschikken voor de uitvoering van hun missie.
Tot slot brengt dit besluit een aantal wijzigingen van louter technische aard aan in tal van andere uitvoeringsbesluiten van het Wetboek van de belasting over de toegevoegde waarde (hierna: "het Wetboek").
Het ontwerp van dit besluit heeft het voorwerp uitgemaakt van het advies 78.498/3 van de Raad van State van 15 december 2025. Er werd met alle opmerkingen van de Raad van State rekening gehouden.
Dit besluit heeft eveneens het voorwerp uitgemaakt van het advies nr. 126/2025 van de Gegevensbeschermingsautoriteit van 26 november 2025. Er werd akte genomen van de ontstentenis van bijzondere opmerkingen over het ontwerp van dit besluit, waardoor het advies geen aanleiding geeft tot wijzigingen van dat ontwerp.
Alle wijzigingen aan de voormelde koninklijke besluiten worden hierna verder toegelicht.
Toelichting bij de artikelen
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-2025-12-17 p-df74c2e043eb546b29bc2102 (cited by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d, lk-eaa260c2-0acb-48bc-ab3b-689c533dba15; excerpt; retrieve the complete passage with source.passages)

```text
[... 4056 characters before]
§ 22, van het Wetboek en anderzijds op de goederen die naar de belastingplichtige worden verstuurd door een belastingplichtige die voor btw-doeleinden is geïdentificeerd in een andere lidstaat van waaruit de goederen werden vervoerd en die het voorwerp uitmaken van een expertise of een ander materieel werk dan een maakloonwerk (artikel 25 van het koninklijk besluit nr. 1).
Op grond van de artikelen 24 en 26 van het koninklijk besluit nr. 1, moet de belastingplichtige die die registers houdt daarin een reeks vermeldingen inschrijven. Die vermeldingen hebben met name betrekking op de oorsprong van de goederen, hun kenmerken of de identificatiegegevens van de belastingplichtige die die goederen heeft toevertrouwd of vervoerd.
Tenslotte preciseert artikel 27 van het koninklijk besluit nr. 1 dat de belastingplichtigen die een boekhouding voeren waarin de bedoelde vermeldingen met betrekking tot de in de artikelen 23 en 25 bedoelde registers voorkomen, ervan ontheven zijn die registers te houden.
Deze in artikel 3 van dit besluit opgenomen vereenvoudigingsmaatregel strekt ertoe de in dat artikel 27 opgenomen regel te veralgemenen en aldus als principe voorop te stellen dat die vermeldingen worden opgenomen in de boekhouding van de belastingplichtige, die er in principe toe gehouden is de in artikelen 23 en 25 bedoelde registers te houden. Momenteel beschikt het merendeel van de belastingplichtigen over een boekhouding die het hen mogelijk maakt die vermeldingen daarin op te nemen. Bijgevolg zullen de in de artikelen 23 en 25 bedoelde registers slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden.
De derde maatregel heeft betrekking op het register van motorvoertuigen dat overeenkomstig artikel 28 van het koninklijk besluit nr. 1 wordt gehouden door de garagisten. Artikel 4 van dit besluit strekt ertoe om in de reglementering de administratieve tolerantie te verankeren die voortvloeit uit de circulaire 2018/C/47 van 19 april 2018 met betrekking tot het btw-register van de motorvoertuigen, op grond waarvan "De bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs [...] niet beoogd [worden] door de verplichting tot inschrijving in het register." (punt 6, in fine, van de circulaire).
```

### vat-royal-decree-2025-12-17 p-9f631e7e630a8f337d9768e5 (context by lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d)

```text
Artikel 4 van dit besluit neemt die uitsluiting bijgevolg expliciet op in artikel 28, § 1, eerste lid, van het koninklijk besluit nr. 1.
De vierde en laatste maatregel heeft tenslotte betrekking op het register dat moet worden gehouden in elk slachthuis voor de dieren die in het slachthuis binnenkomen om te worden geslacht. Dat register, waarin wordt voorzien in artikel 1, § 2, van het koninklijk besluit nr. 27, bevat een hele reeks gegevens met betrekking tot de classificatie van het dier, de herkomst van het dier, de eigenaar(s) van het dier, de informatie inzake de slachting van het dier, het gewicht van het dier na de slacht en andere vereiste gegevens.
Momenteel wordt voorzien dat dat register wordt gehouden volgens een (papieren) model bepaald door de Minister van Financiën of zijn gemachtigde, dat elke bladzijde van dat register wordt genummerd en dat de eerste bladzijde wordt ondertekend door de exploitant van het slachthuis.
Dit formalisme is niet meer aangepast aan de huidige manier van functioneren van die slachthuizen die veelal volledig geïnformatiseerd zijn, al is het maar op grond van de sanitaire regels die momenteel op hen van toepassing zijn. Bijgevolg vult artikel 5 van dit besluit artikel 1, § 2, van het koninklijk besluit nr. 27 aan met een derde lid dat bepaalt dat dat register door de exploitant van het slachthuis op elektronische wijze mag worden gehouden (middels zijn computerboekhouding).
Overeenkomstig de suggestie van de Raad van State in punt 7 van zijn voormeld advies 78.498/3 wordt in deze bepaling gepreciseerd dat het houden van dit register op elektronische wijze de belastingplichtige uiteraard ontslaat van de verplichtingen voorzien in artikel 1, § 2, tweede lid, van koninklijk besluit nr. 27, namelijk dat de bladzijden van het register (wanneer het in papieren vorm wordt gehouden) worden genummerd en dat de exploitant van het slachthuis (...) op de eerste bladzijde voluit, onder zijn handtekening, het aantal bladzijden dat het register bevat [vermeldt]. Dergelijke formaliteiten hebben immers geen zin wanneer dit register in elektronische vorm wordt gehouden.
HOOFDSTUK 3. - Periodiciteit voor de indiening van de periodieke btw-aangifte en de bezwaarprocedure in het kader van de nieuwe btw-ketting
```

### vat-royal-decree-1-1992 p-366ad19dafc0ff1edb70a0f9 (context by lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0)

```text
Art. 17ter. [1 De persoon die gehouden is tot het indienen van de in artikel 53ter, 1°, van het Wetboek bedoelde aangifte dient deze aangifte in bij de door de minister van Financiën of zijn gemachtigde aangewezen dienst, uiterlijk de vijfentwintigste dag volgend op de periode waarop zij betrekking heeft.]1
----------
(1)<Ingevoegd bij KB 2024-09-29/05, art. 5, 053; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-831b63a13acece6bf722fa37 (context by lk-f290fec1-fd88-4011-9384-27a354280b22)

```text
Art. 13bis.
<Opgeheven bij KB 2012-12-19/03, art. 18, 033; Inwerkingtreding : 01-01-2013>
Afdeling 6. [1 Gestructureerde elektronische facturen]1
----------
(1)<Ingevoegd bij KB 2025-07-08/02, art. 3, 054; Inwerkingtreding : 01-01-2026>
```

### vat-royal-decree-1-art-20 p-538e704a7b02a089a893a918 (context by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
Artikel 20
(Actuele tekst, met ingang van 01.01.2024) [historiek]
```

### vat-royal-decree-1-art-20 p-6bf980779106a5adeb6a37e7 (cited by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
§ 1. In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.
```

### vat-royal-decree-1-art-20 p-832fa2b5680f41fcc33433a2 (context by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie,van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
```

### vat-royal-decree-1-art-20 p-5b039e3ac045e1786116d7cf (cited by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
§ 3. De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.
```

### vat-royal-decree-1-art-20 p-96652ff1cb860fa9d1f7da8e (context by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
§ 4. De in paragraaf 1 bedoelde medecontractant neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.
[Top]
Historiek van de wijzigingen
```

### vat-royal-decree-1-1992 p-2100b2b27bd83043d5e82ec8 (context by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
Art. 19.
<Opgeheven bij KB 2021-03-29/01, art. 1, 047; Inwerkingtreding : 10-04-2021>
```

### vat-royal-decree-1-1992 p-f8b1565de284a285ec7c2821 (cited by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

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

### vat-royal-decree-1-1992 p-a7574ae21846d3b590af5bbc (cited by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
(2)<KB 2022-10-26/04, art. 13, 049; Inwerkingtreding : 01-01-2023>
(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>
```

### vat-royal-decree-1-1992 p-fe50738b995d867598a0d773 (context by lk-0f4cdebe-8a22-4955-8226-21d8258280b7)

```text
Art. 20bis.[1 In afwijking van artikel 51, § 1, 1°, van het Wetboek voldoet de medecontractant van de belastingplichtige die een in het tweede lid beoogde levering verricht, de belasting die over die levering verschuldigd is, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet die belasting op de in het vijfde lid bedoelde wijze.
Voor de toepassing van dit artikel worden bedoeld:
1° de leveringen van goud of halffabricaten met een zuiverheid van ten minste 325 duizendsten;
2° de leveringen van beleggingsgoud bedoeld in artikel 44bis, § 1, eerste lid, van het Wetboek, verricht door een belastingplichtige die overeenkomstig artikel 44bis, § 1, tweede of derde lid, van het Wetboek, heeft geopteerd voor de belastingheffing van die leveringen.
De belastingplichtige die in het tweede lid bedoelde handelingen verricht, vermeldt op de facturen die hij voor die handelingen uitreikt, noch het tarief, noch het bedrag van de verschuldigde belasting, maar brengt er de volgende vermelding op aan:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het derde lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.
De in het eerste lid bedoelde medecontractant neemt de over de in het tweede lid opgesomde handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.]1
----------
(1)<KB 2023-12-17/15, art. 3, 051; Inwerkingtreding : 01-01-2024>
```

### vat-royal-decree-1-art-5 p-c3db806fb6ac5b98ce0da019 (context by lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
Artikel 5
(Actuele tekst, met ingang van 01.01.2025) [historiek]
```

### vat-royal-decree-1-art-5 p-2e3df717c0f8bb4560e04240 (cited by lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
§ 1. De factuur en het in artikel 2 bedoeld stuk vermelden :
1° de datum waarop ze respectievelijk worden uitgereikt of opgesteld en een opeenvolgend nummer, volgens één of meer reeksen, dat deze stukken op eenduidige wijze identificeert, waaronder ze worden ingeschreven in het boek voor uitgaande facturen van de leverancier of de dienstverrichter;
2° de naam of de maatschappelijke benaming van de leverancier van de goederen of van de dienstverrichter, het adres van zijn administratieve of maatschappelijke zetel en zijn in artikel 50 van het Wetboek bedoeld btw-identificatienummer.
In het kader van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek, worden deze vermeldingen vervangen door de vermeldingen eigen aan het betrokken lid;
2° bis wanneer de schuldenaar de leverancier van de goederen of de dienstverrichter is die niet in België is gevestigd en :
a) hij heeft hier te lande een aansprakelijke vertegenwoordiger laten erkennen overeenkomstig artikel 55, § 1 of § 2, van het Wetboek, de identiteit en het adres van de aansprakelijke vertegenwoordiger en de aanduiding van zijn hoedanigheid;
b) hij wordt vertegenwoordigd door een vooraf erkende persoon overeenkomstig artikel 55, § 3, van het Wetboek, de identiteit, het adres en het btw-identificatienummer toegekend aan die persoon en de aanduiding van zijn hoedanigheid;
3° de naam of de maatschappelijke benaming, het adres en het in artikel 50 van het Wetboek bedoeld btw-identificatienummer van de medecontractant of, wanneer het in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen betreft, de naam of de maatschappelijke benaming, het adres en het btw-identificatienummer dat in de lidstaat van bestemming van de goederen aan de belastingplichtige is toegekend;
3° bis wanneer de schuldenaar de medecontractant is die niet in België is gevestigd en :
a) hij heeft hier te lande een aansprakelijke vertegenwoordiger laten erkennen overeenkomstig artikel 55, § 1 of § 2, van het Wetboek, de identiteit en het adres van de aansprakelijke vertegenwoordiger en de aanduiding van zijn hoedanigheid;
b) hij wordt vertegenwoordigd door een vooraf erkende persoon overeenkomstig artikel 55, § 3, van het Wetboek, de identiteit, het adres en het btw-identificatienummer toegekend aan die persoon en de aanduiding van zijn hoedanigheid;
4°
a) voor de diensten bedoeld in artikel 21, § 2, van het Wetboek, het nummer waaronder de ontvanger voor btw-doeleinden is geïdentificeerd en waaronder hem de dienst werd verstrekt;
b) voor de handelingen bedoeld in artikel 39bis, eerste lid, 1°, van het Wetboek, het nummer waaronder de ontvanger in een andere lidstaat voor btw-doeleinden is geïdentificeerd;
c) in geval van toepassing van het bepaalde in artikel 25ter, § 1, tweede lid, 3°, van het Wetboek, een verwijzing naar de toepassing van die bepaling, het nummer waaronder de belastingplichtige voor btw-doeleinden in een andere lidstaat is geïdentificeerd en waaronder hij de intracommunautaire verwerving en de daarop aansluitende levering van goederen verricht heeft, en het nummer waaronder de bestemmeling van de levering voor btw-doeleinden is geïdentificeerd overeenkomstig artikel 50 van het Wetboek;
5° de datum waarop het belastbare feit voor de levering van de goederen of de dienstverrichting heeft plaatsgevonden of de datum van de ontvangst van de prijs of een deel ervan, voorzover die datum vastgesteld is en verschilt van de uitreikingsdatum van de factuur;
6° de gegevens die nodig zijn om de handeling te determineren en om het tarief van de belasting vast te stellen, inzonderheid de gebruikelijke benaming van de geleverde goederen en van de verstrekte diensten en hun hoeveelheid alsook het voorwerp van de diensten;
7° de in artikel 8bis, § 2, van het Wetboek opgesomde gegevens voor de leveringen van vervoermiddelen bedoeld in artikel 8bis, § 1, van het Wetboek, evenals het merk, het model, de cilinderinhoud, de motorsterkte en het chassisnummer in geval van levering van nieuwe of tweedehandse personenauto's of auto's voor dubbel gebruik en, wanneer het gaat om tweedehandse personenauto's en tweedehandse auto's voor dubbel gebruik, de datum van de eerste inverkeersstelling en, voor de werken, het wassen uitgezonderd, verricht aan motorvoertuigen, de vermelding van de nummerplaat van het voertuig;
8° voor elk tarief of elke vrijstelling, de maatstaf van heffing, de eenheidsprijs exclusief belasting, evenals de eventuele vooruitbetalingskortingen, prijskortingen en -rabatten indien deze niet in de eenheidsprijs zijn begrepen;
9° de vermelding van de tarieven van de belasting en het totaalbedrag van de te betalen of te herziene belasting. Het totaalbedrag van de te betalen of te herziene belasting dient te worden uitgedrukt in de nationale munteenheid van de lidstaat die de toe te passen regels bepaalt voor de uitreiking van de facturen, overeenkomstig artikel 53decies, § 1, van het Wetboek en, wanneer de handeling plaatsvindt in een andere lidstaat van de Gemeenschap, de vermelding dat het tarief en de te betalen of te herziene belasting die lidstaat betreffen;
```

### vat-royal-decree-1-art-5 p-84d95018c3dbabcd5fa70654 (context by lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
9° bis « Btw verlegd » in de plaats van de vermelding van de tarieven en van het totaalbedrag van de verschuldigde belasting wanneer de belasting verschuldigd is door de medecontractant;
9° ter « factuur uitgereikt door afnemer », wanneer de medecontractant de factuur uitreikt in naam en voor rekening van de leverancier of de dienstverrichter;
10° de vermelding van de betreffende bepaling van de richtlijn of van de overeenkomstige nationale bepaling op grond waarvan de handeling van de belasting is vrijgesteld, of enige andere vermelding dat de handeling is vrijgesteld;
10° bis « Bijzondere regeling - reisbureaus », wanneer de bijzondere regeling voor reisbureaus wordt toegepast;
10° ter « Bijzondere regeling - gebruikte goederen », « Bijzondere regeling - kunstvoorwerpen », « Bijzondere regeling - voorwerpen voor verzamelingen of antiquiteiten », wanneer respectievelijk één van de bijzondere regelingen voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen of antiquiteiten wordt toegepast;
10°quater « Bijzondere vrijstellingsregeling van belasting », in plaats van de belasting, wanneer de bijzondere vrijstellingsregeling van belasting bedoeld in de artikelen 56bis tot en met 56undecies van het Wetboek wordt toegepast;
11° een verwijzing naar het vroeger uitgereikte stuk of stukken indien voor dezelfde handeling meerdere facturen of stukken worden uitgereikt of opgesteld. De factuur mag de medecontractant niet debiteren voor een bedrag als belasting waarvoor hij reeds eerder werd gedebiteerd;
12° alle andere vermeldingen die worden voorgeschreven ter uitvoering van het Wetboek of de ter uitvoering ervan genomen besluiten.
```

### vat-royal-decree-1-art-5 p-c07b4c2bf1bcbfc2e461f4ea (context by lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
§ 3. Bij een reeks elektronische facturen die aan dezelfde medecontractant worden overgemaakt of ter beschikking worden gesteld, hoeven de voor de verschillende facturen gelijke vermeldingen slechts één keer te worden opgenomen, voor zover voor elke factuur alle informatie toegankelijk is.
[Top]
Historiek van de wijzigingen
```

### vat-royal-decree-1-art-5 p-3f0e95cd12ee16873947767a (cited by lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
Art. 5, met ingang van 01.01.2025 (actuele versie) [§ 1, 10°quater, werd ingevoegd (Art. 2, KB 15.12.2024, B.S. 24.12.2024, pg. 141348, Numac: 2024011655)]
```

### vat-royal-decree-1-art-5 p-31f71a820357138bd63819fa (context by lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9)

```text
Art. 5, met ingang van 05.12.2019 [§ 1, 9°, werd aangevuld (Art. 2, KB 07.11.2019, B.S. 25.11.2019, pg. 108072)]
```

### vat-royal-decree-2025-12-17 p-8327c79033a12f2ce2455064 (cited by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".
```

### vat-royal-decree-2025-12-17 p-1818cdd815e78e481c157441 (context by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 11. Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
```

### vat-royal-decree-2025-12-17 p-0a4a4576c251256c16cd56cd (cited by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Artikel 1, eerste lid, van het koninklijk besluit nr. 8 bepaalt vooreerst hoe de afronding moet gebeuren, i.e. op hoeveel decimalen moet worden afgerond: wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, moet die fractie op de hogere of op de lagere cent worden afgerond, al naargelang de derde decimaal al dan niet vijf bereikt.
Vervolgens bepalen het tweede en het derde lid van artikel 1 van het koninklijk besluit nr. 8 op welk niveau die afronding moet of mag worden uitgevoerd.
```

### vat-royal-decree-2025-12-17 p-e8085d26270b2497e3e59e13 (cited by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Artikel 1, tweede lid, 1°, van dat besluit legt vooreerst een algemene regel vast voor de verschuldigde btw die moet worden vermeld op facturen of andere stukken: de in het eerste lid van dat artikel bedoelde afronding van de verschuldigde btw moet worden verricht "per stuk" (en dus per factuur) telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur.
```

### vat-royal-decree-2025-12-17 p-5fcd58e64d55b8ed2600482e (context by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Artikel 1, derde lid, van dat besluit voorziet vervolgens in een (facultatieve) afwijking op dat afrondingsniveau: om redenen van boekhoudorganisatie mag het verschuldigde btw-bedrag op de factuur met name worden afgerond per goed of per dienst, per tarief of anderszins. Op grond van de wijziging aangebracht bij artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft, zou die afwijking evenwel niet gelden voor een gestructureerde elektronische factuur uitgereikt in een formaat dat voldoet aan de Europese semantische en syntactische normen inzake elektronische facturering.
De artikelen 10 en 11 van dit besluit strekken ertoe om de draagwijdte van de bijzondere regeling voor de afronding van de verschuldigde btw vermeld op gestructureerde elektronische facturen te verduidelijken en te nuanceren. Tegelijk is het de bedoeling om ervoor te zorgen dat er geen conflict zou kunnen ontstaan tussen de in het koninklijk besluit nr. 8 geldende afrondingsregels en de eventuele toekomstige wijzigingen van de afrondingsregels die al inherent besloten liggen in de in artikel 13ter van het koninklijk besluit nr. 1 bedoelde normen, met name de voormelde Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten, al dan niet geconcretiseerd in Peppol BIS. Om die reden wordt zowel afgeweken van het eerste lid (afrondingswijze) als van het tweede en het derde lid (afrondingsniveau), ook al wordt qua afrondingswijze binnen de voormelde Europese norm, op dit moment, ook voorzien dat wordt afgerond op twee decimalen.
Bijgevolg wordt bij artikel 11 van dit besluit de bij het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft aangebrachte wijziging van artikel 1, derde lid, van het koninklijk besluit nr. 8 opgeheven, terwijl artikel 10 van dit besluit een nieuw vierde lid invoegt in artikel 1 van het koninklijk besluit nr. 8.
De door artikel 10 van dit besluit ingevoegde tekst van het derde lid van artikel 1 van het koninklijk besluit nr. 8 grijpt aldus terug naar een algemene formulering van de afwijkende regel inzake het afrondingsniveau (overeenkomstig de toepasselijke formulering vóór de voormelde wijziging van dat lid), terwijl een nieuw vierde lid wordt toegevoegd dat qua afrondingsniveau in algemene termen geldt voor gestructureerde elektronische facturen die worden uitgereikt krachtens artikel 53, § 2bis, van het Wetboek.
Daarbij wordt een meer abstracte maar rechtstreekse verwijzing gehanteerd naar de afrondingsregels die besloten liggen in de voormelde Europese norm. Er wordt tevens van de gelegenheid gebruik gemaakt om de formulering van de verwijzing terminologisch ook volledig af te stemmen op de in artikel 13ter van het koninklijk besluit nr. 1 gehanteerde terminologie, die zelf teruggaat op de formulering die wordt gehanteerd in de Richtlijn (EU) 2025/516 van de Raad van 11 maart 2025 tot wijziging van Richtlijn 2006/112/EG wat betreft de btw-regels voor het digitale tijdperk.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
Artikelen 12 en 13
```

### vat-royal-decree-2025-12-17 p-72723a4388f1eba94c127419 (context by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Dit koninklijk besluit wijzigt:
- het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 1");
- het koninklijk besluit nr. 2 van 19 december 2018 met betrekking tot de forfaitaire regeling inzake belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 2");
- het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 3");
- het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 4");
- het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 8");
- het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 10");
- het koninklijk besluit nr. 18 van 29 december 1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 18");
- het koninklijk besluit nr. 19 van 15 december 2024 met betrekking tot de vrijstellingsregeling van belasting over de toegevoegde waarde in het voordeel van kleine ondernemingen (hierna: "het koninklijk besluit nr. 19");
- het koninklijk besluit nr. 22 van 15 september 1970 met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 22");
- het koninklijk besluit nr. 27 van 26 juni 1973 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, ten aanzien van vlees van slachtdieren (hierna: "het koninklijk besluit nr. 27");
- het koninklijk besluit nr. 41 van 30 januari 1987 tot vaststelling van het bedrag van de proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 41");
- het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 44");
- het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten (hierna: "het koninklijk besluit nr. 53");
- het koninklijk besluit nr. 59 van 18 mei 2020 met betrekking tot de onttrekking van handelsgeschenken van geringe waarde en de onttrekking voor liefdadigheidsdoeleinden van voedingsmiddelen en levensnoodzakelijke niet-voedingsmiddelen andere dan goederen die op duurzame wijze kunnen worden gebruikt, wat de belasting over de toegevoegde waarde betreft.
De wijzigingen die door dit besluit in de voormelde koninklijke besluiten worden aangebracht, hebben in de eerste plaats betrekking op een reeks administratieve vereenvoudigingen met betrekking tot een aantal btw-registers.
Dit besluit brengt bovendien een wijziging aan met betrekking tot de periodiciteit van de periodieke btw-aangifte alsook met betrekking tot de bezwaarprocedure ten aanzien van een definitieve vervangende aangifte.
```

### vat-royal-decree-8-art-1 p-00cdf85b4d72557923b5a90c (cited by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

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

### vat-royal-decree-8-art-1 p-2c0af8c9ef0f8b6980a2dbcc (context by lk-eaa260c2-0acb-48bc-ab3b-689c533dba15)

```text
Art. 1, met ingang van 01.01.2026 (Art.10 , KB 17.12.2025, B.S. 31.12.2025, pg. 99228, Numac: 2025009888)
```


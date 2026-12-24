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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-99e8ade9-067c-49b8-9429-8d0eca0867d0

- inputSha256: `6a362ab7987ae84d3a35fb1b8d35c7e53bc4146f2fb3da5313bc39bacca23672`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-fcdb6e0f72954cda261128b9 (context), vat-code-art-53/p-913fbbb3f03d7512a8f70c40 (cited), vat-code-art-53/p-9c6d0e72f87b0086e89bbd48 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (cited), vat-code-art-53/p-6e56090e44a1729b2f6b7b43 (context), vat-code-art-53/p-e98394d3092186eec0c55e8e (context), vat-code-art-53/p-f4bce07e4d4a1e9671870154 (cited), vat-code-art-53/p-357ac86d2ae359237d293e2f (context), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99e8ade9-067c-49b8-9429-8d0eca0867d0","kind":"amendment","title":"VAT Code art. 53, § 2bis amended on 20 February 2026 (Act of 10 February 2026, art. 4): parties may agree to deviate from the King's structured e-invoice standards if they respect 'the European e-invoicing standard and its list of syntaxes under Directive 2014/55/EU', where the text in force from 1 January 2026 named EN 16931-1 and CEN/TS 16931-2; art. 4 also deleted 'of 3°' (VAT numbers under art. 50, § 1, first paragraph, 3°) from the first paragraph, 1°, a) and the fifth paragraph, which the second FisconetPlus copy of the 20 February 2026 text still shows","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-913fbbb3f03d7512a8f70c40","quote":"op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-e4fca6f1cff90b5854bc330c","quote":"§ 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen"},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-f4bce07e4d4a1e9671870154","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°,moet meedelen"},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-913fbbb3f03d7512a8f70c40","quote":"een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen"},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is"},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het eerste lid, 1°, a), worden de woorden \"of 3° \" opgeheven;"},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het vijfde lid, worden de woorden \"of 3° \" opgeheven;"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;"}],"actor":{"text":"A Belgian-established taxable person bound to issue structured electronic invoices under art. 53, § 2bis, and its customer.","evidenceIds":["e2"]},"action":{"text":"May agree with the customer to deviate from the King's standards only if the invoice respects the European e-invoicing standard and its list of syntaxes under Directive 2014/55/EU (from 20 February 2026); from 1 January 2026 until then the text named EN 16931-1 and CEN/TS 16931-2.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 4, 1° and 3° of the Act of 10 February 2026 delete the words 'of 3°' in the first paragraph, 1°, a) and in the fifth paragraph of § 2bis, so from 20 February 2026 item a) covers only taxable customers that must give a VAT number under art. 50, § 1, first paragraph, 1°. Item b), which the Act did not change, still covers a VAT unit one of whose members must give its sub-VAT number under art. 50, § 1, first paragraph, 6°. The first FisconetPlus copy of the 20 February 2026 text shows this; the second copy of the same date still reads '1° of 3°', like the 1 January 2026 text, and is not up to date on this point.","evidenceIds":["e5","e6","e7","e9","e10","e11"]}],"exceptions":[{"text":"The same amendment added the exception for recipients technically unable to receive a structured e-invoice (covered by lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1).","evidenceIds":["e8"]}],"timing":[{"text":"§ 2bis applies from 1 January 2026 (Act of 6 February 2024, art. 3); the deviation wording changed on 20 February 2026 (Act of 10 February 2026, arts. 4 and 11).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-12f78bc09ee861fcd5eb1185f4f10f69. Passages cited: p-72f5aef3b5b710f5b8d1cbdc and p-f4bce07e4d4a1e9671870154 (two copies dated 20.02.2026), p-913fbbb3f03d7512a8f70c40 (version from 1 January 2026), history lines p-c9b411e2e9d0e3a98e4a8e2c and p-e4fca6f1cff90b5854bc330c.","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","The two FisconetPlus copies of the 20 February 2026 text differ in '1°' against '1° of 3°'. The archived Justel text of the Act of 10 February 2026 (vat-act-2026-02-10, art. 4, 1° and 3°) settles it: 'of 3°' was deleted, so the first copy is right. What art. 50, § 1, first paragraph, 3° covers was not read here.","For Flie: Peppol BIS Billing 3.0 is an EN 16931 syntax binding; a deviation agreement is the company's choice, not Flie's. Flie should keep producing EN 16931-conformant UBL.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vat-act-2026-02-10 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: item b) on VAT units is now stated next to item a)."]}
```

## lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204

- inputSha256: `8169df100c6176abb35f0f8b95f858c3f1a29fa7f5374c3dec50b4fc8c5fd640`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-4fce7332db1b891ec9638fa3 (context), joint-committees-royal-decree-1978-07-05/p-099029947e73c2df4240957d (cited), joint-committees-royal-decree-1978-07-05/p-330d24306aef1e574e5d64db (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204","kind":"definition","title":"Joint Committee for metal, machine and electrical construction: manual workers of undertakings working metal and similar materials with its own techniques","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-099029947e73c2df4240957d","quote":"Inwerkingtreding : 7 augustus 1978"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"fabriceren, verwerken, bewerken, ineenzetten of slechts"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit"},{"id":"e10","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten."},{"id":"e11","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003>"},{"id":"e12","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e13","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e14","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en in elke andere vervangingsstof"},{"id":"e15","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;\n- het uitvoeren van allerlei hijswerken.)"},{"id":"e16","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e17","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"<KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>"}],"actor":{"text":"Joint Committee for metal, machine and electrical construction (art. 1, § 1, 1).","evidenceIds":["e2"]},"action":{"text":"Covers manual workers of undertakings that mainly make, process, work or assemble elements in ferrous and non-ferrous metal, precious metal, plastics, composites or any other substitute material (or carry out only one of these operations) where the materials, techniques or knowledge are those of metal, machine and electrical construction, and related design offices, and also undertakings whose main activity is storage or distribution of raw materials, goods or products on behalf of undertakings under this committee or of foreign-based manufacturers of metal products, machines, electrical or electronic equipment or means of transport, when these logistics activities are an inseparable part of a production activity, and undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work; examples include making and fitting metal joinery, building, assembling and inspecting bridges, trusses and lifts, making ventilation and air-treatment elements, and the electromechanical part of water-treatment installations.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e14","e15","e16"]},"exceptions":[{"text":"Contrary to the definition, the committee does not cover undertakings under the joint committee for the port sector, undertakings whose main activity is metal trade, or undertakings under the joint committee for the chemical industry whose activity is the distribution of chemical products.","evidenceIds":["e10"]},{"text":"Lifting undertakings that fall under the Joint Committee for construction (see lk-972c3047-b518-4d5f-8afe-192a94863fa6).","evidenceIds":["e15"]},{"text":"Making and fitting metal joinery is not covered for undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers (see lk-957d083e-260c-4089-bbe2-5cffb2587554).","evidenceIds":["e16"]}],"timing":[{"text":"Decree in force 7 August 1978.","evidenceIds":["e1"]},{"text":"The logistics extension and the exclusion paragraph of art. 1, § 1, 1 carry amendment markers of the royal decree of 10 January 2003 (art. 1, in force 1 February 2003) and of the royal decree of 7 May 2007 (art. 1, 1° and 2°, in force 10 June 2007); the consolidation does not say which words each decree inserted.","evidenceIds":["e11","e12","e13"]},{"text":"The lifting clause carries the marker of the royal decree of 12 December 1991, in force 30 December 1991.","evidenceIds":["e17"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The example list is long; only construction-adjacent items are summarised.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: added the express exclusion of port-committee undertakings, metal traders and chemical-committee distributors as an exception, the storage and distribution extension to the action, and the 2003 and 2007 amendment dates to the timing, all from p-c4853f5050fa1c3503282af3. The '(...)' in the exclusion paragraph marks words removed by an amendment that the consolidation does not show. Amendments after the archived consolidation (updated to 17 March 2015) are unverified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-committees-royal-decree-1978-07-05 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the lifting clause, the metal-joinery boundary and \"any other substitute material\" are now stated."]}
```

## lk-a4eb74ff-0415-472d-82aa-024c35d68d96

- inputSha256: `e04145f2b19a59e29db7f97910bb36ad9158486a26eb3db8a74154ac17becc61`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-35276fd92f53ec7f2720727f (context), ghent-infrastructure-works-regulation-2021/p-89a183b981e86cae49c23ccf (cited), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4eb74ff-0415-472d-82aa-024c35d68d96","kind":"deadline","title":"Ghent regulation on infrastructure and utility works, art. 21: the contractor submits its signalling plan for approval to the Ghent police or the City; works start only after signalling has been placed under an approved plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen\nindien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd\nsignalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken\n(art.17), …) en meldingen zijn gebeurd."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd\nmogen worden met een signalisatievergunning."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij\nbezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en\nde aannemer past de signalisatie onmiddellijk aan."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval\nvan werken van categorie 1 en 2 en specifieke werken (met uitzondering van klantaansluitingen)."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"het geval van categorie 3 werken met verkeershinder en in het geval van klantaansluitingen\nantwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard\nantwoordtermijn van 5 werkdagen."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor of the utility company or client.","evidenceIds":["e1"]},"action":{"text":"Submits its signalling plan, with diversions where applicable, for approval to the police of the City of Ghent or to the City, and starts the works only after the necessary signalling has been placed according to an approved plan and the other required approvals and notifications have been given.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The City may always require that certain category 3 works be carried out only with a signalling permit.","evidenceIds":["e4"]},{"text":"The permit issuer may give additional written directions for safety or mobility; the contractor adapts the signalling at once.","evidenceIds":["e5"]}],"timing":[{"text":"The City or the police answer within one month of the signalling request for category 1 and 2 works and specific works, except customer connections.","evidenceIds":["e6"]},{"text":"The City answers within five working days for category 3 works with traffic hindrance and for customer connections; by a partly derogating provision Ghent does not guarantee that term for them.","evidenceIds":["e7","e8"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"quantities":[{"text":"One month; five working days.","evidenceIds":["e6","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent calls the signalling permit also an 'execution permit' (uitvoeringsvergunning) because it also governs occupation of the public domain and execution conditions.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the approval of the signalling plan in Ghent (art. 21).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e2"],"note":"Atomic successor: the approval of the signalling plan in Ghent (art. 21)."}]}
```

## lk-abe0e395-7735-4f33-80c0-8308ea63866e

- inputSha256: `ecfbd8eed7f0de02e132b4ede719e7e92eff007fa4a7ffaa0834c4d9f16146ed`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e7f62625578fea8ae7a1b4e5 (context), annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (cited), annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (context), annual-holidays-royal-decree-1967/p-b3b345445c098451124d5f48 (context), annual-holidays-royal-decree-1967/p-b1c7894082b53cdb63c9edbd (cited), annual-holidays-royal-decree-1967/p-1667f3c115106c9eb61dc4d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abe0e395-7735-4f33-80c0-8308ea63866e","kind":"threshold","title":"Royal decree 30 March 1967 art. 19: conditions for a manual worker to obtain assimilation (contract on the day before the period; no full-quarter unpaid leave)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b1c7894082b53cdb63c9edbd","quote":"1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;"}],"actor":{"text":"A manual worker seeking assimilation of interruption days.","evidenceIds":["e1"]},"action":{"text":"Must meet the listed conditions to obtain assimilation.","evidenceIds":["e1"]},"conditions":[{"text":"Bound by an employment or apprenticeship contract on the day of presumed normal work preceding the first day of the assimilable period (also met if receiving a subsistence-security allowance that day).","evidenceIds":["e2","e3"]},{"text":"Not on unpaid leave during the whole part of the quarter preceding the period to be assimilated (the whole preceding quarter if the period starts in the first month).","evidenceIds":["e4"]}],"exceptions":[{"text":"The conditions do not apply to a worker referred to in art. 16, 1° (accident at work or occupational disease giving rise to compensation) when a new full temporary incapacity follows a period of partial temporary incapacity during which the worker could not work.","evidenceIds":["e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The subsistence-security allowance mentioned is relevant to construction (sector fund allowances), but the fund was not identified here. Military-duty variant (30-day rule) not summarised.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception now covers occupational disease as well as accidents at work, with the text of art. 16, 1°."]}
```

## lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb

- inputSha256: `9973cc61993ce1023fc1007e4f871fe7e89d4811e8fd121a4891b082cc6f4786`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-c474b06adb60ed23f2a2ad83 (context), construction-works-royal-decree-1960-05-30/p-a53ac31fc13dec29f4f3b1f5 (cited), construction-works-royal-decree-1960-05-30/p-f35ed04b5c8416c6b4d1eb87 (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (cited), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (cited), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (context), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (cited), construction-works-royal-decree-1960-05-30/p-00683501716cb6211dd8b5f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","kind":"obligation","title":"Notice of construction work on Saturdays, Sundays or public holidays under a working-time derogation (Act of 6 April 1960, art. 5; royal decree of 30 May 1960, art. 2): when a derogation from working-time and rest-day rules is used to work outside the limits of art. 4, the Minister of Labour is informed by a letter to the social inspector of the district where the works take place, at the latest the day before the derogation is used, or within 24 hours after the works start when that was not possible; no notice is needed for a regime provided in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e3","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a53ac31fc13dec29f4f3b1f5","quote":"30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken"},{"id":"e4","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e5","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid"},{"id":"e6","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-76ba830dd18525c1bbaad57c","quote":"Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven."},{"id":"e11","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-9c57da9b23a6f8e43487692d","quote":"<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>"},{"id":"e12","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-0b8d738afd672004d74faf9d","quote":"Gewijzigd artikel :1bis"}],"actor":{"text":"An employer carrying out covered construction works outside the limits of art. 4 under a working-time or rest-day derogation.","evidenceIds":["e1","e2"]},"action":{"text":"Inform the Minister of Labour by a letter addressed to the social inspector of the district where the works are carried out.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies when, under the derogating working-time or rest-day provisions, work is carried out outside the limits of art. 4. From 1 June 2026 those limits are only Saturdays, Sundays and public holidays (art. 4, 2° to 4°), because art. 19 of the Act of 18 May 2026 repealed art. 4, 1°.","evidenceIds":["e1","e7","e8"]},{"text":"An employer without work rules available at the place of the works cannot rely on the derogations.","evidenceIds":["e2"]}],"exceptions":[{"text":"No notice is required where the working arrangement is provided for in the work rules (arbeidsreglement).","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day before the day on which the derogation is used.","evidenceIds":["e4"]},{"text":"Where that was not possible (notably in the cases of Labour Act arts. 24 § 1, 1° and 25), within 24 hours after the works start.","evidenceIds":["e5","e6"]},{"text":"The limits of art. 4 that trigger the notice are 2° to 4° only from 1 June 2026, the date on which art. 27 of the Act of 18 May 2026 brings art. 19 (section 4) into force; before that date work outside art. 4, 1° also counted. Art. 1bis of the royal decree was repealed by art. 21 of the same Act from the same date; arts. 2 to 5 of the decree, including the notice rule, were not amended by it (the decree's list of amendments names the Act of 18 May 2026 for art. 1bis only).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passage p-fe1d1ca5e81626ec3fc990c0) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30; assigned passages p-a53ac31fc13dec29f4f3b1f5, p-786add300069e82447109033). Added on 10 December 2026 for the repeals: art. 4 of the Act (p-986609faabbe7913c762783c), art. 1bis and the list of amendments of the decree (p-9c57da9b23a6f8e43487692d, p-0b8d738afd672004d74faf9d) and arts. 19, 21 and 27 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-76ba830dd18525c1bbaad57c, p-c7941fd8be18b89d8707f501); that arts. 19 and 21 sit in section 4 was read in its headings (see lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","Source: Justel consolidated Dutch text of the royal decree of 30 May 1960 implementing the Act of 6 April 1960, updated to 1 June 2026; its only listed amendment is the repeal of art. 1bis by the Act of 18 May 2026, whose earlier wording is not in the copy. The Act of 18 May 2026 does not amend Labour Act arts. 24 or 25, to which art. 2 refers. Which office is 'de sociale inspecteur van het distrikt' today and whether e-mail counts as a letter are not stated in the text.","The cases of Labour Act arts. 24 § 1, 1° and 25 are quoted only by reference; the decree's text in brackets was inserted by the royal decree of 20 May 1980. Which derogations exist and whether a joint-committee agreement counts as 'provided in the work rules' were not verified.","For Flie: when the office plans weekend or holiday work on a covered site, Flie could remind it of the notice deadline (day before, or 24 hours after start) and keep a dated copy of the letter. Flie sends nothing to the inspectorate and never claims the notice was received.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-c2c33183-2a12-491e-8159-27e42899f26f

- inputSha256: `f1dc8c481acd9101ade1593c6d7fb9439bbdbbe82deec6d82c3ed8eddb6285ec`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2c33183-2a12-491e-8159-27e42899f26f","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 1, first and third sentences: the contractor of a public works contract is liable for all works carried out by it or its subcontractors until the final acceptance of the works as a whole; after provisional acceptance, however, it is not liable for damage that is not its fault","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Deze sanctionering geldt niet in onderstaande gevallen :\n1° in geval van een door de partijen ondertekende overeenkomst;"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid."}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope.","evidenceIds":["e1","e3"]},"action":{"text":"Is liable for all works carried out by it or by its subcontractors until the final acceptance of the works as a whole.","evidenceIds":["e1"]},"conditions":[{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); a derogation from art. 84 must be expressly justified in the specifications, failing which it is deemed unwritten, unless the contract is signed by the parties (art. 9 § 4, second paragraph). These two paragraphs do not apply to contracts covering the financing, the design and the execution of works (and any related services): for those, derogation from mandatory provisions other than art. 9 §§ 2 and 3 is allowed subject only to the fourth paragraph: for all contracts the list of provisions derogated from is stated expressly at the start of the specifications (art. 9 § 4, third and fourth paragraphs).","evidenceIds":["e6","e7","e10","e8","e9","e11"]}],"exceptions":[{"text":"After provisional acceptance the contractor is not liable for damage that is not its fault.","evidenceIds":["e2"]},{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Until final acceptance of the works as a whole; the fault-based limit applies from provisional acceptance.","evidenceIds":["e1","e2"]}],"limitations":["The upkeep duty during the guarantee period (art. 84 § 1, second sentence) and the ten-year liability from provisional acceptance (art. 84 § 2) are stated in separate propositions. The contract documents of a specific tender must be read for the rules that actually apply.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","Split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 1, first and third sentences. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the rule for contracts that cover financing, design and execution of works is now stated, and the paragraph references are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 1, first and third sentences (liability until final acceptance; no liability for faultless damage after provisional acceptance)."}]}
```

## lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a

- inputSha256: `7b6a488c8e318d2f63abcbbf97433d3d797116adca42e550796352086b4c5bb2`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-a1f695b402d74d2c96e1d23d (context), arei-amendment-royal-decree-2026-07-20/p-8e019539eb8b91450c2e7f71 (cited), arei-amendment-royal-decree-2026-07-20/p-834d3f92542077d599b40ae9 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a","kind":"amendment","title":"AREI Book 3, subsection 7.1.3.4: from 1 October 2026 the second paragraph also covers supports of temporary high-voltage overhead lines, on condition of measures giving at least equivalent safety (royal decree of 20 July 2026, art. 4)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie)."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"}],"actor":{"text":"Not named in the amendment. It changes AREI Book 3, part 7, chapter 7.1, section 7.1.3, subsection 7.1.3.4.","evidenceIds":["e2"]},"action":{"text":"Article 4 adds a point 3 to the second paragraph of subsection 7.1.3.4: for the supports of temporary high-voltage overhead lines, on condition that technical measures (with material elements) and/or organisational measures are taken that offer at least an equivalent level of safety. Preventing access by a barrier, camera surveillance and access detection are examples.","evidenceIds":["e2","e1"]},"timing":[{"text":"In force from 1 October 2026: the decree enters into force on the first day of the second month after the month of its publication in the Belgian Official Gazette (art. 36), and it was published on 10 August 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. The Justel header gives 10 August 2026, the publication date, as the date of entry into force; art. 36 is the legal text and gives 1 October 2026.","The text that point 3 completes (the opening words of the second paragraph of subsection 7.1.3.4 and its points 1 and 2) is not in this decree and was not read, so the general rule from which point 3 departs is UNKNOWN. No blanket safety exemption may be read into it.","Exact quotations from the successful structured-document artifact. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from arei-amendment-royal-decree-2026-07-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the amended subsection, the date of entry into force and the unknown general rule are now stated."]}
```

## lk-e19297b9-7290-4f18-b457-4e589bbb9d3d

- inputSha256: `9710340f79d8f21f3e619384f26c93360637e1882ab4c2ce07d0c2100c807604`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (cited), ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e19297b9-7290-4f18-b457-4e589bbb9d3d","kind":"deadline","title":"Ghent regulation on infrastructure and utility works, art. 21: after notice, missing or non-compliant signalling is placed or corrected within 1 hour if safety is at stake, otherwise within 24 hours; the City may act itself, at once in acute safety problems, and recover the costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen\nwerd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"of binnen 24 u in andere gevallen na de\nmelding door de Stad Gent of de politie."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Bij acute veiligheidsproblemen\nkan de Stad Gent ook onmiddellijk ambtshalve optreden."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs\nen kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de\nopdrachtgever."}],"actor":{"text":"The person responsible for the site signalling, whom the utility company or client has shown on the board.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Places or corrects the signalling as soon as possible after notice by the City or the police.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The signalling is missing, or was not placed according to the signalling permit or the additional directions.","evidenceIds":["e1"]}],"exceptions":[{"text":"In acute safety problems the City may also act ex officio at once, without waiting for these terms.","evidenceIds":["e6"]}],"timing":[{"text":"At the latest within 1 hour if safety is at stake, otherwise within 24 hours after the notice.","evidenceIds":["e2","e4","e5"]}],"quantities":[{"text":"1 hour; 24 hours. If the City acts ex officio it provides clear photographs as proof and may recover the costs, including administrative and staff costs, from the utility company or client.","evidenceIds":["e2","e4","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","The SB 250 provision behind the 1-hour term is not archived. After 1 or 24 hours the City or the police may place or remove the missing signalling ex officio.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only missing or non-compliant signalling in Ghent (art. 21).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: missing or non-compliant signalling in Ghent (art. 21)."}]}
```

## lk-e31b338b-abb6-40dc-9500-8c5e75017ef4

- inputSha256: `d6bc29293ca7469b44ffcaf96777936e43f367e6eeacb47f863321a88f9b3de5`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-8d2c1ee0dd387a23467869be (context), brussels-road-works-implementing-decree-2019-04-04/p-1977135873f09a92ec9c79a1 (cited), brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-roadworks-decree-2019-gazette-annexes/p-2d42965c9446107466a07bd7 (context), brussels-roadworks-decree-2019-gazette-annexes/p-6bb9998fec128aa6f4a6cb8a (cited), brussels-roadworks-decree-2019-gazette-annexes/p-88496abff0d920ab7642a225 (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (context), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (cited), brussels-public-road-works-ordinance-2018/p-f2a90b4dc1681f077459cdb6 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context), brussels-road-works-implementing-decree-2019-04-04/p-e5ddd191bd54c475d2df97c3 (cited), brussels-road-works-implementing-decree-2019-04-04/p-b7bb492d87aa2ebb3570b4a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e31b338b-abb6-40dc-9500-8c5e75017ef4","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 35: a lane kept permanently free for fire and emergency medical vehicles between the site footprint and the opposite pavement is at least 3 m wide if the footprint is at most 20 m long, 3.5 m up to 50 m and 4 m beyond (except on roads 4 m wide or less); a turning zone of 11 m inner and 15 m outer radius is kept free where emergency vehicles may manoeuvre; the lane edge is at most 10 m from the façades; otherwise the SIAMU's opinion is attached to the authorisation application or start notice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation."},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"Er wordt voortdurend een verkeerszone vrijgehouden van ieder"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"of de leidende verzoeker het advies van de DBDMH bij een gecoördi-"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du"},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-94b97f2d540930087f62017f","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"1° aux usagers actifs ;"},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"2° aux véhicules de transport en commun;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"4° aux autres véhicules à moteur."}],"actor":{"text":"The impétrant, or the lead impétrant of a coordinated site.","evidenceIds":["e7","e10"]},"action":{"text":"A traffic zone free of any obstacle is permanently kept between the site footprint and the opposite pavement for fire and emergency medical vehicles.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Where the footprint is on or near a place where emergency vehicles may manoeuvre, a turning zone with an inner radius of 11 m and outer radius of 15 m is permanently kept free.","evidenceIds":["e5"]},{"text":"The edge of the traffic zone may not be more than 10 m from the plane of the façades.","evidenceIds":["e6"]}],"exceptions":[{"text":"The minimum widths do not apply on roads 4 m wide or less.","evidenceIds":["e1"]},{"text":"If these requirements cannot be met, the impétrant asks the opinion of the SIAMU (Brussels fire and emergency medical service) and attaches it to its site-execution authorisation application, or to its start notice if the site needs no authorisation.","evidenceIds":["e7","e9","e10"]},{"text":"Unless stated otherwise, the Book of the ordinance of 3 May 2018 on carrying out a site does not apply to sites exempt from both the execution permit and the special execution conditions (ordinance, art. 53); art. 24 of the decree lists the sites exempt from special conditions.","evidenceIds":["e11","e12"]},{"text":"Where the road or the site does not leave the space needed for all types of road users, the road managers may grant derogations from the requirements of the decree in the site-execution authorisation, provided priority is given in this order: active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles (decree, art. 3).","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Minimum width 3 m (footprint up to 20 m long), 3.5 m (over 20 m up to 50 m), 4 m (over 50 m); turning zone 11 m / 15 m radius; at most 10 m from the façades.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 31 to 38 neighbourhood and art. 35 (p-1977135873f09a92ec9c79a1).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Art. 53 speaks of the provisions of the Book of the ordinance; that the limit also reaches the articles of the decree that implement this Book is a reading, not a sentence in the decree.","Whether the widths are measured from the fence or from the footprint edge is not stated beyond 'entre l'emprise du chantier et le trottoir opposé'.","For Flie: A site set-up checklist could show these widths for the office or site manager to confirm on site, as the company's own check. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-821864c7-e843-4bc3-9d3b-88acdb845367 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. SIAMU is the Brussels fire and emergency medical service, DBDMH in the Dutch column. The text says the impétrant asks for ('requiert') the SIAMU opinion; obtaining a favourable one is not required by the wording. Flie can only remind the office of these widths; it cannot measure the street and must not present a result as compliance.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.","Research proposition, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 53 of the ordinance and art. 3 of the decree were added."]}
```

## lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e

- inputSha256: `8be786c93ad44e4f50fe0d0b1ef286197f74f7963cbad2a3cddb65f7b9b13d44`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (cited), joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e","kind":"definition","title":"Joint Committee for white-collar staff of the chemical industry (royal decree of 5 July 1978, art. 1, § 2, 2): undertakings that make, process, pack, trade or distribute chemical products, medicines excluded, or make and process synthetic products","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden."},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-7261c85e9c68e6560900f98c","quote":"_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"geneesmiddelen voor mens of dier uitgesloten"}],"actor":{"text":"Employees who mainly do intellectual work, and their employers.","evidenceIds":["e1"]},"action":{"text":"Fall under this committee where the undertaking, for its own account or for third parties, makes, processes, works, packs, trades or distributes chemical products, or makes synthetic products and processes them when no technique or skill proper to another branch is needed; related design offices are included.","evidenceIds":["e2"]},"conditions":[{"text":"The text lists sectors as examples; they include products for the construction industry, such as paint, varnish and sealants.","evidenceIds":["e3"]}],"exceptions":[{"text":"Undertakings under the Joint Committee for large retail businesses, for department stores, or for food businesses with many branches.","evidenceIds":["e4"]},{"text":"Medicines for humans or animals.","evidenceIds":["e5"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The definition excludes medicines for humans or animals, yet the example list (p-7261c85e9c68e6560900f98c) still names the production of medicines; the text does not reconcile the two and this record does not resolve it.","The manual-worker chemical committee (art. 1, § 1, 2) has other exclusions: undertakings under the committees for pharmacies and tarification services and for wholesale distributors of medicines.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the scope of the committee for white-collar staff of the chemical industry.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the scope of the committee for white-collar staff of the chemical industry."}]}
```

## lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd

- inputSha256: `47171f74c02fc4c8ca54c2cba19af688f1ba926ce51252a1ea6df98ed2363665`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd","kind":"obligation","title":"Bad-weather wage in construction (royal decree of 16 December 1981, art. 3): the employer or its delegate decides whether bad weather requires the work to stop, the decision that gives rise to the bad-weather wage payment, with full discretion over when work resumes and over requiring the worker to stay available for reasonable tasks under shelter or with suitable protective clothing","actor":{"text":"The employer or its delegate, in an undertaking whose employers and manual workers fall under the decree (art. 1: undertakings under the Joint Committee for construction with one of the listed normal activities).","evidenceIds":["e1","e2"]},"action":{"text":"Decides whether bad weather entails suspension of the work; that decision is what gives rise to the bad-weather wage payment of the decree (art. 3, first paragraph). With full discretion, it also decides when the work must resume and may require the worker to remain at its disposal to perform any task that can reasonably be imposed under the employment contract, either in a sheltered place or after being given suitable protective clothing (art. 3, second paragraph).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payment concerned is the bad-weather wage: under art. 1bis, the full wage the worker would have earned for a normal working day, for a worker who was fit for work when leaving for work, found on presenting at the site that he could start his normal task, but cannot continue the work in progress because of bad weather (except in case of strike); under art. 2, the employer may instead pay half the normal wage for the hours not worked if the Subsistence Security Fund for construction workers (Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf) pays the complement. Arts. 1bis and 2 derogate from art. 27, first paragraph, of the Act of 3 July 1978.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The employer is released from the art. 2 payment if, during the day concerned, the worker fails to follow the instructions given to him on stopping the work, resuming the work, remaining at the employer's disposal or performing the tasks of art. 3, second paragraph (art. 4).","evidenceIds":["e8"]}],"timing":[{"text":"Arts. 1bis and 2 in their current wording were inserted or replaced by the royal decree of 3 May 1999 with effect from 1 October 1999; art. 3 carries no amendment marker in the archived consolidated text.","evidenceIds":["e9","e10"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Arts. 1, 1bis, 2, 3 and 4 were read in the archived consolidated text (NUMAC 1982000051); archived metadata gives entry into force on 16 January 1982. Art. 3 still refers to the payment 'bedoeld in artikel 1', although since 1 October 1999 art. 1 is the scope article and the payments are in arts. 1bis and 2; the cross-reference is kept as written and not silently corrected. Art. 4 names only the art. 2 payment; whether it also releases the employer from the art. 1bis wage is not stated.","Art. 3 does not govern temporary unemployment for bad weather under art. 50 of the Act of 3 July 1978 or the RVA practice in leaflet E29; those are separate records. Separate workplace safety obligations apply; this proposition does not permit unsafe continuation or autonomous suspension by software. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: the record stated only who decides, without the payment effect of the decision, the second paragraph (discretion over resumption and the duty to stay available for reasonable tasks) and art. 4. Rebuilt from arts. 1, 1bis, 2, 3 and 4 of the decree: title, action, condition (statutory conditions of arts. 1bis and 2 instead of 'bad weather affects work'), exception (art. 4) and timing added; kind changed from definition to obligation (the indicative 'beslist' assigns the decision to the employer or its delegate). The former limitation on unverified applicability was replaced by what was read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, which stated the same second paragraph of art. 3, was merged into this record; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat"},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij"},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e7","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e8","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"}],"authorityType":"LEGISLATION","relationships":[{"type":"MERGED_FROM","target":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e","evidenceIds":["e4","e5"],"note":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e stated art. 3, second paragraph, of the same decree from the same passage; merged into this record."}]}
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

### vat-code-art-53 p-9c6d0e72f87b0086e89bbd48 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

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

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (cited by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
```

### vat-code-art-53 p-6e56090e44a1729b2f6b7b43 (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

```text
Art. 53, met ingang van 01.01.2025 [1. § 1ter, werd ingevoegd (Art. 3, W 12.03.2023, B.S. 23.03.2023, pg. 33328, Numac: 2023041020) met ingang van 01.01.2024 (Art. 21, 1° lid, W 12.03.2023). De datum van inwerkingtreding van de wet van 12.03.2023 werd met een jaar uitgesteld tot 01.01.2025 (art. 35, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac: 2023048329). 2. De tekst van art. 53, § 1, tweede lid, werd gewijzigd (Art. 7, W 21.03.2024, B.S. 09.04.2024, pg. 40955, Numac: 2024002757) eveneens met ingang van 01.01.2025 (Art. 26, W 21.03.2024)]
```

### vat-code-art-53 p-e98394d3092186eec0c55e8e (context by lk-99e8ade9-067c-49b8-9429-8d0eca0867d0)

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

### joint-committees-royal-decree-1978-07-05 p-4fce7332db1b891ec9638fa3 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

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
Dossiernummer : 1978070501
Naar boven
Naar boven
```

### joint-committees-royal-decree-1978-07-05 p-099029947e73c2df4240957d (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Titel
1978070501
5 JULI 1978. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 02-07-1981 en tekstbijwerking tot 17-03-2015)
Publicatie: 28 juli 1978
Nummer: 1978070501
bladzijde: 8608
Dossiernummer: 1978-07-05/01
Inwerkingtreding : 7 augustus 1978
12 gearchiveerde versies
7 uitvoeringbesluiten
```

### joint-committees-royal-decree-1978-07-05 p-330d24306aef1e574e5d64db (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### ghent-infrastructure-works-regulation-2021 p-35276fd92f53ec7f2720727f (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

```text
termijn;
c. Als de opdrachtgever niet herstelde binnen de opgelegde termijn of als de opdrachtgever
slecht herstelde, dan laat de Stad Gent ambtshalve het herstel uitvoeren door een aannemer
aangesteld door de Stad Gent.
3. In beide gevallen van ambtshalve herstel:
• meldt de Stad Gent dit aan de opdrachtgever en stuurt bewijsmateriaal mee met duidelijke
foto’s;
• kan de Stad Gent haar gemaakte kosten (inclusief administratieve en personeelskosten)
verhalen op de opdrachtgever.
Afdeling 4. Begin en uitvoering van de werken
Interpretatieve nota Stad Gent
De Stad Gent kan binnen haar bevoegdheden, in het kader van het NINF-reglement en het minderhinder-beleid,
steeds voorwaarden opleggen of maatregelen/sancties toepassen die niet uitdrukkelijk voorzien zijn in de Code.
```

### ghent-infrastructure-works-regulation-2021 p-89a183b981e86cae49c23ccf (cited by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

```text
Artikel 21. (Aanvraag) Signalisatie van werken
Interpretatieve nota Stad Gent
De ‘signalisatievergunning’ wordt door de Stad Gent ook aangeduid als ‘uitvoeringsvergunning’, omdat deze
vergunning naast de vereiste toelating voor tijdelijke signalisatie ook de toegestane inname van het openbaar
domein, minderhinder-maatregelen en andere uitvoeringsvoorwaarden regelt.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Deels afwijkende bepaling Stad Gent
Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard
antwoordtermijn van 5 werkdagen. De snelle behandeling van signalisatieaanvragen voor dergelijke werken is
mede afhankelijk van verwachte hinder en de mate waarin nutsmaatschappijen en hun aannemers het NINF-
reglement en het minderhinder-beleid naleven. Er kunnen hieromtrent bilaterale afspraken gemaakt worden
met de bevoegde dienst. De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd
mogen worden met een signalisatievergunning.
De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen
indien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent. De Stad
Gent/politie antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval
van werken van categorie 1 en 2 en specifieke werken (met uitzondering van klantaansluitingen). In
Reglement over infrastructuur- en nutswerken in Gent - pag 22 van 56
het geval van categorie 3 werken met verkeershinder en in het geval van klantaansluitingen
antwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend.
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96, lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-a4eb74ff-0415-472d-82aa-024c35d68d96, lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (cited by lk-a4eb74ff-0415-472d-82aa-024c35d68d96, lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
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

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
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

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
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

### procurement-execution-rules-2013 p-5e6464ec498059f16dc1e739 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 83.§ 1. Een dagboek van de werken, opgemaakt in de door de [2 aanbesteder]2 aanvaarde vorm en door de aannemer geleverd, wordt op elke bouwplaats door de [2 aanbesteder]2 en uitsluitend door haar bijgehouden. Zij tekent er dagelijks onder meer de onderstaande inlichtingen in op :
1° de aanduiding van de weersomstandigheden, de werkonderbrekingen wegens ongunstige weersomstandigheden, de werkuren, het aantal en de hoedanigheid van de op de bouwplaats tewerkgestelde arbeiders, de aangevoerde materialen, het gebruikte materieel, het materieel buiten dienst, de ter plaatse gedane proeven, de verstuurde monsters, de onvoorziene omstandigheden, alsmede de louter toevallige en minder belangrijke bevelen aan de aannemer;
2° de gedetailleerde notities van alle op de bouwplaats controleerbare elementen, die nuttig zijn voor het berekenen van de aan de aannemer te verrichten betalingen, zoals uitgevoerde werken, uitgevoerde hoeveelheden, aangevoerde producten die in rekening mogen worden gebracht. Deze gedetailleerde notities maken integraal deel uit van het dagboek van de werken, maar kunnen in voorkomend geval in bijlagen van het dagboek worden opgetekend;
3° in voorkomend geval, de gegevens en opmerkingen die overeenstemmen met de inhoud van het coördinatiedagboek als bedoeld in de regelgeving betreffende de tijdelijke of mobiele bouwplaatsen.
§ 2. Onverminderd de eventuele verplichtingen inzake het bijhouden van het coördinatiedagboek, staat het de [2 aanbesteder]2 vrij geen dagboek van de werken of een gedeelte ervan bij te houden. In dat geval vermeldt zij dat in de opdrachtdocumenten.
Evenwel dienen de gedetailleerde notities steeds te worden bijgehouden ingeval van opdrachten tegen andere dan globale prijzen.
§ 3. De inlichtingen vermeld in het dagboek van de werken en in de gedetailleerde notities zijn afkomstig van de [2 aanbesteder]2, de aannemer en, in voorkomend geval, van de coördinator inzake veiligheid en gezondheid. Op verzoek van de aanbestedende overheid verstrekt de aannemer alle nuttige inlichtingen voor het regelmatig bijhouden van het dagboek van de werken.
De vermeldingen in het dagboek van de werken en in de gedetailleerde notities worden ondertekend door de [2 aanbesteder]2 en medeondertekend door de aannemer of zijn vertegenwoordiger, alsook, in voorkomend geval, door de coördinator inzake veiligheid en gezondheid.
§ 4. Indien hierover onenigheid is, maakt de aannemer bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, verzonden binnen de vijftien dagen na de betwiste vermelding of gedetailleerde notities, zijn opmerkingen aan de [2 aanbesteder]2 bekend. Hij formuleert zijn opmerkingen op duidelijke en omstandige wijze.
Indien hij zijn opmerkingen niet mededeelt op de wijze en binnen de termijn zoals hierboven beschreven, wordt de aannemer geacht akkoord te gaan met de vermeldingen in het dagboek van de werken en in de gedetailleerde notities.
Wanneer deze opmerkingen niet als gegrond worden beschouwd, wordt de aannemer hierover per [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ingelicht.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de aannemer
```

### procurement-execution-rules-2013 p-53eb6b234052217936e49e2a (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 84. § 1. De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken.
Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden.
Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt.
§ 2. Vanaf de voorlopige oplevering en onverminderd de bepalingen van paragraaf 1 betreffende zijn verplichtingen gedurende de waarborgtermijn, is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek.
Middelen van optreden
Vermoeden van bedrog of slecht werk
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### arei-amendment-royal-decree-2026-07-20 p-a1f695b402d74d2c96e1d23d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 3. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.3., punt b., derde alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten deze kabels tegen mechanische inwerkingen beschermd worden" vervangen door de woorden "worden deze kabels tegen mechanische inwerking beschermd".
```

### arei-amendment-royal-decree-2026-07-20 p-8e019539eb8b91450c2e7f71 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 4. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:
"3. voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie).".
```

### arei-amendment-royal-decree-2026-07-20 p-834d3f92542077d599b40ae9 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 5. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.6., punt c.2., tweede streepje, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet op 4 m gebracht worden" vervangen door de woorden "wordt op 4 m gebracht".
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Inhoudstafel
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

### brussels-road-works-implementing-decree-2019-04-04 p-8d2c1ee0dd387a23467869be (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines
Les accès aux immeubles riverains sont rendus accessibles par une passerelle conforme aux exigences reprises en annexe 4, titre II.
```

### brussels-road-works-implementing-decree-2019-04-04 p-1977135873f09a92ec9c79a1 (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d'urgence
Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :
1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;
2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;
3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres.
Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle.
La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades.
Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation.
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2d42965c9446107466a07bd7 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines Art. 34. Toegang tot de naburige eigendommen
Les accès aux immeubles riverains sont rendus accessibles par une De naburige gebouwen zijn toegankelijk gemaakt via een loopplank
passerelle conforme aux exigences reprises en annexe 4, titre II. die voldoet aan de eisen van bijlage 4, titel II.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6bb9998fec128aa6f4a6cb8a (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d’urgence Art. 35. Verkeer van voertuigen van hulpdiensten
Une zone de circulation est, en permanence, maintenue libre de tout Er wordt voortdurend een verkeerszone vrijgehouden van ieder
obstacle entre l’emprise du chantier et le trottoir opposé, en vue de obstakel tussen het terrein van de bouwplaats en het voetpad aan de
permettre la circulation des véhicules assurant des services d’incendie overkant om het verkeer van brandweervoertuigen of voertuigen van
ou d’aide médicale urgente. Sauf dans les voiries présentant une medische hulpdiensten toe te staan. Behalve op openbare wegen met
largeur de 4 mètres ou moins, cette zone présente une largeur de : een breedte van 4 meter of minder, heeft deze zone een breedte van:
1° Minimum 3 mètres, lorsque la longueur de l’emprise du chantier 1° Minstens 3 meter wanneer de lengte van het terrein van de
n’excède pas 20 mètres; bouwplaats niet meer dan 20 meter bedraagt;
2° Minimum 3,5 mètres, lorsque la longueur de l’emprise du chantier 2° Minstens 3,5 meter wanneer de lengte van het terrein van de
excède 20 mètres mais n’excède pas 50 mètres; bouwplaats meer dan 20 meter bedraagt, maar niet meer dan 50 meter;
3° Minimum 4 mètres, lorsque la longueur de l’emprise du chantier 3° Minstens 4 meter wanneer de lengte van het terrein van de
excède 50 mètres. bouwplaats meer dan 50 meter bedraagt.
Lorsque l’emprise du chantier se trouve sur ou à proximité d’un Wanneer het terrein van de bouwplaats zich op of in de buurt van een
endroit où les véhicules de secours sont susceptibles de manœuvrer, plaats bevindt waar hulpverleningsvoertuigen kunnen manoeuvreren,
une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres wordt een draaizone met een binnenstraal van 11 meter en een
de rayon extérieur est, en permanence, maintenue libre de tout obstacle. buitenstraal van 15 meter voortdurend vrijgehouden van obstakels.
La limite de la zone de circulation ne peut pas être située à plus De grens van de verkeerszone mag zich niet verder dan 10 meter van
de 10 mètres du plan des façades. het gevelplan bevinden.
Si ces prescriptions ne peuvent pas être respectées, l’impétrant, ou Indien niet aan deze eisen kan worden voldaan, vraagt de verzoeker
l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du of de leidende verzoeker het advies van de DBDMH bij een gecoördi-
```

### brussels-roadworks-decree-2019-gazette-annexes p-88496abff0d920ab7642a225 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
SIAMU et le joint à sa demande d’autorisation d’exécution de chantier, neerde bouwplaats en voegt hij dit bij zijn aanvraag tot uitvoeringsver-
ou à son avis de démarrage de chantier si le chantier n’est pas soumis gunning, of zijn bericht van opstarting van de bouwplaats indien de
à autorisation. bouwplaats niet aan een vergunning is onderworpen.
41258 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

### brussels-public-road-works-ordinance-2018 p-62803eb56b32de6f839c90c6 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018 p-94b97f2d540930087f62017f (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018 p-f2a90b4dc1681f077459cdb6 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van geco�rdineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-c44ba7ecb023e84fdf00ac30 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 2. Habilitation
Les missions d'administrateur qui incombent à la Région de Bruxelles-Capitale sont exercées par la Direction Coordination des Chantiers de Bruxelles Mobilité.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5ddd191bd54c475d2df97c3 (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 3. Ordre de priorité et dérogation
Les impétrants et les administrateurs conçoivent, organisent, gèrent, autorisent et contrôlent les chantiers de manière à préserver autant que possible, autour du chantier, la viabilité de la voirie, dans le respect du présent arrêté et de ses annexes 3 et 4.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :
1° aux usagers actifs ;
2° aux véhicules de transport en commun;
3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;
4° aux autres véhicules à moteur.
TITRE 3. - LA COMMISSION DE COORDINATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-b7bb492d87aa2ebb3570b4a6 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 4. Organisation et fonctionnement
§ 1er. La Commission adopte et soumet à l'approbation du Gouvernement un règlement d'ordre intérieur, qui règle notamment :
1° le mode de convocation aux réunions;
2° la présentation des ordres du jour et des procès-verbaux des réunions;
3° le mode de remplacement du président en l'absence de celui-ci;
4° les modalités de calcul des jetons de présence et du remboursement des frais visés au § 3;
5° les modalités de la désignation éventuelle d'experts indépendants.
§ 2. Lorsqu'un membre effectif est empêché, il se fait remplacer par son suppléant et en avise le Secrétariat permanent.
En cas de vacance du mandat d'un membre ayant voix délibérative, pour quelque cause que ce soit, le membre suppléant siège jusqu'à ce qu'un remplaçant soit nommé.
Les membres de la Commission de coordination des chantiers ayant voix délibérative peuvent être révoqués par le Gouvernement soit en cas de manquements graves dans l'exercice de leur mission soit en cas d'absence sans juste motif à plus de trois séances consécutives de la Commission.
§ 3. Les membres de la Commission ayant voix délibérative, ainsi que ceux représentant les zones de police, perçoivent des jetons de présence chaque fois qu'ils participent à une réunion d'une durée d'au moins une heure et demie. Ils ont droit, en outre, au remboursement des frais exposés pour l'exercice de leur fonction.
Le total des jetons de présence que peut percevoir chaque membre est limité à 12.000 euros bruts par an. La valeur du jeton de présence est fixée à 60 euros bruts maximum pour chaque membre, à l'exception de celui qui préside la réunion de la Commission ou de la sous-commission, pour lequel cette valeur est fixée à 300 euros bruts maximum.
Les montants mentionnés à l'alinéa précédent suivent l'évolution de l'indice santé, conformément à la loi du 1er mars 1977 organisant un régime de liaison à l'indice des prix à la consommation du Royaume de certaines dépenses dans le secteur public.
Le remboursement des frais exposés pour l'exercice de leur fonction est limité, pour chaque membre, à 25 % du montant annuel de ses jetons de présence, après présentation de la preuve.
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (context by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```


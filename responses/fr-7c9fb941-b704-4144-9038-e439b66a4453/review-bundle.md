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
  "seconds": 22.6,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-01441f08-510f-43dd-b52c-67980a9027a2

- inputSha256: `3084230f32d0299253ef1afa4b29230fabb33760295009c98117c2eb158a56c2`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-bccd2fee97f000bf05ac91b0 (context), civil-code-book-5-obligations-2022/p-053c2d5997cd6ed8be36b88f (cited), civil-code-book-5-obligations-2022/p-ae55e817f5d4c23bdffa92e6 (context), civil-code-book-7-act-2026/p-83f27e940685b403569b150e (context), civil-code-book-7-act-2026/p-ebfe24441a9f734d245d20f1 (cited), civil-code-book-7-act-2026/p-9018335caad3884ba01affb0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-01441f08-510f-43dd-b52c-67980a9027a2","kind":"exception","title":"Change of circumstances (Civil Code art. 5.74): each party must perform even if performance became more onerous because costs rose or the counter-performance lost value; the debtor may ask the creditor to renegotiate with a view to adapting or ending the contract only if an unforeseeable change not attributable to it makes performance excessively onerous, it did not assume that risk and neither law nor contract excludes renegotiation; performance continues during renegotiation; if renegotiation is refused or fails within a reasonable time, the court may adapt or end the contract in summary-type proceedings","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"Elke partij moet haar verbintenissen nakomen, ook al zou de uitvoering ervan meer bezwarend geworden zijn ofwel doordat de kostprijs van de uitvoering is gestegen, ofwel doordat de waarde van de tegenprestatie is verminderd."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"De schuldenaar kan evenwel aan de schuldeiser vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of be"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"een verandering van omstandigheden maakt de uitvoering van het contract buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet langer kan worden ge"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"die verandering onvoorzienbaar was bij de contractsluiting;"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"die verandering is ontoerekenbaar in de zin van artikel 5.225 aan de schuldenaar;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"de schuldenaar dit risico niet voor zijn rekening heeft genomen; en"},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"de wet noch het contract die mogelijkheid uitsluiten."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van één van de partijen, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij rekening hadden gehouden met de verandering van omstandigheden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de verandering van omstandigheden en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-ebfe24441a9f734d245d20f1","quote":"wordt het woord \"noch\" toegevoegd voor de woorden \"de wet\"."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"A contractual debtor whose performance has become more onerous, for example a contractor facing higher material or labour costs.","evidenceIds":["e1","e2"]},"action":{"text":"Must keep performing even if costs rose or the counter-performance lost value; may only ask the creditor to renegotiate with a view to adapting or ending the contract when all listed requirements are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A change of circumstances makes performance excessively onerous, so that it can no longer reasonably be demanded.","evidenceIds":["e3"]},{"text":"The change was unforeseeable when the contract was concluded.","evidenceIds":["e4"]},{"text":"The change cannot be attributed to the debtor within the meaning of art. 5.225.","evidenceIds":["e5"]},{"text":"The debtor did not take this risk upon itself.","evidenceIds":["e6"]},{"text":"Neither the law nor the contract excludes this possibility.","evidenceIds":["e7"]}],"exceptions":[{"text":"If renegotiation is refused or fails within a reasonable time, the court, at either party's request, may adapt the contract to what the parties would reasonably have agreed had they taken the change into account, or end it wholly or partly from a date not earlier than the change; the claim is brought and handled as in summary proceedings.","evidenceIds":["e9"]}],"timing":[{"text":"The parties keep performing their obligations during the renegotiation.","evidenceIds":["e8"]},{"text":"Art. 6 of the Act of 22 July 2026 adds the word 'noch' before 'de wet' in point 5° of the second paragraph, so that it reads 'noch de wet noch het contract'; the requirement stated here is unchanged. Art. 6 entered into force on the tenth day after the Act's publication on 23 September 2026 (3 October 2026 by Fable's count).","evidenceIds":["e10","e11","e12"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-053c2d5997cd6ed8be36b88f.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). Some quotes stop mid-sentence. Not the Official Gazette text; the archived consolidation predates the Act of 22 July 2026 (civil-code-book-7-act-2026), so quote e7 is the wording of point 5° before art. 6 of that Act added one word; the amendment is stated above from the amending Act. The change list on the archived page names no other act amending art. 5.74 after 1 July 2024; amendments not on that list were not searched.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Art. 5.225 (non-attributable non-performance, force majeure) was not read for this batch. Price-revision clauses in the contract, and specific statutes such as public-procurement revision rules or the residential construction rules, may allocate the risk differently and were not researched.","From 1 September 2027, Book 7 art. 7.4.8 (p-4895c52d1f0b3955bd301a8c of civil-code-book-7-act-2026) adds for contracts for works, without prejudice to art. 5.74, a separate request to renegotiate where circumstances that already existed at conclusion and could not reasonably be known make performance excessively onerous; it is not stated here. For fixed-price building contracts under the old Code see art. 1793 (lk-57e4f983-b001-41ef-90f2-f01e94f64314).","For Flie: rising costs alone do not let a company stop work; Flie could keep dated cost or delay notes and a record of a renegotiation request, without saying whether the requirements are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-5-obligations-2022 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12

- inputSha256: `c6eeab71ade0b893ac253c1ae7edb14ebafae206dd5b1c7a361f428a74783779`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (context), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (cited), civil-code-book-7-act-2026/p-51027582bc5fd5cd18d441bc (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), construction-liability-insurance-act-2019/p-3d8df315747e68dff943852c (context), construction-liability-insurance-act-2019/p-54add0896745b3da1b0c415a (cited), construction-liability-insurance-act-2019/p-9c9e201c318f601601bbba94 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12","kind":"obligation","title":"Professional liability insurance for construction intellectual services","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep"},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-ae98c82f9a537068d0a700de","quote":"worden de woorden \"de artikelen 1792 en 2270\" vervangen door \"artikel 7.4.57\"."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"construction-liability-insurance-act-2019","passageId":"p-54add0896745b3da1b0c415a","quote":"Wet van 22-07-2026 gepubliceerd op 23-09-2026"}],"actor":{"text":"Architect, surveyor-expert or safety and health coordinator as defined in article 2, 1 to 3 (authorised professionals, for intellectual services on immovable works executed in Belgium), or other construction service provider as defined in article 2, 4.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Be covered by insurance for professional intellectual-service liability, apart from the specified ten-year liability.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Liability can arise from professional intellectual services or those of their agents.","evidenceIds":["e3"]},{"text":"For an architect, surveyor-expert or coordinator: the activity concerns intellectual services for immovable works executed in Belgium.","evidenceIds":["e4"]},{"text":"For another construction service provider: not a developer; acts for a third party for direct or indirect remuneration, in full independence and without power of representation, providing mainly immaterial services for immovable works executed in Belgium.","evidenceIds":["e5"]}],"exceptions":[{"text":"Specified ten-year liability is outside this obligation.","evidenceIds":["e2"]},{"text":"Services by a company (or members of a temporary association) for the company itself, a group company or association members are not services for a third party when those members themselves carry out the construction works concerned; the King may exclude certain professions of the article 2, 4 category (no such decree archived).","evidenceIds":["e6"]},{"text":"Article 9 derogates from article 3 for a professional acting as an official of a public authority or dependent body whose liability that authority or body covers (lk-953caae6-39e6-4933-a536-a3f703db20ad).","evidenceIds":["e7"]}],"timing":[{"text":"The excluded ten-year liability is cited as Civil Code articles 1792 and 2270 until the Act of 22 July 2026 takes effect; its article 40 then replaces that reference by Civil Code article 7.4.57. The Act was published on 23 September 2026 and takes effect on the first day of the twelfth month after publication (1 September 2027 by that rule); under its article 49 the previous rules continue, unless the parties agree otherwise, for juridical acts and facts before that date and their future effects.","evidenceIds":["e2","e8","e9","e10","e11"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: actor, conditions and exceptions now bind the article 2, 1 to 4 definitions and the article 2, 4 in-house exclusion, and link the article 9 derogation for public officials. Article 3, second paragraph (three-year run-off cover) and third paragraph (the employer insures an employee who performs these functions, except in article 9 cases, or uses an article 8 global policy) are separate rules not stated here. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214 (findings f1, f2).","LR5 improvement 2026-12-16: added the future change of the ten-year liability cross-reference (Act of 22 July 2026, arts. 40, 49 and 50, archived as civil-code-book-7-act-2026). The archived consolidation of the Act of 9 May 2019 is updated only to 21 March 2024 and does not yet show the amended wording; the commencement date 1 September 2027 is computed from article 50, first paragraph, and the publication date in the Justel amendment list, not read from a consolidated text.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-15218c55-c49b-4153-8f07-45df833ba8ed

- inputSha256: `e0ec0e4910a73550d07b7c80cc173764c19a2fc4b61227a4cb4bc166483d230b`
- dependencyDigests: `{}`
- passages: e-invoicing-act-2024-02-06/p-e170a4554de73e6f41a2b130 (cited), e-invoicing-act-2024-02-06/p-d87d3365b15a57a74670e78f (cited), e-invoicing-act-2024-02-06/p-1324021cb3b7c19d3b0b302b (context), e-invoicing-act-2024-02-06/p-cdb45f336a50b1ec11c7c9fe (context), e-invoicing-act-2024-02-06/p-2dd6b3b1019db7057dcf42f5 (context), e-invoicing-act-2024-02-06/p-c19f7a0b73d1a65801fa0749 (cited), e-invoicing-act-2024-02-06/p-d9fc305190d6bf5f734416c2 (context), e-invoicing-act-2024-02-06/p-38022d1c9a73939346b63967 (context), e-invoicing-act-2024-02-06/p-319c7fd70fb47c8991670cf3 (cited), e-invoicing-act-2024-02-06/p-3836f7dbba274702a4f4308f (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context), vat-code-art-53/p-930807156088e5c12bd18567 (context), vat-code-art-53/p-4d2f6444f87e62a8312e3cf7 (cited), vat-code-art-53/p-64c2b918c9e2b7746d02a419 (context), vat-royal-decree-2025-12-17/p-58b4d3b92841bde9a7607a14 (context), vat-royal-decree-2025-12-17/p-4c03bd477a1f891072dcf986 (cited), vat-royal-decree-2025-12-17/p-9063aa21e38d8d60521a8afc (context), vat-circular-2026-c-65/p-0c707c999096dd70bcb42927 (context), vat-circular-2026-c-65/p-017285ab0be381d6a725d583 (cited), vat-circular-2026-c-65/p-01ca55602f2ddb2e5fa8375c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15218c55-c49b-4153-8f07-45df833ba8ed","kind":"obligation","title":"From 1 January 2026 a taxable person established in Belgium (not a taxable person to which the scheme of VAT Code art. 56 applies, which the archived texts distinguish as the flat-rate scheme from the small-enterprise exemption scheme of arts. 56bis to 56undecies, nor a bankrupt for the bankrupt activity) must issue, or have issued in its name, a structured electronic invoice for non-exempt supplies of goods or services to a taxable person that must give its Belgian VAT number (or a VAT-unit member), including invoices for advance payments (from 20 February 2026 only where the customer must give the VAT number of VAT Code art. 50, § 1, first paragraph, 1°, and not where the customer cannot receive it for technical reasons: Act of 10 February 2026 art. 4); a structured electronic invoice is one drawn up, sent and received in a structured electronic form allowing automatic processing (Act of 6 February 2024 arts. 2, 3 and 6; VAT Code arts. 1 § 13, 3° and 53 § 2bis)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"reikt de in Belgi"},{"id":"e2","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit"},{"id":"e3","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:"},{"id":"e4","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50,"},{"id":"e5","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1"},{"id":"e6","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-e170a4554de73e6f41a2b130","quote":"\"gestructureerde elektronische factuur\": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt."},{"id":"e7","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"Art. 6.Deze wet treedt in werking op 1 januari 2026."},{"id":"e8","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-319c7fd70fb47c8991670cf3","quote":"Inwerkingtreding : 1 januari 2026"},{"id":"e9","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:"},{"id":"e10","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"ofwel, een btw-eenheid in de zin van artikel 4,"},{"id":"e11","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e12","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e13","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het eerste lid, 1°, a), worden de woorden \"of 3° \" opgeheven;"},{"id":"e14","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"de paragraaf wordt aangevuld met een lid, luidende:"},{"id":"e15","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1"},{"id":"e16","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e17","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"},{"id":"e18","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen"},{"id":"e19","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen"},{"id":"e20","sourceId":"vat-code-art-53","passageId":"p-4d2f6444f87e62a8312e3cf7","quote":"In afwijking van het eerste lid is de in de artikelen 56bis tot en met 56undecies, bedoelde belastingplichtige gehouden tot de in het eerste lid, 1°, bepaalde verplichtingen."},{"id":"e21","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-4c03bd477a1f891072dcf986","quote":"de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen"},{"id":"e22","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-4c03bd477a1f891072dcf986","quote":"le régime forfaitaire prévu à l'article 56 du Code et d'autre part, le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code"},{"id":"e23","sourceId":"vat-circular-2026-c-65","passageId":"p-017285ab0be381d6a725d583","quote":"bijzondere vrijstellingsregeling van belasting waarin de artikelen 56bis tot en met 56undecies van het Btw-Wetboek voorzien"}],"actor":{"text":"Taxable person established in Belgium, excluding taxable persons to which the scheme of VAT Code art. 56 applies (the flat-rate scheme in the archived texts, which distinguish it from the small-enterprise exemption scheme of arts. 56bis to 56undecies; art. 56 itself is not archived) and bankrupt taxable persons for the bankrupt activity.","evidenceIds":["e1","e2","e20","e21","e22","e23"]},"action":{"text":"Issue (or have issued in its name by the customer or a third party) a structured electronic invoice for supplies not exempt under VAT Code art. 44 to a taxable person that must communicate its Belgian VAT number for the transaction, or to a VAT unit through a member's sub-number; also when VAT becomes chargeable on (part of) the price in advance.","evidenceIds":["e2","e3","e4","e5","e9","e10"]},"conditions":[{"text":"A structured electronic invoice is drawn up, sent and received in a structured electronic form allowing its automatic and electronic processing (new VAT Code art. 1 § 13, 3°).","evidenceIds":["e6"]}],"exceptions":[{"text":"The consolidated VAT Code art. 53 § 2bis (FisconetPlus copy, archived as vat-code-art-53) has a last paragraph that the Act of 6 February 2024 did not contain: no structured electronic invoice is due when the recipient cannot, for technical reasons, receive it itself or through a third party; an ordinary invoice under § 2 is then still due; the paragraph was added by the Act of 10 February 2026, art. 4, 4°, in force on its publication on 20 February 2026 (art. 22), so it did not apply from 1 January to 19 February 2026 (see also lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1).","evidenceIds":["e11","e12","e14","e15","e16","e17"]}],"timing":[{"text":"In force from 1 January 2026 (Act art. 6, first paragraph; Justel header).","evidenceIds":["e7","e8"]},{"text":"From 1 January to 19 February 2026 the customer condition of point a) covered a taxable person that must give its VAT number under VAT Code art. 50, § 1, first paragraph, 1° or 3°; from 20 February 2026 (Act of 10 February 2026, art. 4, 1°, in force on its publication under art. 22) it covers only the VAT number under 1°.","evidenceIds":["e19","e13","e15","e16","e17","e18"]}],"limitations":["Research package rq-fb45ed2cfe34533f4f5bd1488dfd73f8. Passages cited: p-319c7fd70fb47c8991670cf3, p-d87d3365b15a57a74670e78f, p-c19f7a0b73d1a65801fa0749. Context: art. 2 p-e170a4554de73e6f41a2b130 (outside the package).","Text read in the archived Justel copy of the Act of 6 February 2024 introducing structured e-invoicing (e-invoicing-act-2024-02-06, Dutch), with text updates to 20 February 2026 per its title note; it is an amending act, so the consolidated VAT Code and Income Tax Code articles it changes were not read in their current wording here. The force of the 2026 changes to § 2bis is recorded under timing and exceptions (LR5 improvement line). Some quotes stop before a character that an earlier extraction had decoded wrongly.","Art. 6 had a second paragraph that was removed by the Act of 10 February 2026 (in force 2 March 2026); its former content was not read, so any transitional tolerance it held is unknown here. The technical standards (Peppol by default) are in the royal decree of 8 July 2025, covered by existing propositions such as lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59 and lk-d7e5b888-c01e-4d13-b322-099301f2c4b0. The consolidated VAT Code art. 53 § 2bis (archived as vat-code-art-53, FisconetPlus, p-72f5aef3b5b710f5b8d1cbdc) was compared in the second-opinion review: its first paragraph matches the text quoted here except that point a) names only the VAT number of art. 50, § 1, first paragraph, 1° where the Act of 6 February 2024 says \"1° of 3°\" (this is the amendment by the Act of 10 February 2026, art. 4, 1°, in force 20 February 2026, not a discrepancy between copies; see timing and lk-99e8ade9-067c-49b8-9429-8d0eca0867d0), and it adds the technical-reasons paragraph stated under exceptions. For Flie: invoices to business customers need a structured e-invoice route (an export to the company's Peppol provider); Flie must not claim an invoice was delivered unless the provider confirms it.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-11: the Act of 10 February 2026 (vat-act-2026-02-10, art. 4, 1° and 4°, p-d9d5b6332b4e8f674b6b1eaa; art. 22, p-8bd2777ad890a4792ee54968; published 20 February 2026, p-4b897e01956cfb4b2be81cb2) settles the earlier open points: it deleted 'of 3°' from § 2bis, first paragraph, 1°, a), and added the technical-reasons paragraph, both in force on 20 February 2026, which FisconetPlus confirms (vat-code-art-53 history, p-c9b411e2e9d0e3a98e4a8e2c). Timing and exception now give both periods; the stale 'not verified' and 'copies differ' notes were replaced.","LR5 improvement 2026-12-11 (second round): the excluded group was mislabelled 'the small-business exemption scheme of VAT Code art. 56'. § 2bis excludes only taxable persons 'op wie de in artikel 56 bedoelde regeling van toepassing is'; the text of art. 56 is not archived. In the archived texts art. 56 is the flat-rate scheme: the government delegate's answer quoted in the Council of State opinion in the file of the royal decree of 17 December 2025 (vat-royal-decree-2025-12-17, p-4c03bd477a1f891072dcf986; the opinion itself lists 'de forfaitaire regeling of de vrijstellingsregeling voor kleine ondernemingen') distinguishes 'le régime forfaitaire prévu à l'article 56 du Code' from 'le régime de la franchise de la taxe prévu aux article 56bis à 56undecies du Code'; VAT Code art. 53, § 1, second paragraph (vat-code-art-53, p-4d2f6444f87e62a8312e3cf7) places the small-enterprise taxable persons in arts. 56bis to 56undecies, as circular 2026/C/65 (guidance, not law; p-017285ab0be381d6a725d583) also does. Title and actor now say this. § 2bis names no exclusion for taxable persons under arts. 56bis to 56undecies; whether their supplies fall within § 2bis, first paragraph, 1° (supplies other than those exempt under art. 44) is not settled by the texts read and is left open here, not inferred. Arts. 56 and 56bis to 56undecies are to be archived before either reading is relied on.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-act-2024-02-06, vat-act-2026-02-10, vat-royal-decree-2025-12-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4dc44abd-3c08-42b0-8132-5d2065b715b3

- inputSha256: `fe91fdb62235a22ba8590668e4c02764514baf6f5348704ac921d71a508feec0`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context), construction-liability-insurance-act-2019/p-893d9d1ad9451b3191a4c9f1 (cited), construction-liability-insurance-act-2019/p-1bfecd6ae9e1585825b27295 (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4dc44abd-3c08-42b0-8132-5d2065b715b3","kind":"financial","title":"Professional insurance criminal fine for specified non-architect professionals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro."},{"id":"e2","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "}],"actor":{"text":"Surveyor-expert, safety and health coordinator or other construction service provider within the provision.","evidenceIds":["e1"]},"action":{"text":"Infringements of the Act or its implementing decrees are punishable by a criminal fine; since the Criminal Code of 29 February 2024 took effect on 1 September 2026, that penalty is read as a level 1 penalty.","evidenceIds":["e1"]},"timing":[{"text":"Criminal Code Book I reading applies from 1 September 2026; for facts before that date the base fine is increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e2","e4","e6"]}],"quantities":[{"text":"Statutory base fine in article 15, section 5: EUR 26 to EUR 10,000.","evidenceIds":["e1"]},{"text":"For facts from 1 September 2026: the minimum and maximum fine are the special-law amounts multiplied by 8 (EUR 208 to EUR 80,000), and the court imposes no heavier penalty than the special law provides. Whether criminal surcharges are added on top of these amounts is not established by this record; no payable amount is computed.","evidenceIds":["e1","e3","e5","e6","e7"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: added the conversion by article 78, section 1, first paragraph, 9, and second paragraph, of the Criminal Code of 29 February 2024 (archived as criminal-code-book-1-introduction-act-2024-02-29, in force 1 September 2026 under article 38 of that Act) and the transitional rule for earlier facts. The Act of 5 March 1952 as amended by the Act of 16 March 2026 (from 1 September 2026) refers special laws without a penalty level to article 78, section 1, second paragraph; how its 2.5 surcharges interact with the multiplication by 8 is not settled here, and the surcharge rate for earlier facts must be read in the version in force at the time of the facts. The settlement sum under article 15, section 4, is capped at the maximum criminal fine increased by the surcharges, at tariffs set by royal decree (not archived). Architects fall under article 16 (criminal or, since 31 March 2024, administrative fine of 26 to 10,000 euro), not this record. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22) (MAJOR finding a/f1); GPT-6.2 review chatgpt-p1002-20261214-ten.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-73a58596-6c29-4f6e-86e2-2560537d7ab7

- inputSha256: `e8ed9dd6ef891efa48ffe8e3c971e6502bbecfae43057fb477aa85532903f43c`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (cited), construction-liability-insurance-act-2019/p-7b5a14f1f0db0017e80fc5e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-73a58596-6c29-4f6e-86e2-2560537d7ab7","kind":"threshold","title":"Tariff bureau application after three insurer refusals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-9b8a1f94c3eaeebbcd536811","quote":"Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-9b8a1f94c3eaeebbcd536811","quote":"De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt."}],"actor":{"text":"Person subject to the Act's insurance duty.","evidenceIds":["e1"]},"action":{"text":"May apply to the tariff bureau after at least three approached insurers refuse cover; this is a statutory eligibility to apply, not a right to acceptance or to cover.","evidenceIds":["e1"]},"conditions":[{"text":"Any additional conditions for accepting the application, which the King may set and modulate for risk categories, must also be met; the implementing royal decrees are not archived, so these conditions are unknown.","evidenceIds":["e2"]}],"quantities":[{"text":"At least three insurer refusals.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: the record now distinguishes the statutory eligibility to apply (article 10, section 2, first paragraph) from the admissibility and acceptance of the application. A GPT-6.2 review (chatgpt-p1002-20261214-ten, finding f1) reports that article 15 of the Royal Decree of 4 February 2020, as replaced by the Royal Decree of 12 February 2021, limits admissible professional liability applications to individual annual policies; those decrees are not archived, so that restriction is neither confirmed nor stated here and the admissibility conditions stay unknown. The premium setting and the reasoned refusal by the bureau (article 10, section 2, third and fourth paragraphs) are separate rules.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8306a325-c983-4b9a-99d7-83de15fec9d4

- inputSha256: `b856ed4a41b69a42e9d171cbba3a061f3b899273f842cf49da8a02787c1ac75e`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (cited), construction-liability-insurance-act-2019/p-b7222e5753448f40383e695b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8306a325-c983-4b9a-99d7-83de15fec9d4","kind":"exception","title":"Professional liability policy may exclude specified nonperformance losses","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"3° schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;"}],"actor":{"text":"Insurer evaluating permitted exclusions under article 5.","evidenceIds":["e1"]},"action":{"text":"Coverage may exclude damage resulting from the total or partial non-performance of contractual obligations, including (a) the consequences of failing to conclude or maintain any insurance contract or to lodge a surety, (b) delay in performing an assignment or service and (c) costs of redoing or improving a poorly performed service.","evidenceIds":["e1","e4","e2","e3"]},"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: the three items of article 5, 3, a to c, are now stated in the action as items the permitted exclusion includes ('daaronder begrepen'), not as conditions, and the omitted item a (failure to conclude or maintain insurance or lodge a surety) is added. The record states what a policy may exclude, not what a given policy excludes. The closed list of article 5 is held in lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-953caae6-39e6-4933-a536-a3f703db20ad

- inputSha256: `eb63b85214a5b7446ea2c053c8a3bec7be23a3f49c42fb82f3eb6f6f6fe4fd71`
- dependencyDigests: `{"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12": "c6eeab71ade0b893ac253c1ae7edb14ebafae206dd5b1c7a361f428a74783779"}`
- passages: construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-953caae6-39e6-4933-a536-a3f703db20ad","kind":"exception","title":"Public official professional insurance exception","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."}],"actor":{"text":"Architect, surveyor-expert, safety and health coordinator or other construction service provider within the meaning of article 2 who carries out the activity as an official of a public authority or a body dependent on it.","evidenceIds":["e1"]},"action":{"text":"Need not take insurance when their liability is covered by that government or body.","evidenceIds":["e1"]},"conditions":[{"text":"Public-official activity and liability covered by government or its dependent body.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: actor tied to the article 2 definitions and an EXCEPTION_TO link to the article 3 duty added. Both conditions are cumulative: official status (a public contract or assignment alone is not official status) and liability actually covered by the authority or dependent body. Article 9, second paragraph (the authority is liable to injured parties in the absence of insurance, under the same conditions as an insurer) is a separate rule, as is the ten-year liability regime. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12","evidenceIds":["e1"],"note":"Art. 9, first paragraph, derogates 'In afwijking van artikel 3' from the professional liability insurance duty held in lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12."}]}
```

## lk-9ba672dc-336b-4de4-a8d6-77af3888638e

- inputSha256: `27db2e11226d45a56674375184c3afcf3c654cd30bf0306527005a12b2c78b6c`
- dependencyDigests: `{}`
- passages: ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (context), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (cited), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-46474f927ee10df92f9b9ae7 (cited), ten-year-liability-insurance-act-2017/p-5be9be1bc982d0615d1d9626 (context), civil-code-book-7-act-2026/p-0a6c89a60d1c0ab1a60941b6 (context), civil-code-book-7-act-2026/p-a312a9d3346a8a92a60875d6 (cited), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (cited), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9ba672dc-336b-4de4-a8d6-77af3888638e","kind":"amendment","title":"Ten-year liability insurance, liability basis and cover period (Act of 31 May 2017, arts. 3 and 7), amended from 1 September 2027 by the Act of 22 July 2026 inserting Book 7 into the Civil Code (arts. 38, 39 and 50): until then the insurance covers liability under Civil Code arts. 1792 and 2270 for ten years after acceptance of the works and damage suffered during that period; from 1 September 2027 liability under Civil Code art. 7.4.57 for every conformity defect that arises at the latest ten years from acceptance of the building work; whether the Book 7 transitional rule (art. 49) governs these amendments is not established","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:"},{"id":"e2","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-46474f927ee10df92f9b9ae7","quote":"De waarborg van de verzekering bedoeld in artikel 3 dekt de schade opgelopen gedurende de periode van tien jaar volgend op de aanvaarding van de werken en die het gevolg is van de aansprakelijkheid van de verzekeringsplichtige."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a312a9d3346a8a92a60875d6","quote":"worden de woorden \"de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken\" vervangen door de woorden \"artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-ca60cab7189bb50d0496d2fe","quote":"In artikel 7 van dezelfde wet worden de woorden \"gedurende de periode van tien jaar volgend op de aanvaarding van de werken en\" vervangen door de woorden \"voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e12","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."}],"actor":{"text":"A contractor, architect or other construction service provider subject to the compulsory ten-year liability insurance (art. 5), and its insurer.","evidenceIds":["e1","e12"]},"action":{"text":"The insurance covers the insured's liability for the closed structural shell for ten years from acceptance: under Civil Code arts. 1792 and 2270, for damage suffered during the ten years after acceptance of the works, until the amendment; from 1 September 2027 under Civil Code art. 7.4.57, for every conformity defect that arises at the latest ten years from acceptance of the building work.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The limits of the cover (closed structural shell, endangering solidity or stability) and its exclusions are not amended; they are recorded in lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 38 and 39 of the Book 7 Act enter into force on the first day of the twelfth month after its publication in the Belgian Official Gazette; the archived Justel header gives publication on 23 September 2026 and entry into force on 1 September 2027. The early entry into force of art. 50, second paragraph (tenth day after publication) covers only arts. 6, 8, 11, 14 and 15, not arts. 38 and 39.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Transition: art. 49 of the Book 7 Act applies Book 7 to legal acts and facts after its entry into force and, unless the parties agreed otherwise, keeps the previous rules for the future effects of legal acts and facts before it. It is written for 'de bepalingen van boek 7 van het Burgerlijk Wetboek'; whether it also governs these amendments of the insurance Act, and so which wording applies to a policy or a project accepted before 1 September 2027, is not established and stays unknown.","evidenceIds":["e9","e10","e11"]}],"limitations":["Split on 2026-12-16 from lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3 (follow-up to research package rq-e5cfc3b2be2c2fc66be8bf0a6ec27559, Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13). Passages p-ed06e887faccc786deb35a7d and p-46474f927ee10df92f9b9ae7 (ten-year-liability-insurance-act-2017); p-a312a9d3346a8a92a60875d6, p-ca60cab7189bb50d0496d2fe, p-a1b1b703e0b194d9db44abbe, p-da7fd04b0ab41bd3c847781a and p-9b050d20d4c883a5b70e6267 (civil-code-book-7-act-2026). The cover limits and exclusions of art. 3 are in lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28.","Sources: Justel consolidated Dutch text of the Act of 31 May 2017 (text updated to 21 March 2024; on 9 December 2026 Justel served it byte-identical to the archived copy, so the 2026 amendment is not yet consolidated there) and the archived Justel text of the Act of 22 July 2026, whose header states publication on 23 September 2026 and entry into force on 1 September 2027. Neither is the Official Gazette text.","Wording differences, not resolved here: the amended art. 3 says 'conformiteitsgebrek dat zich voordoet ten laatste tien jaar' (that arises), while Civil Code art. 7.4.57 § 1 (passage p-dc726d5a521de62433b65c05, see lk-69ea994f and lk-b44c371c) says 'dat aan het licht komt ten laatste tien jaar' (that comes to light) and covers defects that threaten stability or strength, whereas the insurance also names watertightness. Both readings are shown; the company and its insurer decide.","Scope (arts. 2 and 5): dwellings in Belgium for which an architect is compulsory; works whose final planning permission was issued after 1 July 2018 (art. 21, see lk-70808b07). Whether a project falls in scope must be decided by the company, not by Flie.","For Flie: a project's insurance record could show the acceptance date and the end of the ten-year period as information; Flie must not decide whether a defect is covered or which wording applies.","LR5 improvement 2026-12-16: blind Opus initial reviews run-lr5-opus-w11-1bb0-a and -b; this successor holds only the change of liability basis and period, cites the archived header of the Book 7 Act for publication and entry into force instead of the source registry title, states that art. 50, second paragraph does not cover arts. 38-39, and states the art. 49 transition in timing.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor for the amendment of the liability basis and cover period of arts. 3 and 7 of the compound original."}]}
```

## lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08

- inputSha256: `fe314623f917168a5a92cf30b238571ad126530f982a8ab0cfdcc238e7a038b7`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (cited), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context), construction-liability-insurance-act-2019/p-fcd5c2bfc2171c724c4cd30a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08","kind":"obligation","title":"Act of 9 May 2019 art. 3 third paragraph: the employer takes out civil-liability insurance for a person who, as its employee within art. 2 § 1 of the Welfare Act of 4 August 1996, performs the function or tasks of architect, surveyor-expert, safety and health coordinator or other construction service provider as defined in art. 2 (not in the public-official cases of art. 9; the employer may instead let itself or the employee benefit from a global site policy under art. 8, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd."},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."},{"id":"e8","sourceId":"construction-liability-insurance-act-2019","passageId":"p-24d3860568eda151a45c8b84","quote":"De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.\nZij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten."}],"actor":{"text":"The employer of a person who, as an employee within art. 2 § 1 of the Welfare Act of 4 August 1996, performs the function or tasks of architect, surveyor-expert, safety and health coordinator or other construction service provider, each as defined in art. 2 of the Act of 9 May 2019 (intellectual services for immovable works in Belgium; for 'other service providers', mainly immaterial services for a third party in full independence, excluding services an enterprise performs for itself or its group when it carries out the building works itself).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Takes out a civil-liability insurance for that employee; without prejudice to the possibility of letting itself or the employee benefit from a global insurance taken out for all persons obliged to insure who act on a given site (art. 8, second paragraph), in which the policyholder is always insured unless agreed otherwise.","evidenceIds":["e1","e6"]},"exceptions":[{"text":"Not in the cases of art. 9: a professional acting as an official of a public authority or a body dependent on it need not take insurance cover insofar as that authority or body covers his liability.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Act in force on 1 July 2019 (art. 33); it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees and to existing contracts covering contracts for intellectual services concluded after it (art. 32).","evidenceIds":["e7","e8"]}],"limitations":["Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Negative scenario: an execution contractor whose employee prepares studies or site coordination for the contractor's own works, which that contractor itself carries out, is not thereby an 'other construction service provider' (art. 2, 4°, last part); whether such an employee is a safety and health coordinator within art. 2, 3° depends on the Welfare Act appointment and was not researched here.","The employee notion refers to art. 2 § 1 of the Welfare Act of 4 August 1996; the archived consolidation of that article carries an incomplete annotation on Constitutional Court judgment no. 135/2025 concerning point 1°, f); its effect was not established.","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","The Act of 22 July 2026 (civil-code-book-7-act-2026, art. 40; in force on 1 September 2027 under its art. 50, first paragraph, read with its publication on 23 September 2026 shown in the Justel header) replaces the words 'de artikelen 1792 en 2270' in art. 3 by 'artikel 7.4.57'. That reference sits in the first paragraph (exclusion of ten-year liability); the second and third paragraphs are not changed.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Minimum cover amounts (art. 4) and the claims-made rules (art. 6) apply to the insurance under art. 3 and are stated in other propositions; empty claim arrays here do not establish the absence of other conditions or exceptions. Research proposition, not validated; not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543), the title and actor now name the four functions and the art. 2 definitions with the own-account exclusion of art. 2, 4°; the art. 9 exception and art. 8 global policy are quoted; the art. 32-33 transition and the 1 September 2027 amendment of art. 3 by the Act of 22 July 2026 are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## lk-9c5651c0-bf66-477b-8b48-c118ba14b9be

- inputSha256: `3a41fb3d2aed1279dc0cc2137ed83a693366dc72a7796fb4a70e2769857ac443`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-f5f6d388fc964aef626430d9 (context), civil-code-book-7-act-2026/p-177829e6c9f65c831e94cea7 (cited), civil-code-book-7-act-2026/p-7cbfe06e3e846334c00eb986 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c5651c0-bf66-477b-8b48-c118ba14b9be","kind":"definition","title":"Book 7 sale classification for combined construction and property transfer (Civil Code art. 7.2.2 § 2): a contract by which one party undertakes, against a price in money, both to build, convert or demolish an immovable structure or an important part of it and to transfer ownership or a real right of use of the land or volume concerned is a sale; art. 7.4.57 §§ 1 to 3 still applies (§ 3); applies from 1 September 2027 subject to the transition of art. 49 of the Act of 22 July 2026","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Is, in afwijking van paragraaf 1, tweede lid, een koop, het contract waarbij een partij zich tegen een prijs in geld verbindt tot de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan en tot de overdracht van de eigendom of het zakelijk gebruiksrecht op het erf waarop of het volume waarin het onroerend bouwwerk wordt gebouwd, omgevormd of afgebroken."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Zelfs wanneer het contract als koop gekwalificeerd wordt, is op het contract betreffende de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan, met inbegrip van de daarmee verband houdende intellectuele diensten, artikel 7.4.57, § § 1 tot 3, van toepassing."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Het contract tot overdracht van de eigendom van een te vervaardigen, voort te brengen of te bouwen goed tegen een prijs in geld is een koop."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Niettemin is het een dienstencontract wanneer:"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"de opdrachtgever een wezenlijk deel van de benodigde grondstoffen verschaft;"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"het goed specifiek voor de behoeften van de opdrachtgever wordt vervaardigd, voortgebracht of gebouwd, tenzij het vooraf bepaalde keuzes of gestandaardiseerde aanpassingen van een gestandaardiseerd goed betreft."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The parties to a contract by which one party undertakes, against a price in money, both to build, convert or demolish an immovable structure or an important part of it and to transfer ownership or a real right of use of the land on which, or the volume in which, that structure is built, converted or demolished.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.2 § 2 classifies such a contract as a sale, in derogation from § 1, second subparagraph, under which a contract to transfer a good still to be made or built would otherwise be a service contract where the client supplies an essential part of the raw materials or the good is built specifically for the client’s needs. Even where the contract is classified as a sale, art. 7.4.57 §§ 1 to 3 applies to the contract concerning the building, conversion or demolition of an immovable structure or an important part of it, including related intellectual services (§ 3).","evidenceIds":["e1","e4","e5","e6","e2"]},"conditions":[{"text":"The undertaking is made against a price in money.","evidenceIds":["e1"]},{"text":"The same party undertakes both obligations, cumulatively: (1) to build, convert or demolish an immovable structure or an important part of it, and (2) to transfer ownership or a real right of use of the land on which, or the volume in which, the structure is built, converted or demolished. Works that do not concern an immovable structure or an important part of it, or that come without such a transfer of land or volume rights, are not caught by § 2 and are classified under § 1.","evidenceIds":["e1","e3","e4"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header; the earlier start on the tenth day after publication, 3 October 2026, under art. 50, second paragraph, covers only arts. 6, 8, 11, 14 and 15 of the Act, not Book 7). Book 7 applies to juridical acts and facts that take place from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of juridical acts and facts that took place before that date, and to later acts and facts that relate to an obligation born from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-a0bff649abcccae705c8ef04f7f374d5. Act of 22 July 2026, NUMAC 2026005775. Book 7 enters into force on 1 September 2027 (art. 50), subject to the art. 49 transition stated under timing. Art. 7.2.2 is unchanged in the archived consolidated Book 7 (civil-code-book-7-2026), which lists only art. 7.2.5 as amended later (Acts of 27 August 2026 and 19 October 2026); the Official Gazette text was not read.","Even where the contract is classified as a sale, art. 7.4.57 §§ 1 to 3 (liability for defects threatening stability or solidity) applies to the contract concerning the building, conversion or demolition of an immovable structure or an important part of it, including related intellectual services (§ 3); do not conclude that sale classification removes that construction liability. The Breyne Act and compulsory insurance rules were not assessed for this record.","Kind \"definition\" is used for a classification rule. \"Important part\" of an immovable structure is not defined in the article and stays unknown.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w9-e48e-a and -b, 16 December 2026) (b: MAJOR scope; a: MINOR conditions; b: MINOR stale amendment note) found the actor and action omitted the money price, the immovable-structure and important-part limits and the cumulative land or volume transfer; actor, action and conditions now state them, § 1 is quoted for the derogation, the stale amendment note is corrected and the art. 49 transition is added under timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50

- inputSha256: `7d10e589f97f7851c28e3713fe9285706ba20887c90d8306012b1f848f17510e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-2898e3d7faa38ec84176ed98 (context), social-penal-code-2010/p-0e276246fe7c45c8c4a29448 (cited), social-penal-code-2010/p-aec54f8ae180164c752c5cfe (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (context), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (cited), social-criminal-law-amendment-act-2026-03-16/p-44befc4c0baa93133152845c (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-63c2af98375ccb0579620aed (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8d4b7826c8e5a96d23688418 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50","kind":"prohibition","title":"Social Penal Code art. 234 § 2: intentionally failing to declare loss of a contribution exemption or reduction is a level 3 offence","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e7","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e8","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e11","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e23","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e24","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e25","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e26","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e27","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e28","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-49bb14ca968181cc21ae7d51","quote":"Dit artikel wijzigt artikel 234 van het Sociaal Straf-"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-63c2af98375ccb0579620aed","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"}],"actor":{"text":"Anyone benefiting from a social security contribution exemption or reduction, typically an employer.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a contribution exemption or reduction, in order to pay no or lower contributions than due.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 234. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 57, which amends art. 234, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 234 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e14","e15","e16","e17","e18","e29","e30","e31","e32","e33"]}],"timing":[{"text":"Until 31 August 2026 the § 2 of art. 234 read 'wetens en willens' (knowingly and wilfully). Art. 57 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e3","e6","e7","e8","e19","e20"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 3 was criminal EUR 200-2,000 or administrative EUR 100-1,000, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e9","e10"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e21","e22","e18","e27","e28"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000.","evidenceIds":["e4","e5"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e11","e12","e13","e23","e24","e25","e26"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-0e276246fe7c45c8c4a29448). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 57): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 234 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 57 (amending art. 234) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf

- inputSha256: `f86fbb2e09b7b4570f1f6e260040d448beaa10a26d041798a70c54a042495a76`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (context), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (cited), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf","kind":"exception","title":"Act of 9 May 2019 art. 8 first paragraph: the insurances under this Act covering the liability of architects, surveyor-experts, safety and health coordinators and other construction service providers may be taken out either as an annual policy or as a policy per project","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-1f7017abbd18c125a0c5a22c","quote":"De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Architects, surveyor-experts, safety and health coordinators and other construction service providers whose liability is insured under the Act of 9 May 2019, each within the art. 2 definitions (for 'other service providers': mainly immaterial services for a third party in full independence for immovable works in Belgium).","evidenceIds":["e1","e2"]},"action":{"text":"May take out the insurance required by the Act either as an annual policy or as a policy per project.","evidenceIds":["e1"]},"conditions":[{"text":"Whichever form is chosen, the cover for civil liability under art. 3 may not be lower than the minimum amounts per claim and per year set in art. 4.","evidenceIds":["e4"]}],"timing":[{"text":"Act in force on 1 July 2019 (art. 33); art. 32 governs its application to existing contracts.","evidenceIds":["e5"]}],"limitations":["This is a permission on the form of the policy. The schema's kind list has no 'permission' kind; 'exception' is kept for that reason only and does not mean that art. 8 derogates from another rule.","The form of the policy does not establish adequate cover: whichever form is chosen, the cover must meet the minimum amounts of art. 4 and the claims-made rules of art. 6. Art. 8, second paragraph, separately allows these insurances to form part of a global insurance for all persons obliged to insure on a given site, in which the policyholder is always insured unless agreed otherwise (proposition lk-16dc3810-a96d-4289-b17c-1d82ea145608).","Whether the tariff bureau (chapter 4) or an implementing royal decree restricts the policy forms it offers was not researched; the archived text of art. 8 does not say so.","Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Research proposition, not validated; empty claim arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-2fa04a03a9093e49f404b3f8), the title names the instrument and article, the actor names the four professions with the art. 2 definitions, the permission nature is stated, and art. 8 second paragraph, art. 4 minimum cover and the entry into force are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3

- inputSha256: `8111d65cd4d991c17c336d1248e91591fe2d3985363fa5a9128087688684fe5b`
- dependencyDigests: `{}`
- passages: civil-code-book-7-2026/p-a99cd88a282a45bbd63d964e (context), civil-code-book-7-2026/p-d8a61f30b85b4318fd1f9eaa (cited), civil-code-book-7-2026/p-151eea8559310327779b8d3d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3","kind":"obligation","title":"Commercial guarantee certificate for consumer goods (Civil Code art. 7.2.67, not in force before 1 September 2027): the certificate must contain a clear statement that the consumer has statutory, free remedies against the business for a lack of conformity which the commercial guarantee does not affect, the guarantor's name and address, the procedure to obtain performance of the guarantee, the goods covered and the guarantee conditions; non-compliance does not affect the binding nature of the guarantee for the guarantor","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"Het commerciële garantiebewijs bevat de volgende elementen:"},{"id":"e2","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze sancties tegen de onderneming bij een conformiteitsgebrek en dat de commerciële garantie geen afbreuk doet aan die sancties;"},{"id":"e3","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de naam en het adres van de garant;"},{"id":"e4","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de procedure die de consument moet volgen om de uitvoering van de commerciële garantie te verkrijgen;"},{"id":"e5","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de aanduiding van het goed dat onder de commerciële garantie valt; en"},{"id":"e6","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de commerciële garantievoorwaarden."},{"id":"e7","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"Niet-naleving van het eerste lid heeft geen invloed op de bindende aard van de commerciële garantie voor de garant."}],"actor":{"text":"A guarantor giving a consumer a commercial guarantee under Book 7, title 2 (sale of consumer goods).","evidenceIds":["e1","e3"]},"action":{"text":"Include in the commercial guarantee certificate: a clear statement of the consumer's statutory free remedies for lack of conformity, unaffected by the guarantee; the guarantor's name and address; the procedure to claim; the goods covered; and the guarantee conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Failure to include these elements does not affect the binding nature of the commercial guarantee for the guarantor.","evidenceIds":["e7"]}],"limitations":["Research package rq-b631e652dc261df03d209452b3efc450 (civil-code-book-7-2026). Assigned passage p-d8a61f30b85b4318fd1f9eaa.","Source: Justel consolidated Dutch text of Civil Code Book 7 (registry status FUTURE_EFFECTIVE, recorded effective from 1 September 2027). Not in force on 9 December 2026; the Book 7 Act's transitional rule (art. 49, already proposed from civil-code-book-7-act-2026) keeps contracts concluded before 1 September 2027 under the old law.","Whether this article also reaches guarantees given under a service or construction contract (Book 7 title 4) is not stated in the passage; On review on 10 December 2026 arts. 7.2.63-7.2.69 were read, not claimed: the guarantor is the business, including a producer, that undertakes more than the legal conformity guarantee (art. 7.2.63), and gives the certificate on a durable medium at the latest at delivery of the good, in clear and understandable language (art. 7.2.66). Until 1 September 2027 the rule in force is old Civil Code art. 1649septies, stated in lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539.","For Flie: if a company issues guarantee certificates for installed consumer goods from Flie, the template must hold these five elements as office-maintained text; Flie must not claim the certificate is compliant.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15

- inputSha256: `6aa1388ae279fca84dc7012e31c6901702d1aa44c4cd3119769b674b69ff5fb3`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-6201eacb2b16d6ec7715a24d (context), civil-code-book-5-obligations-2022/p-7bd549d26cbb47506caeef00 (cited), civil-code-book-5-obligations-2022/p-b2bb1cceb32b81ea2e0e5da1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15","kind":"obligation","title":"Sanctions for contractual non-performance (Civil Code art. 5.83): unless agreed otherwise, a creditor facing attributable non-performance may claim performance in kind, damages, termination, price reduction or suspend its own performance; incompatible sanctions cannot be combined; the first four must be preceded by a formal notice under arts. 5.231 to 5.233","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:"},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op uitvoering in natura van de verbintenis;"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op herstel van zijn schade;"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op ontbinding van het contract;"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op prijsvermindering;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht om de uitvoering van zijn eigen verbintenis op te schorten."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Met elkaar onverenigbare sancties kunnen niet worden gecumuleerd."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"De in werking stelling van de sancties bedoeld in het eerste lid, 1° tot 4°, moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."}],"actor":{"text":"A contractual creditor facing an attributable non-performance by its debtor (for example a client facing a late contractor, or a contractor facing an unpaid invoice).","evidenceIds":["e1"]},"action":{"text":"May use, unless agreed otherwise, performance in kind, damages, termination, price reduction or suspension of its own performance; before using the first four it must send the debtor a formal notice.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]},"conditions":[{"text":"Incompatible sanctions cannot be combined.","evidenceIds":["e7"]}],"timing":[{"text":"The formal notice precedes the sanctions of points 1 to 4.","evidenceIds":["e8"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-7bd549d26cbb47506caeef00.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). Some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","What a formal notice is, when law, contract or good faith require a period for performance and when no notice is needed (arts. 5.231 and 5.233) are stated in lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef; on 2026-12-09 those claims, first cited here as context, were merged there so that those articles are stated once. Consumer debt-collection rules (Code of Economic Law Book XIX) add requirements for reminders to consumers and were not re-read.","For Flie: a dated record of a formal notice sent to a subcontractor or customer (who, when, what was demanded, which period) could be kept with a work order or site; Flie must not decide that a notice was valid or that a sanction is available.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-5-obligations-2022 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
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

### civil-code-book-5-obligations-2022 p-bccd2fee97f000bf05ac91b0 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.73. Uitvoering te goeder trouw en verbod van rechtsmisbruik
Een contract moet te goeder trouw uitgevoerd worden.
Krachtens het eerste lid:
1° moet elk van de partijen zich bij de uitvoering van het contract gedragen zoals een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst;
2° mag niemand misbruik maken van de rechten die hij aan het contract ontleent.
Elke afwijking van dit artikel wordt voor niet-geschreven gehouden.
```

### civil-code-book-5-obligations-2022 p-053c2d5997cd6ed8be36b88f (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.74. Verandering van omstandigheden
Elke partij moet haar verbintenissen nakomen, ook al zou de uitvoering ervan meer bezwarend geworden zijn ofwel doordat de kostprijs van de uitvoering is gestegen, ofwel doordat de waarde van de tegenprestatie is verminderd.
De schuldenaar kan evenwel aan de schuldeiser vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of beëindiging ervan indien aan de volgende vereisten is voldaan:
1° een verandering van omstandigheden maakt de uitvoering van het contract buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet langer kan worden geëist;
2° die verandering onvoorzienbaar was bij de contractsluiting;
3° die verandering is ontoerekenbaar in de zin van artikel 5.225 aan de schuldenaar;
4° de schuldenaar dit risico niet voor zijn rekening heeft genomen; en
5° de wet noch het contract die mogelijkheid uitsluiten.
De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen.
Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van één van de partijen, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij rekening hadden gehouden met de verandering van omstandigheden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de verandering van omstandigheden en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding.
Onderafdeling 2. Duur van het contract
```

### civil-code-book-5-obligations-2022 p-ae55e817f5d4c23bdffa92e6 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.75. Contract van onbepaalde duur
Een contract wordt voor een onbepaalde duur gesloten wanneer het geen uitdovende tijdsbepaling bevat.
Iedere partij kan het te allen tijde opzeggen, met inachtneming van de vereisten die de wet of het contract oplegt of, bij gebreke daarvan, door de kennisgeving aan de andere partij van een opzegging die een redelijke opzegtermijn vermeldt.
```

### civil-code-book-7-act-2026 p-83f27e940685b403569b150e (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5. In artikel 5.11 van hetzelfde Wetboek worden de volgende wijzigingen aangebracht:
a) de woorden "in de zin van het Wetboek van economisch recht" worden opgeheven;
b) de woorden "in de zin van dat Wetboek" worden opgeheven.
```

### civil-code-book-7-act-2026 p-ebfe24441a9f734d245d20f1 (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 6. In artikel 5.74, tweede lid, 5°, wordt het woord "noch" toegevoegd voor de woorden "de wet".
```

### civil-code-book-7-act-2026 p-9018335caad3884ba01affb0 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 7. Artikel 5.80 van het Burgerlijk Wetboek wordt vervangen als volgt:
"Art. 5.80. Risico-overdracht
Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed.
Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen.
De levering houdt de materiële, symbolische of intellectuele overhandiging van het goed in.".
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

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

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt.
Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1° 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2° 500 000 euro voor het totaal van de materiële en immateriële schade;
3° 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1° van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2° en 3°, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-7c49996d36bcd2c6bee63f4d (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Definities
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 10. § 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
§ 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### civil-code-book-7-act-2026 p-ca60cab7189bb50d0496d2fe (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 39. In artikel 7 van dezelfde wet worden de woorden "gedurende de periode van tien jaar volgend op de aanvaarding van de werken en" vervangen door de woorden "voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
Afdeling 8. - Wijziging van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector
```

### civil-code-book-7-act-2026 p-ae98c82f9a537068d0a700de (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 40. In artikel 3 van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector worden de woorden "de artikelen 1792 en 2270" vervangen door "artikel 7.4.57".
Afdeling 9. - Wijziging van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen
```

### civil-code-book-7-act-2026 p-51027582bc5fd5cd18d441bc (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 41. In artikel 5 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen worden de woorden "1788 en 1789" vervangen door de woorden "7.4.24 en 7.4.25".
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### construction-liability-insurance-act-2019 p-3d8df315747e68dff943852c (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamer van volksvertegenwoordigers heeft aangenomen en Wij bekrachtigen, hetgeen volgt :
```

### construction-liability-insurance-act-2019 p-54add0896745b3da1b0c415a (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Wijziging(en)
Wet van 22-07-2026 gepubliceerd op 23-09-2026
Gewijzigd artikel :3
Wet van 09-02-2024 gepubliceerd op 21-03-2024
Gewijzigde artikelen :
16; 19; 19/1; 19/2; 19/3; 19/4; 19/5
```

### construction-liability-insurance-act-2019 p-9c9e201c318f601601bbba94 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Links
https://www.ejustice.just.fgov.be/eli/wet/2019/05/09/2019013002/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### e-invoicing-act-2024-02-06 p-e170a4554de73e6f41a2b130 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 2. Artikel 1, § 13, van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 17 december 2012 en vervangen bij de wet van 16 oktober 2022 wordt aangevuld met de bepaling onder 3°, luidende:
"3° "gestructureerde elektronische factuur": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt.".
```

### e-invoicing-act-2024-02-06 p-d87d3365b15a57a74670e78f (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### e-invoicing-act-2024-02-06 p-1324021cb3b7c19d3b0b302b (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
HOOFDSTUK 3. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992
```

### e-invoicing-act-2024-02-06 p-cdb45f336a50b1ec11c7c9fe (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijzigingen van het Wetboek van de belasting over de toegevoegde waarde
```

### e-invoicing-act-2024-02-06 p-2dd6b3b1019db7057dcf42f5 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 5. In artikel 194octies van hetzelfde Wetboek, ingevoegd bij de wet van 26 maart 2018 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "en 64ter" worden vervangen door de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid,";
2° het artikel wordt aangevuld met een lid, luidende:
"Artikel 64ter, eerste lid, 1°, is slechts van toepassing ten name van vennootschappen die als kleine vennootschap worden aangemerkt.";
3° in het eerste lid worden de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid" vervangen door de woorden "en 64ter";
4° het tweede lid wordt opgeheven.
HOOFDSTUK 4. - Inwerkingtreding
```

### e-invoicing-act-2024-02-06 p-c19f7a0b73d1a65801fa0749 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 6.Deze wet treedt in werking op 1 januari 2026.
[1 ...]1
In afwijking van het eerste lid, treden de artikelen 4, 1°, en 5, 1° en 2°, in werking op 1 januari 2024 en zijn van toepassing vanaf aanslagjaar 2025 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2024.
In afwijking van het eerste lid, treden de artikelen 4, 2°, en 5, 3° en 4°, in werking op 1 januari 2028 en zijn van toepassing vanaf aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
----------
(1)<W 2026-02-10/04, art. 6, 002; Inwerkingtreding : 02-03-2026>
```

### e-invoicing-act-2024-02-06 p-d9fc305190d6bf5f734416c2 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### vat-act-2026-02-10 p-73004f4e18877244839cbedf (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 21. In de Nederlandse tekst van rubriek XXXVII, § 7, derde lid, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij de wet van 27 december 2006 en vervangen bij de wet van 18 juli 2025, worden de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project" vervangen door de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project".
HOOFDSTUK 8. - Inwerkingtreding
```

### vat-act-2026-02-10 p-8bd2777ad890a4792ee54968 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
```

### vat-act-2026-02-10 p-1bec9bfa82f88c052b0a04fe (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers ( www.dekamer.be ) Stukken : K56-1205 Integraal verslag: 5 februari 2026.
```

### vat-act-2026-02-10 p-d249ef38fefd9ee28450a294 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### vat-act-2026-02-10 p-4b897e01956cfb4b2be81cb2 (cited by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### vat-act-2026-02-10 p-90b4e65f5c88de141a3c65d9 (context by lk-15218c55-c49b-4153-8f07-45df833ba8ed)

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

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 14. § 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverleners in de bouwsector vermelden:
1° de naam en het ondernemingsnummer van de verzekeringsonderneming;
2° het nummer van de verzekeringsovereenkomst.
§ 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 15. § 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
§ 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1° de ten laste gelegde feiten en de geschonden bepalingen;
2° het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3° dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
§ 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
§ 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
§ 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (context by lk-73a58596-6c29-4f6e-86e2-2560537d7ab7)

```text
Art. 11. § 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
§ 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
§ 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
§ 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

### construction-liability-insurance-act-2019 p-b0700d21ca9adac7f4d0f627 (cited by lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf)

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

### construction-liability-insurance-act-2019 p-b7222e5753448f40383e695b (context by lk-8306a325-c983-4b9a-99d7-83de15fec9d4)

```text
Art. 6. De verzekeringswaarborg geldt voor de vorderingen tot vergoeding die tijdens de looptijd van de verzekeringsovereenkomst schriftelijk worden ingesteld tegen de verzekerden of de verzekeringsonderneming op basis van een in deze overeenkomst gewaarborgde aansprakelijkheid en die betrekking hebben op schade die zich tijdens dezelfde looptijd heeft voorgedaan.
Worden ook in aanmerking genomen, op voorwaarde dat ze schriftelijk worden ingesteld tegen de verzekerde of de verzekeringsonderneming binnen een termijn van zesendertig maanden te rekenen van het einde van de verzekeringsovereenkomst, de vorderingen tot vergoeding die betrekking hebben op:
1° schade die zich tijdens de looptijd van deze overeenkomst heeft voorgedaan indien bij het einde van deze overeenkomst het risico niet door een andere verzekeringsonderneming is gedekt;
2° daden of feiten die aanleiding kunnen geven tot schade, die tijdens de duur van deze overeenkomst zijn voorgevallen en aan de verzekeringsonderneming zijn aangegeven.
```

### ten-year-liability-insurance-act-2017 p-dacbaa59b1ff199b163302fa (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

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

### ten-year-liability-insurance-act-2017 p-ed06e887faccc786deb35a7d (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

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

### ten-year-liability-insurance-act-2017 p-39c70c9b6991eb3d2e283cd4 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 4. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, evenals zijn aangestelden en onderaannemers.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefenen, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon in het kader van de uitoefening van het beroep van architect, van aannemer of van andere dienstverlener in de bouwsector.
Hoofdstuk 3. - Verplichting tot verzekering
```

### ten-year-liability-insurance-act-2017 p-bcb68c6c6370f5c37696ad56 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 6. In de verzekeringsovereenkomst mag de dekking van de aansprakelijkheid bedoeld in artikel 3, per schadegeval, voor het totaal van de materiële en immateriële schade niet lager zijn dan :
1° 500 000 euro, ingeval de waarde van de wederopbouw van het gebouw bestemd voor bewoning 500 000 euro overstijgt;
2° de waarde van de wederopbouw van de woning, indien de waarde van de wederopbouw van het gebouw bestemd voor bewoning minder bedraagt dan 500 000 euro.
De bedragen bedoeld in het eerste lid zijn gekoppeld aan de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval.
```

### ten-year-liability-insurance-act-2017 p-46474f927ee10df92f9b9ae7 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 7. De waarborg van de verzekering bedoeld in artikel 3 dekt de schade opgelopen gedurende de periode van tien jaar volgend op de aanvaarding van de werken en die het gevolg is van de aansprakelijkheid van de verzekeringsplichtige.
```

### ten-year-liability-insurance-act-2017 p-5be9be1bc982d0615d1d9626 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de aannemers, architecten en andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
In het geval dat er een globale verzekering wordt onderschreven voor een project, zullen alle betrokkenen, die door deze globale verzekering worden gedekt, vrijgesteld zijn van een individuele verzekering voor dat project.
```

### civil-code-book-7-act-2026 p-0a6c89a60d1c0ab1a60941b6 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 37. In artikel 2.4.2.2, § 3, van het Belgisch Scheepvaartwetboek, worden de woorden "Titel XIII van boek III van het Burgerlijk Wetboek" vervangen door "Titel 4 van boek 7 van het Burgerlijk Wetboek".
Afdeling 7. - Wijziging van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect
```

### civil-code-book-7-act-2026 p-a312a9d3346a8a92a60875d6 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 38. In artikel 3, eerste lid, inleidende zin, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de woorden "de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken" vervangen door de woorden "artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
```

### ten-year-liability-insurance-act-2017 p-1ae061e0838f27ad45322ee4 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 5. Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3.
```

### construction-liability-insurance-act-2019 p-bb5ccf567c763a8aab1a16c3 (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf)

```text
Art. 7. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, het beroep van landmeter-expert, of de functie van veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, alsook hun aangestelden.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon onderworpen aan de verzekeringsplicht bepaald bij artikel 3.
```

### construction-liability-insurance-act-2019 p-24d3860568eda151a45c8b84 (cited by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 32. De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.
Zij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en haar uitvoeringsbesluiten, uiterlijk op de datum van de wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
```

### construction-liability-insurance-act-2019 p-0009584c04967a8b5aef8a0b (cited by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 33. Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019.
```

### construction-liability-insurance-act-2019 p-c8ab0e063341233e5b6b1bb3 (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 54 3602 Integraal Verslag : 24 en 25 april 2019
```

### construction-liability-insurance-act-2019 p-fcd5c2bfc2171c724c4cd30a (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 31. Deze wet wordt ook "Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector" genoemd".
```

### civil-code-book-7-act-2026 p-f5f6d388fc964aef626430d9 (context by lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 7.2.1. Koop
Koop is een contract waarbij de verkoper zich ertoe verbindt aan de koper de eigendom van een goed over te dragen tegen een prijs in geld.
De regels van de koop zijn van overeenkomstige toepassing op een contract dat een zakelijk gebruiksrecht vestigt tegen een prijs in geld.
```

### civil-code-book-7-act-2026 p-177829e6c9f65c831e94cea7 (cited by lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 7.2.2. Kwalificatie: koop of dienstencontract
§ 1. Het contract tot overdracht van de eigendom van een te vervaardigen, voort te brengen of te bouwen goed tegen een prijs in geld is een koop.
Niettemin is het een dienstencontract wanneer:
1° de opdrachtgever een wezenlijk deel van de benodigde grondstoffen verschaft; of
2° het goed specifiek voor de behoeften van de opdrachtgever wordt vervaardigd, voortgebracht of gebouwd, tenzij het vooraf bepaalde keuzes of gestandaardiseerde aanpassingen van een gestandaardiseerd goed betreft.
§ 2. Is, in afwijking van paragraaf 1, tweede lid, een koop, het contract waarbij een partij zich tegen een prijs in geld verbindt tot de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan en tot de overdracht van de eigendom of het zakelijk gebruiksrecht op het erf waarop of het volume waarin het onroerend bouwwerk wordt gebouwd, omgevormd of afgebroken.
§ 3. Zelfs wanneer het contract als koop gekwalificeerd wordt, is op het contract betreffende de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan, met inbegrip van de daarmee verband houdende intellectuele diensten, artikel 7.4.57, § § 1 tot 3, van toepassing.
```

### civil-code-book-7-act-2026 p-7cbfe06e3e846334c00eb986 (context by lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 7.2.3. Ruil
§ 1. Ruil is een contract waarbij de partijen zich ertoe verbinden over en weer de eigendom van goederen over te dragen.
De regels van de ruil zijn van overeenkomstige toepassing op een contract waarbij een partij de eigendom van een goed overdraagt of een zakelijk gebruiksrecht vestigt op een goed tegen de vestiging van een zakelijk gebruiksrecht op een goed.
De verbintenis om een opleg te betalen sluit de kwalificatie als ruil uit wanneer deze meer bedraagt dan de helft van de waarde van het goed.
Iedere partij wordt geacht verkoper te zijn voor het over te dragen goed en koper voor het te ontvangen goed.
§ 2. De regels van de koop zijn van overeenkomstige toepassing op de ruil.
Ondertitel 2. Geldigheidsvereisten
Hoofdstuk 1. Bekwaamheid
```

### social-penal-code-2010 p-2898e3d7faa38ec84176ed98 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen
betalen dan die welke hij of een ander verschuldigd is;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om geen of minder bijdragen te betalen of te doen betalen dan die welk hij of een
ander verschuldigd is;
3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in
het 1°, het nalaten of het weigeren om een verklaring af te leggen of inlichtingen te verstrekken bedoeld in het
2°, of een akte bedoeld in de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-0e276246fe7c45c8c4a29448 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij
niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen
of minder bijdragen te betalen dan die welke hij verschuldigd is.
----------
(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-aec54f8ae180164c752c5cfe (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 235. Oplichting in sociaal strafrecht
Met een sanctie van niveau 4 wordt bestraft eenieder die, met het oogmerk ofwel ten onrechte een sociaal
voordeel te bekomen of te doen bekomen, te behouden of te doen behouden, ofwel geen of minder bijdragen te
betalen of te doen betalen dan die welk hij of een ander verschuldigd is, gebruik heeft gemaakt van valse namen,
valse hoedanigheden of valse adressen, [1 constructies van ondernemingen]1 of enige andere frauduleuze
handeling aangewend heeft om te doen geloven aan het bestaan van een valse persoon, een valse onderneming,
een fictief ongeval of enige andere fictieve gebeurtenis of om op andere wijze misbruik te maken van het
vertrouwen.
Wanneer de in het eerste lid bedoelde inbreuk begaan is door de werkgever, zijn aangestelde of zijn lasthebber
om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen behouden, wordt
de geldboete vermenigvuldigd met het aantal betrokken werknemers.
[2 De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de
inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.]2
----------
(1)<W 2024-05-15/19, art. 128, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 58, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-44befc4c0baa93133152845c (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 58. Artikel 235 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met twee leden luidende als volgt:
"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-63c2af98375ccb0579620aed (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8d4b7826c8e5a96d23688418 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 58 Art. 58
Dit artikel beoogt artikel 235 van het Sociaal Straf- Cet article vise à compléter l’article 235 du Code
wetboek aan te vullen met twee leden. Het houdt ver- pénal social par deux alinéas. Il est lié au contenu de la
band met de inhoud van de wijziging die door artike- modification apportée aux articles 106 et 107 du même
len 25 en 26 van het wetsontwerp wordt aangebracht in Code par les articles 25 et 26 du projet de loi.
de artikelen 106 en 107 van hetzelfde Wetboek.
De wijzigingen van de artikelen 106, 107 en 235 van Les modifications des articles 106, 107 et 235 du
voormeld Wetboek worden aanbevolen door de Code précité sont recommandées par le Conseil consul-
Adviesraad van het sociaal strafrecht in zijn ad- tatif du droit pénal social dans son avis n° 2025/001
vies nr. 2025/001 van 29 april 2025, dat op eigen initiatief du 29 avril 2025 rendu d’initiative concernant des modi-
werd uitgebracht, betreffende de noodzakelijk door te fications nécessaires à apporter au droit pénal social à
voeren wijzigingen in het sociaal strafrecht als gevolg la suite de modifications législatives antérieures.
van eerdere wetswijzigingen.
De artikelen 106 en 107 van het Sociaal Strafwetboek Les articles 106 et 107 du Code pénal social relatifs
over bijkomende straffen, nl. het exploitatieverbod, het aux peines accessoires que sont l’interdiction d’exploiter,
beroepsverbod en de sluiting van de onderneming, l’interdiction professionnelle et la fermeture de l’entreprise,
zijn enkel van toepassing als bedoeld in boek 2 van s’appliquent uniquement si l’incrimination prévue dans
het Sociaal Strafwetboek opgenomen strafbaarstelling le livre 2 du Code pénal social le prévoit.
daarin voorziet.
Sinds hun wijziging door de wet van 15 mei 2024 hou- Depuis leur modification par la loi du 15 mai 2024 mo-
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### civil-code-book-7-2026 p-a99cd88a282a45bbd63d964e (context by lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 7.2.66. Vorm en taal
De garantiegever verstrekt het commerciële garantiebewijs aan de consument op een duurzame gegevensdrager en dit ten laatste op het tijdstip van de levering van het goed.
De formulering van het commerciële garantiebewijs is duidelijk en verstaanbaar. Het wordt opgesteld in een voor de gemiddelde consument begrijpelijke taal.
Ook wanneer de garantiegever het eerste of het tweede lid niet naleeft, blijft hij ten aanzien van de consument door de commerciële garantie gebonden.
```

### civil-code-book-7-2026 p-d8a61f30b85b4318fd1f9eaa (cited by lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 7.2.67. Inhoud
Het commerciële garantiebewijs bevat de volgende elementen:
1° een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze sancties tegen de onderneming bij een conformiteitsgebrek en dat de commerciële garantie geen afbreuk doet aan die sancties;
2° de naam en het adres van de garant;
3° de procedure die de consument moet volgen om de uitvoering van de commerciële garantie te verkrijgen;
4° de aanduiding van het goed dat onder de commerciële garantie valt; en
5° de commerciële garantievoorwaarden.
Niet-naleving van het eerste lid heeft geen invloed op de bindende aard van de commerciële garantie voor de garant.
```

### civil-code-book-7-2026 p-151eea8559310327779b8d3d (context by lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 7.2.68. Informatiedocument voor bepaalde categorieën van consumptiegoederen
De Koning kan, voor de consumptiegoederen of bepaalde categorieën van consumptiegoederen die Hij aanwijst, een gestandaardiseerd informatiedocument opleggen dat de rechten en plichten van de consument toelicht zoals deze afdeling bepaalt. Uiterlijk bij de levering van het consumptiegoed verstrekt de onderneming aan de consument, het gestandaardiseerde informatiedocument op een duurzame gegevensdrager.
```

### civil-code-book-5-obligations-2022 p-6201eacb2b16d6ec7715a24d (context by lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.82. Definitie van toerekenbaarheid
De niet-nakoming is toerekenbaar aan de schuldenaar in de zin van artikel 5.225.
```

### civil-code-book-5-obligations-2022 p-7bd549d26cbb47506caeef00 (cited by lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.83. Opsomming van de sancties
Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:
1° het recht op uitvoering in natura van de verbintenis;
2° het recht op herstel van zijn schade;
3° het recht op ontbinding van het contract;
4° het recht op prijsvermindering;
5° het recht om de uitvoering van zijn eigen verbintenis op te schorten.
Met elkaar onverenigbare sancties kunnen niet worden gecumuleerd.
De in werking stelling van de sancties bedoeld in het eerste lid, 1° tot 4°, moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233.
Paragraaf 2. Uitvoering in natura
```

### civil-code-book-5-obligations-2022 p-b2bb1cceb32b81ea2e0e5da1 (context by lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.84. Recht op uitvoering in natura
De schuldeiser kan de uitvoering in natura van de verbintenis eisen overeenkomstig de artikelen 5.234 tot 5.236.
```


# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 }
]
```

## lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005

- inputSha256: `6c2a549a5e582078b7ecf85ebd4f256fc91b53dc5101e104a29819ea5792f3b2`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (context), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005","kind":"obligation","title":"F-gas refillable container return arrangement","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers."}],"actor":{"text":"Undertaking placing refillable F-gas containers on market","evidenceIds":["e1"]},"action":{"text":"Provide a declaration of conformity including evidence that binding arrangements are in place for returning the containers for refilling, identifying the relevant actors, their obligations and the logistics; those arrangements are to be made binding on the distributors who supply the refillable containers to end users (Art. 11(4) is passive on who makes them binding).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The undertaking first places refillable F-gas containers on the Union market within Article 3(6). Mere purchase/use of another supplier's containers is not that role.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Keep the declaration for at least five years from placing the refillable containers on the market and make it available on request to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e3"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission stakeholder guidance (not binding) https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. The supplier's own five-year evidence duty is lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006. Art. 11(4) lets the Commission set, by implementing act, the essential elements of the declaration; no such act is archived, so whether one applies is unknown.","LR5 improvement 2026-12-16: added that the return arrangements are made binding on distributors supplying end users and that the retained declaration is made available on request to the competent authority or the Commission (Art. 11(4)); guidance labelled as not binding."]}
```

## lk-723b0032-09d7-4e51-87d3-cd60bcdcd217

- inputSha256: `0ceb3a6b7105197ae01058a559d583bc7023eaf3c1a2be3aa7c917662302729c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a8ffea5390e2e603f823a234 (context), flemish-energy-decree-2010/p-0b2205b0fa5c00b10c7caea2 (cited), flemish-energy-decree-2010/p-5642b37efec4129ba9c6eb51 (context), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (context), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (cited), flemish-energy-decree-2009/p-f087d6bd40bd71aa217d0238 (context), flemish-energy-decree-2009/p-1127c4881fdb0f307cc248d5 (context), flemish-energy-decree-2009/p-2e2b6ba21ddeef2df7a124d2 (cited), flemish-energy-decree-2009/p-e727db38b7da261843411900 (context), flemish-energy-decree-2009/p-ae3f325131faa68214604214 (context), flemish-energy-decree-2009/p-8caef36f5df1841a36a278a5 (cited), flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-723b0032-09d7-4e51-87d3-cd60bcdcd217","kind":"prohibition","title":"Flemish Energiebesluit: Cogeneration certificate dossier restriction for undertakings in difficulty","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0b2205b0fa5c00b10c7caea2","versionId":"1482778","versionStart":"2023-09-07","quote":"Voor projecten met een startdatum vanaf 1 januari 2020 kunnen geen expertisedossiers worden ingediend als de certificaatgerechtigde een onderneming in moeilijkheden is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-8ab2659d91532284df06d9d4","versionId":"1547365","versionStart":"2026-08-13","quote":"2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-2e2b6ba21ddeef2df7a124d2","versionId":"1547365","versionStart":"2026-08-13","quote":"113° /2 startdatum : voor wat betreft projecten die niet over een omgevingsvergunning dienen te beschikken, de datum van indienstneming van de installatie;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-2e2b6ba21ddeef2df7a124d2","versionId":"1547365","versionStart":"2026-08-13","quote":"voor wat betreft projecten die over een omgevingsvergunning dienen te beschikken : de datum waarop een aanvraag voor de toekenning van certificaten voor het project is ingediend, of de datum waarop het project beschikt over de vereiste omgevingsvergunning, indien deze laatste datum een latere datum is."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-8caef36f5df1841a36a278a5","versionId":"1507391","versionStart":"2025-01-01","quote":"De Vlaamse Regering zorgt er hierbij voor dat een onderneming in moeilijkheden geen aanvraagdossiers voor het verkrijgen van groenestroomcertificaten of warmtekracht certificaten kan indienen."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-2e2b6ba21ddeef2df7a124d2","versionId":"1547365","versionStart":"2026-08-13","quote":"Deze startdatum blijft voor warmte-krachtinstallaties met een elektrisch vermogen groter dan 25 MW gedurende 48 maanden en voor andere installaties gedurende 36 maanden na de aanvraag."}],"actor":{"text":"Applicant for a cogeneration certificate expertise dossier; the financial condition concerns the certificate beneficiary (certificaatgerechtigde), not an unrelated contractor.","evidenceIds":["e1"]},"action":{"text":"Cannot submit expertise dossiers (cogeneration certificates, Energiebesluit art. 6.2.2) for projects with a start date from 1 January 2020 if the beneficiary is an undertaking in difficulty","evidenceIds":["e1"]},"conditions":[{"text":"The project's start date (startdatum) is on or after 1 January 2020 (inclusive). The start date is the defined concept of Energy Decree art. 1.1.3, 113°/2: for projects that need no environmental permit, the commissioning date of the installation; for projects that need one, the date the certificate application was submitted or, if later, the date the project holds the required environmental permit. The start date remains valid for 48 months after the application for cogeneration installations with an electrical capacity above 25 MW and for 36 months for other installations; the same definition sets conditions for a new start date. It is not the invoice date.","evidenceIds":["e1","e10","e11","e13"]},{"text":"The certificate beneficiary is an undertaking in difficulty as defined in Energy Decree art. 1.1.3, 93°/1, i.e. it is in one of these situations: (a) limited-liability company that has lost more than half its subscribed share capital through accumulated losses; (b) company with at least some members with unlimited liability that has lost more than half its book capital through accumulated losses; (c) subject to, or meeting the national-law criteria for, collective insolvency proceedings at its creditors' request; (d) received rescue aid not yet repaid or guarantee not yet ended, or restructuring aid and still under a restructuring plan; (e) for a non-SME, in the past two years a debt-to-equity ratio above 7.5 and an EBITDA interest-coverage ratio below 1.0 (both). Losses alone or the finances of a contractor that is not the beneficiary do not meet this condition. Both this condition and the start-date condition must hold.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Project start date: 1 January 2020 or later. This is a project eligibility boundary, not the commencement date of the archived article version.","evidenceIds":["e1"]}],"limitations":["Archived article 6.2.2, § 4, publisher version 1482778, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","The definitions are bound from the Energy Decree of 8 May 2009 (art. 1.1.3, 93°/1 and 113°/2, archived version 1547365 from 2026-08-13); the archived Energiebesluit art. 1.1.1, § 1 (for example version 1545945, passage p-c3d6289294de78d0e6eb6f2d) applies the definitions of that decree to the Energiebesluit, but its successive versions were not bound here. Earlier wordings of the definitions are not archived; for dossiers judged before 13 August 2026 the applicable wording stays unknown. The definition of the term 'onderneming' (art. 1.1.3, 93°) was not bound. Do not substitute the contractor's finances unless it is the beneficiary. A pre-2020 project is outside this specific restriction, not automatically eligible.","LR5 improvement 2026-12-16: aligned with the twin record lk-0080b41b-efcd-4abf-8aee-7cfc59376363 (Energiebesluit art. 6.1.2, green certificates) after the orchestrator (run-lr5-orchestrator) found that this record lacked the same correction: bound the definition of undertaking in difficulty (Energy Decree art. 1.1.3, 93°/1) and of start date (art. 1.1.3, 113°/2, including the 48- or 36-month validity relevant to cogeneration installations), clarified that the condition concerns the certificate beneficiary, and added Energy Decree art. 7.1.3, second paragraph (version 1507391 from 2025-01-01), which covers cogeneration certificates, as an unresolved IMPLEMENTS reference. Quotations re-checked against the archived texts.","The twin restriction for green certificate expertise and standard dossiers (Energiebesluit art. 6.1.2) is lk-0080b41b-efcd-4abf-8aee-7cfc59376363."],"authorityType":"LEGISLATION","unresolvedReferences":[{"type":"IMPLEMENTS","citation":"Energy Decree of 8 May 2009 art. 7.1.3, second paragraph: the Flemish Government ensures that an undertaking in difficulty cannot submit application dossiers for green power or cogeneration certificates.","evidenceIds":["e12"],"sourceId":"flemish-energy-decree-2009","note":"No proposition for art. 7.1.3 exists yet."}]}
```

## lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003

- inputSha256: `71e5c05cb1d616b3cebd92ca89fb63309ff839b3f55953304c8b610963eb8ff0`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-490fc77ea106711239c4d58f (context), eu-f-gas-regulation-2024-573/p-65037f2ee55d83843ee7a4fc (cited), eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (cited), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003","kind":"prohibition","title":"HFC quota limit at placing on market","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"in de Unie worden ingevoerd met de bedoeling die te vernietigen;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden,"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt."},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1."},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt."},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening."},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024."},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."}],"actor":{"text":"HFC producer or importer","evidenceIds":["e1","e2"]},"action":{"text":"Place HFCs on the market only within allocated quota and do not exceed quota held at that time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Actual producer/importer placing HFCs on the Union market within Article 3(6), including HFCs in pre-blended polyols under Article 16(6).","evidenceIds":["e1","e2","e9","e13"]},{"text":"HFC emissions during production are deemed placed on the market in the year in which they occur (Art. 16(5)).","evidenceIds":["e16"]},{"text":"Transitional: quota allocated under Art. 16(5) of Regulation (EU) No 517/2014 remains valid for compliance with this Regulation (Art. 37(4)).","evidenceIds":["e17"]}],"exceptions":[{"text":"Art. 16(2)(a)-(e) excludes HFCs imported for destruction; qualifying feedstock use/supply; direct supply for export outside the Union in bulk without intervening EU supply; direct supply for military equipment; and direct supply for specified semiconductor processing. These exclusions depend on container labelling from 1 January 2025: containers of Annex I part 1 gases labelled under Art. 12(8)-(12) must also state 'vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad', and where those labelling requirements are not applied the HFCs are subject to the Art. 16(1) quota (Art. 12(14)).","evidenceIds":["e3","e4","e5","e6","e7","e8","e14","e15","e19"]},{"text":"Art. 16(4): on a substantiated request of a Member State competent authority, and in the light of data from the European Medicines Agency, the Commission may exceptionally grant by implementing act a time-limited exemption of up to four years for specific applications or categories of products or equipment, where the request shows both that alternatives are unavailable or cannot be used for technical or safety reasons or public-health risks, and that an adequate HFC supply cannot be ensured without disproportionate cost. Do not infer an exemption absent an applicable adopted act.","evidenceIds":["e10","e11","e12"]},{"text":"Until 31 December 2024 the HFC exemption of Art. 15(2), second subparagraph, point f of Regulation (EU) No 517/2014 continued to apply (Art. 37(4)); its content is not archived here.","evidenceIds":["e18"]}],"timing":[{"text":"At the time the HFCs are placed on the market.","evidenceIds":["e2"]}],"limitations":["Conditional construction-domain relevance: verify whether a Belgian construction/HVAC undertaking actually imports, exports or first places covered gas/products on the Union market. Mere purchase or installation of products already marketed in the EU is not automatically import or first placement.","Research only; Regulation (EU) 2024/573 original EUR-Lex text https://eur-lex.europa.eu/eli/reg/2024/573/oj and archived Dutch source. Check current consolidated text, implementing/delegated acts, gas classification and independent final-digest review. No executable rule.","Article 16(3) permits delegated changes to exemptions. The quota regime for HFCs in precharged equipment is Article 19 (with its own exemption), not automatically this bulk/ pre-blended-polyol quota rule. Existing portal registration and reporting duties remain separate.","LR5 improvement 2026-12-16: tied the Art. 16(2) exclusions to the Art. 12(14) quota-exempt labelling (from 1 January 2025), added the Art. 16(5) deemed placing of production emissions, the Art. 37(4) transitional quota and exemption rules, and the cumulative Art. 16(4) conditions."]}
```

## lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006

- inputSha256: `7a5396bf3ed264627d03e722ff1f308cba536533b98959294953b03e90bd8df9`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006","kind":"prohibition","title":"High-GWP equipment export restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In dergelijke gevallen is artikel 22, lid 3, niet van toepassing."}],"actor":{"text":"Exporter","evidenceIds":["e1","e2"]},"action":{"text":"Do not export Annex IV foams, technical aerosols, stationary refrigeration or air conditioning equipment or stationary heat pumps containing or relying on F-gases with GWP of at least 1000.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Actual export of the listed Annex IV product types containing or relying on a gas with GWP at least 1,000.","evidenceIds":["e1"]}],"exceptions":[{"text":"Military equipment or products/equipment that may be placed on the Union market under Annex IV.","evidenceIds":["e2"]},{"text":"Exceptional Commission authorisation under Article 22(4) by implementing act, on a substantiated Member State authority request, if the prohibition would impose excessive burden given value and remaining expected life; export must comply with destination-country law.","evidenceIds":["e3","e4"]},{"text":"Art. 22(3) does not apply to the re-export of products and equipment whose non-compliance with the Regulation was established before their release for free circulation (Art. 11(1)); this covers re-export only, not export of goods already in free circulation.","evidenceIds":["e5","e6"]}],"timing":[{"text":"From 12 March 2025.","evidenceIds":["e1","e2"]}],"limitations":["Conditional relevance only: the actual activity of a Belgian construction or HVAC undertaking determines whether it is an importer, exporter or supplier. Ordinary installation or intra-EU purchase does not automatically make it an importer/exporter. Check the actual transaction, product and gas classification, current legislation and applicable implementing acts. Research only; independent review required.","Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.","Do not infer a derogation without checking the actual implementing act. Other export requirements remain separate. A contractor may be affected if it exports qualifying used equipment outside the Union, not merely because it dismantles it.","LR5 improvement 2026-12-16: added the Art. 11(1) re-export exception that disapplies Art. 22(3)."]}
```

## lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004

- inputSha256: `cd40f8921abb5072f9adc0d5477407df4c77a9778b92f034bb2d5a7689a986db`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (cited), eu-f-gas-regulation-2024-573/p-379dcb4c6dcc4cfd904b424d (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004","kind":"obligation","title":"F-gas portal registration before import or export","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b60938ae851225d69f19cce3","quote":"Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b60938ae851225d69f19cce3","quote":"de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"De registratie in het F-gasportaal is pas geldig zodra zij door de Commissie is gevalideerd en zolang zij niet door de Commissie is geschorst of ingetrokken of door de onderneming is ingetrokken."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"Een geldige registratie in het F-gasportaal op het moment van invoer of uitvoer vormt een uit hoofde van artikel 22 vereiste vergunning."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;"}],"actor":{"text":"Undertaking importing or exporting F-gases or products/equipment containing them.","evidenceIds":["e1","e2"]},"action":{"text":"Hold valid F-gas Portal registration before the covered import or export; valid registration at import/export constitutes the Article 22 licence.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Actual import (Article 3(7): bringing substances, products or equipment into the customs territory of the Union, including temporary storage, which Article 20(4)(a) excludes again) or export (Article 3(8): their leaving that territory). Buying from a supplier within the Union is neither import nor export and, unlike placing on the market (Article 3(6)), does not by itself trigger point (a). The registration must have been validated by the Commission and not be suspended or withdrawn.","evidenceIds":["e2","e3","e4","e7","e8"]}],"exceptions":[{"text":"Temporary storage within the meaning of Article 5(17) of Regulation (EU) No 952/2013 is excluded from Article 20(4)(a). Article 22(1) separately exempts personal effects from its licence rule.","evidenceIds":["e2","e6"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","LR5 improvement 2026-12-16: based the import/export condition on the Article 3(7) and 3(8) definitions (MINOR findings of both wave-16 reviews) and replaced the stale note describing procedure 2025/0130(COD) as a proposal (findings of the GPT-6.2 near-ready and p1-005 readiness reviews).","Procedure 2025/0130(COD) (COM(2025) 501), which changes Article 20(4)(a): the project's acquisition list records legislative adoption (Council vote of 11 December 2026), but the final act is not archived and its Official Journal publication, entry into force and application dates are not established. Until then the archived Article 20(4)(a) is applied; the amendment's effect stays unknown. Commission Implementing Regulation (EU) 2024/2473 on the F-gas Portal registration procedure is not archived; its procedural conditions are unknown. Article 38 defers only Article 20(2) and (3), not Article 20(4)."]}
```

## lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009

- inputSha256: `dc93efe044ec48d0120556c0f5f19f8229fdd73a7b75dd94e46c09f3e361cd36`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (cited), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009","kind":"obligation","title":"F-gas product manuals and advertising information","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."}],"actor":{"text":"Undertaking responsible for the relevant product/equipment manuals or advertising descriptions; potentially a supplier or manufacturer, including a contractor marketing covered products.","evidenceIds":["e1","e2"]},"action":{"text":"Include the Article 12(3) and (5) information in relevant manuals and, when the GWP threshold applies, in advertising descriptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The manual information is the Article 12(3) label information: that the product or equipment contains or relies on F-gases; the industry-accepted name of the gases or, failing that, the chemical name; the quantity in weight and CO2-equivalent (or the quantity the equipment is designed for) and the GWP; and, where applicable, that the gases are in hermetically sealed equipment or that switchgear has a tested leakage rate below 0.1 % per year.","evidenceIds":["e1","e3","e4","e5","e6","e7"]},{"text":"For foams and pre-blended polyols, it is the Article 12(5) information: the industry-accepted or chemical name of the F-gases and a clear statement that the foam or polyol contains F-gases.","evidenceIds":["e1","e8","e9"]},{"text":"The advertising requirement applies only to products and equipment containing Annex I or II F-gases with a GWP of 150 or more (inclusive).","evidenceIds":["e2"]}],"timing":[{"text":"Article 12 of Regulation (EU) 2024/573 applies from 1 January 2025; until 31 December 2024 Article 12 of Regulation (EU) No 517/2014 as applicable on 10 March 2024 continued to apply (not archived, earlier facts only).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"GWP 150 or more triggers inclusion in advertising descriptions.","evidenceIds":["e2"]}],"limitations":["Conditional relevance: a contractor offering or advertising covered products may be affected. Article 12(16) states a product-information requirement rather than assigning a specific actor in this paragraph; establish the actual supply and advertising role. Mere servicing without marketing is not enough. This is not a general requirement for every construction advertisement.","Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.","LR5 improvement 2026-12-16: added the Article 38 application date (1 January 2025) and the Article 37(2) transition, and quoted the Article 12(3) and 12(5) information that manuals and advertising must contain instead of only cross-referring to it."]}
```

## lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007

- inputSha256: `b9d659f87d9ea63d18a830f9d80739294b4f5bcb10449bed4c5a29b4b382b839`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-f035e43d85fcbd96c49bcc2c (context), eu-f-gas-regulation-2024-573/p-007e898595e952ff18898ec2 (cited), eu-f-gas-regulation-2024-573/p-b30ff9f2b5c225d8d4686577 (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-8c2bac1253f4d81602d970e0 (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007","kind":"deadline","title":"Annual F-gas reporting for products and equipment","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-007e898595e952ff18898ec2","quote":"Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 10 ton CO2-equivalent of meer fluorkoolwaterstoffen of 100 ton CO2-equivalent of meer gefluoreerde broeikasgassen in producten of apparatuur in de handel heeft gebracht, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b30ff9f2b5c225d8d4686577","quote":"De in dit artikel bedoelde rapportage en verificatie gebeuren via het F-gasportaal."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023."}],"actor":{"text":"Undertaking placing covered products or equipment on market","evidenceIds":["e1"]},"action":{"text":"Report to the Commission, through the F-gas portal, the Annex IX data on each of the substances concerned for the preceding calendar year.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The undertaking placed on the Union market during the preceding calendar year, contained in products or equipment, 10 tonnes CO2-equivalent or more of hydrofluorocarbons (HFCs), OR 100 tonnes CO2-equivalent or more of fluorinated greenhouse gases, as worded in the archived Dutch Article 26(4); both thresholds are inclusive. 'Placing on the market' includes first supply in the Union, release for free circulation and use for own purposes of manufactured equipment (Article 3(6)).","evidenceIds":["e1","e2"]}],"timing":[{"text":"By 31 March 2025 and every year thereafter, for the preceding calendar year. For the 2023 reporting period, Article 19 of Regulation (EU) No 517/2014 as applicable on 10 March 2024 continued to apply (Article 37(3)).","evidenceIds":["e1","e4"]}],"quantities":[{"text":"10 tonnes CO2-equivalent or more of HFCs in products or equipment placed on the market (inclusive).","evidenceIds":["e1"]},{"text":"100 tonnes CO2-equivalent or more of fluorinated greenhouse gases in products or equipment placed on the market (inclusive; see the language-version limitation).","evidenceIds":["e1"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","Language versions: only the Dutch text is archived, and it reads '100 ton CO2-equivalent of meer gefluoreerde broeikasgassen' without 'andere'. Reviewers report that the English and French versions refer to 'other' fluorinated greenhouse gases for the second threshold (so HFCs would not count towards it) and differ on the yearly repetition; those versions are not archived and the reading is unverified. Where the difference changes whether an undertaking must report, the company decides on advice (D-047877e9); Flie states no default beyond the archived Dutch wording. This is Article 26(4), distinct from bulk-gas reporting in Article 26(1).","The reporting format may be set by implementing act (Article 26(9)); reviewers cite Implementing Regulation (EU) 2024/2195, which is not archived, so its content is unknown here. Commission guidance pages are not binding.","LR5 improvement 2026-12-16: stated the operative condition on the archived Dutch wording only, moved the unarchived English/French 'other F-gases' reading and Implementing Regulation (EU) 2024/2195 to limitations as unverified, and added the F-gas portal (Article 26(9)) and the Article 37(3) transition for the 2023 period."]}
```

## lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b

- inputSha256: `8da50c645fe85ff7b4ed5c70afcc72cac32013d1b01ed43186953e91150dcd8e`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (cited), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b","kind":"prohibition","title":"F-gas labelling of foams and pre-blended polyols","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."}],"actor":{"text":"Undertaking placing on the market, offering or supplying foam or pre-blended polyols containing Annex I or II F-gases.","evidenceIds":["e1","e4","e2"]},"action":{"text":"Do not place on the market, offer or supply foams or pre-blended polyols containing Annex I or II F-gases unless a label names the F-gases by their industry-accepted name or, failing that, their chemical name, and clearly states that the foam or pre-blended polyol contains fluorinated greenhouse gases; for foam panels and laminated boards that information must appear clearly and indelibly on the panels or boards.","evidenceIds":["e1","e4","e2"]},"conditions":[{"text":"Actual placing, offering or supplying the specified foam or pre-blended polyol; not mere removal or handling of existing foam during renovation.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Article 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Article 38).","evidenceIds":["e5"]},{"text":"Transitional rule: Article 12 of the repealed Regulation (EU) No 517/2014, as applicable on 10 March 2024, continued to apply until 31 December 2024 (Article 37(2)); facts before 1 January 2025 are governed by that earlier article, whose content is not stated in this record (517/2014 not archived).","evidenceIds":["e6"]}],"limitations":["Conditional relevance: contractors that also offer or supply covered insulation materials can be in scope. Mere removal/handling of existing foam is governed separately, including Article 8. Do not equate every installation service with supply; verify the contractual transaction.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","LR5 improvement 2026-12-16: added the Article 12(5) second-sentence requirement (label clearly states that the foam or polyol contains F-gases), which is in archived passage p-c435cb474bc7423307c85687; the earlier limitation saying it could not be quoted was stale and is removed.","LR5 improvement 2026-12-16: added the Article 38 application date of Article 12 (1 January 2025) and the Article 37(2) transitional rule for Regulation (EU) No 517/2014.","Related obligations stated separately: Article 12(16) requires the Article 12(5) information also in product manuals and, for GWP 150 or more, in advertising descriptions (lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009). The label form is set by Commission Implementing Regulation (EU) 2024/2174 (archived as eu-fgas-implementing-regulation-2024-2174, e.g. its Article 1(6) for pre-blended polyols also labelled under Regulation (EC) No 1272/2008); not assessed in this record."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### flemish-energy-decree-2010 p-a8ffea5390e2e603f823a234 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
§ 3. Binnen vijf werkdagen nadat het VEKA de beslissing, vermeld in paragraaf 2, heeft genomen, wordt de aanvrager daarvan op de hoogte gebracht. Als de warmtekrachtinstallatie gebruikmaakt van afvalstoffen, wordt de beslissing ook bezorgd aan de OVAM.
```

### flemish-energy-decree-2010 p-0b2205b0fa5c00b10c7caea2 (cited by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
§ 4. Voor projecten met een startdatum vanaf 1 januari 2020 kunnen geen expertisedossiers worden ingediend als de certificaatgerechtigde een onderneming in moeilijkheden is.
```

### flemish-energy-decree-2010 p-5642b37efec4129ba9c6eb51 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
§ 1. De warmtekrachtbesparing die gerealiseerd wordt door een warmtekrachtinstallatie voor elektriciteitsproductie, wordt berekend als de primaire energiebesparing die wordt gerealiseerd door gebruik te maken van een warmtekrachtinstallatie in plaats van een referentie-installatie die dezelfde nettohoeveelheid elektriciteit en nuttige warmte zou opwekken als die warmtekrachtinstallatie.
Voor de berekening van de warmtekrachtbesparing door een warmtekrachtinstallatie met elektriciteitsproductie, wordt uitgegaan van de netto-elektriciteitsproductie die op de locatie zelf verbruikt wordt of die geleverd wordt aan het distributienet, aan het plaatselijk vervoernet van elektriciteit, aan het transmissienet of aan directe lijnen. Die netto-elektriciteitsproductie wordt gemeten voor de eventuele transformatie naar netspanning.
```

### flemish-energy-decree-2009 p-f172cd927ed50343734f4904 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
e) werkplaatsen;
f) ...;
g) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;
h) elektriciteitscabines;
92° /1/1 nieuwe groenestroominstallatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk elektriciteit uit hernieuwbare energiebronnen opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een groenestroominstallatie;
92° /1/2 nieuwe productie-installatie: een nieuwe groenestroominstallatie of een nieuwe warmte-krachtinstallatie;
92° /2 nieuwe projecten : projecten met startdatum na de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
92° /2/1 nieuwe warmtekracht-installatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk in één proces thermische warmte en elektrische of mechanische energie opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een warmtekracht-installatie;
92° /3 noodgroep: generatoren die uitsluitend tot bedoeling hebben om kritische belasting te voeden bij netuitval, en die verder enkel netgekoppeld worden om te testen of om een aanzienlijk of systematisch onevenwicht in de Belgische regelzone op te vangen zoals onder de tertiaire reserve omschreven in het koninklijk besluit van 19 december 2002 houdende een technisch reglement voor het beheer van het transmissienet van elektriciteit en de toegang ertoe;
92°/3/1 noodkoopwoning: een woning die uitsluitend door één of meer noodkopers en hun inwonende gezinsleden, die met de noodkopers een gemeenschappelijke huishouding voeren, als hoofdverblijfplaats gebruikt wordt zoals blijkt uit de inschrijvingen in het bevolkingsregister en die gekenmerkt wordt door structurele problemen op het vlak van veiligheid, gezondheid en/of kwaliteit en waaraan belang- rijke werkzaamheden moeten worden uitgevoerd:
a) die gericht zijn op een verbetering van de energieprestaties, gecombineerd met structurele en bouwfysische ingrepen en die tot doel hebben om het goed te laten beantwoorden aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021; en
b) waarvan de financiering middels een marktconforme lening aanleiding zou geven tot afbetalingsproblemen voor de eigenaar(s)-bewoner(s), zoals blijkt uit een solvabiliteitsonderzoek door het openbaar centrum voor maatschappelijk welzijn;
92°/3/2 noodkoper: de natuurlijke persoon die aan de volgende twee voorwaarden voldoet:
a) de noodkoper is:
1) hetzij alleen of samen met andere noodkopers voor de geheelheid volle eigenaar van een noodkoopwoning;
2) hetzij voor 100 procent de vruchtgebruiker van de noodkoopwoning en minstens ook gedeeltelijk de naakte eigenaar van die noodkoopwoning;
b) de noodkoper gebruikt de noodkoopwoning als hoofdverblijfplaats zoals blijkt uit de inschrijvingen in het bevolkingsregister;
92°/3/3 noodleverancier: een marktpartij die wordt aangewezen om de elektriciteitslevering of aardgaslevering aan afnemers over te nemen van een leverancier die diens activiteiten heeft gestaakt;
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (cited by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-f087d6bd40bd71aa217d0238 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
b) de entiteiten die zowel rechtstreeks door de publieke organisaties, vermeld in punt a), worden gefinancierd en beheerd, maar die niet van industriële of commerciële aard zijn;
97° /0/1 peer-to-peerhandel in hernieuwbare energie: de verkoop van hernieuwbare energie tussen actieve afnemers door een overeenkomst met vooraf bepaalde voorwaarden voor de automatische uitvoering en afwikkeling van de transactie, rechtstreeks tussen deelnemers of indirect via een derde marktdeelnemer, zoals een aggregator;
97° /1 peil van de energetische prestatie van de schil (of S-peil): peil dat de energetische prestatie van de schil van de EPB-eenheid weergeeft zoals vastgelegd door de Vlaamse Regering;
98° peil van globale warmte-isolatie (of K-peil) : peil van de globale warmte-isolatie zoals dat gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
99° peil van primair energieverbruik (of E-peil) : peil dat de globale energetische prestatie weergeeft en uitgedrukt wordt door de verhouding van het karakteristiek jaarlijks primair energieverbruik tot een referentiewaarde;
99° /1 persoonsgegevens: persoonsgegevens, vermeld in artikel 4, 1), van de algemene verordening gegevensbescherming;
100° plaatselijk vervoernet van elektriciteit : het geheel van elektrische leidingen met een nominale spanning tot en met 70 kilovolt en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest, dat voornamelijk gebruikt wordt om het vervoer van elektriciteit naar distributienetten mogelijk te maken en dat wordt vastgesteld overeenkomstig artikel 4.1.2;
100°/0 planningsbeslissing: strategische keuzes op hoog niveau met betrekking tot energiesystemen en niet-energiesectoren, met de nadruk op trends, haalbaarheid en de beoordeling van energieoplossingen;
100/0/1° PMV/z-Leningen: de naamloze vennootschap PMV/z-Leningen, meer bepaald de dochtervennootschap van PMV met ondernemingsnummer 0553.802.890, vermeld in de beslissing van de Vlaamse Regering van 20 juni 2014 betreffende de overdracht van aandelen Participatiefonds (PF) Vlaanderen aan PMV en beheervergoeding 2014;
100/1° primaire energie: energie uit hernieuwbare en niet-hernieuwbare bronnen die geen omzetting of transformatie heeft ondergaan;
101° primair energieverbruik : de totale hoeveelheid energie die Vlaanderen nodig heeft om aan de energiebehoefte te voldoen;
101/1° ...
101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;
102° producent : iedere natuurlijke persoon of rechtspersoon die elektriciteit opwekt, biogas produceert en/of aardgas wint, met uitsluiting van prosumenten;
103° promotor-bouwheer : een natuurlijke persoon of rechtspersoon die als geregelde werkzaamheid heeft om gebouwen op te richten, te laten oprichten of te verbouwen om ze onder bezwarende titel te vervreemden;
104° prosument: elektriciteitsdistributienetgebruiker met toegangspunt voor afname, al dan niet rechtstreeks op een transformator aangesloten, en met een decentrale productie-eenheid met een maximaal AC-vermogen kleiner dan of gelijk aan 10 kVA die hem in staat stelt elektriciteit te injecteren op het elektriciteitsdistributienet;
104°/1 publieke organisatie:
a) de federale overheid, inclusief de parastatalen;
b) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;
c) de provinciale overheden;
```

### flemish-energy-decree-2009 p-1127c4881fdb0f307cc248d5 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;
e) de intergemeentelijke samenwerkingsverbanden;
f) de politiezones;
g) de hulpverleningszones;
h) de overheidsbedrijven;
i) de onderwijsinstellingen;
j) de welzijnsvoorzieningen;
k) de gezondheidsvoorzieningen;
l) de polders en wateringen;
m) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat
werd gesloten tussen:
1) de federale overheid en een of meer gewesten of gemeenschappen;
2) meerdere gewesten of gemeenschappen onderling;
105° rationeel energiebeheer : het geheel van handelingen die ondernomen worden om het energiegebruik te meten, te analyseren, te verminderen en te volgen met het oog op het verkrijgen van een rationeel energiegebruik, met inbegrip van het volgen van vormingsactiviteiten rond rationeel energiegebruik en het ondernemen van haalbaarheidsstudies voor de installatie van een energiezuinig product, systeem of een energiezuinige techniek;
106° rationeel energiegebruik : het zo efficiënt mogelijke gebruik van energie;
107° reconciliatie : onderlinge verrekening tussen marktpartijen op basis van het verschil tussen gealloceerde en werkelijk gemeten energiehoeveelheden;
108° ...
109° referentieproject : project voor het installeren en monitoren bij een eerste gebruiker, die niet de ontwikkelaar, fabrikant of distributeur is, van voor het Vlaamse Gewest nieuwe energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën of van voor het Vlaamse Gewest nieuwe toepassingen van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën door de ontwikkelaar, fabrikant of distributeur ervan;
110° REG-actieplan : actieplan voor de bevordering van het rationeel energiegebruik, waarbij de acties minstens bestaan uit het geven van een financiële stimulans aan de afnemers voor het uitvoeren van maatregelen en uit het verlenen van informatie, waardoor de aandacht op de actie wordt gevestigd en de doelgroep de nodige informatie krijgt over de besparingsmogelijkheden ervan;
110° /1 relationele gegevens: gegevens die betrekking hebben op de verhouding tussen de netgebruiker en een marktpartij of tussen marktpartijen onderling;
```

### flemish-energy-decree-2009 p-2e2b6ba21ddeef2df7a124d2 (cited by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
111° rendabele investeringen : investeringen met een interne rentevoet na belastingen die hoger is dan een minimum, dat vastgelegd is door de Vlaamse Regering;
111°/0 residentieel gebouw: elk gebouw dat bestemd is voor individuele of collectieve bewoning;
111° /1 residentiële afnemer: elke natuurlijke persoon aangesloten op een elektriciteitsdistributienet op laagspanning, die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een onderneming, zoals bedoeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
112° richtlijn 2010/31/EU: richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen, zoals gewijzigd door richtlijn (EU) 2018/844 van het Europees Parlement en de Raad van 30 mei 2018;
113° richtlijn 2009/28/EG: de richtlijn 2009/28/EG van het Europees Parlement en de Raad van 23 april 2009 ter bevordering van het gebruik van energie uit hernieuwbare bronnen en houdende wijziging en intrekking van richtlijn 2001/77/EG en richtlijn 2003/30/EG;
113°/0 sector die een aanzienlijk risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unie- niveau ten minste 2% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau voor elke indicator ten minste 5% bedraagt;
113°/0/1 sector die risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unieniveau ten minste 0,6% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau respectievelijk ten minste 4% en 5% bedragen;
113°/1 ...
113°/1 SPF: de seizoensprestatiefactor van een warmtepomp;
113/1/1° stadsverwarming of -koeling: de distributie van thermische energie in de vorm van stoom, warm water of gekoelde vloeistoffen vanuit een centrale of decentrale productie-installatie via een netwerk dat verbonden is met meerdere gebouwen of locaties, voor het verwarmen of koelen van ruimten of processen;
113° /2 startdatum : voor wat betreft projecten die niet over een omgevingsvergunning dienen te beschikken, de datum van indienstneming van de installatie;
voor wat betreft projecten die over een omgevingsvergunning dienen te beschikken : de datum waarop een aanvraag voor de toekenning van certificaten voor het project is ingediend, of de datum waarop het project beschikt over de vereiste omgevingsvergunning, indien deze laatste datum een latere datum is. Deze startdatum blijft voor warmte-krachtinstallaties met een elektrisch vermogen groter dan 25 MW gedurende 48 maanden en voor andere installaties gedurende 36 maanden na de aanvraag.
Een project kan maar een nieuwe startdatum krijgen voor zover aan de volgende voorwaarden is voldaan :
a) de installatie is nog niet in gebruik genomen gedurende de geldigheidsduur van de startdatum en op voorwaarde dat de nieuwe aanvraag gebeurt in hetzelfde kalenderjaar als het jaar van de indienstname;
b) zij beschikt nog steeds over een omgevingsvergunning;
c) er zijn minstens 36 maanden verstreken sinds de vorige aanvraag voor de toekenning van certificaten werd ingediend;
114° startverklaring : een schriftelijke verklaring met de startdatum van de werkzaamheden en het overzicht van de prestaties inzake EPB-eisen die voor het gebouw worden nagestreefd;
114° /1 stookolieketel: het geheel van ketellichaam en brander dat de verbrandingswarmte uit de verbranding van stookolie op het water moet overbrengen, ter voorziening van ruimteverwarming of sanitair warm water;
114° /2 storing : elke overschrijding van de norm NBN EN 50160 in de elektriciteitstoevoer of elke afwijking van de toegelaten drukniveaus van het aardgasdistributienet;
114° /2/1 stroomafnameovereenkomst: een overeenkomst waarbij een natuurlijke persoon of rechtspersoon zich ertoe verbindt om elektriciteit of hernieuwbare energie rechtstreeks van een energieproducent af te nemen;
```

### flemish-energy-decree-2009 p-e727db38b7da261843411900 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
114°/2/2 stroomverbruik van de geïnstalleerde informatietechnologie: de som van het nominale stroomverbruik, in kilowatt, van het netwerk of de netwerken, servers en opslagapparatuur die in de computerruimte van het datacentrum zijn geïnstalleerd;
114° /3 submeter: meter die stroomafwaarts van de hoofdmeter opgesteld is en energiestromen in een beperkt deel van een energienetwerk kan meten en registreren;
115° subsidieovereenkomst : een overeenkomst waarin de rechten en de verplichtingen van de Vlaamse Regering en van de begunstigde van de subsidie worden geregeld;
115°/0 systeemefficiëntie: de selectie van energie-efficiënte oplossingen waarbij deze ook een kosteneffectief decarbonisatietraject, extra flexibiliteit en een efficiënt gebruik van hulpbronnen mogelijk maken;
115/1° systeemeisen : eisen in verband met de totale energieprestatie, het adequaat installeren, dimensioneren, afstellen en controleren van de technische bouwsystemen die in nieuwe gebouwen worden geïnstalleerd of in bestaande gebouwen nieuw worden geïnstalleerd, vervangen of verbeterd;
115° /1/1 systeem voor gebouwautomatisering en -controle: een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwsystemen kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwsystemen;
115° /1/2 tariefdrager: objectieve, meetbare eenheid waarop een distributienettarief berekend wordt;
115° /2 technisch bouwsysteem: de technische uitrusting voor ruimteverwarming, bereiding van sanitair warm water, koeling, ventilatie, verlichting, gebouwautomatisering en -controle, energieopwekking inclusief elektriciteitsopwekking ter plaatse, of een combinatie daarvan, met inbegrip van systemen die gebruikmaken van energie uit hernieuwbare bronnen;
115° /3 technische gegevens: gegevens die de aansluiting of de technische toestand en specificaties van de meter voor elektriciteit of de meter voor aardgas omschrijven;
116° technische reglementen : het technisch reglement distributie elektriciteit, het technisch reglement distributie gas en het technisch reglement plaatselijk vervoer van elektriciteit;
117° technisch reglement distributie elektriciteit : de technische en operationele regels die verbonden zijn aan het beheer van het elektriciteitsdistributienet, inclusief de regels inzake aansluiting, meting en toegang, vermeld in artikel 4.2.1;
118° technisch reglement distributie gas : de technische en operationele regels die verbonden zijn aan het beheer van het aardgasdistributienet, inclusief de regels inzake aansluiting, meting en toegang, vermeld in artikel 4.2.1;
119° technisch reglement plaatselijk vervoer van elektriciteit : de technische en operationele regels die verbonden zijn aan het beheer van het plaatselijk vervoernet van elektriciteit, inclusief de regels inzake aansluiting, meting en toegang, vermeld in artikel 4.2.1;
119° /1 technisch reglement - warmte- of koudenetten: de technische en operationele regels die verbonden zijn aan het beheer van een warmte- of koudenet, inclusief de regels voor aansluiting, meting en toegang;
119° /2 thermische energie: energie in de vorm van warmte of koude;
120° titularis van een toegangspunt : natuurlijke persoon of rechtspersoon die in het toegangsregister bekend staat als afnemer of producent op het toegangspunt in kwestie;
120°/1 toegang tot het net : de mogelijkheid tot injectie of afname van actieve energie op één of meer toegangspunten, met inbegrip van het gebruik van het net en de aansluitingsinstallaties die door de beheerder van het betrokken net worden beheerd, en van diens ondersteunende diensten;
120° /2 toegang tot het warmte- of koudenet: de mogelijkheid tot injectie of afname van thermische energie op een of meer toegangspunten voor thermische energie, met inbegrip van het gebruik van het warmte- of koudenet en de aansluitingsinstallaties die door de beheerder van het warmte- of koudenet in kwestie worden beheerd, en van zijn ondersteunende diensten;
121° toegangshouder : natuurlijke persoon of rechtspersoon die een contract heeft gesloten met een netbeheerder, transmissienetbeheerder of beheerder van het vervoersnet met betrekking tot de toegang tot diens net op een bepaald toegangspunt;
121° /1 toegangshouder voor thermische energie: natuurlijke persoon of rechtspersoon die een contract heeft gesloten met een warmte- of koudenetbeheerder voor de toegang tot zijn warmte- of koudenet op een bepaald toegangspunt voor thermische energie;
```

### flemish-energy-decree-2009 p-ae3f325131faa68214604214 (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
De netbeheerders en de warmte- of koudenetbeheerders mogen de gegevens waarover ze voor de uitoefening van hun taken, vermeld in artikel 4.1.6 of artikel 4/1.1.1, beschikken, of de gegevens die voor hen hiertoe toegankelijk zijn of worden gemaakt door het VEKA, de Vlaamse Nutsregulator, de toegangshouders en leveranciers of gegevens uit het Rijksregister, de Kruispuntbank Sociale Zekerheid of de Kruispuntbank voor de Ondernemingen, gebruiken om energiefraude te detecteren en vast te stellen via technieken als datamining of profilering.
De netbeheerders en de warmte- of koudenetbeheerders die gebruikmaken van technieken als datamining of profilering om energiefraude te detecteren en vast te stellen hanteren proportionele en relevante criteria, die periodiek kunnen variëren, en die ervoor zorgen dat de te verwerken persoonsgegevens zo beperkt mogelijk maar tegelijk relevant zijn om fraudetypologieën te detecteren. De Vlaamse Regering kan nadere regels uitvaardigen met betrekking tot de te hanteren criteria.
Elke partij die data aanlevert hiervoor blijft verantwoordelijk voor de waarachtigheid en nauwkeurigheid van de betreffende data. De netbeheerders en de warmte- of koudenetbeheerders zijn verantwoordelijk voor de waarachtigheid en nauwkeurigheid van het gebruik van de gegevens voor het detecteren en vaststellen van energiefraude. Zij stellen hierover een intern rapport op, volgen de risico's van de techniek van datamining continu op, waken over hun zorgvuldigheidsplicht om kwaliteitsvolle analyses van persoonsgegevens te verrichten, evalueren continu de gebruikte dataminingmethode en passen ze indien nodig aan.
De Vlaamse Regering vaardigt nadere regels uit met betrekking tot het gebruik van de gegevens die voortkomen uit technieken als datamining of profilering, om de transparantie ten aanzien van de natuurlijke personen van wie persoonsgegevens worden verwerkt te garanderen en misbruik van deze gegevens zoveel mogelijk te voorkomen. Minstens bevatten deze regels richtlijnen op vlak van de verantwoordelijkheid van de verschillende leveranciers van data en van de netbeheerders en de warmte- of koudenetbeheerders inzake dataverwerking, op vlak van de aard van deze verwerking, de categorieën verwerkte gegevens en de bewaring van de gegevens.
```

### flemish-energy-decree-2009 p-8caef36f5df1841a36a278a5 (cited by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
Groenestroomcertificaten en warmte-krachtcertificaten worden toegekend door de Vlaamse Nutsregulator op basis van de gegevens die hem daartoe worden overgemaakt door het VEKA, de netbeheerders, de transmissienetbeheerder, de eigenaar van de productie-installatie of diens gemachtigde.
De Vlaamse Regering legt de nadere toepassingsregels en procedures vast met betrekking tot de aanvraag, de toekenning, inclusief de gevallen van de schorsing en intrekking van de uitgifte ervan, van groenestroomcertificaten en warmte-krachtcertificaten, met inbegrip van de gegevensoverdracht, bedoeld in het vorig lid. De Vlaamse Regering zorgt er hierbij voor dat een onderneming in moeilijkheden geen aanvraagdossiers voor het verkrijgen van groenestroomcertificaten of warmtekracht certificaten kan indienen.
```

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (context by lk-723b0032-09d7-4e51-87d3-cd60bcdcd217)

```text
§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder.
Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie.
Voor installaties in gebruik genomen vóór 1 januari 2010 bedraagt de minimumsteun :
1° voor zonne-energie : 450 euro per overgedragen certificaat;
2° voor waterkracht, getijden- en golfslagenergie en aardwarmte : 95 euro per overgedragen certificaat;
3° voor windenergie op land en voor organisch-biologische stoffen waarbij al dan niet co-verbranding wordt toegepast, voor de vergisting van organisch-biologische stoffen in stortplaatsen, en voor het organisch-biologisch deel van restafval : 80 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering : 100 euro per overgedragen certificaat.
Voor installaties in gebruik genomen vanaf 1 januari 2010 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun :
1° voor waterkracht, voor getijden- en golfslagenergie, voor aardwarmte, voor windenergie op land, voor vaste of vloeibare biomassa, biomassa-afval en biogas, voor zover deze niet vermeld worden in punt 2° : 90 euro per overgedragen certificaat;
2° voor stortgas, voor biogas uit vergisting van afvalwater(zuiveringsslib) of rioolwaterzuivering(sslib) en voor verbranding van restafval : 60 euro per overgedragen certificaat;
3° voor andere technieken : 60 euro per overgedragen certificaat;
4° voor biogasinstallaties die niet vermeld zijn in punt 2° : 90 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering :
a) wanneer deze installaties in dienst zijn genomen voor 1 januari 2012 : 100 euro per overgedragen certificaat;
b) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en een ecologiepremie kregen toegekend : 100 euro per overgedragen certificaat;
c) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en geen ecologiepremie kregen toegekend : 110 euro per overgedragen certificaat;
5° voor zonne-energie bedraagt de minimumsteun per overgedragen certificaat :
a) voor installaties in gebruik genomen in het jaar 2010 : 350 euro;
b) voor installaties met een piekvermogen van maximaal 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 300 euro;
```

### eu-f-gas-regulation-2024-573 p-490fc77ea106711239c4d58f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 15
Overdracht van en toestemming voor productierechten met het oog op industriële rationalisering
1.
Met het oog op de industriële rationalisering binnen een lidstaat kunnen de producenten hun productierechten geheel of gedeeltelijk overdragen aan elke andere onderneming in die lidstaat, op voorwaarde dat de berekende productieniveaus van de partijen bij het protocol in acht worden genomen. Overdrachten worden goedgekeurd door de Commissie en de relevante bevoegde autoriteiten en verwerkt via het F-gasportaal.
2.
Met het oog op de industriële rationalisering tussen de lidstaten onderling kan de Commissie, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van een producent plaatsvindt als de bevoegde autoriteit van de lidstaat waar een overmaat aan berekend productieniveau bestaat uit hoofde van het protocol, die producent via het F-gasportaal toestemming geven om zijn in artikel 14, lid 3, bedoelde productierechten met een bepaalde hoeveelheid te overschrijden, rekening houdend met de in het protocol vastgelegde voorwaarden.
3.
De Commissie kan een producent, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van die producent plaatsvindt als de bevoegde autoriteit van het betrokken derde land, toestemming geven om de in artikel 14 vastgestelde productierechten met het oog op industriële rationalisering met een derde land te combineren met de berekende productieniveaus die voor een producent in dat derde land zijn toegestaan uit hoofde van het protocol en het nationale recht, mits de combinatie van de productie van de twee producenten niet leidt tot een overschrijding van de berekende productieniveaus van de twee partijen bij het protocol, en het desbetreffende nationale recht wordt nageleefd.
```

### eu-f-gas-regulation-2024-573 p-65037f2ee55d83843ee7a4fc (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 16
Vermindering van de in de handel gebrachte hoeveelheid fluorkoolwaterstoffen
1.
Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17.
Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht.
2.
Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:
a)
in de Unie worden ingevoerd met de bedoeling die te vernietigen;
b)
als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;
c)
rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;
d)
rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;
e)
rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders.
3.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om lid 2 te wijzigen en fluorkoolwaterstoffen uit te sluiten van de in lid 1 vastgestelde quotumvereiste overeenkomstig besluiten van de partijen bij het protocol.
4.
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f6681088731e18249f2fa385 (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 20, lid 2, artikel 20, lid 3, en artikel 23, lid 5, zijn van toepassing met ingang van 3 maart 2025 voor het in het vrije verkeer brengen zoals bedoeld in artikel 201 van Verordening (EU) nr. 952/2013 en voor alle andere invoerprocedures en voor uitvoer.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
GEFLUOREERDE BROEIKASGASSEN ZOALS BEDOELD IN ARTIKEL 2, PUNT A) ( 8 ) — FLUORKOOLWATERSTOFFEN, PERFLUORKOOLWATERSTOFFEN EN ANDERE GEFLUOREERDE VERBINDINGEN
Stof
GWP (1)
GWP over 20 jaar (2)enkel voor informatiedoeleinden
Industriële benaming
Chemische naam
(triviale naam)
Molecuulformule
Deel 1: fluorkoolwaterstoffen (HFK’s)
HFC-23
trifluormethaan (fluoroform)
CHF3
14 800
12 400
HFK-32
difluormethaan
CH2F2
```

### eu-f-gas-regulation-2024-573 p-2071a4eeb35607c0ab541495 (context by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
Artikel 21
Overdracht van quota en toestemming om quota te gebruiken voor het in de handel brengen van fluorkoolwaterstoffen in ingevoerde apparatuur
1.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal zijn op basis van artikel 17, lid 4, toegewezen quota geheel of gedeeltelijk overdragen aan een andere producent of importeur in de Unie of aan een andere producent of importeur die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 18, lid 1.
Uit hoofde van de eerste alinea overgedragen quota mogen geen tweede keer worden overgedragen.
2.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal aan een onderneming in de Unie of aan een onderneming die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 19, lid 5, toestemming geven om zijn quotum geheel of gedeeltelijk te gebruiken voor de invoer van de in artikel 19 bedoelde voorgevulde apparatuur.
De respectieve hoeveelheden fluorkoolwaterstoffen worden geacht door de toestemming verlenende producent of importeur op het tijdstip van toestemming in de handel te zijn gebracht.
3.
Elke onderneming die toestemmingen ontvangt, kan die toestemming voor het gebruik van overeenkomstig lid 2 in het F-gasportaal ontvangen quota delegeren aan een onderneming met het oog op de invoer van voorgevulde apparatuur zoals bedoeld in artikel 19. Een gedelegeerde toestemming kan niet voor een tweede maal worden gedelegeerd.
4.
Overdrachten van quota, toestemmingen voor het gebruik van quota en delegaties van toestemmingen die via het F-gasportaal worden uitgevoerd, zijn slechts geldig indien de ontvangende onderneming die via het F-gasportaal aanvaardt.
HOOFDSTUK V
Handel
```

### eu-f-gas-regulation-2024-573 p-d69e94f822684243af53b00b (cited by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
Artikel 22
In- en uitvoer
1.
►C2 Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag. ◄
Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn.
2.
In de Unie ingevoerde gefluoreerde broeikasgassen worden beschouwd als nieuw geproduceerde gassen.
3.
Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking.
Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht.
4.
In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur. Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Ondernemingen met een vestiging binnen de Unie nemen alle nodige maatregelen om ervoor te zorgen dat de uitvoer van koeling- en klimaatregelingsapparatuur en warmtepompen niet in strijd is met de invoerbeperkingen die de invoerende staat uit hoofde van het protocol heeft meegedeeld.
```

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (context by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
Artikel 23
Handelscontroles
1.
Douaneautoriteiten en markttoezichtautoriteiten handhaven de verbodsbepalingen en andere in deze verordening uiteengezette in- en uitvoerbeperkingen.
2.
Met het oog op het in het vrije verkeer brengen is de importeur die in de douaneaangifte is vermeld, de onderneming die houder is van het quotum of de toestemming om het quotum te gebruiken als vereist uit hoofde van deze verordening, en die op grond van artikel 20 in het F-gasportaal is geregistreerd.
Ten behoeve van andere invoer dan het in het vrije verkeer brengen wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de in de douaneaangifte vermelde aangever die houder is van de vergunning voor een andere bijzondere regeling dan een doorvoerregeling, tenzij er een overdracht van rechten en verplichtingen op grond van artikel 218 van Verordening (EU) nr. 952/2013 plaatsvindt om een andere persoon als aangever toe te staan. ►C3 In het geval van een doorvoerregeling is de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, de houder van de regeling. ◄
Ten behoeve van de uitvoer wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de exporteur zoals vermeld in de douaneaangifte.
3.
Bij invoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, verstrekt de in de douaneaangifte of in de aangifte voor tijdelijke opslag vermelde importeur of, indien die niet beschikbaar is, de in de douaneaangifte vermelde aangever, en in geval van uitvoer de in de douaneaangifte vermelde exporteur, aan de douaneautoriteiten de volgende informatie in de douaneaangifte, indien relevant:
a)
het identificatienummer in het F-gasportaal;
b)
het registratie- en identificatienummer van de marktdeelnemer (exploitant) (EORI-nummer);
c)
de nettomassa van gassen in bulk en van gassen die in producten en apparatuur, en in onderdelen daarvan, voorkomen;
d)
de goederencode waaronder de goederen zijn ingedeeld;
e)
de tonnen CO2-equivalent van gassen in bulk en van gassen die in producten of apparatuur, en in onderdelen daarvan, voorkomen.
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (context by lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (cited by lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

### eu-f-gas-regulation-2024-573 p-379dcb4c6dcc4cfd904b424d (cited by lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
f)
het ontvangen van productierechten op grond van artikel 14 en het geven of ontvangen van een overdracht en een toestemming van productierechten zoals bedoeld in artikel 15;
g)
het controleren van de in artikel 19, lid 3, en artikel 26, lid 8, bedoelde verslagen.
De registratie in het F-gasportaal is pas geldig zodra zij door de Commissie is gevalideerd en zolang zij niet door de Commissie is geschorst of ingetrokken of door de onderneming is ingetrokken.
5.
Een geldige registratie in het F-gasportaal op het moment van invoer of uitvoer vormt een uit hoofde van artikel 22 vereiste vergunning.
6.
De Commissie verduidelijkt de regels voor de registratie in het F-gasportaal, voor zover dat noodzakelijk is, door middel van uitvoeringshandelingen om de vlotte werking van het F-gasportaal en de verenigbaarheid met de EU-éénloketomgeving voor de douane te verzekeren. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
7.
De bevoegde autoriteiten van de lidstaten, met inbegrip van de douaneautoriteiten, hebben toegang tot het F-gasportaal om de uitvoering van de relevante voorschriften en controles mogelijk te maken. De douaneautoriteiten krijgen toegang tot het F-gasportaal via de EU-éénloketomgeving voor de douane.
De bevoegde autoriteiten van de lidstaten en de Commissie waarborgen de vertrouwelijkheid van de in het F-gasportaal opgenomen gegevens.
Uiterlijk drie maanden nadat de toewijzing voor een bepaald jaar voltooid is, maakt de Commissie de volgende gegevens openbaar:
a)
een lijst van de quotumhouders;
b)
een lijst van de ondernemingen waarop de in artikel 26 vastgelegde rapportageverplichtingen van toepassing zijn.
8.
Verzoeken van producenten en importeurs om de informatie die zij in het F-gasportaal hebben ingevoerd te corrigeren met betrekking tot de in artikel 21, lid 1, bedoelde overdracht van quota, de in artikel 21, lid 2, bedoelde toestemmingen voor het gebruik van quota of de in artikel 21, lid 3, bedoelde delegatie van toestemmingen, worden, naargelang het geval, met instemming van alle bij de transactie betrokken ondernemingen, zonder onnodige vertraging en uiterlijk op 31 maart van het jaar volgend op het jaar van registratie van de overdracht van het quotum of van de toestemming voor het gebruik ervan, of de delegatie van de toestemming, naargelang het geval, meegedeeld aan de Commissie. Het verzoek wordt gestaafd met bewijsstukken waaruit blijkt dat het om een administratieve vergissing gaat.
Niettegenstaande de eerste alinea worden verzoeken om gegevens te corrigeren die een negatieve invloed hebben op de rechten van andere, niet bij de onderliggende transactie betrokken producenten en importeurs, afgewezen.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (context by lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (context by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007)

```text
Artikel 25
Handel met staten of regionale organisaties voor economische integratie die geen partij zijn bij het protocol
1.
De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen met regels voor het in het vrije verkeer brengen en het uitvoeren van producten en apparatuur die worden ingevoerd uit of uitgevoerd naar een staat of regionale organisatie voor economische integratie in de zin van lid 1, en die werden geproduceerd met gebruikmaking van fluorkoolwaterstoffen maar geen gassen bevatten die met zekerheid als fluorkoolwaterstoffen kunnen worden geïdentificeerd, alsook met regels voor de identificatie van dergelijke producten en apparatuur. Bij de vaststelling van die gedelegeerde handelingen houdt de Commissie rekening met de relevante besluiten van de partijen bij het protocol en, wat de regels voor de identificatie van dergelijke producten en apparatuur betreft, met periodieke technische aanwijzingen aan de partijen bij het protocol.
3.
In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd, met een staat of regionale organisatie voor economische integratie in de zin van lid 1, voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
4.
Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1.
5.
Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
HOOFDSTUK VI
Rapportage en verzameling van emissiegegevens
```

### eu-f-gas-regulation-2024-573 p-007e898595e952ff18898ec2 (cited by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007)

```text
Artikel 26
Rapportage door de ondernemingen
1.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert iedere producent, importeur en exporteur die tijdens het voorgaande kalenderjaar fluorkoolwaterstoffen of hoeveelheden van meer dan een metrische ton of 100 ton CO2-equivalent van andere gefluoreerde broeikasgassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar. Dit lid is ook van toepassing op alle ondernemingen die een quotum ontvangen op grond van artikel 21, lid 1.
Uiterlijk op 31 maart 2024 en vervolgens elk jaar brengt elke producent of importeur aan wie quota op grond van artikel 17, lid 4, zijn toegewezen of aan wie quota op grond van artikel 21, lid 1, zijn overgedragen, maar die in het voorgaande kalenderjaar geen fluorkoolwaterstoffen in de handel heeft gebracht, verslag uit aan de Commissie door indiening van een “nulrapport”.
2.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar fluorkoolwaterstoffen of hoeveelheden van andere gefluoreerde broeikasgassen van meer dan een metrische ton of 100 ton CO2-equivalent heeft vernietigd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
3.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 1 000 ton CO2-equivalent of meer van de in bijlage I vermelde gefluoreerde broeikasgassen als grondstof heeft gebruikt, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
4.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 10 ton CO2-equivalent of meer fluorkoolwaterstoffen of 100 ton CO2-equivalent of meer gefluoreerde broeikasgassen in producten of apparatuur in de handel heeft gebracht, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
5.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die hoeveelheden fluorkoolwaterstoffen zoals bedoeld in artikel 16, lid 2, heeft ontvangen, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke producent of importeur die fluorkoolwaterstoffen in de handel heeft gebracht voor de productie van doseerinhalatoren voor de toediening van farmaceutische ingrediënten, aan de Commissie de in bijlage IX beschreven gegevens. De fabrikanten van dergelijke doseerinhalatoren rapporteren aan de Commissie de in bijlage IX beschreven gegevens betreffende de ontvangen fluorkoolwaterstoffen.
6.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die hoeveelheden van meer dan een metrische ton of 100 ton CO2-equivalent van andere gefluoreerde broeikasgassen heeft geregenereerd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
7.
Uiterlijk op 30 april 2025 en vervolgens elk jaar dient elke importeur van apparatuur die de in artikel 19 bedoelde voorgevulde apparatuur met ten minste 1 000 ton CO2-equivalent aan fluorkoolwaterstoffen in de handel heeft gebracht, en waarbij die fluorkoolwaterstoffen niet vóór het vullen van de apparatuur in de handel zijn gebracht, bij de Commissie een op grond van artikel 19, lid 3, opgesteld verificatieverslag in.
8.
Elke onderneming die uit hoofde van lid 1 rapporteert over het in de handel brengen tijdens het voorgaande kalenderjaar van 1 000 ton of meer CO2-equivalent aan fluorkoolwaterstoffen, ziet er bovendien op toe dat uiterlijk op 30 april 2025 en vervolgens elk jaar de waarheidsgetrouwheid van zijn rapportage door een onafhankelijke auditor met een redelijke mate van zekerheid wordt bevestigd. De auditor is geregistreerd in het F-gasportaal en is geaccrediteerd:
```

### eu-f-gas-regulation-2024-573 p-b30ff9f2b5c225d8d4686577 (cited by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007)

```text
a)
op grond van Richtlijn 2003/87/EG, of
b)
overeenkomstig de wetgeving van de betrokken lidstaat om financiële staten te verifiëren.
De in artikel 16, lid 2, punt c), bedoelde transacties worden geverifieerd ongeacht de hoeveelheden in kwestie.
De Commissie kan een onderneming verzoeken om de waarheidsgetrouwheid van haar rapportage, met een redelijke mate van zekerheid, te laten bevestigen door een onafhankelijke auditor, ongeacht de hoeveelheden in kwestie, indien dat nodig is om te bevestigen dat die onderneming voldoet aan de voorschriften van deze verordening.
De Commissie kan door middel van uitvoeringshandelingen de nadere gegevens van de verificatie van rapporten en van de accreditatie van auditors specificeren. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
9.
De in dit artikel bedoelde rapportage en verificatie gebeuren via het F-gasportaal.
De Commissie kan door middel van uitvoeringshandelingen de vorm voor het indienen van de in dit artikel bedoelde verslagen vaststellen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-8c2bac1253f4d81602d970e0 (context by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007)

```text
Artikel 27
Verzameling van emissiegegevens
De lidstaten stellen rapportagesystemen voor de in deze verordening bedoelde relevante sectoren in, met als doel gegevens over emissies te verzamelen.
De lidstaten maken, waar passend, de registratie van de overeenkomstig artikel 7 verzamelde informatie via een gecentraliseerd elektronisch systeem mogelijk.
De Commissie kan richtsnoeren verstrekken voor het ontwerp van het gecentraliseerde elektronische systeem door de lidstaten.
HOOFDSTUK VII
Handhaving
```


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
  "seconds": 18.9,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 11.1,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 }
]
```

## lk-0d7638cf-46a8-4963-8bd3-efc28064f58a

- inputSha256: `a8b9b2717037b1dc01c551a2956fd6709c68f5adbce3269c78d3bef829222eaf`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (context), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (cited), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d7638cf-46a8-4963-8bd3-efc28064f58a","kind":"financial","title":"Antwerp LEZ day pass fee 2026-2027 (price regulation art. 5): EUR 45 per issued day pass, excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8cc0195d918f2709bf13580e","quote":"voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8cc0195d918f2709bf13580e","quote":"De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle concerned or, where applicable, the applicant for access to the low-emission zone; they are jointly and severally liable for the fee (art. 9).","evidenceIds":["e4"]},"action":{"text":"Pay the fee of EUR 45 per issued LEZ day pass, for all motor vehicles. The rate excludes VAT and follows the applicable VAT rules (art. 1).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"A LEZ day pass as referred to in chapter 5 of the Antwerp LEZ regulation is issued for the vehicle.","evidenceIds":["e5","e1"]},{"text":"The fee is levied on the services provided to vehicles that, under the Flemish Government decree on low-emission zones, have no access to the Antwerp low-emission zone (art. 1).","evidenceIds":["e2"]}],"timing":[{"text":"The price regulation applies from 1 January 2026 for a period ending on 31 December 2027 (art. 1).","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 45 per issued LEZ day pass, excluding VAT.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","The eligibility, purchase limits and validity of the day pass are set in chapter 5 of the LEZ regulation, which this record does not state. Refund of a day pass is in art. 8 of the price regulation (lk-441c3765-7ee3-4612-8430-c707b0b82b43).","Split on 25 December 2026 from lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31; this record states only the art. 5 day-pass fee. The late-registration fee of art. 6 is in lk-b43240ac-5d39-4fab-9abe-19606bedc483.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","evidenceIds":["e1"],"note":"Atomic successor: the art. 5 day-pass fee."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. Fees for 2028 are not archived."},"verifiedOn":"2026-12-26"}}
```

## lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a

- inputSha256: `80b6c74c3add2982bbaf55e25dcc32db8fab860c8f012fb0add64426596eb21e`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context), flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (context), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context)

```json
{"schemaVersion":"1.2.0","kind":"obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"id":"lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 8: the user of the exceptional transport designates the traffic coordinator, who has the general lead of the convoy and must be recognised under art. 11 since 1 April 2022, in writing by name","evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De verkeerscoördinator heeft de algemene leiding van het konvooi."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022."},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>"}],"actor":{"text":"The user (gebruiker) of the exceptional transport.","evidenceIds":["e1"]},"action":{"text":"Designate the traffic coordinator, who has the general lead of the convoy, in writing and by name.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The person designated is the traffic coordinator, the escort who leads the exceptional transport (art. 1, 5°). Art. 7 §§ 1-3 require one, two or three escort vehicles, one of them with a traffic coordinator, for the exceptional transports they list.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Recognition (art. 11, wording since 1 April 2022): the traffic coordinator of a convoy that needs one escort vehicle (art. 7, § 1) is recognised as escort of exceptional transport type 1 or type 2 under the Flemish Government decree of 30 October 2020; the coordinator of any other convoy is recognised as type 2. An equivalent recognition from another region also counts.","evidenceIds":["e8","e9","e10","e12"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (so also from the recognition of art. 11, and from art. 7 except § 2, first paragraph, 5° to 7°), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e7"]}],"timing":[{"text":"Art. 11 in its present wording is in force since 1 April 2022 (art. 14, second paragraph). The start of art. 8 is UNKNOWN: art. 14, first paragraph, ties it to a Flemish enforcement decree that is not archived.","evidenceIds":["e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The archived decree does not define 'gebruiker' (user). The decree of 3 May 2013 on the protection of road infrastructure in special road transport, under which this decree was adopted, is not archived.","Art. 8 states no deadline or further form for the designation beyond writing and name.","The coordinator's own duties under arts. 8-9 are in lk-f4724431-01e4-42e8-a562-402138445be0; the art. 7 escort thresholds are in lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f; the art. 10 duty and powers of the coordinator or escort are in lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912. The recognition of the company that carries out the escort (art. 6/1) is in lk-3cea8cff-72ff-411d-aee3-510ad9193933.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: new record split from lk-5f1be6f7-c108-483e-bd34-07280ebf60ad; the user's written designation of the traffic coordinator (art. 8, second sentence) has a different actor from the coordinator's own duties under arts. 8-9.","LR7 improvement 2026-12-26: the recognition of art. 11 was missing and is added. The conditions for recognition are in the Flemish Government decree of 30 October 2020, which is not archived and was not read. No start date is recorded, because the start of art. 8 is not proven in the archive."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","evidenceIds":["e1","e2"],"note":"Successor holding the user's art. 8 duty to designate the traffic coordinator in writing by name, from the same archived text."}]}
```

## lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b

- inputSha256: `7376aca8ce3db1d2dc73a2561b61543936793cbcbc7bb058f4256804f2525ccd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-bda923f3bcdd1dad223eb228 (context), eu-clp-amending-regulation-2024-2865/p-744120a8990f76cf6bcd6e44 (cited), eu-clp-amending-regulation-2024-2865/p-e8793fbbb9c412c4f7a2b92f (context), eu-clp-amending-regulation-2024-2865/p-6d52d21cf001bf1fdaa63a06 (cited), eu-clp-amending-regulation-2024-2865/p-a8589b7fbd805958edf1bbc0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b","kind":"exception","title":"CLP Article 61(7): until 1 July 2028, substances and mixtures placed on the market before 1 July 2026 under the listed earlier rules need not be classified, labelled and packaged under the changes of Regulation (EU) 2024/2865","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"tot 1 juli 2028."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;"},{"id":"e4","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e5","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-744120a8990f76cf6bcd6e44","quote":"35)\naan artikel 61 worden de volgende leden toegevoegd:"},{"id":"e6","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-6d52d21cf001bf1fdaa63a06","quote":"1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."}],"actor":{"text":"Suppliers of these substances and mixtures; art. 61(7) names no actor.","evidenceIds":["e1","e2"]},"action":{"text":"Need not classify, label and package them in accordance with the CLP Regulation as amended by Regulation (EU) 2024/2865. This is relief from that amendment only: the CLP Regulation as it applied on 9 December 2024 must have been followed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The substance or mixture was classified, labelled and packaged under these provisions as they applied on 9 December 2024: art. 5, art. 6(3) and (4), art. 9(3) and (4), art. 10, art. 25(3), art. 29, and Annex I, points 1.5.1.2 and 1.5.2.4.1.","evidenceIds":["e1"]},{"text":"It was placed on the market before 1 July 2026. That means supplied or made available to a third party, paid or free; import also counts (art. 2(18)). Goods that were only in the supplier's own stock on that day do not meet this definition, unless they were imported.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Until 1 July 2028; from that day this relief no longer applies.","evidenceIds":["e2"]}],"limitations":["Art. 61(8) has a separate rule, not worked out here, for goods labelled under the earlier art. 18(3), art. 31(3) and Annex I, point 1.2.1. The text does not say expressly whether art. 61(7) also gives relief from changes of Regulation (EU) 2024/2865 outside the provisions it lists.","Check the date of supply and the label for each product. Whether goods already on the market may be supplied onward after 1 July 2028 under the old label is not said in the paragraph.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e5","e6"],"note":"Day from which the changes of Regulation (EU) 2024/2865 to the listed provisions apply (its Art. 2(2), as replaced by Regulation (EU) 2025/2439), and so the first day on which this relief has effect; until 30 June 2026 those changes were voluntary. Paragraph 7 itself was added to Art. 61 of Regulation (EC) No 1272/2008 by Art. 1, point 35, of Regulation (EU) 2024/2865, which entered into force on the twentieth day after publication and gives point 35 no later start, so the paragraph was in the law before this day."},"applicationUntil":{"status":"KNOWN","value":"2028-07-01","evidenceIds":["e2"],"note":"First day without the relief: Art. 61(7) says \"tot 1 juli 2028\" (until 1 July 2028). Later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3

- inputSha256: `816943a8c84dd008b4907232d90f4240c6ea92e2256abdcce9b01695f1be5d6e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (cited), eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (cited), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-17ee87b7c08941e625916232 (cited), eu-machinery-directive-2006-42/p-bf931c351657fab9e6221589 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I point 2.4.5.1: machinery for pesticide application must have a device to set the dose easily, precisely and reliably","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-34ccaa1c6d3a6e580c6718e7","quote":"De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"02006L0042 — NL — 30.05.2026 — 006.001"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"▼M2\n2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN"},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"►M2\nRICHTLIJN 2009/127/EG VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009"},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of pesticide application machinery or its authorised representative (Article 5(1)).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Equip machinery with a device for easy, precise and reliable adjustment of the dose.","evidenceIds":["e1"]},"conditions":[{"text":"The machinery is machinery for pesticide application: machinery specifically intended for the application of plant protection products within the meaning of Article 2(1) of Regulation (EC) No 1107/2009 (Annex I point 2.4.1).","evidenceIds":["e2"]},{"text":"The requirement applies only where the hazard concerned exists when the machinery is used as intended by the manufacturer or its authorised representative, or in foreseeable abnormal conditions (Annex I, general principle 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Where, given the state of the art, the objective cannot be met, the machinery must be designed and constructed to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer design duty for machinery placed on the market or put into service under Directive 2006/42/EC; it is not a duty of the buyer or user of the machinery. The Belgian transposition of the Directive is not archived and is not verified here. The corresponding requirement of Annex III to Regulation (EU) 2023/1230 is not identified in this record. No executable rule.","LR5 improvement 2026-12-26: added the scope definition of Annex I point 2.4.1 and general principle 2 as conditions and general principle 3 as an exception; added the end of application of the Directive (repealed with effect from 20 January 2027 by Regulation (EU) 2023/1230, art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation; the role limitation now states that this is not a buyer or user duty and that the Belgian transposition is not archived.","LR7 improvement 2026-12-26: start date added from the archived consolidation; the authorised representative and the end date in the title added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-30","evidenceIds":["e11","e12","e13","e14"],"note":"Date of the archived EUR-Lex consolidation of Directive 2006/42/EC, so the rule applies from this day at the latest. Annex I point 2.4, which holds point 2.4.5.1, was inserted by Directive 2009/127/EC (marker M2), whose own application date is not archived, so the rule very probably applied years earlier. The Directive in its original wording applies from 29 December 2009 (Article 26(1)), but did not yet hold this rule in that wording. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e8"],"note":"Exclusive: the last day is 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2)) and applies from that date (Article 54). The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016

- inputSha256: `fa09f2c1b01c1fb52c577f69d5f8145d03f09f8a2dfe532e53c4b0165cf0722b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016","kind":"obligation","title":"CLP Regulation Annex II, point 2.3: where reducing agents are used, the packaging of cement and cement mixtures states the packaging date and the storage conditions and storage time that keep the reducing agent active and soluble chromium VI below 0.0002 %","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e11","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e12","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"The supplier who labels the packaging of the cement or cement mixture; point 2.3 names no actor.","evidenceIds":["e1"]},"action":{"text":"States on the packaging the packaging date, and information on the right storage conditions and storage time to keep the reducing agent active and the content of soluble chromium VI below 0.0002 %.","evidenceIds":["e1"]},"conditions":[{"text":"Reducing agents are used in the cement or cement mixture.","evidenceIds":["e1"]}],"exceptions":[{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so this information in so far as it is given as supplementary information on the label, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e10"]}],"quantities":[{"text":"Soluble chromium VI: below 0.0002 % for the stated storage time.","evidenceIds":["e1"]}],"limitations":["Do not calculate a shelf life from the threshold; use supplier information and the ban on cement above the chromium VI limit is in REACH Annex XVII, entry 47, point 1 (record lk-272f6b8c-fb0e-49db-98bb-3d47950cb091).","Point 2.3 asks for this information \"on the packaging\". The text does not say expressly whether it counts as a label element of art. 17, so whether the 10 ml exemption covers it is UNKNOWN. REACH Annex XVII, entry 47, point 2, separately requires the same kind of information on the packaging (record lk-8613ef7f-5e55-465e-9675-d79d41c2aacf); the CLP exemption does not lift that duty.","A regulation adopted in November 2026 (Council document PE-CONS 48/1/26, procedure 2025/0531 (COD)) is not archived, and its publication was not established. According to the Council document read on 26 December 2026, for orientation only and not as evidence, it would replace point 1.5.2.4.1. Check the Official Journal before relying on the 10 ml exemption.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e11","e12","e13"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.3, is older: original text (mark B), in Title III, which applies to mixtures from 1 June 2015 (Art. 62). Art. 25(6), which gives the scope of Part 2, was also reworded by Regulation (EU) 2024/2865; the earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017

- inputSha256: `bf1c242f9f79f2606e340a3b4f9e0fa6a06670271b58d0c93ed46f3819069017`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017","kind":"obligation","title":"CLP Regulation Annex II, point 2.3: the label on the packaging of cement and cement mixtures with more than 0.0002 % soluble chromium VI carries EUH203 (\"Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.\"), unless they are already classified and labelled as a sensitiser with H317","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e12","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e13","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"The supplier who labels the packaging of the cement or cement mixture; point 2.3 names no actor.","evidenceIds":["e1","e2"]},"action":{"text":"Puts statement EUH203 on the label of the packaging: „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”","evidenceIds":["e1","e2"]},"conditions":[{"text":"The content of soluble chromium VI is more than 0.0002 % of the total dry weight of the cement.","evidenceIds":["e1"]}],"exceptions":[{"text":"The cement or cement mixture is already classified and labelled as a sensitiser with hazard statement H317.","evidenceIds":["e1"]},{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so this statement, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e11"]}],"quantities":[{"text":"More than 0.0002 % soluble chromium VI, of the total dry weight of the cement.","evidenceIds":["e1"]}],"limitations":["This label rule is not permission to supply or use cement above the limit: REACH Annex XVII, entry 47, point 1, bans that (record lk-272f6b8c-fb0e-49db-98bb-3d47950cb091).","A regulation adopted in November 2026 (Council document PE-CONS 48/1/26, procedure 2025/0531 (COD)) is not archived, and its publication was not established. According to the Council document read on 26 December 2026, for orientation only and not as evidence, it would replace point 1.5.2.4.1. Check the Official Journal before relying on the 10 ml exemption.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13","e14"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.3, is older: original text (mark B), in Title III, which applies to mixtures from 1 June 2015 (Art. 62). Art. 25(6), which gives the scope of Part 2, was also reworded by Regulation (EU) 2024/2865; the earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018

- inputSha256: `2643501fafcb322c8899b17d2761c3176ab0401122d96477e35ab6ce1d894dd9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018","kind":"obligation","title":"CLP Regulation Annex II, point 2.4: the label on the packaging of a mixture with isocyanates carries EUH204 (\"Bevat isocyanaten. Kan een allergische reactie veroorzaken.\"), unless the label already states this","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Bevat isocyanaten. Kan een allergische reactie veroorzaken."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e12","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e13","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"The supplier who labels the packaging of the mixture; point 2.4 names no actor.","evidenceIds":["e1","e2"]},"action":{"text":"Puts statement EUH204 on the label of the packaging: „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mixture contains isocyanates: monomer, oligomer, prepolymer and so on, as such or in a mixture.","evidenceIds":["e1"]}],"exceptions":[{"text":"The label of the packaging already states this.","evidenceIds":["e1"]},{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so this statement, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e11"]}],"limitations":["Separate from REACH diisocyanate training restrictions; verify those independently.","A regulation adopted in November 2026 (Council document PE-CONS 48/1/26, procedure 2025/0531 (COD)) is not archived, and its publication was not established. According to the Council document read on 26 December 2026, for orientation only and not as evidence, it would replace point 1.5.2.4.1. Check the Official Journal before relying on the 10 ml exemption.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13","e14"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.4, is older: original text (mark B), in Title III, which applies to mixtures from 1 June 2015 (Art. 62). Art. 25(6), which gives the scope of Part 2, was also reworded by Regulation (EU) 2024/2865; the earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e8267430-b738-4d73-8885-4a9ba23be7f3

- inputSha256: `a9926b8c8a6c6b548fe8e54a4c69639fd7bf2711f1938d4b1e061b1f006ae7cf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-regulation-1272-2008/p-cd0ed5b48853f9812d028a62 (cited), eu-clp-regulation-1272-2008/p-d1a2936f6e929413b25e034a (cited), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8267430-b738-4d73-8885-4a9ba23be7f3","kind":"obligation","title":"CLP Article 4(4): suppliers make sure that a substance or mixture classified as hazardous is labelled and packaged under Titles III and IV before they place it on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"ii) leveranciers om in de handel gebrachte verpakte stoffen en mengsels te etiketteren en te verpakken;"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"2. Deze verordening is niet van toepassing op:\na) radioactieve stoffen en mengsels die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;\nb) stoffen en mengsels die onder douanetoezicht vallen, voor zover zij niet worden bewerkt of verwerkt, en die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;\nc) niet-geïsoleerde tussenproducten;\nd) stoffen en mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling die niet in de handel verkrijgbaar zijn, voor zover zij onder gecontroleerde omstandigheden worden gebruikt overeenkomstig de communautaire wetgeving inzake de arbeidsplaats en het milieu."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"3. Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen ( 2 ) zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"5. Deze verordening is niet van toepassing op de volgende voor de eindgebruiker bestemde stoffen en preparaten in afgewerkte vorm:"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cd0ed5b48853f9812d028a62","quote":"a) geneesmiddelen zoals gedefinieerd in Richtlijn 2001/83/EG;"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d1a2936f6e929413b25e034a","quote":"b) geneesmiddelen voor diergeneeskundig gebruik zoals gedefinieerd in Richtlijn 2001/82/EG;\nc) cosmetische producten zoals gedefinieerd in Richtlijn 76/768/EEG;\nd) medische hulpmiddelen zoals gedefinieerd in de Richtlijnen 90/385/EEG en 93/42/EEG, die invasief zijn of in direct contact komen met het lichaam, en in Richtlijn 98/79/EG;\ne) levensmiddelen of diervoeders zoals gedefinieerd in Verordening (EG) nr. 178/2002, mede bij gebruik:"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d1a2936f6e929413b25e034a","quote":"6. Behalve waar artikel 33 van toepassing is, geldt deze verordening niet voor het vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG."}],"actor":{"text":"Suppliers: a manufacturer, importer, downstream user or distributor that places a substance, on its own or in a mixture, or a mixture on the market (art. 2(26)). A firm that only uses a purchased product is not a supplier of it.","evidenceIds":["e1","e2"]},"action":{"text":"Make sure that the hazardous substance or mixture is labelled under Title III and packaged under Title IV.","evidenceIds":["e1"]},"conditions":[{"text":"The substance or mixture is classified as hazardous. A distributor may use the classification that an actor in the supply chain determined under Title II (art. 4(5)); so may a downstream user that does not change the composition (art. 4(6)).","evidenceIds":["e1","e11","e12"]},{"text":"It is packaged: art. 1(1)(b)(ii) puts the duty on suppliers of packaged substances and mixtures.","evidenceIds":["e4"]}],"exceptions":[{"text":"Products in finished form intended for the final user: medicines, veterinary medicines, cosmetics, food and feed, and medical devices that are invasive or used in direct contact with the body or that fall under Directive 98/79/EC (art. 1(5)).","evidenceIds":["e7","e8","e9"]},{"text":"Waste: it is not a substance, mixture or article under the Regulation (art. 1(3)).","evidenceIds":["e6"]},{"text":"Radioactive substances and mixtures under Directive 96/29/Euratom; goods under customs supervision that are not treated or processed and are in temporary storage, in a free zone or warehouse for re-export, or in transit; non-isolated intermediates; and substances and mixtures for scientific research and development that are not placed on the market and are used under controlled conditions (art. 1(2)).","evidenceIds":["e5"]},{"text":"Transport of dangerous goods by air, sea, road, rail or inland waterway, except where art. 33 applies (art. 1(6)).","evidenceIds":["e10"]}],"timing":[{"text":"Before placing it on the market: supplying it or making it available to a third party, paid or free. Import counts as placing on the market (art. 2(18)).","evidenceIds":["e1","e3"]}],"limitations":["Art. 1(1)(b)(ii) describes the duty as one for packaged substances and mixtures. For small or awkward packaging, for certain goods offered to the public without packaging and for ammunition for the armed forces, art. 29 has special rules; art. 23 has them for, among others, gas cylinders and metals in massive form. These are not worked out here.","Art. 4(7) and art. 25(6) add label duties for certain mixtures even where the mixture itself is not classified as hazardous; see the records on Annex II, Part 2. Member States may grant exemptions for defence in specific cases (art. 1(4)).","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e13","e14"],"note":"Art. 4(4) of Regulation (EC) No 1272/2008 is in Title I, in force since 20 January 2009, but it requires labelling under Title III and packaging under Title IV. Those titles applied to substances from 1 December 2010 and to mixtures from 1 June 2015 (Art. 62); until then mixtures were labelled and packaged under Directive 1999/45/EC (Art. 61(1)). The later day is used. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3

- inputSha256: `fec4cddf0df0523e8e851e56d5451c8b1531fa27d669e8112302f58737007837`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (cited), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-17ee87b7c08941e625916232 (cited), eu-machinery-directive-2006-42/p-bf931c351657fab9e6221589 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I point 2.4.10(e): the instructions for pesticide application machinery specify calibration, daily maintenance, winter preparation and the other checks needed for correct operation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e3a40ed350dc690956c1f770","quote":"specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"02006L0042 — NL — 30.05.2026 — 006.001"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"▼M2\n2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"►M2\nRICHTLIJN 2009/127/EG VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e3a40ed350dc690956c1f770","quote":"De gebruiksaanwijzing moet de volgende informatie verschaffen:"}],"actor":{"text":"Manufacturer of pesticide application machinery or its authorised representative (Article 5(1)).","evidenceIds":["e1","e7","e8"]},"action":{"text":"Specify calibration, daily maintenance, winter preparation and other checks necessary for correct operation in the instructions.","evidenceIds":["e1","e13"]},"conditions":[{"text":"The machinery is machinery for pesticide application: machinery specifically intended for the application of plant protection products within the meaning of Article 2(1) of Regulation (EC) No 1107/2009 (Annex I point 2.4.1).","evidenceIds":["e2"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day (Article 54).","evidenceIds":["e3","e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer duty on the content of the instructions for machinery placed on the market or put into service under Directive 2006/42/EC. It does not itself oblige the buyer or user to calibrate or check the machine, and it sets no interval. The professional user's own duty to calibrate and technically check application equipment regularly is a separate national rule (royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 25; lk-df3eb193-1062-4d05-a58a-60b12efc2ff6); the mandatory inspection of sprayers under the royal decree of 13 March 2011 is not archived. The Belgian transposition of the Directive is not archived and is not verified here. The corresponding requirement of Annex III to Regulation (EU) 2023/1230 is not identified in this record. No executable rule.","LR5 improvement 2026-12-26: added the scope definition of Annex I point 2.4.1 as a condition; added the end of application of the Directive (repealed with effect from 20 January 2027 by Regulation (EU) 2023/1230, art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation; the role limitation now separates the manufacturer's instruction duty from the user's calibration and inspection duties and states that the Belgian transposition is not archived.","LR7 improvement 2026-12-26: start date added from the archived consolidation; the authorised representative and the end date in the title added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-30","evidenceIds":["e9","e10","e11","e12"],"note":"Date of the archived EUR-Lex consolidation of Directive 2006/42/EC, so the rule applies from this day at the latest. Annex I point 2.4, which holds point 2.4.10(e), was inserted by Directive 2009/127/EC (marker M2), whose own application date is not archived, so the rule very probably applied years earlier. The Directive in its original wording applies from 29 December 2009 (Article 26(1)), but did not yet hold this rule in that wording. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e6"],"note":"Exclusive: the last day is 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2)) and applies from that date (Article 54). The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-f4724431-01e4-42e8-a562-402138445be0

- inputSha256: `733e9573886296a42b589e6906caf7df8d98d18ef93fc869c69fa6ec258ec198`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context)

```json
{"schemaVersion":"1.2.0","kind":"obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"id":"lk-f4724431-01e4-42e8-a562-402138445be0","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 8-9: the traffic coordinator, who must be recognised under art. 11 since 1 April 2022, has the general lead of the convoy, takes all measures needed for the journey to go well and gives directions to the drivers of the other convoy vehicles, with the escorts working under those directions; the coordinator follows the route and the permit conditions, reports in time to the road manager obstacles to be removed for the passage, checks before departure that the vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing, that the vehicles' technical characteristics match the permit, and the departure signal may be given only once those conditions are met","evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De verkeerscoördinator heeft de algemene leiding van het konvooi."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De begeleider werkt volgens de richtlijnen van de verkeerscoördinator."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit."},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning."},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest."},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest."},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022."},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e14","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>"}],"actor":{"text":"The traffic coordinator, the escort who leads the exceptional transport (art. 1, 5°).","evidenceIds":["e8","e1"]},"action":{"text":"Lead the convoy, take the measures needed for the journey to go well, give directions to the drivers of the other convoy vehicles, follow the route and the permit conditions, report in time to the road manager obstacles to be removed for the passage, and carry out the pre-departure checks.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Before departure the coordinator checks that vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing the masses, that the vehicles' technical characteristics match the permit.","evidenceIds":["e5","e6"]},{"text":"The departure signal may be given only once those pre-departure conditions are met.","evidenceIds":["e7"]},{"text":"The escorts work according to the coordinator's directions.","evidenceIds":["e3"]},{"text":"Recognition (art. 11, wording since 1 April 2022): the traffic coordinator of a convoy that needs one escort vehicle (art. 7, § 1) is recognised as escort of exceptional transport type 1 or type 2 under the Flemish Government decree of 30 October 2020; the coordinator and the escorts of any other convoy are recognised as type 2. An equivalent recognition from another region also counts.","evidenceIds":["e10","e11","e12","e14"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (so also from the recognition of art. 11, and from art. 7 except § 2, first paragraph, 5° to 7°), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e9"]}],"timing":[{"text":"Art. 11 in its present wording is in force since 1 April 2022 (art. 14, second paragraph). The start of arts. 8 and 9 is UNKNOWN: art. 14, first paragraph, ties it to a Flemish enforcement decree that is not archived.","evidenceIds":["e12","e13"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The user's written designation of the coordinator (art. 8, second sentence) is in lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a. The coordinator's and escorts' duty to watch over the journey and their powers to regulate traffic (art. 10) are in lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912. The recognition of the company that carries out the escort (art. 6/1) is in lk-3cea8cff-72ff-411d-aee3-510ad9193933.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: new record split from lk-5f1be6f7-c108-483e-bd34-07280ebf60ad; holds the traffic coordinator's duties under arts. 8-9, without the user's designation duty, which has a different actor.","LR7 improvement 2026-12-26: the recognition of art. 11 was missing and is added. The conditions for recognition are in the Flemish Government decree of 30 October 2020, which is not archived and was not read. No start date is recorded, because the start of arts. 8 and 9 is not proven in the archive."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","evidenceIds":["e1","e2","e4","e5","e6","e7"],"note":"Successor holding the traffic coordinator's arts. 8-9 duties, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-08548d3c7884c36666f3d063 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Artikel 6 – Tarief laattijdige registratie
De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-
reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie.
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-6154b78493be8af4fc34c5d9 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a)

```text
Artikel 10 – Betaling en betalingsmodaliteiten
De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in
het LEZ-reglement.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-622e3560f43484b167742bcf (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Onderafdeling 3. [1 Verkeerscoördinator en begeleider]1
----------
(1)<BVR 2020-10-30/20, art. 39, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-c29bf470229fe4df0787f386 (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 8. De verkeerscoördinator heeft de algemene leiding van het konvooi. Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker. Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi.
De begeleider werkt volgens de richtlijnen van de verkeerscoördinator.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2d2b5e550fd4aa1f77c7d719 (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 9. De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden.
Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit. Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning.
Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-1c6865e04b44c6768b848751 (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Tekst
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5a7eee1e83fc36bc7bc9a389 (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Artikel 1. In dit besluit wordt verstaan onder :
1° minister : de Vlaamse minister, bevoegd voor de openbare werken;
2° uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;
3° werkdag : elke dag van de week, zaterdagen, zondagen en officiële feestdagen uitgesloten;
4° begeleidingsvoertuig : het voertuig dat een uitzonderlijk voertuig begeleidt, met uitzondering van de voertuigen van politiediensten;
5° verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;
6° begeleider : de bestuurder of passagier van een begeleidingsvoertuig;
7° konvooi : het geheel van het uitzonderlijk voertuig of, in de omstandigheden, vermeld in artikel 12, de uitzonderlijke voertuigen, en de begeleidings-, ondersteunings- of waarschuwingsvoertuigen;
8° landbouwvoertuig : elk voertuig of elke sleep van twee voertuigen als vermeld in artikel 1, § 2, punt 59 tot 61 en 76 van het koninklijk besluit van 15 maart 1968, die uitsluitend gebruikt worden in het kader van een landbouwactiviteit;
9° waarschuwingsvoertuig : elke personenauto, auto voor dubbelgebruik of lichte vrachtauto als vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968, die een landbouwvoertuig als vermeld in artikel 12, signaleren;
10° technisch reglement : het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en de aanpassingen ervan;
11° algemeen reglement op de politie van het wegverkeer : het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg en de daaruit volgende toepassingsbesluiten.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-4c3203adb749151dfa997634 (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 2.§ 1. De uitzonderlijke voertuigen bestaan uit de volgende vier categorieën uitzonderlijke voertuigen :
1° categorie 1, waarvan de voertuigen voldoen aan de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;
b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;
c) de breedte is kleiner dan of gelijk aan 3,50 meter;
d) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;
2° categorie 2, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;
b) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;
c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;
d) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;
e) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;
3° categorie 3, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;
b) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
c) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;
d) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;
e) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;
4° categorie 4, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;
```

### flemish-exceptional-transport-road-protection-decree-2013 p-d29ffd2058d82c605b74d2fb (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a)

```text
Art. 6/1. [1 In de gevallen en onder de voorwaarden, vermeld in artikel 7 van dit besluit, mag de begeleiding van het uitzonderlijk vervoer alleen worden uitgevoerd door een onderneming die voldoet aan al de volgende voorwaarden:
1° ze is erkend als begeleidingsonderneming uitzonderlijk vervoer conform het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer of beschikt over een gelijkwaardige erkenning uit een ander gewest;
2° ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;
3° ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit.]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022>
Onderafdeling 2. [1 Begeleidingsvoertuigen]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 38, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-fffbe15065f518d591668aab (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a)

```text
Art. 7. § 1. Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden :
1° de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
2° de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;
3° de massa is groter dan 90,000 ton.
Het begeleidingsvoertuig rijdt vooraan in het konvooi. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, rijdt het begeleidingsvoertuig achteraan.
§ 2. Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;
2° de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;
3° de hoogte is groter dan 4,80 meter;
4° de massa is groter dan 180,000 ton;
5° het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6, § 1;
6° tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
7° het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt.
Een begeleidingsvoertuig rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen beide begeleidingsvoertuigen achteraan rijden.
§ 3. Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 40,00 meter;
2° de breedte is groter dan 5,00 meter;
3° het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen.
Een van de begeleidingsvoertuigen rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen de drie begeleidingsvoertuigen achteraan rijden.
§ 4. In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8db9db0dceb81639ba56fbd9 (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 11.[1 Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een begeleider of verkeerscoördinator als vermeld in het eerste en tweede lid, kan op elk moment een geldige legitimatiekaart voorleggen bij het uitvoeren van zijn activiteiten als begeleider of verkeerscoördinator.]1
----------
(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>
Afdeling 3. [1 - Specifieke voorschriften voor landbouwvoertuigen]1
----------
(1)<BVR 2020-10-30/20, art. 41, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5735a62f2d011337dc9263ea (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 12. § 1. In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet :
1° het is een uitzonderlijk voertuig als vermeld in het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport, waarvan de lengte kleiner is dan of gelijk is aan 27,00 meter, de breedte groter is dan 3,50 meter maar kleiner is dan of gelijk is aan 4,25 meter, en de hoogte en de massa's voldoen aan de bepalingen van het algemeen reglement op de politie van het wegverkeer en het technisch reglement;
2° het is een uitzonderlijk voertuig waarvan de lading uitsluitend bestaat uit een landbouwmachine of uit landbouwmaterieel.
§ 2. Het waarschuwingsvoertuig rijdt vooraan in het konvooi. Als het landbouwvoertuig echter op een weg rijdt die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor iedere rijrichting, rijdt het waarschuwingsvoertuig achteraan.
In uitzonderlijke omstandigheden mag er van het eerste lid worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
HOOFDSTUK IV. - Afwijken van de reisweg
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 13. § 1. In de volgende gevallen mag afgeweken worden van de opgelegde reiswegen :
1° over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;
2° over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;
3° over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur.
§ 2. De afwijkingen, vermeld in paragraaf 1, zijn alleen toegelaten onder de volgende voorwaarden :
1° de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton. Een asgroep is een groep assen die minder dan 1,8 meter uit elkaar staan. In een asgroep die bestaat uit precies twee assen die minimaal 1,34 meter uit elkaar staan, mag elk van die assen echter een last hebben van maximaal 12 ton. Een individuele as mag een aslast hebben van maximaal 12 ton. De last van een asgroep wordt als volgt berekend : voor alle assen uit de groep wordt de verhouding gemaakt tussen de grootste aslast in ton per kleinste tussenafstand en de volgende as in meter. Uit al die waarden wordt de grootste waarde genomen. Die waarde moet kleiner zijn dan 7,5 ton per meter;
2° er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;
3° verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;
4° de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;
5° het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;
6° het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;
7° ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden.
HOOFDSTUK V. - Slotbepalingen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8eb248211980f1f29b602aba (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 10. De verkeerscoördinator of begeleider waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken.
De verkeerscoördinator of begeleider is bevoegd om :
1° op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;
2° op kruispunten waar het verkeer geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;
3° tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
4° het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8f82ff2c749227bbb7adc4ae (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 14.Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport[1 ...]1.
[1 Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022.]1
----------
(1)<BVR 2020-10-30/20, art. 42, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-933b2af28a0fcab663c712cb (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 15. De Vlaamse minister, bevoegd voor mobiliteit en openbare werken is belast met de uitvoering van dit besluit.
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018, lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018, lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018, lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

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

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 2 van Verordening (EU) 2024/2865 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”
;
b)
lid 3 wordt vervangen door:
“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”
;
c)
het volgende lid wordt ingevoegd:
“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”
;
d)
lid 4 wordt vervangen door:
“4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, en artikel 42, lid 1, derde alinea, van Verordening (EG) nr. 1272/2008, en bijlage I, punten 1.2.1, 1.5.1.2, en 1.5.2.4.1, bijlage II, deel 3, bij Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 18 en 22, artikel 1, punt 23, punt a), van deze verordening, en bijlage I, punten 4, 8 en 10, en bijlage II, punt 1, bij deze verordening.”
;
e)
lid 5 wordt vervangen door:
“5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening.”
```

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-amending-regulation-2024-2865 p-bda923f3bcdd1dad223eb228 (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

```text
artikel 53 quater wordt vervangen door:
“Artikel 53 quater
Afzonderlijke gedelegeerde handelingen voor verschillende gedelegeerde bevoegdheden
De Commissie stelt met betrekking tot elke haar krachtens deze verordening gedelegeerde bevoegdheid een afzonderlijke gedelegeerde handeling vast, met uitzondering van de op grond van artikel 37, lid 5, en artikel 53, lid 1, gedelegeerde bevoegdheden tot wijziging van bijlage VI, waarbij de delen 1 en 2 van die bijlage samen met deel 3 van die bijlage met één handeling kunnen worden gewijzigd.”
;
33)
```

### eu-clp-amending-regulation-2024-2865 p-744120a8990f76cf6bcd6e44 (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

```text
artikel 54 wordt vervangen door:
“1. De Commissie wordt bijgestaan door het bij artikel 133 van Verordening (EG) nr. 1907/2006 ingestelde comité. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad (*2).
2. Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
(*2) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).”;"
34)
het volgende artikel wordt toegevoegd:
“Artikel 54 bis
Verslaglegging en evaluatie
1. Uiterlijk op 11 december 2029 dient de Commissie bij het Europees Parlement en bij de Raad een wetenschappelijk verslag in over het onderzoek van de informatie over uit planten geëxtraheerde stoffen met meer dan één bestanddeel. In voorkomend geval kan het verslag vergezeld gaan van een wetgevingsvoorstel.
2. Uiterlijk op 11 december 2029 dient de Commissie bij het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité een evaluatieverslag in waarin wordt beoordeeld of de vereisten in de punten 3.1 en 3.2 van bijlage II inzake kinderveilige sluitingen en tastbare gevarenaanduidingen moeten worden uitgebreid tot andere gevarenklassen. Indien gerechtvaardigd door de resultaten van het verslag, handelt de Commissie in overeenstemming met artikel 53, lid 1.”
;
35)
aan artikel 61 worden de volgende leden toegevoegd:
“7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op 9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad (*3) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (*3) uiterlijk op 1 januari 2029.
”
(*3) Verordening (EU) 2024/2865 van het Europees Parlement en de Raad van 23 oktober 2024 tot wijziging van Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L, 2024/2865, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2865/oj)."
(*3) Verordening (EU) 2024/2865 van het Europees Parlement en de Raad van 23 oktober 2024 tot wijziging van Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L, 2024/2865, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2865/oj)."
;
36)
```

### eu-clp-amending-regulation-2024-2865 p-e8793fbbb9c412c4f7a2b92f (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

```text
bijlage I wordt gewijzigd overeenkomstig bijlage I bij deze verordening;
37)
bijlage II wordt gewijzigd overeenkomstig bijlage II bij deze verordening;
38)
bijlage VI wordt gewijzigd overeenkomstig bijlage III bij deze verordening;
39)
bijlage VIII wordt gewijzigd overeenkomstig bijlage IV bij deze verordening.
```

### eu-clp-amending-regulation-2024-2865 p-6d52d21cf001bf1fdaa63a06 (cited by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

```text
Artikel 2
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Artikel 1, punt 3, punt b), punten 4 tot en met 7, punt 12, punt a), punten 13 en 14, punt 15, punt a) en b), en punten 17, 18, 22, 23, 26 en 27, bijlage I, punten 4, 8, 10 en 11 en bijlage II zijn van toepassing met ingang van 1 juli 2026.
3. Artikel 1, punten 1 en 9, punt 15, punt c), en punt 24, punt b) en d), bijlage I, punten 2 en 3en bijlage IV zijn van toepassing met ingang van 1 januari 2027.
4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 30, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, artikel 42, lid 1, derde alinea, en artikel 48 van Verordening (EG) nr. 1272/2008, bijlage I, punten 1.2.1, 1.5.1.2 en 1.5.2.4.1, van Verordening (EG) nr. 1272/2008 en bijlage II, delen 3 en 5, van Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, punt 12, punt a), punten 13 en 14, punt 15, punt a) en b), punten 18 en 22, punt 23, punt a), en punt 26, bijlage I, punten 4, 8 en 10 en bijlage II van deze verordening.
5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 31, lid 3, artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage I, punt 1.2.1, bijlage VIII, deel A, punt 1, punt 2.1 en punt 2.4, eerste alinea, bijlage VIII, deel B, punt 1 en punt 3.1, derde alinea, punt 3.6, punt 3.7, eerste rij van tabel 3, punt 4.1, eerste alinea, bijlage VIII, deel C, de punten 1.2 en 1.4, en bijlage VIII, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, punt 15, punt c), punt 24, punt b) en d), bijlage I, punten 2 en 3, en bijlage IV van deze verordening.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 23 oktober 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
ZSIGMOND B. P.
(1) PB C 228 van 29.6.2023, blz. 121.
(2) Standpunt van het Europees Parlement van 23 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 14 oktober 2024.
(3) Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 (PB L 353 van 31.12.2008, blz. 1).
(4) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(5) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een eengemaakte markt voor digitale diensten en tot wijziging van Richtlijn 2000/31/EG (digitaledienstenverordening) (PB L 277 van 27.10.2022, blz. 1).
(6) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
```

### eu-clp-amending-regulation-2024-2865 p-a8589b7fbd805958edf1bbc0 (context by lk-d08befb2-7c2b-4ad4-98d2-9c0e87a04b1b)

```text
(7) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(8) Uitvoeringsverordening (EU) 2020/1435 van de Commissie van 9 oktober 2020 betreffende de verplichtingen van registranten om hun registraties uit hoofde van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) aan te passen (PB L 331 van 12.10.2020, blz. 24).
(9) Gedelegeerde Verordening (EU) 2023/707 van de Commissie van 19 december 2022 tot wijziging van Verordening (EG) nr. 1272/2008 wat betreft gevarenklassen en criteria voor de indeling, etikettering en verpakking van stoffen en mengsels (PB L 93 van 31.3.2023, blz. 7).
(10) Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad (PB L 309 van 24.11.2009, blz. 1).
(11) Gedelegeerde Verordening (EU) 2017/2100 van de Commissie van 4 september 2017 tot vaststelling van wetenschappelijke criteria voor het identificeren van hormoonontregelende eigenschappen overeenkomstig Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (PB L 301 van 17.11.2017, blz. 1).
(12) Verordening (EU) 2018/605 van de Commissie van 19 april 2018 tot wijziging van bijlage II bij Verordening (EG) nr. 1107/2009 met betrekking tot de vaststelling van wetenschappelijke criteria voor de vaststelling van hormoonontregelende eigenschappen (PB L 101 van 20.4.2018, blz. 33).
(13) Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad van 22 mei 2012 betreffende het op de markt aanbieden en het gebruik van biociden (PB L 167 van 27.6.2012, blz. 1).
(14) Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden (PB L 123 van 24.4.1998, blz. 1).
(15) Richtlijn 2010/63/EU van het Europees Parlement en de Raad van 22 september 2010 betreffende de bescherming van dieren die voor wetenschappelijke doeleinden worden gebruikt (PB L 276 van 20.10.2010, blz. 33).
BIJLAGE I
Deel 1 van bijlage I bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
1)
punt 1.1.1.3 wordt vervangen door:
“1.1.1.3.
Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.”;
2)
punt 1.2.1.4 wordt vervangen door:
“1.2.1.4.
De afmetingen van het etiket en van elk pictogram, alsook de lettergrootte, zijn als volgt:
Tabel 1.3
```

### eu-machinery-directive-2006-42 p-7eb5932ddcbf0dae8a0629f9 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
a)
de machine moet zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het werkstuk met de hand op een werkbank wordt gehouden, moet deze gedurende de bewerking voldoende stabiliteit voor het werkstuk bieden en mag zij de verplaatsing van het werkstuk niet hinderen;
b)
indien de machine gebruikt zou kunnen worden in omstandigheden waarin het gevaar van uitgeworpen werkstukken of delen daarvan bestaat, moet zij zodanig zijn ontworpen, gebouwd of uitgerust dat het uitwerpen wordt voorkomen of, indien dit niet mogelijk is, dat het uitgeworpen materiaal geen gevaar voor de bediener en/of de blootgestelde personen oplevert;
c)
de machine moet zijn uitgerust met automatische remmen die het werktuig binnen voldoende korte tijd tot stilstand brengen, wanneer gevaar voor contact met het werktuig bestaat terwijl dit vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine, moet deze zodanig zijn ontworpen en gebouwd dat het risico van ongewilde verwondingen wordt voorkomen of verminderd.
▼M2
2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN
2.4.1. Definitie
„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen ( 10 ).
2.4.2. Algemeen
De fabrikant van machines voor de toepassing van pesticiden of diens gemachtigde garandeert dat er een beoordeling wordt uitgevoerd van de risico’s van onopzettelijke blootstelling van het milieu aan pesticiden, in overeenstemming met de risicobeoordelings- en risicobeperkingsprocedure waarnaar wordt verwezen in punt 1 van de algemene beginselen.
Bij het ontwerp en de bouw van machines voor de toepassing van pesticiden moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu onopzettelijk wordt blootgesteld aan pesticiden.
Lekken moeten te allen tijde worden voorkomen.
2.4.3. Controles en monitoring
Het moet mogelijk zijn de toepassing van pesticiden vanaf de bedieningsplaats op een gemakkelijke en nauwkeurige manier te controleren, te monitoren en onmiddellijk stop te zetten.
2.4.4. Vullen en leegmaken
De machines moeten zodanig ontworpen en gebouwd zijn dat het nauwkeurig vullen met de noodzakelijke hoeveelheid pesticiden wordt vergemakkelijkt en gemakkelijk en volledig leegmaken is gewaarborgd, terwijl morsen van pesticide en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
```

### eu-machinery-directive-2006-42 p-34ccaa1c6d3a6e580c6718e7 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.5. Toepassing van pesticiden
2.4.5.1. Dosering
De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld.
2.4.5.2. Verspreiding, afzetting en drift van pesticiden
De machines moeten zodanig ontworpen en gebouwd zijn dat de pesticiden worden verspreid over de doelgebieden, zodat verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om na te gaan of de relevante onderdelen van de machines beantwoorden aan de in de punten 2.4.5.1 en 2.4.5.2 vermelde vereisten, moet de fabrikant of diens gemachtigde voor elk betrokken type machine passende tests uitvoeren of laten uitvoeren.
2.4.5.4. Verliezen tijdens stilstand
De machines moeten zodanig zijn ontworpen en gebouwd dat verlies van pesticide bij uitgeschakelde spuitfunctie wordt voorkomen.
2.4.6. Onderhoud
2.4.6.1. Schoonmaken
De machines moeten zodanig zijn ontworpen en gebouwd dat zij eenvoudig en grondig kunnen worden schoongemaakt zonder het milieu te verontreinigen.
2.4.6.2. Onderhoudsbeurten
De machines moeten zodanig zijn ontworpen en gebouwd dat de vervanging van versleten onderdelen wordt vergemakkelijkt, zonder het milieu te verontreinigen.
2.4.7. Controles
De nodige meetinstrumenten moeten op eenvoudige wijze op de machines kunnen worden bevestigd om de goede werking van de machine te kunnen controleren.
2.4.8. Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat het type en de maat ervan duidelijk kunnen worden vastgesteld.
2.4.9. Aanduiding van gebruikt pesticide
In voorkomend geval moeten de machines uitgerust zijn met een specifieke plaats waar de bediener de naam van het pesticide dat op dat moment in de machine zit, kan bevestigen.
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-7e8f0b6a9500190c8da4313d (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
de overbrenging van energie naar het ingedreven element plaatsvindt via een intermediair onderdeel dat het werktuig niet verlaat,
—
een beveiligingsinrichting de slag voorkomt indien de machine niet juist en met voldoende druk op het basismateriaal is geplaatst,
—
ongewenste inschakeling wordt voorkomen; indien nodig moeten op de beveiligings- en de bedieningsvoorziening een serie handelingen uitgevoerd worden om de slag teweeg te kunnen brengen,
—
onbedoelde inschakeling tijdens het verplaatsen of bij schokken wordt voorkomen,
—
de handelingen voor het laden en ontladen gemakkelijk en veilig kunnen worden uitgevoerd.
Indien nodig, moet het werktuig kunnen worden voorzien van splinterschermen, die door de fabrikant van de machine moeten worden verstrekt.
2.2.2.2. Gebruiksaanwijzing
De gebruiksaanwijzing moet de noodzakelijke aanwijzingen geven over:
—
gereedschappen en verwisselbare uitrustingsstukken die met de machine kunnen worden gebruikt,
—
passende bevestigings- of andere in te slagen elementen die met de machine kunnen worden gebruikt,
—
in voorkomend geval, de te gebruiken geschikte patronen.
2.3. MACHINES VOOR DE BEWERKING VAN HOUT EN MATERIALEN MET GELIJKAARDIGE FYSIEKE KENMERKEN
Machines voor de bewerking van hout en materialen met vergelijkbare fysieke kenmerken moeten aan de volgende regels voldoen:
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 4
Markttoezicht
▼M2
1.
De lidstaten treffen alle dienstige maatregelen om te waarborgen dat machines uitsluitend in de handel gebracht en/of in bedrijf gesteld kunnen worden indien zij voldoen aan de erop van toepassing zijnde bepalingen van de richtlijn en geen gevaar opleveren voor de veiligheid en de gezondheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, het milieu, wanneer zij op passende wijze worden geïnstalleerd en onderhouden en overeenkomstig hun bestemming of in redelijkerwijze voorzienbare omstandigheden worden gebruikt.
▼B
2.
De lidstaten treffen alle dienstige maatregelen om ervoor te zorgen dat niet voltooide machines uitsluitend in de handel kunnen worden gebracht indien zij voldoen aan de erop van toepassing zijnde bepalingen van deze richtlijn.
3.
Door de lidstaten worden autoriteiten gecreëerd of aangewezen die bevoegd zijn om te controleren of machines en niet voltooide machines met de leden 1 en 2 in overeenstemming zijn.
4.
De lidstaten stellen de taken, organisatie en bevoegdheden van de in lid 3 bedoelde bevoegde autoriteiten vast en stellen de Commissie en de andere lidstaten hiervan en van eventuele latere wijzigingen in kennis.
```

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 5
In de handel brengen en in bedrijf stellen
1.
De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:
a)
zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;
b)
zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;
c)
inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;
d)
de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;
e)
de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;
f)
overeenkomstig artikel 16 de CE-markering aanbrengen.
2.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld.
3.
De fabrikant of diens gemachtigde moet, ten behoeve van de in artikel 12 bedoelde procedure, beschikken over of toegang hebben tot de middelen die nodig zijn om zich ervan te vergewissen dat de machine voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage I.
```

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-17ee87b7c08941e625916232 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
02006L0042 — NL — 30.05.2026 — 006.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
RICHTLIJN 2006/42/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 17 mei 2006
betreffende machines en tot wijziging van Richtlijn 95/16/EG (herschikking)
(Voor de EER relevante tekst)
(PB L 157 van 9.6.2006, blz. 24)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 596/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 18 juni 2009
L 188
14
18.7.2009
►M2
RICHTLIJN 2009/127/EG VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
```

### eu-machinery-directive-2006-42 p-bf931c351657fab9e6221589 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
L 310
29
25.11.2009
►M3
VERORDENING (EU) Nr. 167/2013 VAN HET EUROPEES PARLEMENT EN DE RAAD van 5 februari 2013
L 60
1
2.3.2013
►M4
RICHTLIJN 2014/33/EU VAN HET EUROPEES PARLEMENT EN DE RAAD van 26 februari 2014
L 96
251
29.3.2014
►M5
VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019
L 198
241
25.7.2019
►M6
RICHTLIJN (EU) 2024/2749 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 26
Uitvoering
1.
De lidstaten stellen uiterlijk op 29 juni 2008 de bepalingen vast, die nodig zijn om aan deze richtlijn te voldoen, en maken deze bekend. Zij stellen de Commissie onverwijld in kennis van de tekst van deze bepalingen.
Zij passen die bepalingen toe met ingang van 29 december 2009.
Wanneer de lidstaten deze bepalingen aannemen, wordt in die bepalingen zelf of bij de officiële bekendmaking daarvan naar deze richtlijn verwezen. De regels voor deze verwijzing worden vastgesteld door de lidstaten.
2.
De lidstaten delen de Commissie de tekst van de bepalingen van intern recht mee die zij op het onder deze richtlijn vallende gebied vaststellen, alsmede een transponeringstabel waarin wordt aangegeven in welke nationale bepalingen de bepalingen van deze richtlijn zijn verwerkt.
```

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

### eu-clp-regulation-1272-2008 p-1a21edf7b5fa8e75da6b83c2 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 16
Indeling van stoffen die in de inventaris van indelingen en etiketteringen zijn opgenomen
1. Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen.
2. Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen.
TITEL III
VOORLICHTING OVER DE GEVAREN VIA HET ETIKET
HOOFDSTUK 1
Inhoud van het etiket
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (cited by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 18
Productidentificaties
1. Het etiket bevat gegevens aan de hand waarvan de stof of het mengsel kan worden geïdentificeerd (hierna „productidentificaties” genoemd).
Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening.
2. De productidentificatie van een stof bestaat ten minste uit het volgende:
a) indien de stof in bijlage VI, deel 3, is opgenomen, een naam en een identificatienummer zoals aldaar vermeld;
b) indien de stof niet in bijlage VI, deel 3, is opgenomen, maar wel in de inventaris van indelingen en etiketteringen, een naam en een identificatienummer zoals aldaar vermeld;
c) indien de stof noch in bijlage VI, deel 3, noch in de inventaris van indelingen en etiketteringen is opgenomen, het door de CAS toegekende nummer, hierna „CAS-nummer” genoemd, en de naam volgens de nomenclatuur van de IUPAC, hierna „IUPAC-nomenclatuur” genoemd, of het CAS-nummer en een andere internationale chemische naam of namen; of
d) indien er geen CAS-nummer beschikbaar is, de naam volgens de IUPAC-nomenclatuur of een andere internationale chemische naam of namen.
Indien de naam volgens de IUPAC-nomenclatuur meer dan 100 tekens lang is, mag een van de andere namen worden gebruikt (gangbare naam, handelsnaam, afkorting) als bedoeld in sectie 2.1.2 van bijlage VI van Verordening (EG) nr. 1907/2006, mits in de kennisgeving overeenkomstig artikel 40 de naam volgens de IUPAC-nomenclatuur en de gebruikte andere naam worden vermeld.
3. De productidentificatie van een mengsel bestaat uit:
a) de handelsnaam of de benaming van het mengsel, en
b) de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit (STOT) of aspiratiegevaar.
Indien op grond van het bepaalde onder b) een groot aantal chemische namen zou moeten worden vermeld, kan met vier chemische namen worden volstaan, tenzij meer dan vier namen nodig zijn om de aard en de ernst van de gevaren aan te geven.
Vermeld worden de chemische namen van de stoffen die in eerste instantie aanleiding geven tot de belangrijkste gezondheidsgevaren waarop de indeling en de gekozen bijbehorende gevarenaanduidingen gebaseerd zijn.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-c859798c1e2c414a4bada513 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
15) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
16) acuut gevaar voor het aquatisch milieu, categorie 1;
17) chronisch gevaar voor het aquatisch milieu, categorie 1 of 2.
De vrijstellingen van Richtlijn 75/324/EEG, op grond waarvan kleine pakketten van aërosolen niet als ontvlambaar hoeven te worden geëtiketteerd, is van toepassing op spuitbussen.
1.5.2.1.2. De voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën mogen uit de bij artikel 17 voorgeschreven etiketteringselementen worden weggelaten:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) ontvlambare gassen van categorie 2;
2) giftig voor de voortplanting; effecten op of via lactatie.
3) chronisch gevaar voor het aquatisch milieu, categorie 3 of 4.
1.5.2.1.3. ►M2 De pictogrammen, signaalwoorden, gevarenaanduidingen en voorzorgsmaatregelen die aan de volgende gevarencategorieën verbonden zijn, mogen uit de krachtens artikel 17 vereiste etiketteringselementen worden weggelaten: ◄
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) bijtend voor metalen.
1.5.2.2. Etikettering van oplosbare verpakkingen voor eenmalig gebruik
De bij artikel 17 voorgeschreven etiketteringselementen mogen van oplosbare verpakkingen voor eenmalig gebruik worden weggelaten:
a) bij oplosbare verpakkingen met een inhoud van ten hoogste 25 ml;
▼M2
b) wanneer de inhoud van de oplosbare verpakking in uitsluitend een of meer van de bij punt 1.5.2.1.1, onder b), 1.5.2.1.2, onder b), of 1.5.2.1.3, onder b), vermelde gevarencategorieën is ingedeeld, en
▼B
```

### eu-clp-regulation-1272-2008 p-c106d4462bde3b3b7daf2d45 (cited by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
c) wanneer de oplosbare verpakkingen in een buitenverpakking zit die volledig aan de eisen van artikel 17 voldoet.
1.5.2.3. Punt 1.5.2.2 is niet van toepassing op stoffen of mengsels die onder Richtlijn 91/414/EEG of Richtlijn 98/8/EG vallen.
▼M4
1.5.2.4. Etikettering van binnenverpakkingen met een totale inhoud van ten hoogste 10 ml
▼M37
1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b) de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) aspiratiegevaar;
viii) mutageniteit in geslachtscellen, alle categorieën;
ix) kankerverwekkendheid, alle categorieën;
x) voortplantingstoxiciteit, alle categorieën;
xi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.
```

### eu-clp-regulation-1272-2008 p-a2526581a2cfc5e15500786a (cited by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
▼M4
1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan. Indien meer dan twee pictogrammen zijn toegewezen, krijgen „GHS06” en „GHS08” voorrang op „GHS01” en „GHS05”.
1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen.
▼M37
1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.
▼B
2. DEEL 2: FYSISCHE GEVAREN
2.1. Ontplofbare stoffen
2.1.1. Definities
2.1.1.1. Onder de klasse ontplofbare stoffen vallen:
a) ontplofbare stoffen en mengsels;
b) ontplofbare voorwerpen, met uitzondering van apparatuur die ontplofbare stoffen of mengsels in zodanige hoeveelheid of van zodanige aard bevat dat onopzettelijke of accidentele ontsteking of inleiding ervan geen effecten buiten die apparatuur teweegbrengt door scherfwerking, brand, rook, warmte of lawaai; en tevens
▼M19
c) niet onder a) en b) hierboven vermelde stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
▼B
2.1.1.2. Voor de toepassing van deze verordening wordt verstaan onder:
„ontplofbare stoffen of mengsels”: vaste of vloeibare stoffen of mengsels van stoffen die als zodanig door een chemische reactie gassen kunnen ontwikkelen met een zodanige temperatuur en druk, en met zodanige snelheid dat schade aan de omgeving wordt toegebracht. Hieronder vallen ook pyrotechnische stoffen die geen gassen ontwikkelen;
„pyrotechnische stoffen of mengsels”: stoffen of mengsels van stoffen bestemd om als gevolg van niet-detonatieve, zichzelf onderhoudende exotherme chemische reacties een effect te veroorzaken in de vorm van warmte, licht, geluid, gas of rook of een combinatie daarvan;
„instabiele ontplofbare stoffen”: ontplofbare stoffen of mengsels die thermisch instabiel zijn en/of te gevoelig zijn om normaal te worden behandeld, vervoerd en gebruikt;
```

### eu-clp-regulation-1272-2008 p-af061e7486246415e5db77f0 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
„ontplofbare voorwerpen”: voorwerpen die een of meer ontplofbare stoffen of mengsels bevatten;
„pyrotechnische voorwerpen”: voorwerpen die een of meer pyrotechnische stoffen of mengsels bevatten;
„intentionele ontplofbare stoffen”: stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
2.1.2. Indelingscriteria
2.1.2.1. Stoffen, mengsels en voorwerpen van deze klasse worden als instabiele ontplofbare stoffen ingedeeld op basis van de flowchart in figuur 2.1.2. ►M4 De testmethoden staan beschreven in deel I van de UN RTDG, Manual of Tests and Criteria. ◄
2.1.2.2. Stoffen, mengsels en voorwerpen van deze klasse die niet als instabiele ontplofbare stof zijn ingedeeld, worden aan de hand van het soort gevaar dat zij opleveren in een van de volgende subklassen ingedeeld:
a) Subklasse 1.1 stoffen, mengsels en voorwerpen met gevaar voor massa-explosie (een massa-explosie is een explosie die vrijwel onmiddellijk nagenoeg de volledige aanwezige hoeveelheid treft);
b) Subklasse 1.2 stoffen, mengsels en voorwerpen met gevaar voor scherfwerking, maar zonder gevaar voor massa-explosie;
c) Subklasse 1.3 stoffen, mengsels en voorwerpen met gevaar voor brand en hetzij een gering gevaar voor luchtdrukwerking, hetzij een gering gevaar voor scherfwerking, of beide, maar zonder gevaar voor massa-explosie:
i) waarvan de verbranding aanzienlijke warmtestraling oplevert; of
ii) die een voor een uitbranden, waarbij een geringe luchtdruk- of scherfwerking, of beide, optreden;
d) Subklasse 1.4 stoffen, mengsels en voorwerpen die geen groot gevaar opleveren:
— stoffen, mengsels en voorwerpen die slechts een gering gevaar opleveren bij ontsteking of inleiding. De gevolgen blijven in hoofdzaak beperkt tot de verpakking en er valt geen scherfwerking van enige omvang of reikwijdte te verwachten. Een van buitenaf inwerkende brand mag niet leiden tot een vrijwel onmiddellijke ontploffing van nagenoeg de gehele inhoud van de verpakking;
e) Subklasse 1.5 zeer weinig gevoelige stoffen of mengsels met gevaar voor massa-explosie:
— stoffen en mengsels met gevaar voor massa-explosie, maar die zo weinig gevoelig zijn dat er onder normale omstandigheden een zeer geringe kans bestaat op inleiding of op de overgang van verbranding naar detonatie;
▼M19
f) Subklasse 1.6 extreem weinig gevoelige voorwerpen zonder gevaar voor massa-explosie:
— voorwerpen die voornamelijk extreem weinig gevoelige stoffen of mengsels bevatten;
— en een verwaarloosbare kans op een onbedoelde inleiding of voortplanting vertonen.
▼B
```

### eu-clp-amending-regulation-2024-2865 p-86896cc537a18963bd0a9ba2 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
1.2.1.6.2.
De binnenbladzijden van het uitvouwbare etiket bevatten alle in artikel 17, lid 1, bepaalde etiketteringselementen, met uitzondering van het gevarenpictogram en de leveranciersidentificatie, in elk van de op de voorpagina vermelde talen en gegroepeerd per taal, met gebruikmaking van de afkorting van de taal (landcode of taalcode).
1.2.1.6.3.
De achterpagina van het uitvouwbare etiket bevat alle etiketteringselementen die op de voorpagina worden vermeld, met uitzondering van de afkortingen voor de talen die in de binnenpagina’s worden gebruikt.”;
5)
het volgende punt wordt toegevoegd:
“1.3.7. Munitie
In het geval van munitie die een stof of mengsel is en die door een vuurwapen wordt afgeschoten, mogen de etiketteringselementen op de tussenverpakking worden aangebracht in plaats van op de binnenverpakking, of, indien er geen tussenverpakking is, op de buitenverpakking.”;
6)
de titel van punt 1.5.1 wordt vervangen door:
“1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1 ”;
7)
punt 1.5.1.1 wordt vervangen door:
“1.5.1.1.
Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.”;
8)
punt 1.5.1.2 wordt vervangen door:
“1.5.1.2.
Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.”;
9)
```

### eu-clp-amending-regulation-2024-2865 p-aba26ade3d73dcc6e97f1073 (cited by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
de titel van punt 1.5.2 wordt vervangen door:
“1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2 ”;
10)
punt 1.5.2.4.1 wordt vervangen door:
“1.5.2.4.1.
De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a)
de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b)
de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i)
acute toxiciteit, alle categorieën;
ii)
specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii)
specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv)
huidcorrosie, categorie 1, alle subcategorieën;
v)
ernstig oogletsel, categorie 1;
```

### eu-clp-amending-regulation-2024-2865 p-f18e773a77747da7872d898c (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

```text
vi)
sensibilisatie van de luchtwegen, alle categorieën;
vii)
aspiratiegevaar;
viii)
mutageniteit in geslachtscellen, alle categorieën;
ix)
kankerverwekkendheid, alle categorieën;
x)
voortplantingstoxiciteit, alle categorieën;
xi)
hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c)
de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.”;
11)
het volgende punt wordt toegevoegd:
“1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.”.
BIJLAGE II
Bijlage II bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017, lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018, lk-e8267430-b738-4d73-8885-4a9ba23be7f3; excerpt; retrieve the complete passage with source.passages)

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

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
►C16 | Rectificatie, PB L 90529, 25.6.2025, blz. 1 (2024/2865)
►C17 | Rectificatie, PB L 90734, 22.9.2025, blz. 1 (2024/1972024/197)
▼B
▼C8
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 2008
betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006
▼B
(Voor de EER relevante tekst)
TITEL I
ALGEMENE ASPECTEN
```

### eu-clp-regulation-1272-2008 p-cd0ed5b48853f9812d028a62 (cited by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 1
Doel en toepassingsgebied
1. Deze verordening heeft ten doel een hoog niveau van bescherming van de gezondheid van de mens en het milieu alsmede het vrije verkeer van stoffen, mengsels en voorwerpen als bedoeld in artikel 4, lid 8, te waarborgen door:
a) de criteria voor de indeling van stoffen en mengsels en de voorschriften voor de etikettering en verpakking van gevaarlijke stoffen en mengsels te harmoniseren;
b) te voorzien in de verplichting voor:
i) fabrikanten, importeurs en downstreamgebruikers om in de handel gebrachte stoffen en mengsels in te delen;
ii) leveranciers om in de handel gebrachte verpakte stoffen en mengsels te etiketteren en te verpakken;
iii) fabrikanten, producenten van voorwerpen en importeurs om de niet in de handel verkrijgbare stoffen die onder de registratie- of aanmeldingsplicht van Verordening (EG) nr. 1907/2006 vallen, in te delen;
c) te voorzien in de verplichtingen voor fabrikanten en importeurs van stoffen om de indelingen en etiketteringselementen die niet als onderdeel van de registratie overeenkomstig Verordening (EG) nr. 1907/2006 bij het Agentschap zijn ingediend aan het Agentschap te melden;
d) in bijlage VI, deel 3, een lijst van stoffen met op Gemeenschapsniveau geharmoniseerde indelingen en etiketteringselementen op te stellen;
e) een inventaris van indelingen en etiketteringen van stoffen op te stellen, die bestaat uit alle meldingen, indieningen en geharmoniseerde indelingen en etiketteringselementen als bedoeld onder c) en d).
2. Deze verordening is niet van toepassing op:
a) radioactieve stoffen en mengsels die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b) stoffen en mengsels die onder douanetoezicht vallen, voor zover zij niet worden bewerkt of verwerkt, en die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c) niet-geïsoleerde tussenproducten;
d) stoffen en mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling die niet in de handel verkrijgbaar zijn, voor zover zij onder gecontroleerde omstandigheden worden gebruikt overeenkomstig de communautaire wetgeving inzake de arbeidsplaats en het milieu.
3. Afvalstoffen als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad van 5 april 2006 betreffende afvalstoffen ( 2 ) zijn geen stof, mengsel of voorwerp in de zin van artikel 2 van deze verordening.
4. De lidstaten kunnen in specifieke gevallen bepaalde stoffen of mengsels van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van defensie.
5. Deze verordening is niet van toepassing op de volgende voor de eindgebruiker bestemde stoffen en preparaten in afgewerkte vorm:
a) geneesmiddelen zoals gedefinieerd in Richtlijn 2001/83/EG;
```

### eu-clp-regulation-1272-2008 p-d1a2936f6e929413b25e034a (cited by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
b) geneesmiddelen voor diergeneeskundig gebruik zoals gedefinieerd in Richtlijn 2001/82/EG;
c) cosmetische producten zoals gedefinieerd in Richtlijn 76/768/EEG;
d) medische hulpmiddelen zoals gedefinieerd in de Richtlijnen 90/385/EEG en 93/42/EEG, die invasief zijn of in direct contact komen met het lichaam, en in Richtlijn 98/79/EG;
e) levensmiddelen of diervoeders zoals gedefinieerd in Verordening (EG) nr. 178/2002, mede bij gebruik:
i) als levensmiddelenadditief in waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii) als aroma in levensmiddelen dat binnen het toepassingsgebied van Richtlijn 88/388/EG en Beschikking 1999/217/EG valt;
iii) als toevoegingsmiddel voor diervoeding dat binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv) in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
6. Behalve waar artikel 33 van toepassing is, geldt deze verordening niet voor het vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (context by lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```


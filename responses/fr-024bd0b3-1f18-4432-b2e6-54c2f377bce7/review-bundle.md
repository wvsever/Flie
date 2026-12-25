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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d

- inputSha256: `761ccab0d0454c1a018c6960b437613b56e97b813fd7e95bd108186b8d374197`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-59e4bc9ea01839efa611a6c2 (context), civil-code-1804-contracts-part/p-292950b6f91e0a4ce60a5e7d (cited), civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (cited), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d","kind":"deadline","title":"Hidden-defect action in a sale (old Civil Code arts. 1648 and 1649): the buyer must bring the action based on redhibitory defects within a short time, depending on the nature of the defects and the customs of the place where the sale was made; the action is not available for sales by judicial authority","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-292950b6f91e0a4ce60a5e7d","quote":"De rechtsvordering op grond van koopvernietigende gebreken moet door de koper worden ingesteld binnen een korte tijd, al naar de aard van de koopvernietigende gebreken en de gebruiken van de plaats waar de koop gesloten is."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-f5a1cbd5de4c265b3112fa72","quote":"Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1605 tot 1649;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The buyer bringing the action based on redhibitory (hidden) defects.","evidenceIds":["e1"]},"action":{"text":"Brings the action within a short time.","evidenceIds":["e1"]},"exceptions":[{"text":"The action cannot be brought for sales made by judicial authority (art. 1649).","evidenceIds":["e2"]}],"timing":[{"text":"The buyer must bring the action within a short time, depending on the nature of the defects and the customs of the place where the sale was made.","evidenceIds":["e1"]},{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"limitations":["Research package rq-2b7437ab378f812c494891bf4ca85c31 and rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Passages p-292950b6f91e0a4ce60a5e7d (art. 1648) and p-f5a1cbd5de4c265b3112fa72 (art. 1649).","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; later amendments other than the Act of 22 July 2026 were not searched. The currency entry relies on that Act (civil-code-book-7-act-2026, Justel text): art. 45, 6°, repeals arts. 1605 to 1649 (art. 45 lists the repealed articles item by item, not one range from 1582 to 1688; art. 1595, for example, is not listed).","The 'short time' is not a fixed number of days; when it starts and how courts measure it is case law not researched here. The warranty is lk-224c1701-d941-41e8-a171-5c97da768b9d and the remedies lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490 and lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1. For consumer sales the conformity rules of arts. 1649bis to 1649octies apply first, and art. 1649quater § 5 makes the hidden-defect rules apply after those periods (lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd). Case law on how the rules are applied was not researched.","For Flie: when a company finds a defect in materials it bought, the discovery date and the date the supplier was told can matter; Flie could let the office record them on a site or work order, without judging whether the time was short enough.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-9db876a9-04bf-4bee-8904-f39fead8f0bb, which joined separate rules; this record keeps the short-time action (art. 1648) and adds the art. 1649 exclusion and the art. 49 transitional rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db876a9-04bf-4bee-8904-f39fead8f0bb","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1807-09-13","evidenceIds":["e9"],"note":"Start date that the archived Justel header gives for this part of the old Civil Code. The quoted articles carry no amendment mark in the archived text, and art. 45, 6°, of the Act of 22 July 2026 names no amending act for the repealed range, unlike for amended articles. The Code itself dates from 1804, so the rule may have applied earlier; the Act that set the official Dutch wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the articles are repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise they keep applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3","e4","e5"],"note":"Art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code, and so arts. 1648 and 1649. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e10","e11"]}],"verifiedOn":"2026-12-24"}}
```

## lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd

- inputSha256: `fc3f9342ea574c050edc01b215c88b396ffd8921b27af3d284afe07a240f1ac9`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-21fd11cd0aef059717939bdf (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (cited), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-780b8d2593fd5bcd9b01ba19 (context), civil-code-book-7-act-2026/p-66a29535d176f1bf54f81d3a (cited), civil-code-book-7-act-2026/p-30d5905b977c2bb2624577ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd","kind":"obligation","title":"Consumer sales of goods (old Civil Code art. 1649quater § 1, scope in art. 1649bis): a seller acting for business purposes is liable to a consumer for any lack of conformity that exists at delivery of consumer goods and appears within two years of delivery; the period is suspended during repair, replacement or settlement talks; for second-hand goods a shorter period of at least one year may be agreed if the consumer is clearly informed; after the period the hidden-defect rules apply","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"gegevensdragers die uitsluitend als drager van digitale inhoud dienen;"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"goederen die executoriaal of anderszins gerechtelijk worden verkocht;"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De verkoper is jegens de consument aansprakelijk voor elk conformiteitsgebrek dat bestaat bij de levering van de consumptiegoederen en dat zich manifesteert binnen een termijn van twee jaar te rekenen vanaf voornoemde levering."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De termijnen bedoeld in het eerste en tweede lid worden opgeschort]1 tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van onderhandelingen tussen de verkoper en de consument met het oog op een minnelijke schikking."},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"kunnen de verkoper en de consument voor de tweedehandsgoederen een kortere termijn overeenkomen zonder dat die termijn korter dan ��n jaar mag zijn.\nDe verkoper informeert de consument op duidelijke en ondubbelzinnige wijze over deze kortere termijn. Wanneer dit niet het geval is, is naargelang van het geval de in het eerste of tweede lid bedoelde termijn van toepassing. De bewijslast van deze verplichting rust op de verkoper."},{"id":"e12","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De bepalingen in dit hoofdstuk met betrekking tot de vrijwaring voor de verborgen gebreken van de verkochte zaak zijn van toepassing [1 na het verstrijken van de termijnen bedoeld in paragraaf 1]1."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e19","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"(1)<W 2022-03-20/05, art. 3, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e20","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"(1)<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-66a29535d176f1bf54f81d3a","quote":"Als de koper kiest voor herstelling van een consumptiegoed, wordt de in de eerste zin bedoelde vrijwaringstermijn eenmaal met een jaar verlengd."},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e23","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e24","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller, natural or legal person, acting for its trade, business, craft or professional purposes, selling consumer goods (movable tangible things) to a consumer, a natural person acting outside such purposes.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Is liable to the consumer for any lack of conformity that exists at delivery and appears within two years of delivery.","evidenceIds":["e9"]},"conditions":[{"text":"Scope (art. 1649bis § 2): the section applies to contracts for the sale of consumer goods between a consumer and a seller; contracts for the supply of consumer goods still to be manufactured or produced are also treated as sales.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"For second-hand goods seller and consumer may agree a shorter period of not less than one year; the seller must inform the consumer of it clearly and unambiguously and bears the burden of proving it did, failing which the normal period applies (§ 1).","evidenceIds":["e11"]},{"text":"The section (arts. 1649bis to 1649octies) does not apply to goods sold by execution or otherwise by judicial authority, to contracts for the supply of digital content or digital services (subject to art. 1649bis § 2, second paragraph), or to tangible media serving only as carriers of digital content (art. 1649bis § 3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Two years from delivery for the lack of conformity to appear; the periods are suspended during the time needed for repair or replacement and during negotiations between seller and consumer towards an amicable settlement (§ 1).","evidenceIds":["e9","e10"]},{"text":"Since 3 October 2026 the two-year period is extended once by one year if the buyer chooses repair (sentence inserted in § 1 by art. 14 of the Act of 22 July 2026, in force on the tenth day after publication on 23 September 2026; separate record lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff).","evidenceIds":["e21","e22","e15"]},{"text":"After the periods of § 1 expire, the provisions of this chapter on the warranty against hidden defects apply (§ 5).","evidenceIds":["e12"]},{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 7°, of the Act of 22 July 2026 repeals these articles; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-408a2115709d8832aecb3210, p-9e3c6add11779a780a5daded, p-4a107b53078fd8ccf80a411e; art. 1649octies (p-47892035ea1b77ca16f1c3a8) read with them.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the Justel markers of arts. 1649bis, 1649quater and 1649octies name only the Acts of 20 March 2022 and 21 February 2024 as later amendments; other amendments, apart from the Act of 22 July 2026 (civil-code-book-7-act-2026, Dutch Justel text), were not searched. The archived consolidation predates art. 14 of the Act of 22 July 2026, which inserts in § 1 a one-year extension of the period when the buyer chooses repair, in force since 3 October 2026 (art. 50, second paragraph); that rule is lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff.","Under art. 49 of the Act of 22 July 2026 (p-9b050d20d4c883a5b70e6267) the previous rules keep applying, unless the parties agree otherwise, to earlier contracts; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2; see lk-497125e0-792d-49f8-a72c-2a30b604658e).","The presumption that a defect appearing within two years existed at delivery (§ 4) is lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8; the nullity of clauses that reduce the consumer's rights (art. 1649octies) is lk-65fc2123-f23e-431f-96ef-4e1dd3700d89. The consumer's two-month notification duty (§ 2) is lk-bfde2f09-b798-408c-8e1f-4b4e77138f17 and the one-year limitation of the consumer's action (§ 3) is lk-434abf3e-0498-4e96-918e-ff1288424a9b; the remedies are in art. 1649quinquies (lk-8be934ec-c61b-4500-b155-87346c701919 and lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65).","Rules for animals and goods with digital elements in the same articles are omitted. Whether a contract in which a contractor supplies and installs goods (for example a boiler or windows) is a sale under this section or a contract for works is not settled by the text and was not researched; Book 7 (lk-f55fc324-e960-438a-96dc-a22cc6045f67) addresses that classification for the future.","For Flie: if a company sells goods to private customers, the delivery date per item could be recorded so the office sees the two-year period; Flie must not decide whether a defect is covered.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-50a8bda0-117e-4e44-b703-1c628db46659, which joined the § 1 liability with the § 4 presumption and the art. 1649octies nullity; this record keeps the § 1 liability with its suspension, second-hand rule, scope exclusions and the § 5 hidden-defect fallback, and adds the art. 45, 7°, repeal and art. 49 transition of the Act of 22 July 2026."],"relationships":[{"type":"SPLIT_FROM","target":"lk-50a8bda0-117e-4e44-b703-1c628db46659","evidenceIds":["e9","e10","e11"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-06-01","evidenceIds":["e19","e20"],"note":"Start of the wording quoted in this record: the Act of 20 March 2022 replaced the quoted parts of art. 1649bis and changed art. 1649quater §§ 1 and 5. The changes of 1 May 2024 (Act of 21 February 2024) concern animals and are not quoted. The one-year extension on repair started later, on 3 October 2026, as stated in timing. The start date comes from the Justel footnotes; the Act of 20 March 2022 itself, with any transitional rule for contracts concluded before that date, is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e13","e14","e15"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649quater. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e17","e18","e23","e24"]}],"verifiedOn":"2026-12-24"}}
```

## lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1

- inputSha256: `c2ae0b6eb814cafe393d4b020bd51285b91090001cc3fd5d0bb6048388d1585a`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-ee4f90474f0f05cd16c10117 (context), civil-code-1804-contracts-part/p-623dcaf8e4bad772b3ed85a0 (cited), civil-code-1804-contracts-part/p-9597aa04ec2cf0f59afdbcb6 (context), civil-code-1804-contracts-part/p-292950b6f91e0a4ce60a5e7d (context), civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (cited), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-7399f8cae189ba95a72db54e (context), civil-code-1804-contracts-part/p-59e4bc9ea01839efa611a6c2 (cited), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1","kind":"obligation","title":"Loss of a thing with hidden defects (old Civil Code art. 1647): if the defective thing perished because of its poor quality, the loss is the seller's, which must repay the price and the other damages of arts. 1645 and 1646; loss caused by accident is the buyer's","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-623dcaf8e4bad772b3ed85a0","quote":"De verkoper is gehouden tot vrijwaring voor de verborgen gebreken van de verkochte zaak, die deze ongeschikt maken tot het gebruik waartoe men ze bestemt, of die dit gebruik zodanig verminderen dat de koper, indien hij de gebreken gekend had, de zaak niet of slechts voor een mindere prijs zou hebben gekocht."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-f5a1cbd5de4c265b3112fa72","quote":"Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1605 tot 1649;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-59e4bc9ea01839efa611a6c2","quote":"Indien de zaak welke gebreken had, is teniet gegaan ten gevolge van haar slechte hoedanigheid, is het verlies voor rekening van de verkoper"},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-59e4bc9ea01839efa611a6c2","quote":"die jegens de koper gehouden is tot teruggave van de prijs, en tot de overige schadevergoedingen in de twee vorige artikelen bepaald."},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-59e4bc9ea01839efa611a6c2","quote":"Maar het verlies door toeval veroorzaakt is voor rekening van de koper."},{"id":"e12","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The seller bound by the warranty against hidden defects of arts. 1641 and 1643, and the buyer.","evidenceIds":["e1","e9","e11"]},"action":{"text":"Bears the loss of a defective thing that perished because of its poor quality, and repays the buyer the price and the other damages of arts. 1645 and 1646.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Scope: the seller's warranty against hidden defects that make the thing unfit for its intended use, or reduce that use so much that the buyer would not have bought it or would have paid less had it known (art. 1641).","evidenceIds":["e1"]},{"text":"The thing had defects and has perished as a result of its poor quality.","evidenceIds":["e9"]}],"exceptions":[{"text":"The hidden-defect action cannot be brought for sales made by judicial authority (art. 1649).","evidenceIds":["e2"]},{"text":"Loss caused by accident is borne by the buyer.","evidenceIds":["e11"]}],"timing":[{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 6°, of the Act of 22 July 2026 repeals these articles; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"quantities":[{"text":"The seller repays the price and the other damages set by the two previous articles (arts. 1645 and 1646), which depend on whether it knew the defects.","evidenceIds":["e10"]}],"limitations":["Research package rq-2b7437ab378f812c494891bf4ca85c31 and rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Passage p-59e4bc9ea01839efa611a6c2 (art. 1647) read with arts. 1641, 1645, 1646 and 1649.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). Not the Official Gazette text; later amendments other than the Act of 22 July 2026 were not searched. The currency entry relies on that Act (civil-code-book-7-act-2026, Justel text): art. 45, 6°, repeals arts. 1605 to 1649 (art. 45 lists the repealed articles item by item, not one range from 1582 to 1688).","Under art. 49 of the Act of 22 July 2026 (p-9b050d20d4c883a5b70e6267) the previous rules keep applying, unless the parties agree otherwise, to earlier contracts; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2; see lk-497125e0-792d-49f8-a72c-2a30b604658e).","The warranty itself and its exceptions are lk-224c1701-d941-41e8-a171-5c97da768b9d; the short-time action is lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d. For consumer sales the conformity rules of arts. 1649bis to 1649octies apply first, and art. 1649quater § 5 makes the hidden-defect rules apply after those periods (lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd). Case law on how the rules are applied was not researched.","The extent of the other damages depends on the seller's knowledge (arts. 1645-1646, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490); the buyer's choice of art. 1644 is lk-23480106-5ed8-4d56-b839-ffc4b7dc1708. The text does not say how poor quality is distinguished from accident; case law was not researched.","For Flie: Flie must not decide who bears the loss of defective materials.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-9b90c3bf-9c24-4d03-bce0-ee31de95d513, which joined the buyer's choice of art. 1644, the knowledge-dependent extent of arts. 1645-1646 and the risk-of-loss rule of art. 1647; this record keeps the risk-of-loss rule of art. 1647."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9b90c3bf-9c24-4d03-bce0-ee31de95d513","evidenceIds":["e9","e10","e11"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1807-09-13","evidenceIds":["e12"],"note":"Start date that the archived Justel header gives for this part of the old Civil Code. The quoted articles carry no amendment mark in the archived text, and art. 45, 6°, of the Act of 22 July 2026 names no amending act for the repealed range, unlike for amended articles. The Code itself dates from 1804, so the rule may have applied earlier; the Act that set the official Dutch wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the articles are repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise they keep applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3","e4","e5"],"note":"Art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code, and so art. 1647, with arts. 1641 and 1649. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e13","e14"]}],"verifiedOn":"2026-12-24"}}
```

## lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055

- inputSha256: `6a4512ab84511cf5cf7a061b793f77fb12981577e311fe0b082e3b03a264c9e5`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-91c534f81de38ea1aa72b518 (context), civil-code-1804-contracts-part/p-d872f15e2b2628863313ef09 (cited), civil-code-1804-contracts-part/p-56e21e2127e22ed8341fd425 (cited), civil-code-1804-contracts-part/p-f208910214cc3ef32e286658 (cited), civil-code-1804-contracts-part/p-d9530761b156a2f24d8f3c50 (cited), civil-code-1804-contracts-part/p-a1e9271c25e573f8b45a5246 (context), breyne-act-1971/p-0549f9299589f1bf87a57022 (context), breyne-act-1971/p-4fb711a528114bb9444149a7 (cited), breyne-act-1971/p-1cc5e41917dfb4da8ba2740f (context), breyne-act-1971/p-18143fe42df5f27ac2187dfc (context), breyne-act-1971/p-6a3d7c7fdb10138a76c7fa19 (cited), breyne-act-1971/p-c3743f1c103f2d0f3757c0c3 (cited), breyne-act-1971/p-35878eea666dbbce4cb2c91c (cited), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (context), civil-code-book-7-act-2026/p-51027582bc5fd5cd18d441bc (cited), civil-code-book-7-act-2026/p-fd94fc2e8c3b7464c42aacc3 (context), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055","kind":"financial","title":"Risk of loss before delivery in a contract for works (old Civil Code arts. 1787-1790): a worker who also supplies the material bears the loss if the work perishes in any way before delivery, unless the client was in default of taking delivery; a worker who supplies only labour is liable only for fault, but if the work perishes before acceptance, even without fault and without the client being in default of approving it, the worker cannot claim wages unless the loss was caused by a defect in the material","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-d872f15e2b2628863313ef09","quote":"Wanneer men iemand belast met het maken van een werk, kan men overeenkomen dat hij alleen zijn arbeid of zijn diensten, ofwel dat hij ook de stof zal verstrekken."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-56e21e2127e22ed8341fd425","quote":"Ingeval de werkman de stof verstrekt en de zaak op welke wijze ook teniet gaat voordat zij geleverd is, komt het verlies voor rekening van de werkman"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-56e21e2127e22ed8341fd425","quote":"tenzij de opdrachtgever in gebreke was om de zaak te ontvangen."},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-f208910214cc3ef32e286658","quote":"Ingeval de werkman alleen zijn arbeid of zijn diensten verstrekt en de zaak teniet gaat, is hij slechts voor zijn schuld aansprakelijk."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-d9530761b156a2f24d8f3c50","quote":"Indien, in het geval van het vorige artikel, de zaak teniet gaat, zelfs buiten enige schuld van de werkman, voordat het werk ontvangen is en zonder dat de opdrachtgever in gebreke was het werk goed te keuren, kan de werkman geen aanspraak maken op loon"},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-d9530761b156a2f24d8f3c50","quote":"tenzij de zaak is teniet gegaan door een gebrek in de stof."},{"id":"e7","sourceId":"breyne-act-1971","passageId":"p-4fb711a528114bb9444149a7","quote":"Zowel in geval van een verkoop als van een aannemingscontract kan echter het risico naar de bepalingen van de artikelen 1788 en 1789 van het Burgerlijk Wetboek, niet overgaan"},{"id":"e8","sourceId":"breyne-act-1971","passageId":"p-4fb711a528114bb9444149a7","quote":"de voorlopige oplevering van de werken of, indien het een appartement betreft,"},{"id":"e9","sourceId":"breyne-act-1971","passageId":"p-4fb711a528114bb9444149a7","quote":"de voorlopige oplevering van de gedeelten voor privatief gebruik."},{"id":"e10","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"Deze wet is toepasselijk op iedere overeenkomst tot eigendomsovergang van een te bouwen of in aanbouw zijnde huis of appartement, alsmede op iedere overeenkomst waarbij de verbintenis wordt aangegaan om een zodanig onroerend goed te bouwen, te doen bouwen of te verschaffen, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is"},{"id":"e11","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"Deze wet is ook van toepassing op iedere overeenkomst tot eigendomsovergang waarbij de verbintenis wordt aangegaan een huis of appartement, bestemd tot huisvesting of tot beroepsdoeleinden en huisvestig, te verbouwen of uit te breiden"},{"id":"e12","sourceId":"breyne-act-1971","passageId":"p-35878eea666dbbce4cb2c91c","quote":"De overeenkomsten bedoeld in artikel 1 vallen onder de bepalingen van het Burgerlijk Wetboek betreffende de koop of de huur van werk en van diensten ingevolge bestekken en aannemingen, behoudens de afwijkingen bij deze wet bepaald."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"In het oud Burgerlijk Wetboek worden de volgende artikelen opgeheven:"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"de artikelen 1787 tot 1797;"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-51027582bc5fd5cd18d441bc","quote":"In artikel 5 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen worden de woorden \"1788 en 1789\" vervangen door de woorden \"7.4.24 en 7.4.25\"."},{"id":"e23","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"waarbij de totale prijs van de verbouwings- of uitbreidingswerken hoger is dan het minimumbedrag waarvan de berekeningsmodaliteiten zullen bepaald worden door de Koning"},{"id":"e24","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Deze wet is niet toepasselijk op de overeenkomsten aangegaan door"},{"id":"e25","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"de regionale Huisvestings- en Landmaatschappijen en hun erkende maatschappijen;"},{"id":"e26","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"de gemeenten en de intercommunale verenigingen;"},{"id":"e27","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"een verkrijger of een opdrachtgever wiens geregelde werkzaamheid erin bestaat huizen of appartementen op te richten of te laten oprichten om ze onder bezwarende titel te vervreemden"},{"id":"e28","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Deze wet is evenmin van toepassing op overeenkomsten die een studieopdracht tot voorwerp hebben met betrekking tot werken vermeld in artikel 1"},{"id":"e29","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"<W 1993-05-03/36, art. 1, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e30","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"<W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e31","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"}],"actor":{"text":"The worker or contractor ('werkman') engaged to make a work, either supplying only labour or services, or also supplying the material.","evidenceIds":["e1"]},"action":{"text":"Bears the loss of the work that perishes before delivery when it supplied the material; when it supplied only labour it is liable only for its fault, but loses its claim to wages if the work perishes before acceptance.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"Material supplied by the worker: the work perishes, in any way, before it is delivered.","evidenceIds":["e2"]},{"text":"Labour only: the work perishes before it has been accepted ('ontvangen'), even without the worker's fault, and the client was not in default of approving it.","evidenceIds":["e5"]}],"exceptions":[{"text":"Material supplied by the worker: the loss is not the worker's if the client was in default of taking delivery.","evidenceIds":["e3"]},{"text":"Labour only: the worker keeps its claim to wages if the work perished because of a defect in the material.","evidenceIds":["e6"]},{"text":"Breyne Act (Act of 9 July 1971, art. 5, second paragraph): for a sale or a works contract within that Act's scope, the risk under arts. 1788 and 1789 cannot pass before the provisional acceptance of the works or, for an apartment, before the provisional acceptance of the parts for private use. Scope (art. 1): first paragraph, every contract transferring ownership of a house or apartment to be built or under construction, and every contract committing a party to build, have built or provide such a dwelling, where it is intended for housing or for housing and professional use and the buyer or client must make one or more payments before the building is completed; second paragraph, only a contract transferring ownership that includes a commitment to renovate or extend such a house or apartment, where the total price of the renovation or extension works exceeds a minimum whose calculation the King sets (not read here) and the buyer or client must make one or more payments before those works are completed. A works contract to renovate or extend that does not transfer ownership is therefore not covered by the second paragraph. Art. 2 excludes contracts made by the regional housing companies and their recognised companies, by municipalities and intermunicipal associations, and by a buyer or client whose regular activity is building or having built houses or apartments to sell them for consideration, as well as, under conditions, contracts for a study assignment concerning works referred to in art. 1. Art. 3 makes the Civil Code apply to the art. 1 contracts subject to the Breyne Act's derogations. Whether a given contract falls within the Breyne Act is not decided here.","evidenceIds":["e7","e8","e9","e10","e11","e23","e24","e25","e26","e27","e28","e12"]}],"timing":[{"text":"The rules govern the period before delivery (material supplied) or before acceptance of the work (labour only).","evidenceIds":["e2","e5"]},{"text":"Repeal and transition: art. 45, 48°, of the Act of 22 July 2026 repeals old Civil Code arts. 1787 to 1797; that Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication (1 September 2027), the early commencement covering only its arts. 6, 8, 11, 14 and 15. Under its art. 49, Book 7 applies to legal acts and facts after that date, but unless the parties agreed otherwise the previous rules (these articles) keep applying to the future effects of earlier legal acts and facts and to later acts and facts concerning an obligation that arose from an earlier act or fact. Arts. 1787 to 1790 are therefore in force on 16 December 2026.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"From 1 September 2027, art. 41 of the Act of 22 July 2026 (not among the early-commencing articles) replaces the reference in Breyne Act art. 5 to arts. 1788 and 1789 by arts. 7.4.24 and 7.4.25 of the Civil Code; the content of those Book 7 articles was not read for this record.","evidenceIds":["e22","e15","e16"]}],"limitations":["Research package rq-24da556d7282318174c7155c827009eb (civil-code-1804-contracts-part). Assigned passages p-56e21e2127e22ed8341fd425, p-d9530761b156a2f24d8f3c50; neighbouring arts. 1787 (p-d872f15e2b2628863313ef09) and 1789 (p-f208910214cc3ef32e286658) cited because art. 1790 refers to 'het vorige artikel'.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text. Force on 16 December 2026 follows from the Act of 22 July 2026 (repeal only from 1 September 2027, with the art. 49 transition, see timing); no other amendment of arts. 1787 to 1790 was found in the archived texts.","The repeal of arts. 1787 to 1799 (art. 45, 48° to 50°, of the Act of 22 July 2026), its commencement (art. 50) and the transitional rule (art. 49) were verified in the archived Act (civil-code-book-7-act-2026) and are stated in timing; the archived old Civil Code consolidation (text updated to 28 May 2024) does not show the repeal. The archived Breyne Act consolidation (text updated to 21 March 2024) lists the Act of 22 July 2026 as amending its arts. 5 and 6 but does not yet show the new wording.","Who owns the materials incorporated into a building on the client's land, and whether parties agreed another risk allocation, can change the outcome; contract terms, insurance (for example all-risks site insurance) and case law were not researched. Art. 1791 (acceptance in parts for work by the piece or measure, p-a1e9271c25e573f8b45a5246) was read as context only.","Not split: art. 1788 (material supplied) and arts. 1789-1790 (labour only) are the two branches, chosen by who supplies the material, of one rule on who bears the loss of a work that perishes before delivery or acceptance; they are repealed together by art. 45, 48°, of the Act of 22 July 2026, and the Breyne Act art. 5 derogation applies to both arts. 1788 and 1789. Book 7 replaces them with separate arts. 7.4.24 and 7.4.25 (not read for this record).","For Flie: the dates of delivery and acceptance of a work order matter for who bears a loss; Flie could record them as facts entered by the office, without deciding who bears a loss.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-10-01","evidenceIds":["e29","e30","e31"],"note":"Latest start among the parts stated here: the Breyne Act scope in the exception (art. 1, second paragraph, and parts of art. 2) has its present wording since 1 October 1993, per the Justel notes to those articles. The main rule of arts. 1787 to 1790 is older: the Justel header of the old Civil Code gives 13 September 1807 and the articles carry no amendment mark. So the main rule also applied before 1 October 1993."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the articles are repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise they keep applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e14","e15","e17"],"note":"Art. 45, 48°, of the Act of 22 July 2026 repeals arts. 1787 to 1797 of the old Civil Code, and so arts. 1787 to 1790. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e18","e19","e20","e21"]}],"verifiedOn":"2026-12-24"}}
```

## lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490

- inputSha256: `f36df2bd0c9f7cac391a4dd611b6b3e73baa80d65ae02a86a9e80c0f860d4e2d`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-ee4f90474f0f05cd16c10117 (context), civil-code-1804-contracts-part/p-623dcaf8e4bad772b3ed85a0 (cited), civil-code-1804-contracts-part/p-9597aa04ec2cf0f59afdbcb6 (context), civil-code-1804-contracts-part/p-292950b6f91e0a4ce60a5e7d (context), civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (cited), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-a6d5f8605d833975b0a89ed5 (context), civil-code-1804-contracts-part/p-f52ff220ac6a18d7d154adac (cited), civil-code-1804-contracts-part/p-7399f8cae189ba95a72db54e (cited), civil-code-1804-contracts-part/p-59e4bc9ea01839efa611a6c2 (context), civil-code-1804-contracts-part/p-aed7086fec6f4a3646705ed0 (cited), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490","kind":"obligation","title":"Seller's liability for hidden defects depending on its knowledge (old Civil Code arts. 1645 and 1646): a seller that knew the defects of the thing must repay the price it received and compensate all the buyer's damage; a seller that did not know them must only repay the price and compensate the costs caused by the sale","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-623dcaf8e4bad772b3ed85a0","quote":"De verkoper is gehouden tot vrijwaring voor de verborgen gebreken van de verkochte zaak, die deze ongeschikt maken tot het gebruik waartoe men ze bestemt, of die dit gebruik zodanig verminderen dat de koper, indien hij de gebreken gekend had, de zaak niet of slechts voor een mindere prijs zou hebben gekocht."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-f5a1cbd5de4c265b3112fa72","quote":"Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1605 tot 1649;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-f52ff220ac6a18d7d154adac","quote":"Indien de verkoper de gebreken van de zaak gekend heeft, is hij niet alleen gehouden tot teruggave van de prijs die hij ervoor ontvangen heeft, maar bovendien tot vergoeding van alle schade aan de koper."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-7399f8cae189ba95a72db54e","quote":"Indien de verkoper de gebreken van de zaak niet gekend heeft, is hij slechts gehouden tot teruggave van de prijs, en tot vergoeding aan de koper van de door de koop veroorzaakte kosten."},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-aed7086fec6f4a3646705ed0","quote":"tenzij hij in dat geval bedongen heeft dat hij tot geen vrijwaring zal zijn gehouden."},{"id":"e12","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The seller bound by the warranty against hidden defects of arts. 1641 and 1643, towards the buyer.","evidenceIds":["e1","e9","e10"]},"action":{"text":"Repays the price and, depending on whether it knew the defects, compensates all the buyer's damage (seller that knew) or only the costs caused by the sale (seller that did not know).","evidenceIds":["e9","e10"]},"conditions":[{"text":"Scope: the seller's warranty against hidden defects that make the thing unfit for its intended use, or reduce that use so much that the buyer would not have bought it or would have paid less had it known (art. 1641).","evidenceIds":["e1"]},{"text":"The extent depends on whether the seller knew the defects of the thing.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The hidden-defect action cannot be brought for sales made by judicial authority (art. 1649).","evidenceIds":["e2"]},{"text":"A seller that did not know the defects is not bound by the warranty at all if it stipulated that it would not be (art. 1643).","evidenceIds":["e11"]}],"timing":[{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 6°, of the Act of 22 July 2026 repeals these articles; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"quantities":[{"text":"Seller that knew the defects: repayment of the price it received and compensation of all the buyer's damage (art. 1645).","evidenceIds":["e9"]},{"text":"Seller that did not know the defects: only repayment of the price and compensation of the costs caused by the sale (art. 1646).","evidenceIds":["e10"]}],"limitations":["Research package rq-2b7437ab378f812c494891bf4ca85c31 and rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Passages p-f52ff220ac6a18d7d154adac (art. 1645) and p-7399f8cae189ba95a72db54e (art. 1646) read with arts. 1641, 1643, 1644 and 1649.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). Not the Official Gazette text; later amendments other than the Act of 22 July 2026 were not searched. The currency entry relies on that Act (civil-code-book-7-act-2026, Justel text): art. 45, 6°, repeals arts. 1605 to 1649 (art. 45 lists the repealed articles item by item, not one range from 1582 to 1688).","Under art. 49 of the Act of 22 July 2026 (p-9b050d20d4c883a5b70e6267) the previous rules keep applying, unless the parties agree otherwise, to earlier contracts; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2; see lk-497125e0-792d-49f8-a72c-2a30b604658e).","The warranty itself and its exceptions are lk-224c1701-d941-41e8-a171-5c97da768b9d; the short-time action is lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d. For consumer sales the conformity rules of arts. 1649bis to 1649octies apply first, and art. 1649quater § 5 makes the hidden-defect rules apply after those periods (lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd). Case law on how the rules are applied was not researched.","Arts. 1645 and 1646 are kept together as the two branches of one rule on what the seller owes, decided by its knowledge. The buyer's choice between returning the thing and a partial refund (art. 1644) is lk-23480106-5ed8-4d56-b839-ffc4b7dc1708; the loss of the defective thing (art. 1647) is lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1. The text does not define when a seller 'knew' the defects; case law was not researched.","For Flie: a supplier claim for defective materials can be noted with dates on a site or work order; Flie must not decide the remedy or the amount.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-9b90c3bf-9c24-4d03-bce0-ee31de95d513, which joined the buyer's choice of art. 1644, the knowledge-dependent extent of arts. 1645-1646 and the risk-of-loss rule of art. 1647; this record keeps arts. 1645 and 1646."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9b90c3bf-9c24-4d03-bce0-ee31de95d513","evidenceIds":["e9","e10"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1807-09-13","evidenceIds":["e12"],"note":"Start date that the archived Justel header gives for this part of the old Civil Code. The quoted articles carry no amendment mark in the archived text, and art. 45, 6°, of the Act of 22 July 2026 names no amending act for the repealed range, unlike for amended articles. The Code itself dates from 1804, so the rule may have applied earlier; the Act that set the official Dutch wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the articles are repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise they keep applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3","e4","e5"],"note":"Art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code, and so arts. 1645 and 1646, with arts. 1641, 1643 and 1649. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e13","e14"]}],"verifiedOn":"2026-12-24"}}
```

## lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3

- inputSha256: `bad5a5dcbf6e39d2c36cd6bde24a229dea33de685bb3d7dc1bb6465136827eab`
- dependencyDigests: `{}`
- passages: civil-code-book-7-2026/p-a99cd88a282a45bbd63d964e (context), civil-code-book-7-2026/p-d8a61f30b85b4318fd1f9eaa (cited), civil-code-book-7-2026/p-151eea8559310327779b8d3d (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3","kind":"obligation","title":"Commercial guarantee certificate for consumer goods (Civil Code art. 7.2.67, not in force before 1 September 2027): the certificate must contain a clear statement that the consumer has statutory, free remedies against the business for a lack of conformity which the commercial guarantee does not affect, the guarantor's name and address, the procedure to obtain performance of the guarantee, the goods covered and the guarantee conditions; non-compliance does not affect the binding nature of the guarantee for the guarantor","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"Het commerciële garantiebewijs bevat de volgende elementen:"},{"id":"e2","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze sancties tegen de onderneming bij een conformiteitsgebrek en dat de commerciële garantie geen afbreuk doet aan die sancties;"},{"id":"e3","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de naam en het adres van de garant;"},{"id":"e4","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de procedure die de consument moet volgen om de uitvoering van de commerciële garantie te verkrijgen;"},{"id":"e5","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de aanduiding van het goed dat onder de commerciële garantie valt; en"},{"id":"e6","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de commerciële garantievoorwaarden."},{"id":"e7","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"Niet-naleving van het eerste lid heeft geen invloed op de bindende aard van de commerciële garantie voor de garant."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A guarantor giving a consumer a commercial guarantee under Book 7, title 2 (sale of consumer goods).","evidenceIds":["e1","e3"]},"action":{"text":"Include in the commercial guarantee certificate: a clear statement of the consumer's statutory free remedies for lack of conformity, unaffected by the guarantee; the guarantor's name and address; the procedure to claim; the goods covered; and the guarantee conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Failure to include these elements does not affect the binding nature of the commercial guarantee for the guarantor.","evidenceIds":["e7"]}],"limitations":["Research package rq-b631e652dc261df03d209452b3efc450 (civil-code-book-7-2026). Assigned passage p-d8a61f30b85b4318fd1f9eaa.","Source: Justel consolidated Dutch text of Civil Code Book 7 (registry status FUTURE_EFFECTIVE, recorded effective from 1 September 2027). Not in force on 9 December 2026; the Book 7 Act's transitional rule (art. 49, already proposed from civil-code-book-7-act-2026) keeps contracts concluded before 1 September 2027 under the old law.","Whether this article also reaches guarantees given under a service or construction contract (Book 7 title 4) is not stated in the passage; Arts. 7.2.63-7.2.69 were read, not claimed: the guarantor is the business, including a producer, that undertakes more than the legal conformity guarantee (art. 7.2.63), and gives the certificate on a durable medium at the latest at delivery of the good, in clear and understandable language (art. 7.2.66). Until 1 September 2027 the rule in force is old Civil Code art. 1649septies, stated in lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539.","For Flie: if a company issues guarantee certificates for installed consumer goods from Flie, the template must hold these five elements as office-maintained text; Flie must not claim the certificate is compliant.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e8","e9","e10"],"note":"Future rule. The Act of 22 July 2026 that inserts Book 7 was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph). Art. 7.2.67 is not among the articles that start earlier. Until then old Civil Code art. 1649septies applies (lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"transitional":[{"text":"Unless the parties agree otherwise, Book 7 does not apply, and the previous rules stay in force, for the future effects of legal acts and facts from before 1 September 2027, and for later acts and facts that relate to an obligation that arose from such an earlier act or fact (art. 49).","evidenceIds":["e11","e12","e13"]}],"verifiedOn":"2026-12-24"}}
```

## lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7

- inputSha256: `a3d7a529d4e865d86c5987e6b9640eb6779845f2a89aefe27ab64b298c09894a`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-61c17408840e34f83fe33673 (context), civil-code-book-8-evidence-2019/p-498a3c8deb1d6748282b93af (cited), civil-code-book-8-evidence-2019/p-73c2c6d0caa0e7423431d2df (context), civil-code-book-8-evidence-2019/p-04fb240d9eccefcaf289c64e (context), civil-code-book-8-evidence-2019/p-106dc554d65f9ce0d25220d1 (cited), civil-code-book-8-evidence-2019/p-ed1d7cda9ab03d979d348b02 (context), economic-law-code-2013/p-27598813d5bf32fcd71fcd68 (context), economic-law-code-2013/p-098d024696723d298aad7a76 (cited), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (context), civil-code-book-7-act-2026/p-3ea282754549fc1e246f7924 (context), civil-code-book-7-act-2026/p-a43a88d6504c57cf2c883aae (cited), civil-code-book-7-act-2026/p-1e23f101fcfa8de715aad37d (context), civil-code-book-7-act-2026/p-635eba51d4c740418be4a517 (context), civil-code-book-7-act-2026/p-43f07fcde6a29a10b138c42c (cited), civil-code-book-7-act-2026/p-83f27e940685b403569b150e (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), economic-law-code-2013/p-8a6dc9d49d3bff09a1971de9 (context), economic-law-code-2013/p-225c6129bd1ec0e7c707cc0c (cited), economic-law-code-2013/p-4da9f3fe8c3d51afedf4682c (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7","kind":"exception","title":"Until 31 August 2027, with the definition of enterprise in force until then: Civil Code Book 8 art. 8.11 § 1: proof between or against enterprises may be given by all means of proof, but not by an enterprise against a non-enterprise; factual presumptions only where all means are allowed (art. 8.29)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Bewijs kan tussen ondernemingen of tegen ondernemingen, zoals omschreven in artikel I.1, eerste lid van het Wetboek economisch recht worden geleverd door alle bewijsmiddelen"},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De in het eerste lid opgelegde regel is niet van toepassing op de ondernemingen wanneer zij willen bewijzen tegen een partij die geen onderneming is."},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"ter zake van het bewijs van rechtshandelingen die kennelijk vreemd zijn aan de onderneming."},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-106dc554d65f9ce0d25220d1","quote":"Feitelijke vermoedens zijn enkel toelaatbaar in de gevallen waarin de wet het bewijs met alle bewijsmiddelen toelaat."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-106dc554d65f9ce0d25220d1","quote":"die ze enkel zal aannemen indien zij op"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere rechtspersoon;"},{"id":"e8","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Partijen die geen onderneming zijn en die tegen een onderneming wensen te bewijzen, kunnen alle bewijsmiddelen gebruiken."},{"id":"e9","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-106dc554d65f9ce0d25220d1","quote":"of meer ernstige en precieze aanwijzingen berusten. Voor zover het vermoeden op meerdere aanwijzingen steunt, moeten ze met elkaar overeenstemmend zijn."},{"id":"e10","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"behalve in de uitzonderingen die vastgesteld zijn voor bijzondere gevallen."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(a) iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten, de meergemeentezones, de binnengemeentelijke territoriale organen, de Franse Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie, de Gemeenschappelijke Gemeenschapscommissie en de openbare centra voor maatschappelijk welzijn;"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-a43a88d6504c57cf2c883aae","quote":"eerste lid, van hetzelfde Wetboek worden worden de woorden \", zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht\" opgeheven."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-43f07fcde6a29a10b138c42c","quote":"Art. 4. In boek 1 van hetzelfde Wetboek wordt een artikel 1.13 ingevoegd, luidende:"},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-43f07fcde6a29a10b138c42c","quote":"onderneming: iedere persoon in de zin van artikel I.8, 39"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e22","sourceId":"economic-law-code-2013","passageId":"p-225c6129bd1ec0e7c707cc0c","quote":"onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen;"},{"id":"e23","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"Until 31 August 2027: enterprises within the meaning of art. I.1, first paragraph, 1° of the Code of Economic Law (self-employed natural persons, legal persons and other organisations without legal personality), and parties proving against them. Under that definition, unless otherwise provided, the following are not enterprises: organisations without legal personality that have no distribution aim and make no distributions in fact; public-law legal persons that offer no goods or services on a market; and the Federal State, the regions, the communities, the provinces, the rescue zones and pre-zones, the Brussels Agglomeration, the municipalities, the multi-municipality zones, the intra-municipal territorial bodies, the French and Flemish Community Commissions, the Joint Community Commission and the public social welfare centres (OCMW/CPAS).","evidenceIds":["e1","e6","e7","e11","e12","e13","e14","e15"]},"action":{"text":"Proof between enterprises or against an enterprise may be given by all means of proof, unless special exceptions apply.","evidenceIds":["e1","e10"]},"conditions":[{"text":"Factual presumptions are admissible only where the law allows all means of proof; the judge accepts them only if they rest on one or more serious and precise indications, which must concur where there are several.","evidenceIds":["e4","e5","e9"]}],"exceptions":[{"text":"The rule does not help an enterprise that wants to prove against a party that is not an enterprise; that party may itself use all means against the enterprise.","evidenceIds":["e2","e8"]},{"text":"It does not apply to natural persons running an enterprise for acts clearly foreign to the enterprise.","evidenceIds":["e3"]}],"timing":[{"text":"From 1 September 2027 (Act of 22 July 2026, art. 50; published 23 September 2026) art. 10 deletes from art. 8.11, § 1, first paragraph the reference to art. I.1 of the Code of Economic Law, and art. 4 inserts Civil Code art. 1.13, under which onderneming means any person within the meaning of Code of Economic Law art. I.8, 39°: any natural or legal person that durably pursues an economic goal, and its associations. The art. I.1-based actor definition, with its exclusions, therefore applies until 31 August 2027. Whether public bodies or organisations without legal personality are enterprises under the new definition is not determined here.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375; the definition of enterprise is cited from package rq-3e7e017257813eb61ea0117ffb9a90ef (Code of Economic Law art. I.1).","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendment: the Act of 22 July 2026 changes the enterprise definition used by art. 8.11 from 1 September 2027 (see timing); other later amendments were not checked.","For Flie: in disputes with business customers or subcontractors, app records (time entries, work-order completion, photos) may be offered as evidence by all means; against parties that are not enterprises (private customers and, under the art. I.1 definition, the public bodies it excludes) the regulated system of art. 8.9 applies: a legal act concerning a sum or value of 3,500 euro or more must be proven by a signed writing (art. 8.9, § 1, p-8adf05031e45a7b43f12c71a), subject to the exceptions in the next section of Book 8 ('Uitzonderingen op het gereglementeerde bewijsstelsel', arts. 8.10 ff., not reviewed here). Evidential weight is for the judge.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The actor states the exclusions of Code of Economic Law art. I.1, first paragraph, 1°, second sentence (p-098d024696723d298aad7a76), so that public bodies such as municipalities and OCMW/CPAS are not treated as enterprises; a timing entry bounds that definition to 31 August 2027 because the Act of 22 July 2026 (civil-code-book-7-act-2026) art. 10 (p-a43a88d6504c57cf2c883aae) deletes from art. 8.11, § 1, first paragraph the words 'zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht', and art. 4 (p-43f07fcde6a29a10b138c42c) inserts Civil Code art. 1.13, under which onderneming means any person within the meaning of Code of Economic Law art. I.8, 39° (economic-law-code-2013, p-225c6129bd1ec0e7c707cc0c: any natural or legal person that durably pursues an economic goal, and its associations). Both take effect on 1 September 2027 (art. 50, p-a1b1b703e0b194d9db44abbe: first day of the twelfth month after publication; published 23 September 2026, Justel header p-da7fd04b0ab41bd3c847781a). No separate record states art. 8.11 § 1 with the new definition yet."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e23"],"note":"Entry into force of Book 8 in the Justel header; arts. 8.11 § 1 and 8.29 carry no amendment marker. The definition of enterprise in art. I.1 of the Code of Economic Law is older (Act of 15 April 2018)."},"applicationUntil":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e16","e19","e20","e21"],"note":"Exclusive. On 1 September 2027 the reference to art. I.1 of the Code of Economic Law leaves art. 8.11 § 1 (Act of 22 July 2026, arts. 10 and 50). Proof by all means between and against enterprises then continues, but with the new definition of enterprise in Civil Code art. 1.13; only this wording, with its list of who is not an enterprise, ends."},"verifiedOn":"2026-12-24"}}
```

## lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c

- inputSha256: `c0566a47b6fe4258b45649c0e99142927c110c8bfb4a37dad79792de4d391970`
- dependencyDigests: `{}`
- passages: e-invoicing-act-2024-02-06/p-1324021cb3b7c19d3b0b302b (context), e-invoicing-act-2024-02-06/p-4fa46a679b3802af6409cbca (cited), e-invoicing-act-2024-02-06/p-2dd6b3b1019db7057dcf42f5 (cited), e-invoicing-act-2024-02-06/p-c19f7a0b73d1a65801fa0749 (cited), e-invoicing-act-2024-02-06/p-d9fc305190d6bf5f734416c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c","kind":"financial","title":"Income tax, only for taxable periods that start from 1 January 2024 to 31 December 2027: costs (other than depreciation) of invoicing software packages for drawing up, sending and receiving structured electronic invoices under the Act of 6 February 2024 are restored in Income Tax Code art. 64ter, first paragraph, 1°, applicable from assessment year 2025 for taxable periods starting on or after 1 January 2024; for companies only small companies may apply it; the provision is repealed from 1 January 2028, applicable from assessment year 2029 (Act of 6 February 2024 arts. 4, 5 and 6)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-4fa46a679b3802af6409cbca","quote":"de kosten, met uitzondering van deze die bestaan uit afschrijvingen, verbonden aan factureringspakketten voor het opstellen, verzenden en ontvangen van elektronische facturen in een gestructureerde vorm die automatische en elektronische verwerking ervan mogelijk maakt"},{"id":"e2","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-4fa46a679b3802af6409cbca","quote":"de bepaling onder 1"},{"id":"e3","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"in werking op 1 januari 2024 en zijn van toepassing vanaf aanslagjaar 2025 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2024."},{"id":"e4","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"in werking op 1 januari 2028 en zijn van toepassing vanaf aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028."},{"id":"e5","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-2dd6b3b1019db7057dcf42f5","quote":"eerste lid, 1"},{"id":"e6","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-2dd6b3b1019db7057dcf42f5","quote":"is slechts van toepassing ten name van vennootschappen die als kleine vennootschap worden aangemerkt."},{"id":"e7","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-4fa46a679b3802af6409cbca","quote":"wordt opgeheven."},{"id":"e8","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-4fa46a679b3802af6409cbca","quote":"in het kader van de verplichtingen opgelegd overeenkomstig de wet van 6 februari 2024"}],"actor":{"text":"Taxpayers (sole traders and, for companies, only small companies) incurring costs for structured e-invoicing software.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Treat the non-depreciation costs of invoicing packages for structured e-invoices as costs listed in Income Tax Code art. 64ter, first paragraph, 1°.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For companies (art. 194octies) the 1° only applies to companies qualifying as small.","evidenceIds":["e5","e6"]},{"text":"The packages serve the obligations imposed under the Act of 6 February 2024 on structured e-invoicing.","evidenceIds":["e8"]}],"timing":[{"text":"Arts. 4, 1° and 5, 1° and 2° in force 1 January 2024, from assessment year 2025 (taxable periods starting on or after 1 January 2024).","evidenceIds":["e3"]},{"text":"Arts. 4, 2° and 5, 3° and 4° (repeal of the 1°) in force 1 January 2028, from assessment year 2029.","evidenceIds":["e4","e7"]}],"limitations":["Research package rq-fb45ed2cfe34533f4f5bd1488dfd73f8. Passages cited: p-4fa46a679b3802af6409cbca, p-c19f7a0b73d1a65801fa0749. Context: art. 5 p-2dd6b3b1019db7057dcf42f5 (outside the package).","Text read in the archived Justel copy of the Act of 6 February 2024 introducing structured e-invoicing (e-invoicing-act-2024-02-06, Dutch), with text updates to 20 February 2026 per its title note; it is an amending act, so the consolidated VAT Code and Income Tax Code articles it changes were not read in their current wording here. Force on 8 December 2026 was not verified. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Income Tax Code art. 64ter itself (the size of the increased deduction) was not read, so no percentage is stated. Whether Flie, as free software, generates any such cost for a company is doubtful; the company's Peppol provider fees might. Tax advice is the company's.","Research proposition only; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e3"],"note":"Art. 6 of the Act of 6 February 2024: arts. 4, 1° and 5, 1° and 2° are in force from 1 January 2024 and apply from assessment year 2025, for taxable periods starting on or after 1 January 2024."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e4","e7"],"note":"Exclusive. Art. 6: the repeal (arts. 4, 2° and 5, 3° and 4°) is in force from 1 January 2028 and applies from assessment year 2029, for taxable periods starting on or after 1 January 2028."},"transitional":[{"text":"The repeal reaches only taxable periods that start on or after 1 January 2028. A financial year that starts earlier and ends in 2028 is therefore read as still falling under this rule.","evidenceIds":["e4"]}],"verifiedOn":"2026-12-24"}}
```

## lk-b6a857d7-f312-4731-8db5-c5283006f198

- inputSha256: `73e5de3ec22132b02d73c4327f64c24e905d797f4994236710414d47c586f332`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-8962765cabc87d9107fce990 (context), economic-law-code-2013/p-df7891456b66d9c743503c8b (cited), economic-law-code-2013/p-a8624e503fbdbb5b122e4668 (context), late-payment-act-2002/p-175a7fcdf75b80abb337fa7e (context), late-payment-act-2002/p-a3d6c5b09a9a1194818be622 (cited), late-payment-act-2002/p-9e11a9af1062a0b84ab1bab6 (context), fps-finance-late-payment-rate-page/p-a087ef6129865ac554bda6c6 (context), fps-finance-late-payment-rate-page/p-25bf069abc5a270abe015f0c (cited), fps-finance-late-payment-rate-page/p-227b717f460122a5dbb30c21 (context), fps-finance-legal-interest-rates-note-2026-h2/p-d47766780db5deb28c944a0a (context), fps-finance-legal-interest-rates-note-2026-h2/p-fbdb7d56362b24304dc0fc21 (cited), fps-finance-legal-interest-rates-note-2026-h2/p-820ebbce5b6790092b03802a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6a857d7-f312-4731-8db5-c5283006f198","kind":"financial","title":"After the reminder period, a consumer can be charged only late interest of at most the reference rate plus 8 points and/or an expressly agreed flat indemnity capped at EUR 20 (up to EUR 150), EUR 30 + 10% (EUR 150.01-500) or EUR 65 + 5% above EUR 500 (maximum EUR 2,000) (Code of Economic Law art. XIX.4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"kan geen enkele andere betaling dan deze hierna vermeld worden gevorderd van de consument:"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"de verwijlinteresten die niet hoger mogen zijn dan de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"Deze interesten worden berekend op de nog te betalen som"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"in zoverre ze uitdrukkelijk bepaald is"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"20 euro als het verschuldigde saldo lager dan of gelijk aan 150 euro is;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"30 euro vermeerderd met 10 % van het verschuldigde bedrag op de schijf tussen 150,01 en 500 euro als het verschuldigde saldo tussen 150,01 en 500 euro is;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"65 euro vermeerderd met 5 % van het verschuldigde bedrag op de schijf boven 500 euro met een maximum van 2000 euro als het verschuldigde saldo hoger dan 500 euro is."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"Is verboden en wordt voor niet geschreven gehouden, elk schadebeding dat bedragen bevat die niet bepaald zijn in het eerste lid."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"Dit artikel geldt onverminderd artikel VI.83, 24"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023"},{"id":"e11","sourceId":"late-payment-act-2002","passageId":"p-a3d6c5b09a9a1194818be622","quote":"is deze interest de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten en afgerond tot het hogere halve procentpunt."},{"id":"e12","sourceId":"late-payment-act-2002","passageId":"p-a3d6c5b09a9a1194818be622","quote":"zal de aldus bepaalde interestvoet, alsmede iedere wijziging van deze interestvoet, via een bericht in het Belgisch Staatsblad meedelen."},{"id":"e13","sourceId":"fps-finance-late-payment-rate-page","passageId":"p-25bf069abc5a270abe015f0c","quote":"Voor de tweede semester 2026 bedraagt de toepasselijke wettelijke rentevoet voor betalingsachterstand bij handelstransacties 10,5%."},{"id":"e14","sourceId":"fps-finance-legal-interest-rates-note-2026-h2","passageId":"p-fbdb7d56362b24304dc0fc21","quote":"Tweede semester 2026 : 10,5% (B.S. **/**/2026)"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-df7891456b66d9c743503c8b","quote":"De bedragen bedoeld in het eerste lid zijn bestemd om enerzijds de verwijlinteresten van de schuld, en anderzijds alle kosten van de minnelijke invordering van de onbetaalde schuld te dekken."}],"actor":{"text":"Undertaking claiming an overdue consumer debt after the art. XIX.2 reminder period has lapsed.","evidenceIds":["e1"]},"action":{"text":"Claims from the consumer no payment other than late-payment interest and/or an expressly stipulated flat-rate indemnity within the caps; these amounts cover both the late interest and all costs of amicable recovery.","evidenceIds":["e1","e2","e4","e15"]},"conditions":[{"text":"A damages clause containing amounts other than those permitted is prohibited and deemed unwritten.","evidenceIds":["e8"]}],"exceptions":[{"text":"The article applies without prejudice to art. VI.83, 24° (blacklisted consumer clauses).","evidenceIds":["e9"]}],"timing":[{"text":"In force from 1 September 2023.","evidenceIds":["e10"]}],"quantities":[{"text":"Late interest: at most the reference rate of art. 5, second paragraph, of the law of 2 August 2002 on late payment in commercial transactions plus eight percentage points, calculated on the sum still due.","evidenceIds":["e2","e3"]},{"text":"Flat indemnity: at most EUR 20 for a balance up to EUR 150; EUR 30 plus 10% of the slice between EUR 150.01 and EUR 500; EUR 65 plus 5% of the slice above EUR 500, with a maximum of EUR 2,000.","evidenceIds":["e5","e6","e7"]},{"text":"The Act of 2 August 2002 sets the commercial late-payment rate at the reference rate plus eight percentage points, rounded up to the next half point; the Minister of Finance publishes each change in the Belgian Official Gazette. The figure changes by half-year. Example, only for 1 July to 31 December 2026: 10.5% according to FPS Finance guidance (not law; its information note leaves the date of the Gazette notice blank). The rate from 1 January 2027 is not archived: look up the published rate for the half-year concerned.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Research package rq-6a09138403d9789dcb00d10c94785933.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Book XIX title 1 was inserted by the law of 4 May 2023 and applies from 1 September 2023; transitional rules for debts or contracts predating that date were not located in this batch.","The FPS Finance page and information note are archived (fps-finance-late-payment-rate-page, fps-finance-legal-interest-rates-note-2026-h2; guidance, not law). Two readings of the cap: (a) art. XIX.4 refers to “de referentie-interestvoet vermeerderd met acht procentpunten bedoeld in artikel 5, tweede lid” of the Act of 2 August 2002; the second paragraph of art. 5 in the archived Act is the published rate, which includes rounding up to the next half point, so the cap would be the published rate (10.5% for the second half of 2026 according to FPS Finance); (b) the wording names the reference rate plus eight points, which without rounding could be lower than the published rate. The reference rate itself is not stated in the archived texts. The Gazette notice for the second half of 2026 is not archived (the note leaves its date blank), so no legal instrument fixing the 2026 second-half figure was read; until it is, the applicable cap is unknown here and the 10.5% figure is guidance only. The text’s wording “en/of” allows interest and a flat indemnity cumulatively; the indemnity bands were transcribed from the archived text and should be checked against the original before any calculation is built (ADR 0025 governs executable rules).","Penalty: level 2 (art. XV.125/2/1); civil sanction: consumer freed from the damages clause (art. XIX.15).","For Flie: an invoicing or payment-follow-up feature for private clients would need to respect these rules; Flie's current scope (REG-019a5498) was not compared. Whether a given client is a consumer is a fact the company must establish.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e10"],"note":"Start that Justel shows for the insertion of art. XIX.4 by the Act of 4 May 2023. For contracts concluded before that date the start is not verified: the transitional article of that Act is not archived. The approved record lk-a649bfb5-04e6-4069-b7da-637f90ad5b64 reports a later start of 1 December 2023 for them, from the Chamber text of the bill."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the caps in the archived text; later amendments not checked. The 10.5% example ends on 31 December 2026 (see quantities)."},"verifiedOn":"2026-12-24"}}
```

## lk-829a947b-1d97-4472-94db-ac9edd53818f

- inputSha256: `7e16a33327e513afad487594c52e479be3ee32e3a54a99c9547ba8630d0a4729`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-f9861c850f8b55981cd291d4 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-1d8b15ef759f7e833d1b5eec (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-bcad87965378cd70d1d1d41e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-ab474cfd3cc8fbfc187a0722 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-2278a1d7feb7f14b6f3e023d (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-5d3e6c0d481ab798eb129a96 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), rva-infoblad-e21-construction-economic/p-f5d704cd7d3c28466829bd67 (context), rva-infoblad-e21-construction-economic/p-a72719a96ed494a959daa741 (cited), rva-infoblad-e21-construction-economic/p-849ce54bc54a0f3f69f90fb4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-829a947b-1d97-4472-94db-ac9edd53818f","kind":"financial","title":"Act of 3 July 1978 art. 51 § 8 with the PC 124 agreement of 5 February 2026 (in force until 30 September 2027; generally binding by royal decree of 22 October 2026) arts. 13 and 14: the supplement of at least EUR 2 per day of temporary unemployment of a construction manual worker is paid by Constructiv's payment institutions within the agreement's limits, and by the employer for the days Constructiv does not cover","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-415354cbf074d458b1e3f21e","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comit"},{"id":"e8","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-f9861c850f8b55981cd291d4","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in"},{"id":"e9","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-ab474cfd3cc8fbfc187a0722","quote":"De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna \"wettelijke vergoeding\" genoemd) wordt uitbetaald door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen"},{"id":"e10","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"is de wettelijke vergoeding begrepen in de vorstvergoedingen en vergoedingen-bouw die in toepassing van deze collectieve arbeidsovereenkomst worden toegekend."},{"id":"e11","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"Voor de andere dagen tijdelijke werkloosheid ten gevolge van gebrek aan werk om economische redenen, weerverlet of technische stoornis, ten belope van 60 dagen per dienstjaar"},{"id":"e12","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"De vergoeding bedraagt 2 EUR per dag tijdelijke werkloosheid uitgedrukt in een regeling van 5 vergoedbare dagen per week"},{"id":"e13","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"betaalt de werkgever de wettelijke vergoeding aan de arbeider."},{"id":"e14","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid."},{"id":"e15","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e16","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e17","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e20","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"Het minimumbedrag van het supplement bedraagt 2 euro per werkloosheidsdag."},{"id":"e21","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"U moet dit supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een Fonds voor Bestaanszekerheid."},{"id":"e22","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."}],"actor":{"text":"Manual worker of an employer in the construction joint committee (PC 124), including an agency worker placed with such an employer (agreement art. 1 §§ 1 and 2), whose contract is suspended under art. 51 (economic reasons), art. 49 (technical disruption) or art. 50 (bad weather) of the Act; and that employer.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"The worker is entitled to a supplement on top of the unemployment benefit for each day not worked, at least EUR 2 a day, which the employer pays unless a generally binding collective agreement charges it to the subsistence security fund (art. 51 § 8). For PC 124 the agreement of 5 February 2026 does so: the 'wettelijke vergoeding' is paid by the payment institutions named in art. 8 of Constructiv's statutes (art. 13). E21 states the EUR 2 minimum and the fund exception.","evidenceIds":["e1","e2","e3","e9","e20","e21"]},"conditions":[{"text":"Agreement art. 14, a) and b): for a worker holding a valid 'rechthebbende' card for the service year the supplement is included in the frost and construction allowances; other workers receiving the main unemployment benefit get it for the days on which they could have had the frost allowance and, for other days of economic, bad-weather or technical unemployment, up to 60 days per service year (six-day regime), at EUR 2 a day in a five-day regime.","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"Agreement art. 14, c): for days of suspension under arts. 49, 50 or 51 for which Constructiv pays neither a frost or construction allowance nor the supplement, the employer pays it, at least EUR 2 a day, on the certificate the payment institution gives the worker.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Art. 51 § 8 is in force from 1 January 2012. The agreement applies from 1 October 2025 to 30 September 2027 and replaces from 1 October 2025 the agreement of 26 June 2023. It was made generally binding by the royal decree of 22 October 2026, published in the Belgian Official Gazette of 12 November 2026; under art. 32 of the Act of 5 December 1968 that decree takes effect from the agreement's entry into force but never more than one year before its publication, so its generally binding effect runs from 12 November 2025 at the earliest; for 1 October to 11 November 2025 it binds only as an agreement, which for non-signatory employers stays unknown.","evidenceIds":["e5","e15","e16","e17","e18","e19","e22","e23"]},{"text":"The last paragraph of art. 51 § 8 (at least double the minimum for days without the training of art. 51ter) carries the amendment note of the Act of 27 December 2012 with entry into force 'onbepaald' (not fixed); it is not treated as in force.","evidenceIds":["e6","e2"]}],"quantities":[{"text":"Minimum EUR 2 per day not worked; Constructiv pays for at most 60 non-frost days per service year (six-day regime) for workers without a 'rechthebbende' card.","evidenceIds":["e2","e11","e12"]}],"limitations":["Binding texts read: art. 51 § 8 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026); the royal decree of 22 October 2026 and the annexed PC 124 agreement of 5 February 2026 (registered 7 April 2026 under no. 199120/CO/124), arts. 1, 13, 14 and 18; art. 32 of the Act of 5 December 1968. The publication date is that of the Gazette table of contents in the archived page.","The last paragraph of art. 51 § 8 (double minimum where the worker had no training under art. 51ter) carries the amendment note of the Act of 27 December 2012 with entry into force 'onbepaald' (not fixed) and is not recorded as in force. Constructiv's recovery of the supplement from the employer above 24-day thresholds, with EUR 15 and EUR 30 surcharges for economic days (agreement art. 15), is a separate rule not stated here. The amount of the frost and construction allowances is not stated here.","Related records: the general art. 51 § 8 rule in lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4 and the employer's residual payment under art. 14, c) in lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7; the art. 29 additional allowance in lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2.","Guidance source cited for agreement only: RVA/ONEM employer leaflet E21 (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025); it is not law.","Created by splitting lk-86a57bd3-b162-4802-890d-6788f9fc1cbd; it states the art. 51 § 8 supplement in PC 124 with the generally binding agreement that charges it to Constructiv.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-86a57bd3-b162-4802-890d-6788f9fc1cbd","evidenceIds":["e20","e21"],"note":"Atomic successor: the EUR 2 supplement (the original's evidence e1 and e2), rebuilt on art. 51 § 8 and the PC 124 agreement."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-12","evidenceIds":["e15","e17","e18","e19","e22","e23"],"note":"Earliest date on which the agreement can bind every PC 124 employer. The agreement itself starts on 1 October 2025 (art. 18), but the royal decree published on 12 November 2026 reaches back at most one year (Act of 5 December 1968, art. 32). Between 1 October and 11 November 2025 it binds only as an agreement. Art. 51 § 8 itself applies since 1 January 2012."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e15"],"note":"Exclusive. Art. 18: the agreement ceases to be in force on 30 September 2027. The right to the supplement under art. 51 § 8 continues; without a new generally binding agreement the employer pays it (lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4)."},"verifiedOn":"2026-12-24"}}
```

## lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0

- inputSha256: `d55f79a60ba50ce072d7167eb8f5541a647630790272d03b1082730d4b6a6787`
- dependencyDigests: `{}`
- passages: eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-9abec6e7bd7703c160a6a06b (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-676dfe51b2609f38befaa07f (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-549a2613ae7da64a34c653d2 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-78f8ae2b05674944bfcf93ff (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-1beef7e60270d8b898018cb2 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-b5553230904e7b504df9150b (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-565bdec9d93e0daf0b056752 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c64cb0300239955d89aa40c9 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-66c1774c88df028c3d1bdfbf (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-1c9a25ec4cbe51e9849058ac (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-252edc0d5b1e411233d2ca45 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-320ca86b2ebeea2275fb876e (context), eu-uk-withdrawal-agreement-2020/p-53a2e1bd6bb751f8d98747a1 (context), eu-uk-withdrawal-agreement-2020/p-b63506483f286fafb0aa698d (cited), eu-uk-withdrawal-agreement-2020/p-cae00c84c9661a6b2ccdc6f3 (cited), eu-uk-withdrawal-agreement-2020/p-ae3f23e21c8cde4fa319ae13 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-ca7511be35c6543ff4599218 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-1b89adca8cc4e020f8f2bb30 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-b0f81ef290a001311c34c6e7 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-e3a647d249b0e0b1532b9521 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-59965b4bf4708456ed652849 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cc7b15357f9e5acaaf6da23d (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-0c055784a3919c832f2ebe37 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-1b1d18d86e0d77cc871de9b4 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f09b208531bb2fb54e7e5742 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0","kind":"exception","title":"EU-UK Trade and Cooperation Agreement, Protocol on social security coordination art. SSC.11 with Annex SSC-8: between the United Kingdom and the Member States listed in Annex SSC-8 (Belgium included) a posted employee stays under the sending State's legislation for work of up to 24 months if not replacing another posted worker; the same for self-employed persons doing similar work","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-676dfe51b2609f38befaa07f","quote":"een persoon die werkzaamheden in loondienst verricht in een staat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door die werkgever wordt uitgezonden om voor zijn rekening werkzaamheden in een andere staat te verrichten, blijft onderworpen aan de wetgeving van de eerstbedoelde staat, mits:"},{"id":"e2","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-676dfe51b2609f38befaa07f","quote":"de duur van die werkzaamheden niet meer dan 24 maanden bedraagt, en"},{"id":"e3","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-676dfe51b2609f38befaa07f","quote":"de betrokkene niet wordt uitgezonden om een andere gedetacheerde werkende te vervangen."},{"id":"e4","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-676dfe51b2609f38befaa07f","quote":"op een persoon die in een staat normaliter werkzaamheden anders dan in loondienst verricht en werkzaamheden van gelijke aard in een andere staat gaat verrichten, blijft de wetgeving van eerstbedoelde staat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt."},{"id":"e5","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-676dfe51b2609f38befaa07f","quote":"zijn tussen de in bijlage SSC-8, categorie A, vermelde lidstaten en het Verenigd Koninkrijk de volgende regels van toepassing wat de toepasselijke wetgeving betreft:"},{"id":"e6","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-676dfe51b2609f38befaa07f","quote":"In afwijking van artikel SSC.10, lid 3, en als overgangsmaatregel ten opzichte van de situatie die voor de inwerkingtreding van deze overeenkomst bestond"},{"id":"e7","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-9abec6e7bd7703c160a6a06b","quote":"geldt voor personen die werkzaamheden, al dan niet in loondienst, verrichten in een staat, de wetgeving van die staat;"},{"id":"e8","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-b5553230904e7b504df9150b","quote":"OVERGANGSBEPALINGEN BETREFFENDE DE TOEPASSING VAN ARTIKEL SSC.11"},{"id":"e9","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-b5553230904e7b504df9150b","quote":"België"},{"id":"e10","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-549a2613ae7da64a34c653d2","quote":"Een maand na de datum van inwerkingtreding van deze overeenkomst houden de categorieën B en C op te bestaan. De Partijen maken zo spoedig mogelijk daarna een bijgewerkte bijlage SSC-8 bekend. Voor de toepassing van lid 1 wordt bijlage SSC-8 vanaf de datum van die bekendmaking geacht alleen lidstaten van categorie A te bevatten."},{"id":"e11","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-549a2613ae7da64a34c653d2","quote":"indien een lidstaat wenst te worden geschrapt uit categorie A van bijlage SSC-8"},{"id":"e12","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-549a2613ae7da64a34c653d2","quote":"Indien een persoon in een situatie verkeert als bedoeld in lid 1 voordat een bijgewerkte bijlage SSC-8 is bekendgemaakt overeenkomstig lid 8, blijft lid 1 van toepassing voor die persoon voor de duur van diens activiteiten uit hoofde van lid 1."},{"id":"e13","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-549a2613ae7da64a34c653d2","quote":"De Partijen maken een bijgewerkte bijlage SSC-8 bekend, die van toepassing is met ingang van de eerste dag van de tweede maand na de ontvangst van het verzoek door het Gespecialiseerd Comité voor coördinatie van de sociale zekerheid."},{"id":"e14","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-1c9a25ec4cbe51e9849058ac","quote":"Het Protocol betreffende de coördinatie van de sociale zekerheid is van toepassing op personen die legaal in een lidstaat of het Verenigd Koninkrijk verblijven."},{"id":"e15","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-252edc0d5b1e411233d2ca45","quote":"Het Protocol betreffende de coördinatie van de sociale zekerheid is alleen van toepassing op situaties tussen een of meer lidstaten en het Verenigd Koninkrijk."},{"id":"e16","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-252edc0d5b1e411233d2ca45","quote":"Het Protocol betreffende de coördinatie van de sociale zekerheid is niet van toepassing op personen van wie de situatie zich in alle opzichten tot het Verenigd Koninkrijk of tot de lidstaten beperkt."},{"id":"e17","sourceId":"eu-uk-withdrawal-agreement-2020","passageId":"p-b63506483f286fafb0aa698d","quote":"De in lid 1 bedoelde personen vallen binnen de werkingssfeer zo lang zij zich ononderbroken blijven bevinden in een van de in dat lid genoemde situaties waarbij tegelijkertijd zowel een lidstaat als het Verenigd Koninkrijk betrokken is."},{"id":"e18","sourceId":"eu-uk-withdrawal-agreement-2020","passageId":"p-cae00c84c9661a6b2ccdc6f3","quote":"De regels en doelstellingen van Artikel 48 VWEU, Verordening (EG) nr. 883/2004 en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad (15) zijn van toepassing op de personen die onder deze titel vallen."},{"id":"e19","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-ca7511be35c6543ff4599218","quote":"04.01.2025"},{"id":"e20","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-e3a647d249b0e0b1532b9521","quote":"Dit protocol vervalt vijftien jaar na de inwerkingtreding van deze overeenkomst."},{"id":"e21","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-0c055784a3919c832f2ebe37","quote":"De partijen komen overeen deze overeenkomst met ingang van 1 januari 2021 voorlopig toe te passen"},{"id":"e22","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-59965b4bf4708456ed652849","quote":"blijven de rechten van verzekerden die zijn gebaseerd op vervulde tijdvakken of feiten of gebeurtenissen die zich hebben voorgedaan voordat dit protocol niet meer van toepassing was, behouden."}],"actor":{"text":"An employer that normally carries out its activities in the United Kingdom or in a Member State listed in Annex SSC-8 and sends an employee to work for it in the other, a self-employed person doing similar work in the other State, and the institutions applying the Protocol.","evidenceIds":["e1","e4","e5"]},"action":{"text":"The posted employee remains subject to the legislation of the sending State; a self-employed person who normally works in one State and goes to do similar work in the other remains subject to the first State's legislation.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Scope of the Protocol (TCA arts. 489(1) and 490): it applies only to persons legally residing in a Member State or the United Kingdom, and only to situations between one or more Member States and the United Kingdom, not to persons whose situation is confined in all respects to the United Kingdom or to the Member States. A third-country national posted between Belgium and the United Kingdom is covered only if legally resident in a Member State or the United Kingdom.","evidenceIds":["e14","e15","e16"]},{"text":"Applies only between the United Kingdom and the Member States listed in Annex SSC-8, category A, as a derogation from the general rule of art. SSC.10(3) (legislation of the State where the work is done).","evidenceIds":["e5","e6","e7"]},{"text":"Belgium is listed in Annex SSC-8 (transitional provisions on the application of art. SSC.11) in the consolidated text; under art. SSC.11(6), after categories B and C ceased to exist one month after entry into force, the updated Annex SSC-8 is deemed to contain only category A Member States.","evidenceIds":["e8","e9","e10"]},{"text":"For the employee: the duration of the work does not exceed 24 months and the person is not sent to replace another posted worker; for the self-employed person: the anticipated duration does not exceed 24 months.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A Member State may ask to be removed from category A; an updated Annex SSC-8 then applies from the first day of the second month after the request is received, and persons already posted keep art. SSC.11(1) for the duration of their activities.","evidenceIds":["e11","e12","e13"]},{"text":"Persons within the personal scope of Part Two, Title III of the Withdrawal Agreement (art. 30, for example situations involving both a Member State and the United Kingdom at the end of the transition period) remain covered by that title, under which Regulations (EC) 883/2004 and 987/2009 apply, as long as they continuously remain in such a situation; the archived TCA text read does not itself state how the two regimes interact.","evidenceIds":["e17","e18"]}],"timing":[{"text":"The Protocol is temporary: it lapses fifteen years after the entry into force of the Agreement (art. SSC.70). Rights of insured persons based on earlier periods, facts or events are kept (art. SSC.71). The parties agreed provisional application from 1 January 2021, on condition of notifications that are not archived (art. 783).","evidenceIds":["e20","e21","e22"]}],"quantities":[{"text":"At most 24 months of work in the other State.","evidenceIds":["e2","e4"]}],"limitations":["Source: EUR-Lex consolidated Dutch text of the EU-UK Trade and Cooperation Agreement to 4 January 2025 (eu-uk-trade-cooperation-agreement-consolidated-2025-01-04); the copy states it is for information only and not legally binding. Art. SSC.11 is passage p-676dfe51b2609f38befaa07f (paragraphs 5 to 9 in p-549a2613ae7da64a34c653d2); Annex SSC-8 begins in p-b5553230904e7b504df9150b and is marked as amended (M1, Decision No 1/2021 of the Specialised Committee on social security coordination). A later EUR-Lex consolidation (1 January 2027) exists according to the research report and was not checked.","The date of entry into force of the agreement and of the updated Annex SSC-8 was not read from the archive. The Protocol's own rules (for example the procedural article on informing institutions, and the clarifications of art. SSC.11 in its annex) were not read for this proposition. The Withdrawal Agreement is archived (eu-uk-withdrawal-agreement-2020); its Part Two, Title III (arts. 30 and 31) was read for the exception above, its other articles were not.","The Protocol has its own text; changes to Regulations 883/2004 and 987/2009 by Regulation (EU) 2026/2359 were not checked for any effect on it.","For Flie: a Belgian employer posting workers to the United Kingdom, or a UK employer's posted workers on a Belgian site, may keep the sending State's social security for up to 24 months; Flie may record the certificate period as provided by the administrator and warn as the end approaches, without deciding the applicable legislation.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 489(2) (benefit rights linked to earlier periods of legal residence) concerns benefits, not the applicable legislation, and is not stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-04","evidenceIds":["e19"],"note":"Date of the archived EUR-Lex consolidated text, which contains art. SSC.11 and Belgium in Annex SSC-8; it rests on the header of that text. The rule applied earlier: the parties agreed provisional application from 1 January 2021 (art. 783), but neither the notifications nor the entry into force are archived."},"applicationUntil":{"status":"UNKNOWN","note":"The Protocol lapses fifteen years after entry into force of the Agreement (art. SSC.70). That date is not archived. Provisional application was agreed from 1 January 2021 at the earliest, so the Protocol does not lapse by that clause before 1 January 2036. Archive the Official Journal notice on the entry into force to fix the end date."},"verifiedOn":"2026-12-24"}}
```

## lk-f9a7bb47-5767-4911-9086-b86a998a8fc4

- inputSha256: `d2740b0d48dd5a9597097e0cf32a2e64269da8236ac5a120aaeb01f71593028f`
- dependencyDigests: `{}`
- passages: fedris-accident-declaration-procedure-private-sector/p-89462a497601aba8de3ce736 (context), fedris-accident-declaration-procedure-private-sector/p-f011e9bb235d13734e7a55be (cited), fedris-accident-declaration-procedure-private-sector/p-8944b7009570aea86b4ba040 (context), fedris-asr-leaves-social-security-portal/p-d0f1d69657ae3aed42e1b51d (context), fedris-asr-leaves-social-security-portal/p-7e1d632445ab2aa7730b9525 (cited), fedris-asr-leaves-social-security-portal/p-594bf35437be6fd8e339f920 (context), fedris-accident-form-a4/p-44cdd56b368d19b98ba00953 (cited), fedris-accident-form-a4/p-c5716650b89f3fdddafa7ca4 (context), wellbeing-at-work-code-2017/p-9cf3691478be5d4e346367b6 (cited), wellbeing-at-work-code-2017/p-3f877ed8226495ca3167a7f1 (cited), wellbeing-at-work-code-2017/p-9142c973ab519ae51f0a8330 (context), wellbeing-at-work-code-2017/p-df56bb43394b3598c3ac2b2b (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-a6aa759da617fa657273d33f (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-e12f6505761e2d651ef5f548 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-5e1a35c1f824fd50a3c57710 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9a7bb47-5767-4911-9086-b86a998a8fc4","kind":"obligation","title":"Codex art. I.6-3: victim's employer immediately notifies the supervising officials of a fatal workplace accident or a permanent-injury workplace accident directly linked to a deviation in annex I.6-1 or object in annex I.6-2","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Naast de aangifte bij de verzekeraar moet het ongeval onmiddellijk worden gemeld aan de arbeidsinspectie (Toezicht op het Welzijn op het Werk – FOD WASO)."},{"id":"e2","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Voor ernstige arbeidsongevallen gelden bijkomende verplichtingen op het vlak van onderzoek en rapportering."},{"id":"e3","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Een arbeidsongeval wordt als ernstig beschouwd wanneer het voldoet aan de criteria bepaald in de welzijnswetgeving."},{"id":"e4","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Er bestaat een online tool waarmee kan worden nagegaan of een arbeidsongeval als ernstig moet worden beschouwd:"},{"id":"e5","sourceId":"fedris-asr-leaves-social-security-portal","passageId":"p-7e1d632445ab2aa7730b9525","quote":"De module waarmee werkgevers kunnen nagaan of een arbeidsongeval als ernstig moet worden beschouwd en aan de arbeidsinspectie moet worden gemeld, blijft ook na 1 januari 2027 beschikbaar via een link op het portaal van de Sociale Zekerheid."},{"id":"e6","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Een ernstig arbeidsongeval melden aan de arbeidsinspectie kan via de ASR-toepassing op de portaalsite van de sociale zekerheid."},{"id":"e7","sourceId":"fedris-accident-form-a4","passageId":"p-44cdd56b368d19b98ba00953","quote":"het artikel I.6-3 van de Codex over het welzijn op het werk."},{"id":"e8","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Wanneer het ongeval wordt beschouwd als een ernstig arbeidsongeval, volstaat een gewone aangifte bij de arbeidsongevallenverzekeraar niet."},{"id":"e9","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-f011e9bb235d13734e7a55be","quote":"Let op: deze mogelijkheid om aangifte te doen via het Portaal van de Sociale Zekerheid verdwijnt vanaf 1 januari 2027."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"worden door de werkgever van het slachtoffer onmiddellijk aangegeven bij de met het toezicht belaste ambtenaren overeenkomstig artikel 94nonies van de wet."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"De ernstige arbeidsongevallen bedoeld in artikel I.6-2, 1"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"een arbeidsongeval dat aanleiding heeft gegeven tot de dood;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"a) hetzij een blijvend letsel;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"b) hetzij een tijdelijk letsel dat voorkomt op de lijst opgenomen als bijlage I.6-3."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"De kennisgeving gebeurt aan de hand van een technologisch geschikt middel"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"een arbeidsongeval waarvan het gebeuren in direct verband staat met een gebeurtenis die afwijkt van de normale uitvoering van het werk"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"en het ondernemingsnummer bij de Kruispuntbank van Ondernemingen"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"van de werkgever van het slachtoffer, de naam van het slachtoffer, de datum en de plaats van het ongeval en zijn vermoedelijke gevolgen en met een korte beschrijving van de omstandigheden."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"(1)<KB 2024-05-12/20, art. 43, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e20","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"},{"id":"e21","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-e12f6505761e2d651ef5f548","quote":"worden de woorden \"en het adres\" vervangen door de woorden \"en het ondernemingsnummer bij de Kruispuntbank van Ondernemingen\"."}],"actor":{"text":"Employer of the victim of a fatal workplace accident, or a permanent-injury accident directly linked to a listed deviation (annex I.6-1) or object (annex I.6-2).","evidenceIds":["e10","e12","e13","e16"]},"action":{"text":"Besides the declaration to the insurer, immediately declares the accident to the officials in charge of supervision (Toezicht op het Welzijn op het Werk, FPS Employment) under art. 94nonies of the Well-being at Work Act, by a technologically suitable means, giving its name and enterprise number, the victim's name, the date and place of the accident, its probable consequences and a short description of the circumstances.","evidenceIds":["e8","e10","e11","e15","e17","e18"]},"conditions":[{"text":"A serious accident at work under art. I.6-2 is one that led to death (1°), or one directly linked to a listed deviation from the normal course of work (annex I.6-1) or to a listed object involved (annex I.6-2) that led to a permanent injury (2°, a)) or to a temporary injury on the list of annex I.6-3 (2°, b)). Only 1° and 2°, a) fall under the immediate declaration of art. I.6-3.","evidenceIds":["e10","e11","e12","e13","e14","e16"]},{"text":"Fedris' reading (guidance, not law): the page says that a serious accident must be reported immediately to the labour inspectorate besides the declaration to the insurer, and that serious accidents carry additional investigation and reporting duties; it does not separate the accidents of art. I.6-2, 2°, b). The declaration form refers to art. I.6-3 of the Codex for how and when to inform the inspectorate. The difference is recorded as row 68 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d; the instrument in force is the default.","evidenceIds":["e1","e2","e3","e7"]},{"text":"Fedris offers an online tool to check whether an accident is serious; the module remains available through a link on the social security portal after 1 January 2027.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Immediately under art. I.6-3.","evidenceIds":["e10"]},{"text":"Channel, according to Fedris guidance only: until 31 December 2026 the report to the inspectorate can be made through the ASR application on the social-security portal; from 1 January 2027 that is no longer possible. The duty to notify the inspectorate immediately does not end. Art. I.6-3 names no channel, only a technologically suitable means; which channel the inspectorate offers from 1 January 2027 is not archived, so ask the inspectorate (Toezicht op het Welzijn op het Werk). The declaration to the insurer does not replace this notification.","evidenceIds":["e6","e8","e9","e10","e15"]}],"limitations":["Mixed sources: the duty is taken from the Codex on well-being at work (wellbeing-at-work-code-2017, arts. I.6-2 and I.6-3); the Fedris web page on declaring an accident at work in the private sector (fedris-accident-declaration-procedure-private-sector, authority INSTRUCTION) is guidance, not a legal instrument, and where it is broader than the Codex its wording is the authority's reading only. The page date and later changes were not verified.","Also cites the Fedris news item of 28 September 2026 (fedris-asr-leaves-social-security-portal) and the 4xA4 declaration form (fedris-accident-form-a4), both guidance or forms, not law.","The investigation and report duties for serious accidents (arts. I.6-4 ff. of the Codex and arts. 94bis ff. of the Well-being at Work Act), which also apply to the accidents of art. I.6-2, 2°, b), are not claims of this proposition, and the channel of the report to the inspectorate after 1 January 2027 was not verified. Annexes I.6-1 to I.6-3 were not reproduced.","The immediate declaration covers serious accidents of art. I.6-2, 1° and 2°, a) (death or permanent injury, e12, e13), not those with only a listed temporary injury (2°, b), e14). Fedris' broader 'every serious accident' is a condition marked as guidance and recorded in Q-e694eb3e row 68.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Negative cases: unrelated permanent injury and qualifying temporary injury do not trigger art. I.6-3 alone. Separate Fedris guidance: ASR reporting option ends 1 January 2027 (e6, e9); assessment module remains available (e4, e5). Channel thereafter not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e19","e20","e21"],"note":"Start of the present wording of art. I.6-3: the enterprise number replaced the address (royal decree of 12 May 2024, art. 43). The duty itself applied before that date with the address."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the duty in the archived text; later amendments not checked. Only the ASR reporting channel ends on 31 December 2026 (see timing)."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-1804-contracts-part p-59e4bc9ea01839efa611a6c2 (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1647. Indien de zaak welke gebreken had, is teniet gegaan ten gevolge van haar slechte hoedanigheid, is het verlies voor rekening van de verkoper, die jegens de koper gehouden is tot teruggave van de prijs, en tot de overige schadevergoedingen in de twee vorige artikelen bepaald.
Maar het verlies door toeval veroorzaakt is voor rekening van de koper.
```

### civil-code-1804-contracts-part p-292950b6f91e0a4ce60a5e7d (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1648. De rechtsvordering op grond van koopvernietigende gebreken moet door de koper worden ingesteld binnen een korte tijd, al naar de aard van de koopvernietigende gebreken en de gebruiken van de plaats waar de koop gesloten is.
```

### civil-code-1804-contracts-part p-f5a1cbd5de4c265b3112fa72 (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1649. Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden.
Afdeling IV. Bepalingen met betrekking tot de verkopen aan consumenten. <Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005>
```

### civil-code-1804-contracts-part p-408a2115709d8832aecb3210 (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1649bis.[1 � 1er. Voor de toepassing van deze afdeling wordt verstaan onder:
1� "consument": iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit;
2� "verkoper": iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit;
3� "producent": een fabrikant van een consumptiegoed, een invoerder van een consumptiegoed naar de Unie, of elke andere persoon die zich als producent voordoet door zijn naam, handelsmerk of enig ander onderscheidend teken op het consumptiegoed aan te brengen;
4� "consumptiegoed":
a) elke roerende lichamelijke zaak; water, gas en elektriciteit zijn consumptiegoederen in de zin van deze afdeling wanneer zij gereed zijn gemaakt voor verkoop in een beperkt volume of in een bepaalde hoeveelheid;
b) elk goed met digitale elementen, zijnde elke roerende lichamelijke zaak waarin digitale inhoud of digitale diensten zijn verwerkt of die daarmee onderling verbonden is, op zodanige wijze dat het ontbreken van die digitale inhoud of die digitale dienst ertoe zou leiden dat het consumptiegoed zijn functies niet kan vervullen;
[2 c) elk dier;]2
5� "digitale inhoud": gegevens die in digitale vorm worden geproduceerd en geleverd;
6� "digitale dienst":
a) een dienst die de consument in staat stelt gegevens in digitale vorm te cre�ren, te verwerken of op te slaan, of toegang tot die gegevens te krijgen, of
b) een dienst die voorziet in de mogelijkheid tot het delen van gegevens in digitale vorm die door de consument of door andere gebruikers van die dienst worden ge�pload of gecre�erd of die elke andere interactie met deze gegevens mogelijk maakt;
7� "compatibiliteit": het vermogen van de consumptiegoederen om te draaien op hardware of software die doorgaans voor consumptiegoederen van hetzelfde type worden gebruikt, zonder dat die goederen, hardware of software moeten worden omgezet;
8� "functionaliteit": het vermogen van de consumptiegoederen om hun functies te vervullen met betrekking tot het doel ervan;
9� "interoperabiliteit": het vermogen van de consumptiegoederen om te functioneren met hardware of software die verschilt van die welke waarmee consumptiegoederen van hetzelfde type gewoonlijk worden gebruikt;
10� "duurzame gegevensdrager": ieder hulpmiddel dat de consument of de verkoper in staat stelt om persoonlijk aan hem gerichte informatie op te slaan op een wijze die deze informatie toegankelijk maakt voor toekomstig gebruik gedurende een periode die past bij het doel waarvoor de informatie is bestemd, en die een ongewijzigde weergave van de opgeslagen informatie mogelijk maakt;
11� "commerci�le garantie": iedere verbintenis van de verkoper of een producent, ook de "garant" genoemd, om boven hetgeen hij wettelijk verplicht is uit hoofde van het recht op conformiteit, aan de consument de betaalde prijs terug te betalen of het consumptiegoed op enigerlei wijze te vervangen, herstellen of onderhouden, wanneer dit niet voldoet aan de specificaties of aan enige andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de desbetreffende reclameboodschappen ten tijde van of v��r de sluiting van de overeenkomst;
12� "duurzaamheid": de geschiktheid van het consumptiegoed om zijn vereiste functies en prestaties bij normaal gebruik te behouden;
13� "kosteloos": vrij van de noodzakelijke kosten die zijn gemaakt om het consumptiegoed conform te maken, met name de kosten van verzending, vervoer, werkuren of materiaal [2 , waaronder, indien het consumptiegoed een dier is, medicatie]2;
[2 14� "dier": meercellig levend organisme dat in staat is om te bewegen en te reageren op zijn omgeving door middel van zintuigen en dat niet bestemd is voor humane consumptie, noch dient als aas of dierenvoer;
```

### civil-code-book-7-act-2026 p-70a9addc495eb6389eccae37 (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 44. De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek.
HOOFDSTUK 4. - Opheffingsbepalingen
Afdeling 1. - Opheffingen in het oud Burgerlijk Wetboek
```

### civil-code-book-7-act-2026 p-231f8eb57d4d9d76bf27b425 (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 45. In het oud Burgerlijk Wetboek worden de volgende artikelen opgeheven:
1° de artikelen 1582 tot 1594;
2° artikel 1596;
3° artikel 1597, gewijzigd bij de wetten van 5 juli 1963 en van 17 juni 2008;
4° de artikelen 1598 tot 1603;
5° artikel 1604, gewijzigd bij de wet van 1 september 2004;
6° de artikelen 1605 tot 1649;
7° de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;
8° artikel 1649nonies, ingevoegd bij de wet van 20 maart 2022;
9° de artikelen 1650 tot 1675;
10° artikel 1676, gewijzigd bij de wetten van 13 februari 2003, 9 mei 2007 en 17 maart 2013;
11° de artikelen 1677 tot 1687;
12° artikel 1688, gewijzigd bij de wetten van 15 december 1949 en van 5 mei 2014;
13° de artikelen 1701/1 tot 1701/19, ingevoegd bij de wet van 20 maart 2022;
14° de artikelen 1702 tot 1713;
15° artikel 1714, gewijzigd bij de wet van 20 februari 1991, de wet van 25 april 2007 en de wet van 21 december 2013;
16° artikel 1714bis, ingevoegd bij de wet van 25 april 2007;
17° artikel 1715, gewijzigd bij de wet van 20 februari 1991;
18° artikel 1716, hersteld bij de wet van 25 april 2007;
19° artikel 1717, eerste lid, gewijzigd bij de wet van 20 februari 1991 en de wet van 13 april 1997;
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
20° de artikelen 1719 tot 1728;
21° artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22° artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23° artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24° artikel 1729;
25° artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26° artikel 1731, vervangen bij de wet van 29 december 1983;
27° artikel 1732;
28° artikel 1733, vervangen bij de wet van 20 februari 1991;
29° artikel 1735;
30° artikel 1736, vervangen bij de wet van 20 februari 1991;
31° artikel 1737;
32° artikel 1738, vervangen bij de wet van 20 februari 1991;
33° artikel 1739;
34° artikel 1740, vervangen bij de wet van 20 februari 1991;
35° artikel 1741;
36° artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37° artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38° artikel 1744;
39° artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3, lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3, lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3, lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3, lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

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

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3, lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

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

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3, lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490, lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-1804-contracts-part p-df435af32a95c2ef8d7f6993 (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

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
Dossiernummer : 1804032134
Naar boven
Naar boven
```

### civil-code-1804-contracts-part p-59549ea35ddff5e0995298ac (cited by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Titel
1804032154
21 MAART 1804. - [OUD] BURGERLIJK WETBOEK. - BOEK III : Wijze van eigendomsverkrijging. - TITEL VI tot XIII (art. 1582-2010). (Opschrift gewijzigd door W 2019-04-13/28, art. 2, 026; Inwerkingtreding : 01-11-2020) (NOTA : Raadpleging van vroegere versies vanaf 15-07-1994 en tekstbijwerking tot 28-05-2024)
Publicatie: 3 september 1807
Nummer: 1804032154
bladzijde: 99999
Dossiernummer: 1804-03-21/34
Inwerkingtreding : 13 september 1807
33 gearchiveerde versies
12 uitvoeringbesluiten
```

### civil-code-1804-contracts-part p-56366e2acf8ad83c930e29aa (context by lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d, lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Inhoudstafel
TITEL VI. - KOOP.
HOOFDSTUK I. - AARD EN VORM VAN DE KOOP.
```

### civil-code-1804-contracts-part p-9e3c6add11779a780a5daded (cited by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
15� "genezing": een vorm van herstelling die de tussenkomst van een dierenarts vergt.]2
� 2. Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper.
Zij is eveneens van toepassing op digitale inhoud of digitale diensten die zijn verwerkt in of onderling verbonden met consumptiegoederen in de zin van paragraaf 1, 4�, b), en die worden meegeleverd met de consumptiegoederen op grond van een koopovereenkomst, ongeacht of die digitale inhoud of de digitale dienst wordt geleverd door de verkoper of een derde. Bij twijfel of de levering van verwerkte of onderling verbonden digitale inhoud of een verwerkte of onderling verbonden digitale dienst deel uitmaakt van de koopovereenkomst, wordt de digitale inhoud of digitale dienst geacht onder de koopovereenkomst te vallen.
Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd.
[2 Voor de toepassing van deze afdeling worden overeenkomsten tot levering van ten tijde van het sluiten van de overeenkomst nog niet geboren dieren eveneens als overeenkomsten voor de verkoop van dieren beschouwd.]2
� 3. Deze afdeling is niet van toepassing op:
1� overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;
2� materi�le gegevensdragers die uitsluitend als drager van digitale inhoud dienen;
3� goederen die executoriaal of anderszins gerechtelijk worden verkocht;
4� [2 ...]2]1
----------
(1)<W 2022-03-20/05, art. 3, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 1, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-19f3f6fe0c2ccca62234416a (context by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
Art. 1649ter.[1 � 1. Voor de toepassing van artikel 1604, eerste lid, wordt het door de verkoper aan de consument geleverde consumptiegoed geacht slechts in overeenstemming met de koopovereenkomst te zijn indien het voldoet aan de in de [2 paragrafen 2 tot 9]2 gestelde eisen.
� 2. Voor conformiteit met de koopovereenkomst, moet het consumptiegoed voldoen aan de subjectieve conformiteitsvereisten die in de koopovereenkomst zijn vastgesteld, met andere woorden, moet het met name, voor zover van toepassing:
1� wat betreft de beschrijving, het type, de hoeveelheid en kwaliteit, functionaliteit, compatibiliteit, interoperabiliteit en andere kenmerken, [2 waaronder, indien het consumptiegoed een dier is, de leeftijd, het geslacht, het ras en de herkomst van het dier,]2 voldoen aan de koopovereenkomst;
2� geschikt zijn voor elk bijzonder door de consument gewenst gebruik dat de consument aan de verkoper uiterlijk bij de sluiting van de koopovereenkomst heeft meegedeeld en dat de verkoper heeft aanvaard;
3� worden geleverd samen met alle toebehoren en instructies, met inbegrip van installatie-instructies, als bepaald in de koopovereenkomst, en
4� van updates worden voorzien als bepaald in de koopovereenkomst.
� 3. Naast het voldoen aan subjectieve conformiteitsvereisten die overeenkomstig paragraaf 2 in de koopovereenkomst zijn vastgesteld, moet het consumptiegoed voldoen aan de volgende objectieve conformiteitsvereisten:
1� geschikt zijn voor de doeleinden waarvoor consumptiegoederen van hetzelfde type gewoonlijk zouden worden gebruikt, [2 of, indien het consumptiegoed een dier is, geschikt zijn voor de doeleinden waarvoor dieren van dezelfde soort gewoonlijk zouden dienen,]2 rekening houdend, in voorkomend geval, met bestaand Unie- en nationaal recht, bestaande technische normen, of, bij ontstentenis van zulke technische normen, toepasselijke sectorspecifieke gedragscodes;
2� in voorkomend geval, beschikken over de kwaliteit van en beantwoorden aan de beschrijving van een monster of model, dat de verkoper aan de consument v��r de sluiting van de overeenkomst ter beschikking heeft gesteld;
3� in voorkomend geval, samen met de toebehoren, waaronder verpakking, installatie-instructies of andere instructies, [2 waaronder, indien het consumptiegoed een dier is, instructies met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het dier,]2 die de consument redelijkerwijs mag verwachten, worden geleverd, en
4� de hoeveelheid hebben en de kwaliteiten en andere kenmerken bezitten, onder meer met betrekking tot duurzaamheid, functionaliteit, compatibiliteit en beveiliging die voor hetzelfde type consumptiegoederen normaal zijn en die de consument redelijkerwijs mag verwachten, gelet op de aard van de consumptiegoederen en rekening houdend met publieke mededelingen die zijn gedaan door of namens de verkoper of andere personen in eerdere schakels van de overeenkomstenketen, waaronder de producent, in het bijzonder in reclameboodschappen of op de etikettering [2 , of, indien het consumptiegoed een dier is, de kwaliteiten en andere kenmerken bezitten, waaronder de afwezigheid van infectieziektes en aangeboren afwijkingen en, in voorkomend geval, de aanwezigheid van de door of krachtens de wet vereiste vaccinaties, die voor diezelfde soort dieren normaal zijn en die de consument redelijkerwijs mag verwachten gelet op de leeftijd, het geslacht, het ras en de herkomst van het dier]2.
� 4. De verkoper is niet gebonden door de in paragraaf 3, 4�, bedoelde publieke mededelingen indien hij aantoont dat:
1� de bedoelde mededeling hem niet bekend was en hem redelijkerwijs niet bekend kon zijn;
2� de publieke mededeling ten tijde van de sluiting van de koopovereenkomst op dezelfde of vergelijkbare wijze was gerectificeerd als waarop ze was afgelegd, of
3� de beslissing tot aankoop van het consumptiegoed niet door de publieke mededeling be�nvloed kon zijn.
� 5. In het geval van een goed met digitale elementen, zorgt de verkoper ervoor dat de updates, waaronder beveiligingsupdates, die nodig zijn om de conformiteit van het goed te behouden, aan de consument worden gemeld en geleverd, gedurende de periode:
1� die de consument redelijkerwijs kan verwachten, gezien de aard en het doel van de goederen en de digitale elementen, en rekening houdend met de omstandigheden en de aard van de overeenkomst, wanneer de koopovereenkomst voorziet in ��n enkele levering van de digitale inhoud of digitale dienst, of
2� die in artikel 1649quater, � 1, tweede lid, is bepaald, indien de koopovereenkomst voorziet in een continue levering van de digitale inhoud of de digitale dienst gedurende een periode.
� 6. Wanneer de consument verzuimt de overeenkomstig paragraaf 5 verstrekte updates binnen een redelijke termijn te installeren, is de verkoper niet aansprakelijk voor een conformiteitsgebrek als dat uitsluitend het gevolg is van de afwezigheid van de betrokken update, mits:
1� de verkoper de consument in kennis heeft gesteld van de beschikbaarheid van de update en de gevolgen indien de consument die niet installeert, en
```

### civil-code-1804-contracts-part p-21fd11cd0aef059717939bdf (context by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
2� het niet of verkeerd installeren door de consument van de update niet te wijten was aan tekortkomingen in de aan de consument verstrekte installatie-instructies.
� 7. Er is geen sprake van een conformiteitsgebrek in de zin van de paragrafen 3 of 5 wanneer de consument ten tijde van de sluiting van de koopovereenkomst er uitdrukkelijk van in kennis werd gesteld dat een specifiek kenmerk van het consumptiegoed afweek van de in die paragrafen gestelde objectieve conformiteitsvereisten, en de consument die afwijking bij de sluiting van de koopovereenkomst uitdrukkelijk en afzonderlijk heeft aanvaard.
� 8. Elk gebrek dat het gevolg is van een verkeerde installatie van het consumptiegoed, wordt beschouwd als een conformiteitsgebrek, wanneer:
1� de installatie van het goed deel uitmaakt van de koopovereenkomst en is uitgevoerd door de verkoper of onder diens verantwoordelijkheid, of
2� de installatie, die bestemd was om te worden uitgevoerd door de consument, door hem werd gedaan en de verkeerde installatie te wijten was aan tekortkomingen in de installatie-instructies die werden verstrekt door de verkoper, of, in geval van een goed met digitale elementen, door de verkoper of de leverancier van de digitale inhoud of digitale dienst.]1
[2 � 9. Indien het consumptiegoed een dier is, wordt elk gebrek dat het gevolg is van verkeerde instructies, verstrekt door de verkoper, met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het dier, beschouwd als een conformiteitsgebrek.]2
----------
(1)<W 2022-03-20/05, art. 4, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 3, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-4a107b53078fd8ccf80a411e (cited by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
Art. 1649quater.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> � 1. [1 De verkoper is jegens de consument aansprakelijk voor elk conformiteitsgebrek dat bestaat bij de levering van de consumptiegoederen en dat zich manifesteert binnen een termijn van twee jaar te rekenen vanaf voornoemde levering.]1 [2 Deze termijn bedraagt evenwel ��n jaar indien het consumptiegoed een dier is, tenzij de verkoper in voorkomend geval de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft gerespecteerd.]2
[1 In het geval van een goed met digitale elementen, wanneer de koopovereenkomst voorziet in continue levering van de digitale inhoud of de digitale dienst gedurende een periode, is de verkoper ook aansprakelijk voor elk conformiteitsgebrek van de digitale inhoud of de digitale dienst dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Indien de overeenkomst voorziet in continue levering gedurende meer dan twee jaar, is de verkoper aansprakelijk voor elk conformiteitsgebrek van de digitale inhoud of digitale dienst dat zich voordoet of kenbaar wordt in de periode gedurende welke de digitale inhoud of digitale dienst volgens de koopovereenkomst moet worden geleverd.]1
[1 De termijnen bedoeld in het eerste en tweede lid worden opgeschort]1 tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van onderhandelingen tussen de verkoper en de consument met het oog op een minnelijke schikking.
[1 In afwijking van het eerste en tweede lid kunnen de verkoper en de consument voor de tweedehandsgoederen een kortere termijn overeenkomen zonder dat die termijn korter dan ��n jaar mag zijn.
De verkoper informeert de consument op duidelijke en ondubbelzinnige wijze over deze kortere termijn. Wanneer dit niet het geval is, is naargelang van het geval de in het eerste of tweede lid bedoelde termijn van toepassing. De bewijslast van deze verplichting rust op de verkoper.]1
� 2. [1 De consument moet de verkoper op de hoogte brengen van het conformiteitsgebrek binnen de twee maanden vanaf de dag waarop de consument het gebrek heeft vastgesteld. De verkoper en de consument kunnen een langere termijn overeenkomen.]1
[2 In afwijking van het eerste lid moet de consument, indien het consumptiegoed een dier is, de verkoper onverwijld in kennis stellen van het conformiteitsgebrek zodra dit gebrek zich op een voldoende duidelijke wijze heeft gemanifesteerd.]2
� 3. De rechtsvordering van de consument verjaart na verloop van ��n jaar vanaf de dag waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld [1 ...]1.
� 4. Manifesteert zich een gebrek aan overeenstemming binnen een termijn van [1 twee jaar]1 vanaf de levering van [1 het consumptiegoed]1, dan geldt tot bewijs van het tegendeel het vermoeden dat dit gebrek bestond op het tijdstip van levering, tenzij dit vermoeden onverenigbaar is met de aard van [1 het consumptiegoed]1 of met de aard van het [1 conformiteitsgebrek]1, door onder andere rekening te houden met het feit of [1 het consumptiegoed]1 nieuw dan wel tweedehands is.
[2 In afwijking van het eerste lid bedraagt deze termijn ��n jaar indien het consumptiegoed een dier is.]2
[1 � 4/1. In het geval van een goed met digitale elementen, indien de koopovereenkomst voorziet in de continue levering van de digitale inhoud of de digitale dienst gedurende een periode, ligt de bewijslast met betrekking tot de vraag of de digitale inhoud of digitale dienst conform was tijdens de in paragraaf 1, tweede lid, bedoelde periode, bij de verkoper wegens een conformiteitsgebrek dat aan het licht komt binnen die periode.]1
� 5. De bepalingen in dit hoofdstuk met betrekking tot de vrijwaring voor de verborgen gebreken van de verkochte zaak zijn van toepassing [1 na het verstrijken van de termijnen bedoeld in paragraaf 1]1.
----------
(1)<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 4, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-1d6972401d357a000004fc3f (context by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
Art. 1649quinquies.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> � 1. Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1.
Desgevallend wordt er evenwel rekening gehouden met de verergering van de schade voortvloeiend uit het gebruik van het goed door de consument na het ogenblik waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld of zou hebben moeten vaststellen.
[2 Onverminderd het tweede lid is de verkoper, indien het consumptiegoed een dier is, niet verantwoordelijk voor de verergering van de schade die het gevolg is van het feit dat de consument:
1� heeft nagelaten de verkoper onverwijld nadat het gebrek zich op een voldoende duidelijke wijze heeft gemanifesteerd in kennis te stellen van het conformiteitsgebrek of;
2� heeft nagelaten het dier zo snel als mogelijk ter beschikking te stellen van de verkoper dan wel een dierenarts naar keuze te consulteren wanneer voor de gezondheid van het dier een onmiddellijke tussenkomst van een dierenarts duidelijk noodzakelijk was.]2
� 2. [1 In eerste instantie heeft de consument het recht om van de verkoper de kosteloze herstelling van het consumptiegoed of de kosteloze vervanging ervan te eisen, tenzij de gekozen remedie onmogelijk is of in vergelijking met de andere remedies voor de verkoper onevenredige kosten met zich mee zou brengen, rekening houdend met alle omstandigheden, zoals met name:
1� de waarde die het consumptiegoed zonder het conformiteitsgebrek zou hebben;
2� de omvang van het conformiteitsgebrek, en
3� de mogelijkheid om te kiezen voor de andere remedie zonder ernstige overlast voor de consument [2 of het dier indien het consumptiegoed een dier is]2.]1
[2 Onverminderd het eerste lid, kan de verkoper de herstelling als remedie weigeren indien dit manifest in strijd is met de gezondheid van het dier.]2
� 3. [1 Elke herstelling of vervanging wordt verricht:
1� kosteloos,
2� binnen een redelijke termijn na het tijdstip waarop de verkoper door de consument in kennis is gesteld van het conformiteitsgebrek, en
3� zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed en het doel waarvoor de consument het goed heeft gekocht.
Bij een herstelling of vervanging stelt de consument het consumptiegoed ter beschikking van de verkoper. De verkoper neemt het te vervangen goed op zijn kosten terug.
Wanneer een herstelling de verwijdering vergt van het goed dat op een wijze die in overeenstemming is met zijn aard en doel was ge�nstalleerd voordat het conformiteitsgebrek duidelijk werd, of wanneer dit goed moet worden vervangen, omvat de verplichting tot herstelling of vervanging van het goed de verwijdering van het niet-conforme goed en de installatie van het vervangende goed of het herstelde goed, of het betalen van de kosten van die verwijdering of installatie.
De consument is niet gehouden om te betalen voor het normaal gebruik van het vervangen goed tijdens de periode die aan de vervanging voorafgaat.]1
[2 � 3/1. In afwijking van paragraaf 3 wordt de herstelling of vervanging geregeld door deze paragraaf indien het consumptiegoed een dier is.
Elke herstelling of vervanging wordt verricht:
1� kosteloos, met dien verstande dat de kosten die door de verkoper in voorkomend geval moeten worden gedragen met het oog op de genezing van het dier niet meer kunnen bedragen dan:
```

### civil-code-book-7-act-2026 p-780b8d2593fd5bcd9b01ba19 (context by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
Art. 13. In artikel 490/2, § 1, eerste lid, van het oud Burgerlijk Wetboek, ingevoegd bij de wet van 17 maart 2013, worden de woorden "1984 tot 2010" vervangen door de woorden "7.4.1 tot 7.4.46 van het Burgerlijk Wetboek".
```

### civil-code-book-7-act-2026 p-66a29535d176f1bf54f81d3a (cited by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
Art. 14. In artikel 1649quater, § 1, eerste lid, van hetzelfde Wetboek, ingevoegd bij de wet van 1 september 2004, vervangen bij de wet van 20 maart 2022 en gewijzigd bij de wet van 21 februari 2024, wordt na de woorden "voornoemde levering." de volgende zin ingevoegd:
"Als de koper kiest voor herstelling van een consumptiegoed, wordt de in de eerste zin bedoelde vrijwaringstermijn eenmaal met een jaar verlengd.".
```

### civil-code-book-7-act-2026 p-30d5905b977c2bb2624577ed (context by lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd)

```text
Art. 15. In artikel 1649quinquies, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 1 september 2004, vervangen bij de wet van 20 maart 2022 en gewijzigd bij de wet van 21 februari 2024, worden, na het eerste lid, de drie volgende leden ingevoegd, luidende:
"Voordat de verkoper de goederen in conformiteit brengt, informeert de verkoper de consument over zijn recht om te kiezen tussen herstelling en vervanging.
Tijdens de herstelling kan de verkoper, afhankelijk van de specifieke kenmerken van de desbetreffende categorie goederen, met name de noodzaak van de consument om dergelijke goederen permanent beschikbaar te hebben, aan de consument kosteloos een vervangend goed, met inbegrip van een opgeknapt goed, uitlenen.
De verkoper kan op uitdrukkelijk verzoek van de consument een opgeknapt goed verstrekken om aan zijn verbintenis tot vervanging van het goed te voldoen."
```

### civil-code-1804-contracts-part p-ee4f90474f0f05cd16c10117 (context by lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1640. De vrijwaring voor uitwinning houdt op wanneer de koper, zonder de verkoper op te roepen, zich heeft laten veroordelen bij een vonnis dat in laatste aanleg is gewezen of waartegen geen hoger beroep meer ontvankelijk is, indien de verkoper bewijst dat er voldoende middelen aanwezig waren om de eis te doen afwijzen.
� II. VRIJWARING VOOR GEBREKEN VAN DE VERKOCHTE ZAAK.
```

### civil-code-1804-contracts-part p-623dcaf8e4bad772b3ed85a0 (cited by lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1641. De verkoper is gehouden tot vrijwaring voor de verborgen gebreken van de verkochte zaak, die deze ongeschikt maken tot het gebruik waartoe men ze bestemt, of die dit gebruik zodanig verminderen dat de koper, indien hij de gebreken gekend had, de zaak niet of slechts voor een mindere prijs zou hebben gekocht.
```

### civil-code-1804-contracts-part p-9597aa04ec2cf0f59afdbcb6 (context by lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1642. De verkoper moet niet instaan voor de gebreken die zichtbaar zijn en die de koper zelf heeft kunnen waarnemen.
```

### civil-code-1804-contracts-part p-7399f8cae189ba95a72db54e (cited by lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1646. Indien de verkoper de gebreken van de zaak niet gekend heeft, is hij slechts gehouden tot teruggave van de prijs, en tot vergoeding aan de koper van de door de koop veroorzaakte kosten.
```

### civil-code-1804-contracts-part p-91c534f81de38ea1aa72b518 (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 1786. Ondernemers en bestuurders van openbaar personen- en goederenvervoer, en gezagvoerders van schuiten en schepen zijn bovendien onderworpen aan bijzondere reglementen, die tussen hen en de andere burgers tot wet strekken.
AFDELING III. - BESTEKKEN EN AANNEMINGEN.
```

### civil-code-1804-contracts-part p-d872f15e2b2628863313ef09 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 1787. Wanneer men iemand belast met het maken van een werk, kan men overeenkomen dat hij alleen zijn arbeid of zijn diensten, ofwel dat hij ook de stof zal verstrekken.
```

### civil-code-1804-contracts-part p-56e21e2127e22ed8341fd425 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 1788. Ingeval de werkman de stof verstrekt en de zaak op welke wijze ook teniet gaat voordat zij geleverd is, komt het verlies voor rekening van de werkman, tenzij de opdrachtgever in gebreke was om de zaak te ontvangen.
```

### civil-code-1804-contracts-part p-f208910214cc3ef32e286658 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 1789. Ingeval de werkman alleen zijn arbeid of zijn diensten verstrekt en de zaak teniet gaat, is hij slechts voor zijn schuld aansprakelijk.
```

### civil-code-1804-contracts-part p-d9530761b156a2f24d8f3c50 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 1790. Indien, in het geval van het vorige artikel, de zaak teniet gaat, zelfs buiten enige schuld van de werkman, voordat het werk ontvangen is en zonder dat de opdrachtgever in gebreke was het werk goed te keuren, kan de werkman geen aanspraak maken op loon, tenzij de zaak is teniet gegaan door een gebrek in de stof.
```

### civil-code-1804-contracts-part p-a1e9271c25e573f8b45a5246 (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 1791. Wanneer een werk bij het stuk of bij de maat vervaardigd wordt, kan de goedkeuring ervan bij gedeelten geschieden; zij wordt geacht te zijn gedaan voor al de betaalde gedeelten, indien de opdrachtgever de werkman telkens betaalt naar verhouding van hetgeen is afgewerkt.
```

### breyne-act-1971 p-0549f9299589f1bf87a57022 (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 4. Door de overeenkomst gaan de rechten van de verkoper op de grond en op de bestaande opstallen, met betrekking tot het te bouwen of in aanbouw zijnde huis of appartement, dadelijk op de koper over.
```

### breyne-act-1971 p-4fb711a528114bb9444149a7 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 5. De overgang van de eigendom van te bouwen opstallen geschiedt naarmate de bouwstoffen in de grond of in het gebouw worden geplaatst en verwerkt.
Zowel in geval van een verkoop als van een aannemingscontract kan echter het risico naar de bepalingen van de artikelen 1788 en 1789 van het Burgerlijk Wetboek, niet overgaan v��r de voorlopige oplevering van de werken of, indien het een appartement betreft, v��r de voorlopige oplevering van de gedeelten voor privatief gebruik.
```

### breyne-act-1971 p-1cc5e41917dfb4da8ba2740f (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 6. De artikelen 1792 en 2270 van het Burgerlijk Wetboek zijn eveneens op de verkoper toepasselijk.
De vrijwaring van de verkoper krachtens het voorgaande lid geldt mede ten aanzien van de achtereenvolgende eigenaars van het huis of appartement. De rechtsvordering kan echter enkel tegen de oorspronkelijke verkoper worden ingesteld.
Wanneer een appartement van een collectief gebouw verkocht is v��r de voltooiing, valt de aansprakelijkheid van de verkoper voor de gemeenschappelijke gedeelten van de na voltooiing verkochte appartementen eveneens onder de toepassing van dit artikel.
```

### breyne-act-1971 p-18143fe42df5f27ac2187dfc (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Tekst
```

### breyne-act-1971 p-6a3d7c7fdb10138a76c7fa19 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Artikel 1. Deze wet is toepasselijk op iedere overeenkomst tot eigendomsovergang van een te bouwen of in aanbouw zijnde huis of appartement, alsmede op iedere overeenkomst waarbij de verbintenis wordt aangegaan om een zodanig onroerend goed te bouwen, te doen bouwen of te verschaffen, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is v��r de voltooiing van het gebouw een of meer stortingen te doen.
(Deze wet is ook van toepassing op iedere overeenkomst tot eigendomsovergang waarbij de verbintenis wordt aangegaan een huis of appartement, bestemd tot huisvesting of tot beroepsdoeleinden en huisvestig, te verbouwen of uit te breiden waarbij de totale prijs van de verbouwings- of uitbreidingswerken hoger is dan het minimumbedrag waarvan de berekeningsmodaliteiten zullen bepaald worden door de Koning en de koper of opdrachtgever volgens de overeenkomst verplicht is v��r de voltooiing van deze werken ��n of meer stortingen te doen.) <W 1993-05-03/36, art. 1, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-c3743f1c103f2d0f3757c0c3 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 2. Deze wet is niet toepasselijk op de overeenkomsten aangegaan door :
1� (de regionale Huisvestings- en Landmaatschappijen en hun erkende maatschappijen;) <W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>
2� de gemeenten en de intercommunale verenigingen;
3� een verkrijger of een opdrachtgever wiens geregelde werkzaamheid erin bestaat huizen of appartementen op te richten of te laten oprichten om ze onder bezwarende titel te vervreemden; iedere overeenkomst door deze verkrijger of opdrachtgever aangegaan, wordt geacht afgesloten te zijn in het kader van zijn geregelde werkzaamheid.
(Deze wet is evenmin van toepassing op overeenkomsten die een studieopdracht tot voorwerp hebben met betrekking tot werken vermeld in artikel 1 op voorwaarde dat de overeenkomst een beschrijving omvat van de werken waarop de opdracht betrekking heeft en een opgave van de behoeftenstudie van de verkrijger of opdrachtgever. De kostprijs van de studieopdracht mag bovendien niet meer bedragen dan 2 % van de voorziene bouwkost en de verkrijger of opdrachtgever dient steeds een bedenktijd van minstens zeven dagen te worden gewaarborgd vooraleer de overeenkomst definitief van kracht kan worden.) <W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-35878eea666dbbce4cb2c91c (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 3. De overeenkomsten bedoeld in artikel 1 vallen onder de bepalingen van het Burgerlijk Wetboek betreffende de koop of de huur van werk en van diensten ingevolge bestekken en aannemingen, behoudens de afwijkingen bij deze wet bepaald.
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
40° artikel 1747;
41° artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42° de artikelen 1749 tot 1752;
43° de artikel 1754 tot 1757;
44° artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45° artikel 1760;
46° artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47° de artikelen 1779 en 1780;
48° de artikelen 1787 tot 1797;
49° artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50° artikel 1799;
51° de artikelen 1874 tot 1891;
52° artikel 1894;
53° de artikelen 1914 tot 1922;
54° artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55° artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56° de artikelen 1925 tot 1938;
57° artikel 1939, gewijzigd bij de wet van 15 december 1949;
58° artikel 1940, vervangen bij de wet van 13 februari 2003;
59° artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
60° de artikelen 1942 tot 1949;
61° artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62° artikel 1951;
63° de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64° de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65° de artikelen 1955 tot 1963;
66° artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67° artikel 1965;
68° artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69° de artikelen 1967 tot 1981;
70° de artikelen 1983 en 1984;
71° artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72° de artikelen 1985 tot 1989;
73° artikel 1990, vervangen bij de wet van 14 juli 1976;
74° de artikelen 1991 tot 2002;
75° artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76° artikel 2004;
77° artikel 2005, gewijzigd bij de wet van 25 april 2014;
78° de artikelen 2006 tot 2010;
79° artikel 2044;
```

### civil-code-book-7-act-2026 p-ae98c82f9a537068d0a700de (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 40. In artikel 3 van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector worden de woorden "de artikelen 1792 en 2270" vervangen door "artikel 7.4.57".
Afdeling 9. - Wijziging van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen
```

### civil-code-book-7-act-2026 p-51027582bc5fd5cd18d441bc (cited by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 41. In artikel 5 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen worden de woorden "1788 en 1789" vervangen door de woorden "7.4.24 en 7.4.25".
```

### civil-code-book-7-act-2026 p-fd94fc2e8c3b7464c42aacc3 (context by lk-b2ed16c4-e95e-45cf-b412-2b5b167e6055)

```text
Art. 42. In artikel 6 van dezelfde wet worden de volgende wijzigingen aangebracht:
a) het eerste lid wordt opgeheven;
b) het tweede lid wordt als volgt vervangen:
"De aansprakelijkheid van de verkoper voor stabiliteitsbedreigende conformiteitsgebreken in de zin van artikel 7.4.57 geldt mede ten aanzien van de achtereenvolgende eigenaars van het huis of appartement. De rechtsvordering op grond van artikel 7.4.57 kan echter enkel tegen de oorspronkelijke verkoper worden ingesteld."
Afdeling 10. - Wijziging van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994
```

### civil-code-1804-contracts-part p-a6d5f8605d833975b0a89ed5 (context by lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1644. In het geval van de artikelen 1641 en 1643, heeft de koper de keus om ofwel de zaak terug te geven en zich de prijs te doen terugbetalen, ofwel de zaak te behouden en zich een gedeelte van de prijs te doen terugbetalen, welk gedeelte door deskundigen zal worden bepaald.
```

### civil-code-1804-contracts-part p-f52ff220ac6a18d7d154adac (cited by lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1645. _ Indien de verkoper de gebreken van de zaak gekend heeft, is hij niet alleen gehouden tot teruggave van de prijs die hij ervoor ontvangen heeft, maar bovendien tot vergoeding van alle schade aan de koper.
```

### civil-code-1804-contracts-part p-aed7086fec6f4a3646705ed0 (cited by lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490)

```text
Art. 1643. Hij moet instaan voor de verborgen gebreken, zelfs wanneer hij die niet gekend heeft, tenzij hij in dat geval bedongen heeft dat hij tot geen vrijwaring zal zijn gehouden.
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

### civil-code-book-8-evidence-2019 p-61c17408840e34f83fe33673 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 8.10. Bewijs van eenzijdige rechtshandelingen
In afwijking van artikel 8.9 en onder voorbehoud van de uitzonderingen bepaald in de wet, kan het bewijs van een eenzijdige rechtshandeling met alle bewijsmiddelen worden geleverd.
De datum van de eenzijdige rechtshandeling wordt geregeld door artikel 8.22.
Het bewijs van een rechtshandeling houdende een eenzijdige verbintenis tot betalen waarbij een persoon zich tegenover een andere verbindt om hem een geldsom te betalen of hem een zekere hoeveelheid vervangbare zaken te leveren, is onderworpen aan artikel 8.21.
```

### civil-code-book-8-evidence-2019 p-498a3c8deb1d6748282b93af (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 8.11. Bewijs door en tegen ondernemingen
§ 1. Bewijs kan tussen ondernemingen of tegen ondernemingen, zoals omschreven in artikel I.1, eerste lid van het Wetboek economisch recht worden geleverd door alle bewijsmiddelen, behalve in de uitzonderingen die vastgesteld zijn voor bijzondere gevallen.
De in het eerste lid opgelegde regel is niet van toepassing op de ondernemingen wanneer zij willen bewijzen tegen een partij die geen onderneming is. Partijen die geen onderneming zijn en die tegen een onderneming wensen te bewijzen, kunnen alle bewijsmiddelen gebruiken.
De in het eerste lid opgelegde regel is evenmin van toepassing op natuurlijke personen die een onderneming uitoefenen ter zake van het bewijs van rechtshandelingen die kennelijk vreemd zijn aan de onderneming.
§ 2. De boekhouding van een onderneming heeft slechts een wettelijke bewijswaarde tegen een andere onderneming indien de vermeldingen in de boekhouding van de onderscheiden partijen overeenstemmend zijn. In alle andere gevallen oordeelt de rechter vrij over de bewijswaarde van de boekhouding.
De boekhouding van een onderneming levert geen wettelijke bewijswaarde op tegen personen die geen onderneming zijn.
De boekhouding van een onderneming mag worden ingeroepen tegen deze onderneming. Deze boekhouding mag niet ten nadele van die onderneming worden gesplitst, behalve wanneer ze niet op regelmatige wijze gehouden is.
§ 3. De rechter kan op verzoek of ambtshalve in de loop van een geding overlegging bevelen van het geheel of van een gedeelte van de boekhouding van een onderneming betreffende het te onderzoeken geschil. De rechter kan daarbij maatregelen opleggen om de vertrouwelijkheid van de desbetreffende stukken te vrijwaren.
§ 4. Behoudens tegenbewijs, levert een door een onderneming aanvaarde of niet binnen een redelijke termijn betwiste factuur tegen deze onderneming bewijs op van de aangevoerde rechtshandeling.
Het gebrek aan betwisting van een factuur door een persoon die geen onderneming is, kan niet worden beschouwd als een aanvaarding van die factuur, behalve wanneer deze afwezigheid van betwisting een omstandig stilzwijgen uitmaakt. De uitdrukkelijke of stilzwijgende aanvaarding van een factuur door een persoon die geen onderneming is, maakt een feitelijk vermoeden uit. Iedere overeenkomst die afwijkt van de regels in dit lid en afgesloten is voor het ontstaan van het geschil, is nietig.
```

### civil-code-book-8-evidence-2019 p-73c2c6d0caa0e7423431d2df (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 8.12. Onmogelijkheid om te bewijzen
De in artikel 8.9 bedoelde regels lijden uitzondering in geval van materiële of morele onmogelijkheid zich een akte te verschaffen of indien het gebruikelijk is geen akte op te stellen.
Hetzelfde geldt wanneer de akte verloren is gegaan door overmacht.
```

### civil-code-book-8-evidence-2019 p-04fb240d9eccefcaf289c64e (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 8.28. Toelaatbaarheid en bewijswaarde van getuigenissen
Getuigenissen zijn enkel toelaatbaar in de gevallen waarin de wet het bewijs met alle bewijsmiddelen toelaat.
Hun bewijswaarde wordt overgelaten aan het oordeel van de rechter.
Afdeling 3. Bewijs door feitelijke vermoedens
```

### civil-code-book-8-evidence-2019 p-106dc554d65f9ce0d25220d1 (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 8.29. Toelaatbaarheid en bewijswaarde van feitelijke vermoedens
Feitelijke vermoedens zijn enkel toelaatbaar in de gevallen waarin de wet het bewijs met alle bewijsmiddelen toelaat.
Hun bewijswaarde wordt overgelaten aan het oordeel van de rechter, die ze enkel zal aannemen indien zij op één of meer ernstige en precieze aanwijzingen berusten. Voor zover het vermoeden op meerdere aanwijzingen steunt, moeten ze met elkaar overeenstemmend zijn.
Afdeling 4. Bekentenis
```

### civil-code-book-8-evidence-2019 p-ed1d7cda9ab03d979d348b02 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 8.30. Kenmerken van de bekentenis
De bekentenis kan gerechtelijk of buitengerechtelijk, uitdrukkelijk of stilzwijgend, al dan niet intentioneel zijn.
```

### economic-law-code-2013 p-27598813d5bf32fcd71fcd68 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Tekst
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
```

### economic-law-code-2013 p-098d024696723d298aad7a76 (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. I.1.[1 Behoudens andersluidende bepaling [3 ...]3, wordt voor de toepassing van dit Wetboek verstaan onder :
1� [3 onderneming : elk van volgende organisaties :
(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;
(b) iedere rechtspersoon;
(c) iedere andere organisatie zonder rechtspersoonlijkheid.
Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :
(a) iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;
(b) iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;
(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten, de meergemeentezones, de binnengemeentelijke territoriale organen, de Franse Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie, de Gemeenschappelijke Gemeenschapscommissie en de openbare centra voor maatschappelijk welzijn;]3
2� consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;
3� minister : de minister bevoegd voor Economie;
4� producten : goederen en diensten, onroerende goederen, rechten en verplichtingen;
5� dienst : elke prestatie verricht door een onderneming in het kader van haar professionele activiteit of in uitvoering van haar statutair doel;
6� goederen : de lichamelijke roerende zaken;
7� gedragscode : een overeenkomst of een aantal niet bij wettelijke, reglementaire of bestuursrechtelijke bepalingen voorgeschreven regels waarin wordt vastgesteld hoe ondernemingen die zich aan de code binden, zich moeten gedragen met betrekking tot een of meer handelspraktijken of bedrijfssectoren;
8� lidstaat : een lidstaat van de Europese Unie of in zoverre het akkoord over de Europese Economische Ruimte het voorziet, een Staat die dit akkoord heeft ondertekend;
9� werkdagen : het geheel van alle kalenderdagen met uitsluiting van de zondagen en wettelijke feestdagen. Als een termijn, uitgedrukt in werkdagen, op een zaterdag afloopt, wordt hij verlengd tot de eerstvolgende werkdag;
10� adres : een geografisch adres en, in voorkomend geval, het elektronisch adres;
11� elektronisch adres : een geheel van elektronische gegevens waarmee een persoon elektronisch kan gecontacteerd worden;
12� geografisch adres : het geheel van geografische gegevens omvattend, in voorkomend geval, het huisnummer, de straat, de postcode en de gemeente waar een persoon een vestiging heeft of gecontacteerd kan worden;
```

### economic-law-code-2013 p-27ceb1588b732a9e8f9eae5e (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
13� FOD Economie : de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie;
[2 14� beoefenaar van een vrij beroep: elke onderneming wiers activiteit er hoofdzakelijk in bestaat om, op onafhankelijke wijze en onder eigen verantwoordelijkheid, intellectuele prestaties te verrichten waarvoor een voorafgaande opleiding en een permanente vorming is vereist en die onderworpen is aan een plichtenleer waarvan de naleving door of krachtens een door de wet aangeduide tuchtrechtelijke instelling kan worden afgedwongen;]2
[4 15� duurzame gegevensdrager: elk hulpmiddel dat een fysieke persoon of rechtspersoon in staat stelt om persoonlijk aan hem gerichte informatie op te slaan, op een wijze die deze informatie voor hem toegankelijk maakt voor toekomstig gebruik gedurende een tijdsduur die is afgestemd op het doel waarvoor de informatie kan dienen, en die een ongewijzigde reproductie van de opgeslagen informatie mogelijk maakt. Voor zover deze functionaliteiten bewaard worden, kunnen als duurzame gegevensdrager beschouwd worden het papier of, in een digitale omgeving, een e-mail ontvangen door de bestemmeling of een elektronisch document bewaard op een opslagapparaat of toegevoegd aan een e-mail ontvangen door de bestemmeling;]4
[5 16� omzet voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het bedrag van de andere dan niet-recurrente ontvangsten;
17� balanstotaal voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het grootste van de twee bedragen vermeld onder de bezittingen en de schulden.]5
[4 Wanneer de uitdrukking "duurzame gegevensdrager" voorkomt in een wettelijke of reglementaire bepaling, moet ervan worden uitgegaan dat het begrip gedefinieerd is overeenkomstig de definitie bedoeld in 15� van het eerste lid;]4
[7 18� persoonsgegevens: de persoonsgegevens zoals gedefinieerd in artikel 4, punt 1), van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.]7
[6 Het eerste lid, 1�, 4�, en 5�, is niet van toepassing op boek XI. Het eerste lid, 8�, is niet van toepassing op boek XI, titels 3 tot en met 8.]6]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
(2)<W 2017-08-11/14, art. 65, 058; Inwerkingtreding : 01-05-2018>
(3)<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>
(4)<W 2018-09-20/14, art. 3, 067; Inwerkingtreding : 20-10-2018>
(5)<W 2019-03-23/06, art. 27, 070; Inwerkingtreding : 01-05-2019>
(6)<W 2018-07-08/06, art. 3, 061; Inwerkingtreding : 01-12-2020>
(7)<W 2022-05-08/01, art. 3, 107; Inwerkingtreding : 28-05-2022>
Titel 2. - Definities eigen aan bepaalde boeken
HOOFDSTUK 1. [1 Definities eigen aan boek III.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### civil-code-book-7-act-2026 p-3ea282754549fc1e246f7924 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 9. In artikel 5.160, § 2, tweede lid, van het Burgerlijk Wetboek worden de woorden ", in de zin van artikel I.1, eerste lid, 1°, van het Wetboek van economisch recht," opgeheven.
```

### civil-code-book-7-act-2026 p-a43a88d6504c57cf2c883aae (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 10. In artikel 8.11, § 1, eerste lid, van hetzelfde Wetboek worden worden de woorden ", zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht" opgeheven.
```

### civil-code-book-7-act-2026 p-1e23f101fcfa8de715aad37d (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 11. In artikel 8.35 van hetzelfde Wetboek wordt de zin "Hij mag door haar teruggewezen worden, tenzij de partij naar wie de eed wordt teruggewezen persoonlijk betrokken is bij het feit dat het voorwerp ervan uitmaakt." vervangen als volgt:
"Hij mag door haar teruggewezen worden, tenzij alleen zij persoonlijk betrokken is bij het feit dat het voorwerp ervan uitmaakt.".
```

### civil-code-book-7-act-2026 p-635eba51d4c740418be4a517 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 3. In artikel 1.8 van het Burgerlijk Wetboek, gewijzigd bij de wet van 19 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt aangevuld met een lid, luidende:
"Binnen een door hem opgelegde redelijke termijn kan de derde van de vertegenwoordigde eisen om standpunt in te nemen. Na het verstrijken van deze termijn vervalt het recht van de vertegenwoordigde om de rechtshandeling te bekrachtigen.";
2° in paragraaf 6, eerste zin, worden de woorden "noch in geval van een belangenconflict" opgeheven.
```

### civil-code-book-7-act-2026 p-43f07fcde6a29a10b138c42c (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 4. In boek 1 van hetzelfde Wetboek wordt een artikel 1.13 ingevoegd, luidende:
"Art. 1.13. Definitie van consument en onderneming
Wordt verstaan onder:
1° consument: iedere persoon in de zin van artikel I.1, 2°, van het Wetboek van economisch recht;
2° onderneming: iedere persoon in de zin van artikel I.8, 39°, van het Wetboek van economisch recht.".
```

### civil-code-book-7-act-2026 p-83f27e940685b403569b150e (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Art. 5. In artikel 5.11 van hetzelfde Wetboek worden de volgende wijzigingen aangebracht:
a) de woorden "in de zin van het Wetboek van economisch recht" worden opgeheven;
b) de woorden "in de zin van dat Wetboek" worden opgeheven.
```

### economic-law-code-2013 p-8a6dc9d49d3bff09a1971de9 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
12� nominale hoeveelheid: het op een voorverpakking aangegeven gewicht of volume dat overeenstemt met de nettohoeveelheid die deze voorverpakking wordt geacht te bevatten;
13� reclame: iedere mededeling die rechtstreeks of onrechtstreeks ten doel heeft de verkoop van producten te bevorderen, ongeacht de plaats of de aangewende communicatiemiddelen;
14� vergelijkende reclame: elke vorm van reclame waarbij een concurrent dan wel door een concurrent aangeboden goederen of diensten uitdrukkelijk of impliciet worden genoemd.
15� overeenkomst op afstand: iedere overeenkomst die tussen de onderneming en de consument wordt gesloten in het kader van een georganiseerd systeem voor verkoop of dienstverlening op afstand zonder gelijktijdige fysieke aanwezigheid van de onderneming en de consument en waarbij, tot op en met inbegrip van het moment waarop de overeenkomst wordt gesloten, uitsluitend gebruik wordt gemaakt van een of meer technieken voor communicatie op afstand;
16� techniek voor communicatie op afstand: ieder middel dat, zonder gelijktijdige fysieke aanwezigheid van onderneming en consument, kan worden gebruikt voor de sluiting van de overeenkomst tussen deze partijen;
17� communicatietechniek-exploitant: iedere natuurlijke persoon of rechtspersoon, publiekrechtelijk of privaatrechtelijk, wiens beroepsactiviteit erin bestaat ��n of meer technieken voor communicatie op afstand aan de ondernemingen ter beschikking te stellen;
18� financi�le dienst: iedere dienst van bancaire aard of op het gebied van kredietverstrekking, verzekering, individuele pensioenen, beleggingen en betalingen;
19� [4 ...]4
20� aanbieder: iedere onderneming die optreedt als de contractuele verrichter van diensten op grond van overeenkomsten op afstand;
21� gezamenlijk aanbod: het aanbod waarbij de al dan niet kosteloze verkrijging van goederen of diensten gebonden is aan de verkrijging van andere goederen of diensten;
22� onrechtmatig beding: elk beding of elke voorwaarde in een overeenkomst tussen een onderneming en een consument die, alleen of in samenhang met een of meer andere bedingen of voorwaarden, een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen ten nadele van de consument;
23� handelspraktijk: iedere handeling, omissie, gedraging, voorstelling van zaken of commerci�le communicatie, met inbegrip van reclame en marketing, van een onderneming, die rechtstreeks verband houdt met de verkoopbevordering, verkoop of levering van een product;
24� het economische gedrag van consumenten wezenlijk verstoren: een handelspraktijk gebruiken om het vermogen van de consument om een ge�nformeerd besluit te nemen merkbaar te beperken, waardoor de consument tot een transactie besluit waartoe hij anders niet had besloten;
25� professionele toewijding: het normale niveau van bijzondere vakkundigheid en zorgvuldigheid dat redelijkerwijs van een onderneming in haar activiteitsdomein ten aanzien van de consument mag worden verwacht, overeenkomstig de eerlijke handelsgebruiken;
26� uitnodiging tot aankoop: een commerci�le boodschap die de kenmerken en de prijs van het product op een aan het gebruikte medium aangepaste wijze vermeldt en de consument aldus in staat stelt een aankoop te doen;
27� ongepaste be�nvloeding: het uitbuiten van een machtspositie ten aanzien van de consument om, zelfs zonder gebruik van of dreiging met fysiek geweld, druk uit te oefenen op een wijze die het vermogen van de consument om een ge�nformeerd besluit te nemen, aanzienlijk beperkt;
28� besluit over een transactie: elk door een consument genomen besluit over de vraag of, en, zo ja, hoe en op welke voorwaarden hij een product koopt, geheel of gedeeltelijk betaalt, behoudt of van de hand doet, of een contractueel recht uitoefent in verband met het product, ongeacht of de consument wel of niet tot handelen overgaat;
29� collectieve consumentenovereenkomst: een akkoord dat afgesloten wordt binnen de [2 bijzondere raadgevende commissie Verbruik]2 tussen de consumentenorganisaties en de beroepsorganisaties, en die de relaties regelt tussen ondernemingen en consumenten wat betreft goederen of diensten of categorie�n van goederen of diensten;
30� volgens specificaties van de consument vervaardigde goederen: goederen die niet geprefabriceerd zijn en die worden vervaardigd op basis van een individuele keuze of beslissing van de consument;
31� buiten verkoopruimten gesloten overeenkomst: iedere overeenkomst tussen de onderneming en de consument:
```

### economic-law-code-2013 p-225c6129bd1ec0e7c707cc0c (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
a) die wordt gesloten in gelijktijdige fysieke aanwezigheid van de onderneming en de consument op een andere plaats dan de verkoopruimten van de onderneming; of
b) waarvoor een aanbod werd gedaan door de consument onder dezelfde omstandigheden als bedoeld onder a); of
c) die gesloten wordt in de verkoopruimten van de onderneming of met behulp van een techniek voor communicatie op afstand, onmiddellijk nadat de consument persoonlijk en individueel is aangesproken op een plaats die niet de verkoopruimte van de onderneming is, in gelijktijdige fysieke aanwezigheid van de onderneming en de consument; of
d) die gesloten wordt tijdens een excursie die door de onderneming is georganiseerd met als doel of effect de promotie en de verkoop van goederen of diensten aan de consument.
32� verkoopruimten:
a) iedere onverplaatsbare ruimte voor detailhandel waar de onderneming op permanente basis zijn activiteiten uitvoert; of
b) iedere verplaatsbare ruimte voor detailhandel waar de onderneming gewoonlijk zijn activiteiten uitvoert;
33� verkoopsovereenkomst: iedere overeenkomst waarbij de onderneming de eigendom van goederen aan de consument overdraagt of zich ertoe verbindt deze over te dragen en de consument de prijs daarvan betaalt of zich ertoe verbindt de prijs daarvan te betalen, met inbegrip van elke overeenkomst die zowel goederen als diensten betreft;
34� [6 dienstenovereenkomst: iedere andere overeenkomst dan een verkoopovereenkomst, waarbij de onderneming de consument een dienst, met inbegrip van een digitale dienst, levert of zich ertoe verbindt deze te leveren en de consument de prijs daarvan betaalt of zich ertoe verbindt de prijs te betalen;]6
35� [6 digitale inhoud: gegevens die in digitale vorm worden geproduceerd en geleverd;]6
36� openbare veiling: een verkoopmethode waarbij goederen of diensten door de onderneming worden aangeboden aan consumenten die persoonlijk aanwezig zijn of de mogelijkheid krijgen om persoonlijk aanwezig te zijn op de veiling, door middel van een transparante competitieve biedprocedure, onder leiding van een ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen, en waarbij de winnende bieder verplicht is de goederen of diensten af te nemen;
37� commerci�le garantie: iedere verbintenis van de onderneming of een producent om boven hetgeen hij wettelijk verplicht is uit hoofde van het recht op conformiteit, aan de consument de betaalde prijs terug te betalen of de goederen op enigerlei wijze te vervangen, herstellen of onderhouden, wanneer die niet voldoen aan de specificaties of aan enige andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de desbetreffende reclameboodschappen ten tijde van of v��r de sluiting van de overeenkomst;
38� aanvullende overeenkomst: een overeenkomst waarbij een consument goederen of diensten verwerft in verband met een overeenkomst, en deze goederen of diensten door de onderneming worden geleverd of door een derde partij op basis van een afspraak tussen die derde partij en de onderneming;]1
[5 39� onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen;]5
[6 40� digitale dienst:
a) een dienst die de consument in staat stelt gegevens in digitale vorm te cre�ren, te verwerken of op te slaan, of toegang tot die gegevens te krijgen; of
b) een dienst die voorziet in de mogelijkheid van het delen van gegevens of andere interactie met gegevens in digitale vorm die door de consument of door andere gebruikers van die dienst worden ge�pload of gecre�erd;
41� onlinemarktplaats: een dienst die gebruiktmaakt van software, waaronder een website, een deel van een website, of een applicatie, beheerd door of namens de onderneming, die consumenten in staat stelt op afstand overeenkomsten te sluiten met andere ondernemingen of consumenten;
42� aanbieder van een onlinemarktplaats: iedere onderneming die consumenten een onlinemarktplaats aanbiedt;
43� compatibiliteit: het vermogen van de digitale inhoud of digitale dienst om te functioneren met hardware of software waarmee digitale inhoud of digitale diensten van hetzelfde type gewoonlijk worden gebruikt, zonder de noodzaak om de digitale inhoud of digitale dienst te converteren;
```

### economic-law-code-2013 p-4da9f3fe8c3d51afedf4682c (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
44� functionaliteit: het vermogen van [9 de goederen,]9 de digitale inhoud of digitale dienst om zijn functies te vervullen met betrekking tot het doel ervan;
45� interoperabiliteit: het vermogen van de digitale inhoud of digitale dienst om te functioneren met hardware of software die verschilt van die waarmee digitale inhoud of digitale diensten van hetzelfde type gewoonlijk worden gebruikt;
46� rangschikking: het relatieve belang dat wordt gegeven aan producten zoals gepresenteerd, georganiseerd of meegedeeld door de onderneming, ongeacht de voor die presentatie, organisatie of mededeling gebruikte technologische middelen;
47� product: goederen, diensten, onroerende goederen, digitale diensten, digitale inhoud, rechten en verplichtingen;]6
[7 48� "Bel me niet meer!"-lijst: de lijst waarin de nummers zijn opgenomen waarvoor de abonnees en de gebruikers hun recht op verzet, overeenkomstig VI.110, � 2, hebben uitgeoefend]7;
[8 49� online interface: alle software, waaronder een website, een deel van een website of een applicatie, die door of namens een onderneming wordt beheerd en als middel dient om consumenten toegang te geven tot de goederen of diensten van die onderneming;]8
[9 50� milieuclaim: een boodschap of voorstelling die niet verplicht is uit hoofde van het Europese Unie- of het nationale recht, in welke vorm ook, met inbegrip van tekst, beeldende, grafische of symbolische voorstellingen, zoals labels, merknamen, bedrijfsnamen of productnamen, in de context van een commerci�le communicatie, waarin wordt gesteld of ge�mpliceerd dat een product, productcategorie, merk of onderneming een positief effect of geen effect op het milieu heeft, dan wel minder schadelijk voor het milieu is dan andere producten, productcategorie�n, merken of ondernemingen, of dit effect in de loop der tijd is verbeterd;
51� generieke milieuclaim: een schriftelijk of mondeling, waaronder via audiovisuele media, gedane milieuclaim die niet in een duurzaamheidskeurmerk is opgenomen, en waarbij de specificatie van de claim niet in duidelijke en in het oog springende bewoordingen op hetzelfde medium is aangeboden;
52� duurzaamheidskeurmerk: een vrijwillig betrouwbaarheidskeurmerk, kwaliteitskeurmerk of gelijkwaardig keurmerk, publiek of privaat, dat tot doel heeft een product, een proces of een bedrijfsactiviteit te onderscheiden en te promoten door verwijzing naar de milieu- of sociale kenmerken ervan of beide, met uitsluiting van verplichte keurmerken die Europese Unie- of nationaalrechtelijk vereist zijn;
53� certificeringsregeling: een verificatieregeling van een derde waarmee wordt gecertificeerd dat een product, proces of bedrijfsactiviteit aan bepaalde vereisten voldoet, op grond waarvan een overeenkomstig duurzaamheidskeurmerk mag worden gebruikt, en waarvan de voorwaarden, met inbegrip van de vereisten van de regeling, openbaar beschikbaar zijn en aan de volgende criteria voldoen:
a) de regeling staat op grond van transparante, eerlijke en niet-discriminerende voorwaarden open voor alle ondernemingen die bereid en in staat zijn om aan de vereisten van de regeling te voldoen;
b) de vereisten van de regeling worden in overleg met deskundigen en belanghebbenden ter zake uitgewerkt door de eigenaar van de regeling;
c) de regeling omvat procedures voor het aanpakken van niet-naleving van de vereisten van de regeling en voorziet in de intrekking of schorsing van het gebruik door de onderneming van het duurzaamheidskeurmerk in geval van niet-naleving van de vereisten van de regeling; en
d) het toezicht op de naleving van de vereisten van de regeling door de onderneming is onderworpen aan een objectieve procedure door een derde wiens bekwaamheid en onafhankelijkheid van zowel de eigenaar van de regeling als de onderneming berusten op internationale, Europese Unie- of nationale normen en procedures;
54� erkende voortreffelijke milieuprestaties: milieuprestaties die in overeenstemming zijn met Verordening (EG) nr. 66/2010 van het Europees Parlement en de Raad van 25 november 2009 betreffende de EU-milieukeur of met nationale of regionale EN ISO 14024 type I-milieukeurregelingen die officieel erkend zijn in de lidstaten, of de hoogste milieuprestaties in overeenstemming met ander toepasselijk Europees Unierecht;
55� duurzaamheid: duurzaamheid in de zin van artikel 1649bis, 12�, van het oud Burgerlijk Wetboek;
56� software-update: een gratis update, met inbegrip van een beveiligingsupdate, die noodzakelijk is om de conformiteit van de goederen met digitale elementen, digitale inhoud en digitale diensten te behouden overeenkomstig de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek;
57� verbruiksgoed: een component van een goed dat herhaaldelijk wordt verbruikt en dat moet worden vervangen of aangevuld om het goed naar behoren te laten functioneren;
58� commerci�le levensduurgarantie: een commerci�le levensduurgarantie van de producent bedoeld in artikel 1649septies van het oud Burgerlijk Wetboek, op grond waarvan de producent gedurende de volledige looptijd van de commerci�le levensduurgarantie rechtstreeks jegens de consument aansprakelijk is voor reparatie of vervanging van de goederen overeenkomstig de in artikel 1649quinquies, � 3, van het oud Burgerlijk Wetboek uiteengezette voorwaarden, indien de goederen hun duurzaamheid niet behouden;
59� producent: producent in de zin van artikel 1649bis, 3�, van het oud Burgerlijk Wetboek;
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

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
Dossiernummer : 2019041329
Naar boven
Naar boven
```

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Titel
2019A12168
13 APRIL 2019. - BURGERLIJK WETBOEK - BOEK 8 : " Bewijs "(NOTA : Raadpleging van vroegere versies vanaf 14-05-2019 en tekstbijwerking tot 29-03-2024)
Bron: Justitie
Publicatie: 14 mei 2019
Nummer: 2019A12168
bladzijde: 46353
Dossiernummer: 2019-04-13/29
Inwerkingtreding : 1 november 2020
1 gearchiveerde versie
1 uitvoeringbesluit
```

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### e-invoicing-act-2024-02-06 p-1324021cb3b7c19d3b0b302b (context by lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c)

```text
HOOFDSTUK 3. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992
```

### e-invoicing-act-2024-02-06 p-4fa46a679b3802af6409cbca (cited by lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c)

```text
Art. 4. In artikel 64ter, eerste lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 8 juni 2008 en laatstelijk gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de bepaling onder 1° wordt hersteld als volgt:
"1° de kosten, met uitzondering van deze die bestaan uit afschrijvingen, verbonden aan factureringspakketten voor het opstellen, verzenden en ontvangen van elektronische facturen in een gestructureerde vorm die automatische en elektronische verwerking ervan mogelijk maakt in het kader van de verplichtingen opgelegd overeenkomstig de wet van 6 februari 2024 tot wijziging van het Wetboek van de belasting over de toegevoegde waarde en het Wetboek van de inkomstenbelastingen 1992 wat de invoering van de verplichting tot elektronische facturering betreft;";
2° de bepaling onder 1° wordt opgeheven.
```

### e-invoicing-act-2024-02-06 p-2dd6b3b1019db7057dcf42f5 (cited by lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c)

```text
Art. 5. In artikel 194octies van hetzelfde Wetboek, ingevoegd bij de wet van 26 maart 2018 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "en 64ter" worden vervangen door de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid,";
2° het artikel wordt aangevuld met een lid, luidende:
"Artikel 64ter, eerste lid, 1°, is slechts van toepassing ten name van vennootschappen die als kleine vennootschap worden aangemerkt.";
3° in het eerste lid worden de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid" vervangen door de woorden "en 64ter";
4° het tweede lid wordt opgeheven.
HOOFDSTUK 4. - Inwerkingtreding
```

### e-invoicing-act-2024-02-06 p-c19f7a0b73d1a65801fa0749 (cited by lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c)

```text
Art. 6.Deze wet treedt in werking op 1 januari 2026.
[1 ...]1
In afwijking van het eerste lid, treden de artikelen 4, 1°, en 5, 1° en 2°, in werking op 1 januari 2024 en zijn van toepassing vanaf aanslagjaar 2025 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2024.
In afwijking van het eerste lid, treden de artikelen 4, 2°, en 5, 3° en 4°, in werking op 1 januari 2028 en zijn van toepassing vanaf aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
----------
(1)<W 2026-02-10/04, art. 6, 002; Inwerkingtreding : 02-03-2026>
```

### e-invoicing-act-2024-02-06 p-d9fc305190d6bf5f734416c2 (context by lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K55-3743 Integraal verslag: 1 februari 2024.
```

### economic-law-code-2013 p-8962765cabc87d9107fce990 (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Art. XIX.3. [1 De onderneming verstrekt onverwijld, op vraag van de consument, op een duurzame drager, alle bewijsstukken van de schuld en alle nodige informatie over hoe een betwisting van de schuld in te dienen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 3. [1 - Schadebedingen]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-df7891456b66d9c743503c8b (cited by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Art. XIX.4. [1 In geval van gehele of gedeeltelijke niet-betaling van de schuld na het verstrijken van de termijn bedoeld in artikel XIX.2, � 1, kan geen enkele andere betaling dan deze hierna vermeld worden gevorderd van de consument:
1� de verwijlinteresten die niet hoger mogen zijn dan de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten bedoeld in artikel 5, tweede lid, van de wet van 2 augustus 2002 betreffende de bestrijding van de betalingsachterstand bij handelstransacties. Deze interesten worden berekend op de nog te betalen som, en/of;
2� een forfaitaire vergoeding, in zoverre ze uitdrukkelijk bepaald is, waarvan het bedrag niet hoger mag zijn dan:
a) 20 euro als het verschuldigde saldo lager dan of gelijk aan 150 euro is;
b) 30 euro vermeerderd met 10 % van het verschuldigde bedrag op de schijf tussen 150,01 en 500 euro als het verschuldigde saldo tussen 150,01 en 500 euro is;
c) 65 euro vermeerderd met 5 % van het verschuldigde bedrag op de schijf boven 500 euro met een maximum van 2000 euro als het verschuldigde saldo hoger dan 500 euro is.
De bedragen bedoeld in het eerste lid zijn bestemd om enerzijds de verwijlinteresten van de schuld, en anderzijds alle kosten van de minnelijke invordering van de onbetaalde schuld te dekken.
Is verboden en wordt voor niet geschreven gehouden, elk schadebeding dat bedragen bevat die niet bepaald zijn in het eerste lid.
Dit artikel geldt onverminderd artikel VI.83, 24�.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
TITEL 2. [1 - Minnelijke invordering van schulden van de consument]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 1, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 1. [1 - Minnelijke invordering van schulden van de consument]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-a8624e503fbdbb5b122e4668 (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Art. XIX.5. [1 Onverminderd de artikelen VI.92 tot VI.103 is de minnelijke invordering van schulden door een onderneming bij een persoon die niet de schuldenaar is, verboden.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Activiteit van minnelijke invordering van schulden]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
Afdeling 1. [1 Voorafgaande inschrijving]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### late-payment-act-2002 p-175a7fcdf75b80abb337fa7e (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
(3)<W 2021-08-14/12, art. 2, 010; Inwerkingtreding : 01-02-2022>
```

### late-payment-act-2002 p-a3d6c5b09a9a1194818be622 (cited by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Art. 5.[1 [2 Indien de schuldeiser zijn contractuele en wettelijke verplichtingen heeft vervuld en het verschuldigde bedrag niet op tijd heeft ontvangen, wordt het openstaande bedrag vanaf de daarop volgende dag van rechtswege en zonder ingebrekestelling verhoogd met een intrest, behalve indien de schuldenaar bewijst dat hij niet verantwoordelijk is voor de vertraging.]2 Indien de partijen niet anders zijn overeengekomen met inachtneming van artikel 7, is deze interest de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten en afgerond tot het hogere halve procentpunt. Indien het handelstransacties betreft tussen ondernemingen en overheidsinstanties, waarbij de schuldenaar een overheidsinstantie is, is deze interest de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten en afgerond tot het hogere halve procentpunt, ongeacht enige andersluidende overeenkomst tussen de partijen.]1
De Minister van Financiën zal de aldus bepaalde interestvoet, alsmede iedere wijziging van deze interestvoet, via een bericht in het Belgisch Staatsblad meedelen.
----------
(1)<W 2013-11-22/12, art. 7, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2021-08-14/12, art. 3, 010; Inwerkingtreding : 01-02-2022>
```

### late-payment-act-2002 p-9e11a9af1062a0b84ab1bab6 (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Art. 6.[1 [2 Als er verwijlintrest overeenkomstig de bepalingen van deze wet verschuldigd is, wordt het openstaande bedrag van rechtswege en zonder ingebrekestelling verhoogd met een forfaitaire vergoeding van 40 euro voor de invorderingskosten van de schuldeiser.]2
Bovenop dit forfaitaire bedrag heeft de schuldeiser recht op een redelijke schadeloosstelling voor alle andere invorderingskosten welke dat vaste bedrag te boven gaan en die ontstaan zijn door de laattijdige betaling, hierin begrepen de rechtsplegingvergoeding overeenkomstig de bepalingen van het Gerechtelijk Wetboek.]1
----------
(1)<W 2013-11-22/12, art. 8, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2021-08-14/12, art. 4, 010; Inwerkingtreding : 01-02-2022>
```

### fps-finance-late-payment-rate-page p-a087ef6129865ac554bda6c6 (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Directiecomité
Organigram
Algemene administraties
Beleidsexpertise en -ondersteuning
Fiscaliteit
Inning en invordering
Bijzondere Belastinginspectie
Douane en accijnzen
Patrimoniumdocumentatie
Thesaurie
Expertisegebieden per dienst
Over de Thesaurie
Stafdiensten
Diensten van de Voorzitter
Autonome diensten
```

### fps-finance-late-payment-rate-page p-25bf069abc5a270abe015f0c (cited by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Wettelijke rentevoet van toepassing ingeval van betalingsachterstand bij handelstransacties
Voor de tweede semester 2026 bedraagt de toepasselijke wettelijke rentevoet voor betalingsachterstand bij handelstransacties 10,5%.
De wettelijke rentevoet voor het jaar 2026 bedraagt 4,5%.
(Wet van 2 augustus 2002 betreffende de bestrijding van de betalingsachterstand bij handelstransacties, ten uitvoer van de richtlijn 2000/35/EG van het Europees Parlement en de Raad van 29 juni 2000).
Bijkomende informatie over de toepasselijke wettelijke rentevoeten vindt u in de informatienota (PDF, 210.85 KB).
Home
Over de FOD
De Minister
Strategie
Structuur en diensten
Directiecomité
Organigram
Algemene administraties
Beleidsexpertise en -ondersteuning
Fiscaliteit
Inning en invordering
Bijzondere Belastinginspectie
Douane en accijnzen
Patrimoniumdocumentatie
Thesaurie
```

### fps-finance-late-payment-rate-page p-227b717f460122a5dbb30c21 (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Expertisegebieden per dienst
Over de Thesaurie
Stafdiensten
Diensten van de Voorzitter
Autonome diensten
Personeelsmiddelen
Werkingsbudget
Regelgeving
Jaarverslagen
Engagementen van de federale administraties
Milieubeheer
Instellingen die afhangen van de FOD Financiën
Sociale media
Privacy
Openbaarheid van bestuur
Fisconetplus
Bibliotheek
Statistieken en analysen
Overheidsopdrachten
Werken bij ons
```

### fps-finance-legal-interest-rates-note-2026-h2 p-d47766780db5deb28c944a0a (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
zijn gesloten):7,5 % (B.S. 5/9/2014);
- tweede semester 2014 (voor de overeenkomsten gesloten, vernieuwd of
verlengd vanaf 16 maart 2013): 8,5 % (B.S. 5/9/2014);
- vanaf 1 januari 2015 tot en met 31 december - vanaf 1 januari 2015 tot en met 15 maart 2015 (voor de overeenkomsten
2015 : 2,50 % (B.S. 30/01/2015); die vóór 16 maart 2013 zijn gesloten): 7,5 % (B.S. 16/03/2015);
- 1ste semester 2015 (voor de overeenkomsten gesloten, vernieuwd of
verlengd vanaf 16 maart 2013): 8,5 % (B.S. 16/03/2015);
- tweede semester 2015: 8,5 % (B.S. 13/08/2015);
- vanaf 1 januari 2016 tot en met 31 - 1ste semester 2016: 8,5 % (B.S. 01/02/2016);
december 2016 : 2,25 % (B.S. 18/01/2016); - tweede semester 2016: 8 % (B.S. 11/08/2016);
- vanaf 1 januari 2017 tot en met 31
december 2017: 2 % (B.S. 27/01/2017); - 1ste semester 2017: 8 % (B.S. 30/01/2017);
- tweede semester 2017: 8 % (B.S. 13/07/2017);
- vanaf 1 januari 2018 tot en met 31
december 2018: 2 % (B.S. 11/01/2018); - 1ste semester 2018: 8 % (B.S. 24/01/2018);
- tweede semester 2018: 8 % (B.S. 25/07/2018);
5
- vanaf 1 januari 2019 tot en met 31 - 1ste semester 2019: 8 % (B.S. 29/01/2019);
december 2019: 2 % (B.S. 14/01/2019); - tweede semester 2019: 8 % (B.S. 18/07/2019);
- vanaf 1 januari 2020 tot en met 31 - 1ste semester 2020: 8 % (B.S. 06/02/2020);
```

### fps-finance-legal-interest-rates-note-2026-h2 p-fbdb7d56362b24304dc0fc21 (cited by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
december 2020 : 1,75 % (B.S. 27/01/2020); - tweede semester 2020:8% (B.S. 24/08/2020);
- vanaf 1 januari 2021 tot en met 31 - 1ste semester 2021: 8 % (B.S. 24/02/2021);
december 2021 : 1,75 % (B.S. 12/02/2021); - tweede semester 2021:8% (B.S. 02/08/2021);
- vanaf 1 januari 2022 tot en met 31 - 1ste semester 2022: 8 % (B.S. 24/02/2022);
december 2022 : 1,50 % (B.S. 01/03/2022); - tweede semester 2022: 8% (B.S. 25/08/2022).
- vanaf 1 januari 2023 tot en met 31 - 1ste semester 2023: 10,5 % (B.S. 17/03/2023);
december 2023 : 5,25 % (B.S. 31/01/2023); - tweede semester 2023: 12% (B.S. 29/09/2023).
- vanaf 1 januari 2024 tot en met 31 - 1ste semester 2024: 12,5 % (B.S. 19/02/2024);
december 2024 : 5,75 % (B.S. 23/02/2024); - tweede semester 2024: 12,5 % (B.S. 30/07/2023).
- vanaf 1 januari 2025 tot en met 31 - 1ste semester 2025: 11,5 % (B.S. 04/04/2025);
december 2025 : 4,5 % (B.S. 03/02/2025); - Tweede semester 2025 : 10,5% (B.S. **/**/2025).
- vanaf 1 januari 2026 tot en met 31 december - 1ste semester 2026: 10,5% (B.S. 25/03/2026);
2026 : 4,5% (B.S. 30/01/2026); - Tweede semester 2026 : 10,5% (B.S. **/**/2026);
6
Het zijn aanvullende rentevoeten:
De contracterende partijen bedingen vrij het bedrag van de conventionele intrest.
(Artikel 1 van de Wet van 05/05/1865)
Burgerlijk Wetboek
```

### fps-finance-legal-interest-rates-note-2026-h2 p-820ebbce5b6790092b03802a (context by lk-b6a857d7-f312-4731-8db5-c5283006f198)

```text
Art. 5.240. Eerste lid. Onverminderd het recht op buitengerechtelijke invorderingskosten, bestaat het herstel verschuldigd
wegens vertraging in de nakoming van een geldschuld uitsluitend in de interest aan de wettelijke interestvoet, behoudens
de uitzonderingen waarin de wet of het contract voorzien.
Tweede lid. Deze moratoire interest is verschuldigd zonder dat de schuldeiser het bestaan en de omvang van de schade
hoeft te bewijzen.
Wet van 02/08/2002
ANDERE INFORMATIE Derde lid. Zij is verschuldigd Art. 4 (gewijzigd door de wetten van 22 november 2013 en 14 augustus 2021).
vanaf de dag van de
ingebrekestelling, tenzij de wet of § 1. Indien er in de overeenkomst geen datum of termijn voor betaling is vastgesteld,
het contract ze van rechtswege dient elke betaling tot vergoeding van een handelstransactie tussen ondernemingen te
doet lopen. gebeuren binnen een termijn van dertig kalenderdagen te rekenen vanaf de dag volgend
op die:
1° van de ontvangst door de schuldenaar van de factuur of een gelijkwaardig verzoek
tot betaling, of
2° van de ontvangst van de goederen of diensten, indien de datum van ontvangst van
de factuur of het gelijkwaardig verzoek tot betaling niet vaststaat of indien de
schuldenaar de factuur of het gelijkwaardig verzoek tot betaling eerder ontvangt dan
de goederen of diensten.
Onverminderd artikel 7, kunnen partijen een betalingstermijn overeenkomen die niet
meer dan zestig kalenderdagen mag bedragen. Een beding in een overeenkomst dat
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-829a947b-1d97-4472-94db-ac9edd53818f; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aange
[... 1343 more characters]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-6a0595aee902b3ef6999339c (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 22 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199120/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-415354cbf074d458b1e3f21e (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-f9861c850f8b55981cd291d4 (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
§ 2. Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-1d8b15ef759f7e833d1b5eec (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
§ 3. Deze collectieve arbeidsovereenkomst heeft tot doel de verordenende bepalingen vast te stellen in verband met de toekenning van de vorstvergoeding en de vergoeding-bouw aan de arbeiders die gerechtigd zijn de hoofdwerkloosheidsuitkering te ontvangen. Zij stelt ook de verordenende bepalingen vast met betrekking tot de toekenning van de wettelijke vergoeding bedoeld bij artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK II. Toekenningsvoorwaarden van de vorstvergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-bcad87965378cd70d1d1d41e (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
§ 3. Wanneer vergoedingen-bouw werden toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek), vordert Constructiv van de werkgever de terugbetaling van de vergoedingen-bouw voor de dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen boven de vermelde drempel van 24 dagen (tot en met de 60ste dag). In dat geval wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag;
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK VII. - Betalingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-ab474cfd3cc8fbfc187a0722 (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 13. De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna "wettelijke vergoeding" genoemd) wordt uitbetaald door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen, mits naleving van de procedures die ter zake in gemeen overleg worden vastgesteld met de raad van bestuur van Constructiv.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-2278a1d7feb7f14b6f3e023d (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 14. De betaling van de wettelijke vergoeding is als volgt geregeld :
a) Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar is de wettelijke vergoeding begrepen in de vorstvergoedingen en vergoedingen-bouw die in toepassing van deze collectieve arbeidsovereenkomst worden toegekend.
b) Aan de arbeiders die niet bedoeld zijn onder a) en die de hoofdwerkloosheidsuitkering genieten, betalen de uitbetalingsinstellingen de wettelijke vergoeding :
- Voor de dagen tijdelijke werkloosheid waarvoor zij de vorstvergoeding in toepassing van hoofdstuk II van deze overeenkomst hadden kunnen genieten, mochten zij recht hebben gehad op deze vergoeding;
- Voor de andere dagen tijdelijke werkloosheid ten gevolge van gebrek aan werk om economische redenen, weerverlet of technische stoornis, ten belope van 60 dagen per dienstjaar (uitgedrukt in een regeling van 6 vergoedbare dagen per week).
De vergoeding bedraagt 2 EUR per dag tijdelijke werkloosheid uitgedrukt in een regeling van 5 vergoedbare dagen per week (het aantal vergoede dagen dat uitgedrukt is in een regeling van 6 vergoedbare dagen per week wordt omgezet naar het overeenstemmend aantal dagen in een regeling van 5 vergoedbare dagen per week).
c) Voor de dagen tijdelijke werkloosheid wegens schorsing van de arbeidsovereenkomst bedoeld in de artikelen 49, 50 en 51 van de voormelde wet van 3 juli 1978 waarvoor Constructiv noch een vorstvergoeding of vergoeding-bouw, noch de wettelijke vergoeding toekent, betaalt de werkgever de wettelijke vergoeding aan de arbeider.
Als bewijs van uitputting van zijn rechten bij Constructiv, ontvangt de arbeider van zijn uitbetalingsinstelling een attest dat hij aan zijn werkgever moet overhandigen om de betaling te bekomen. Het attest vermeldt de datum vanaf wanneer de werkgever moet tussenkomen tot op het einde van het dienstjaar. De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid.
HOOFDSTUK VIII. - Terugvorderingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-5d3e6c0d481ab798eb129a96 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 15. § 1. Onverminderd de bepalingen van hoofdstuk VI van deze collectieve arbeidsovereenkomst, vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen (of het gedeelte van de vergoedingen-bouw dat daarmee overeenstemt), die de instellingen bedoeld in artikel 8 uitbetaald hebben aan de arbeiders die tijdelijk werkloos werden gesteld door die werkgever tijdens het lopende dienstjaar, wanneer het aantal wettelijke vergoedingen (hetzij alleen toegekend, hetzij als gedeelte van de vergoedingen-bouw) één of beide van de volgende twee drempels overschrijdt :
a) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
Bij de berekening van deze drempels wordt geen rekening gehouden met de wettelijke vergoedingen betaald (hetzij alleen, hetzij als gedeelte van de vergoedingen-vorst) voor de vorstperiodes of periodes van blijvende sneeuw bedoeld in artikel 2. De wettelijke vergoedingen betaald voor deze vorstperiodes of periodes van blijvende sneeuw worden niet teruggevorderd.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-22fe59e43e635d93bfd91e50 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 17. De bijzondere gevallen die niet op grond van de bepalingen van deze collectieve arbeidsovereenkomst kunnen worden opgelost worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK X. - Geldigheidsduur
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e63ae39aa7295325930e6aa1 (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer 181715/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-a3ca05d5aa8a8962789d71f2 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202557 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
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

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-178665fce925f4138e9727f4 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
22 OKTOBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-820b1d019443bbba5e87a059 (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### rva-infoblad-e21-construction-economic p-f5d704cd7d3c28466829bd67 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### rva-infoblad-e21-construction-economic p-a72719a96ed494a959daa741 (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Hebben uw arbeiders recht op een supplement bovenop hun uitkering?
De wet voorziet twee supplementen:
Een supplement voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Bij tijdelijke werkloosheid wegens werkgebrek op grond van economische oorzaken hebben uw arbeiders in de bouwsector recht op een supplement bovenop hun werkloosheidsuitkering voor elke dag waarop ze tijdelijk werkloos worden gesteld. Het minimumbedrag van het supplement bedraagt 2 euro per werkloosheidsdag.
U moet dit supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een Fonds voor Bestaanszekerheid.
Daarnaast voorziet de wet van 5 november 2023 houdende diverse bepalingen (BS 23.11.2023) dat uw arbeiders vanaf 1 januari 2024 mogelijks (*) ook nog recht hebben op een bijkomende toeslag van 5,20 euro per dag (geïndexeerde bedrag, geldig vanaf 1 februari 2025) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering:
indien het bruto maandloon van uw arbeiders niet hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;
indien het bruto maandloon van uw arbeiders hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht.
Deze toeslag compenseert het feit dat het bedrag van de tijdelijke werkloosheidsuitkeringen (met uitzondering van tijdelijke werkloosheid wegens overmacht) vanaf 1 januari 2024 60% van het gemiddelde dagloon bedraagt.
U moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
(*) Uitzondering: u moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor uw arbeiders een supplement ontvangen dat ten minste gelijk is aan de bijkomende toeslag.
```

### rva-infoblad-e21-construction-economic p-849ce54bc54a0f3f69f90fb4 (context by lk-829a947b-1d97-4472-94db-ac9edd53818f)

```text
Formulieren en attesten
C3.2-Werknemer
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-7de17f325e2ea96aa16445cd (cited by lk-829a947b-1d97-4472-94db-ac9edd53818f)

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
Inhoudstafel van 12 november 2026
Numac : 2026202557
2026202557
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-9abec6e7bd7703c160a6a06b (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.10
Algemene regels
1. Personen op wie dit protocol van toepassing is, zijn slechts aan de wetgeving van één staat onderworpen. Welke die wetgeving is, wordt overeenkomstig deze titel vastgesteld.
2. Voor de toepassing van deze titel worden personen die een uitkering ontvangen omdat of als gevolg van het feit dat zij een werkzaamheid uitvoeren in loondienst of een werkzaamheid anders dan in loondienst, beschouwd als personen die die werkzaamheden verrichten. Deze regel geldt niet voor uitkeringen bij invaliditeit, bij ouderdom of aan nabestaanden, prestaties in verband met arbeidsongevallen en beroepsziekten, of prestaties bij ziekte voor behandeling voor onbepaalde tijd.
3. Met inachtneming van de artikelen SSC.11, SSC.12 en SSC.13:
a)
geldt voor personen die werkzaamheden, al dan niet in loondienst, verrichten in een staat, de wetgeving van die staat;
b)
geldt voor ambtenaren de wetgeving van de staat waaronder de dienst waarbij zij werkzaam zijn, ressorteert;
c)
geldt voor alle personen op wie de punten a) en b) niet van toepassing zijn, de wetgeving van de staat van hun woonplaats, onverminderd andere bepalingen van dit protocol die hun prestaties garanderen uit hoofde van de wetgeving van een of meer andere staten.
4. Voor de toepassing van deze titel worden al dan niet in loondienst verrichte werkzaamheden die normaliter plaatsvinden aan boord van een zeeschip dat onder de vlag van een staat vaart, beschouwd als werkzaamheden die worden verricht in die staat. Niettemin geldt voor personen die werkzaamheden in loondienst verrichten aan boord van een zeeschip dat onder de vlag van een staat vaart en voor die werkzaamheden worden betaald door een onderneming of een persoon die zijn zetel of domicilie in een andere staat heeft, de wetgeving van laatstgenoemde staat, indien hij zijn woonplaats in die staat heeft. De onderneming of de persoon die het loon betaalt, wordt voor de toepassing van genoemde wetgeving als werkgever aangemerkt.
5. Werkzaamheden van een lid van het cockpit- of het cabinepersoneel dat met betrekking tot luchtpassagiers of luchtvrachtvervoer diensten verricht, worden beschouwd als werkzaamheden die worden verricht in de staat waar het lid zijn thuisbasis heeft.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-676dfe51b2609f38befaa07f (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.11
Gedetacheerde werkenden
1. In afwijking van artikel SSC.10, lid 3, en als overgangsmaatregel ten opzichte van de situatie die voor de inwerkingtreding van deze overeenkomst bestond, zijn tussen de in bijlage SSC-8, categorie A, vermelde lidstaten en het Verenigd Koninkrijk de volgende regels van toepassing wat de toepasselijke wetgeving betreft:
a)
een persoon die werkzaamheden in loondienst verricht in een staat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door die werkgever wordt uitgezonden om voor zijn rekening werkzaamheden in een andere staat te verrichten, blijft onderworpen aan de wetgeving van de eerstbedoelde staat, mits:
i)
de duur van die werkzaamheden niet meer dan 24 maanden bedraagt, en
ii)
de betrokkene niet wordt uitgezonden om een andere gedetacheerde werkende te vervangen.
b)
op een persoon die in een staat normaliter werkzaamheden anders dan in loondienst verricht en werkzaamheden van gelijke aard in een andere staat gaat verrichten, blijft de wetgeving van eerstbedoelde staat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt.
2. Uiterlijk op de datum van inwerkingtreding van deze overeenkomst deelt de Unie het Verenigd Koninkrijk mee onder welke van de volgende categorieën elke lidstaat valt:
a)
Categorie A: de lidstaat heeft de Unie meegedeeld te willen afwijken van artikel SSC.10 overeenkomstig dit artikel;
b)
Categorie B: de lidstaat heeft de Unie meegedeeld niet te willen afwijken van artikel SSC.10; of
c)
Categorie C: de lidstaat heeft niet meegedeeld of hij wil afwijken van artikel SSC.10.
3. Het in lid 2 genoemde document vormt de inhoud van bijlage SSC-8 op de datum van inwerkingtreding van deze overeenkomst.
4. Voor lidstaten die op de datum van inwerkingtreding van deze overeenkomst in categorie A zijn ingedeeld, zijn lid 1, punten a) en b), van toepassing.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-549a2613ae7da64a34c653d2 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
5. Voor lidstaten die op de datum van inwerkingtreding van deze overeenkomst in categorie C zijn ingedeeld, zijn lid 1, punten a) en b), van toepassing alsof die lidstaat in categorie A is ingedeeld, gedurende een maand na de datum van inwerkingtreding van deze overeenkomst. Het Gespecialiseerd Comité voor coördinatie van de sociale zekerheid verplaatst een lidstaat van categorie C naar categorie A indien de Unie het Gespecialiseerd Comité voor coördinatie van de sociale zekerheid meedeelt dat die lidstaat dat wenst.
6. Een maand na de datum van inwerkingtreding van deze overeenkomst houden de categorieën B en C op te bestaan. De Partijen maken zo spoedig mogelijk daarna een bijgewerkte bijlage SSC-8 bekend. Voor de toepassing van lid 1 wordt bijlage SSC-8 vanaf de datum van die bekendmaking geacht alleen lidstaten van categorie A te bevatten.
7. Indien een persoon in een situatie verkeert als bedoeld in lid 1 met betrekking tot een lidstaat van categorie C, voordat een bijgewerkte bijlage SSC-8 is bekendgemaakt overeenkomstig lid 6, blijft lid 1 van toepassing voor die persoon voor de duur van diens activiteiten uit hoofde van lid 1.
8. De Unie stelt het Gespecialiseerd Comité voor coördinatie van de sociale zekerheid ervan in kennis indien een lidstaat wenst te worden geschrapt uit categorie A van bijlage SSC-8, en het Gespecialiseerd Comité voor coördinatie van de sociale zekerheid schrapt die lidstaat op verzoek van de Unie uit categorie A van bijlage SSC-8. De Partijen maken een bijgewerkte bijlage SSC-8 bekend, die van toepassing is met ingang van de eerste dag van de tweede maand na de ontvangst van het verzoek door het Gespecialiseerd Comité voor coördinatie van de sociale zekerheid.
9. Indien een persoon in een situatie verkeert als bedoeld in lid 1 voordat een bijgewerkte bijlage SSC-8 is bekendgemaakt overeenkomstig lid 8, blijft lid 1 van toepassing voor die persoon voor de duur van diens activiteiten uit hoofde van lid 1.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-78f8ae2b05674944bfcf93ff (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.9
Voorkoming van samenloop van prestaties
Tenzij anders is bepaald, kan krachtens dit protocol geen recht worden verkregen of behouden op verscheidene prestaties van dezelfde aard die betrekking hebben op eenzelfde tijdvak van verplichte verzekering.
TITEL II
VASTSTELLING VAN DE TOEPASSELIJKE WETGEVING
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-1beef7e60270d8b898018cb2 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
de code "UK" in plaats van de ISO-code van het Verenigd Koninkrijk;
f)
het identificatienummer en de afgekorte naam van het orgaan van het Verenigd Koninkrijk dat het document afgeeft;
g)
het logisch identificatienummer van het document;
h)
in het geval van een voorlopig document, de datum van afgifte en de datum van verstrekking van het document, alsmede de handtekening en het stempel van de instelling van het Verenigd Koninkrijk.
3. De technische specificaties van door het Verenigd Koninkrijk afgegeven documenten waaraan rechten kunnen worden ontleend, worden onverwijld ter kennis gebracht van het Gespecialiseerd Comité voor de coördinatie van de sociale zekerheid, teneinde de aanvaarding van de desbetreffende documenten door organen van de lidstaten die de verstrekkingen verlenen, te vergemakkelijken.
VERSTREKKINGEN WAARVOOR VOORAFGAANDE TOESTEMMING IS VEREIST
(artikel SSC.17 en artikel SSC.25, lid 1, van dit protocol)
1. De te verlenen verstrekkingen uit hoofde van artikel SSC.17 en artikel SSC.25, lid 1, van dit protocol omvatten verstrekkingen in verband met chronische of reeds bestaande ziekten alsook verstrekkingen in verband met zwangerschap en bevalling.
2. Verstrekkingen, met inbegrip van verstrekkingen in verband met chronische of bestaande ziekten of in verband met bevalling, vallen niet onder deze bepalingen wanneer het verblijf in een andere staat tot doel heeft die behandelingen te ondergaan.
3. Voor noodzakelijke medische behandelingen die alleen kunnen worden verricht in een gespecialiseerde medische instelling, door gespecialiseerd personeel of met speciale apparatuur, is voorafgaande overeenstemming vereist tussen de verzekerde en de instelling die de behandeling verricht, om te waarborgen dat behandeling mogelijk zal zijn tijdens het verblijf van de verzekerde in een andere lidstaat dan de bevoegde lidstaat of de lidstaat van de woonplaats.
4. Tot de behandelingen die aan die criteria voldoen, behoren onder andere:
a)
nierdialyse;
b)
zuurstoftherapie;
c)
speciale astmabehandeling;
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-b5553230904e7b504df9150b (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
d)
echocardiografie bij chronische auto-immuunziekten;
e)
chemotherapie.
Aanhangsel SSCI-3
STATEN DIE VERGOEDING EISEN VAN DE KOSTEN VOOR VERSTREKKINGEN OP BASIS VAN VASTE BEDRAGEN
(bedoeld in artikel SSCI.48, lid 1, van deze bijlage)
IERLAND
SPANJE
CΥΡRUS
PORTUGAL
ZWEDEN
VERENIGD KONINKRIJK
▼M1
BIJLAGE SSC-8
OVERGANGSBEPALINGEN BETREFFENDE DE TOEPASSING VAN ARTIKEL SSC.11
LIDSTATEN
Oostenrijk
België
Bulgarije
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-565bdec9d93e0daf0b056752 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Kroatië
Cyprus
Tsjechië
Denemarken
Estland
Finland
Frankrijk
Duitsland
Griekenland
Hongarije
Ierland
Italië
Letland
Litouwen
Luxemburg
Malta
Nederland
Polen
Portugal
Roemenië
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-c64cb0300239955d89aa40c9 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.12
Verrichten van werkzaamheden in twee of meer staten
1. Een persoon die normaliter werkzaamheden in loondienst verricht in een of meer lidstaten en in het Verenigd Koninkrijk, is onderworpen aan:
a)
de wetgeving van de staat waar hij woont, indien die persoon aldaar een substantieel gedeelte van zijn werkzaamheden verricht; of
b)
indien die persoon niet een substantieel gedeelte van zijn werkzaamheden verricht in de staat waar hij woont:
i)
de wetgeving van de staat waar de zetel of het domicilie van de onderneming of de werkgever zich bevindt, indien de persoon in dienst is van één onderneming of werkgever; of
ii)
de wetgeving van de staat waar de zetel of het domicilie van de ondernemingen of de werkgevers zich bevinden, indien de persoon in dienst is van twee of meer ondernemingen of werkgevers die hun zetel of domicilie in slechts één staat hebben; of
iii)
de wetgeving van de staat waar de zetel of het domicilie van de onderneming of de werkgever zich bevindt, niet zijnde de staat waar de persoon woont, indien de persoon in dienst is van twee of meer ondernemingen of werkgevers die hun zetel of domicilie hebben in een lidstaat en in het Verenigd Koninkrijk, waarvan één de staat is waar de persoon woont; of
iv)
de wetgeving van de staat waar de persoon woont, indien die in dienst is van twee of meer ondernemingen of werkgevers, waarvan ten minste twee hun zetel of domicilie in verschillende staten hebben, niet zijnde de staat waar de persoon woont.
2. Een persoon die normaliter werkzaamheden anders dan in loondienst verricht in een of meer lidstaten en in het Verenigd Koninkrijk, is onderworpen aan:
a)
de wetgeving van de staat waar hij woont, indien die persoon aldaar een substantieel gedeelte van zijn werkzaamheden verricht; of
b)
de wetgeving van de staat waar zich het centrum van belangen van zijn werkzaamheden bevindt, indien de persoon niet woont in een van de staten waar hij een substantieel gedeelte van zijn werkzaamheden verricht.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-66c1774c88df028c3d1bdfbf (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 488
Overzicht
De lidstaten en het Verenigd Koninkrijk coördineren hun socialezekerheidsstelsels overeenkomstig het Protocol betreffende de coördinatie van de sociale zekerheid, teneinde de socialezekerheidsrechten van de personen die eronder vallen, veilig te stellen.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-1c9a25ec4cbe51e9849058ac (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 489
Legaal verblijf
1.
Het Protocol betreffende de coördinatie van de sociale zekerheid is van toepassing op personen die legaal in een lidstaat of het Verenigd Koninkrijk verblijven.
2.
Lid 1 van dit artikel laat de rechten op uitkeringen die verband houden met eerdere perioden van legaal verblijf van personen die onder artikel SSC.2 van het Protocol betreffende de coördinatie van de sociale zekerheid vallen, onverlet.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-252edc0d5b1e411233d2ca45 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 490
Grensoverschrijdende situaties
1.
Het Protocol betreffende de coördinatie van de sociale zekerheid is alleen van toepassing op situaties tussen een of meer lidstaten en het Verenigd Koninkrijk.
2.
Het Protocol betreffende de coördinatie van de sociale zekerheid is niet van toepassing op personen van wie de situatie zich in alle opzichten tot het Verenigd Koninkrijk of tot de lidstaten beperkt.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-320ca86b2ebeea2275fb876e (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 491
Immigratieaanvragen
Het Protocol betreffende de coördinatie van de sociale zekerheid is van toepassing onverminderd het recht van een lidstaat of het Verenigd Koninkrijk om uit hoofde van nationale wetgeving een gezondheidsbijdrage in rekening te brengen in verband met de aanvraag van een vergunning voor binnenkomst, tijdelijk verblijf, arbeid of permanent verblijf in dat land.
TITEL II
VISA VOOR KORTE BEZOEKEN
```

### eu-uk-withdrawal-agreement-2020 p-53a2e1bd6bb751f8d98747a1 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 29
Administratieve samenwerking inzake de erkenning van beroepskwalificaties
1. Met betrekking tot de aanhangige aanvragen als bedoeld in Artikel 28 werken het Verenigd Koninkrijk en de lidstaten samen teneinde de toepassing van Artikel 28 te vergemakkelijken. De samenwerking kan bestaan in de uitwisseling van informatie, waaronder informatie over disciplinaire maatregelen of opgelegde strafrechtelijke sancties of andere ernstige en specifieke omstandigheden die waarschijnlijk gevolgen hebben voor de uitoefening van de werkzaamheden waarop de in Artikel 28 bedoelde richtlijnen van toepassing zijn.
2. In afwijking van Artikel 8 is het Verenigd Koninkrijk voor een periode van maximaal 9 maanden na het eind van de overgangsperiode gerechtigd om het Informatiesysteem interne markt te gebruiken voor alle in Artikel 28 bedoelde aanvragen, voor zover deze betrekking hebben op procedures voor de erkenning van beroepskwalificaties voor vestigingsdoeleinden uit hoofde van Artikel 4 quinquies van Richtlijn 2005/36/EG.
TITEL III
COÖRDINATIE VAN DE SOCIALEZEKERHEIDSSTELSELS
```

### eu-uk-withdrawal-agreement-2020 p-b63506483f286fafb0aa698d (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 30
Personele werkingssfeer
1. Deze titel is van toepassing op de volgende personen:
a) | burgers van de Unie op wie aan het eind van de overgangsperiode de wetgeving van het Verenigd Koninkrijk van toepassing is, alsmede hun familieleden en nabestaanden;
b) | onderdanen van het Verenigd Koninkrijk op wie aan het eind van de overgangsperiode de wetgeving van een lidstaat van toepassing is, alsmede hun familieleden en nabestaanden;
c) | burgers van de Unie die in het Verenigd Koninkrijk wonen en op wie aan het eind van de overgangsperiode de wetgeving van een lidstaat van toepassing is, alsmede hun familieleden en nabestaanden;
d) | onderdanen van het Verenigd Koninkrijk die in een lidstaat wonen en op wie aan het eind van de overgangsperiode de wetgeving van het Verenigd Koninkrijk van toepassing is, alsmede hun familieleden en nabestaanden;
e) | personen die niet onder de punten a) tot en met d) vallen, maar: i) | burgers van de Unie zijn die aan het eind van de overgangsperiode in het Verenigd Koninkrijk werkzaamheden in loondienst of als zelfstandige verrichten en op wie krachtens titel II van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad (13) de wetgeving van een lidstaat van toepassing is, alsmede hun familieleden en nabestaanden; ii) | onderdanen van het Verenigd Koninkrijk zijn die aan het eind van de overgangsperiode in een of meer lidstaten werkzaamheden in loondienst of als zelfstandige verrichten en op wie krachtens titel II van Verordening (EG) nr. 883/2004 de wetgeving van het Verenigd Koninkrijk van toepassing is, alsmede hun familieleden en nabestaanden;
f) | staatlozen en vluchtelingen die in een lidstaat of in het Verenigd Koninkrijk wonen en die zich in een van de onder a) tot en met e) bedoelde situaties bevinden, alsmede hun familieleden en nabestaanden;
g) | onderdanen van derde landen, alsmede hun familieleden en nabestaanden, die zich in een van de onder a) tot en met e) bedoelde situaties bevinden, mits zij aan de voorwaarden van Verordening (EG) nr. 859/2003 van de Raad (14) voldoen.
2. De in lid 1 bedoelde personen vallen binnen de werkingssfeer zo lang zij zich ononderbroken blijven bevinden in een van de in dat lid genoemde situaties waarbij tegelijkertijd zowel een lidstaat als het Verenigd Koninkrijk betrokken is.
3. Deze titel is ook van toepassing op personen die niet, of niet langer, onder lid 1, onder a) tot en met e), van dit Artikel, maar onder Artikel 10 van dit akkoord vallen, alsmede hun familieleden en nabestaanden.
4. De in lid 3 bedoelde personen vallen binnen de personele werkingssfeer zo lang zij een recht van verblijf in het gastland hebben krachtens Artikel 13 van dit akkoord of een recht om te werken in hun land van beroepsactiviteit krachtens Artikel 24 of 25 van dit akkoord.
5. Wanneer dit Artikel verwijst naar familieleden en nabestaanden, is deze titel alleen op deze personen van toepassing voor zover zij in die hoedanigheid rechten en verplichtingen ontlenen aan Verordening (EG) nr. 883/2004.
```

### eu-uk-withdrawal-agreement-2020 p-cae00c84c9661a6b2ccdc6f3 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 31
Regels inzake de coördinatie van socialezekerheidsstelsels
1. De regels en doelstellingen van Artikel 48 VWEU, Verordening (EG) nr. 883/2004 en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad (15) zijn van toepassing op de personen die onder deze titel vallen.
De Unie en het Verenigd Koninkrijk houden naar behoren rekening met de besluiten en aanbevelingen van de bij Verordening (EG) nr. 883/2004 bij de Europese Commissie ingestelde Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (hierna “Administratieve Commissie” genoemd), die worden vermeld in deel I van bijlage I bij dit akkoord.
2. In afwijking van Artikel 9 van dit akkoord zijn voor de toepassing van deze titel de definities in Artikel 1 van Verordening (EG) nr. 883/2004 van toepassing.
3. Met betrekking tot onderdanen van derde landen die voldoen aan de voorwaarden van Verordening (EC) nr. 859/2003, alsmede hun familieleden en nabestaanden die onder het toepassingsgebied van deze titel vallen, worden de verwijzingen naar Verordening (EG) nr. 883/2004 en Verordening (EG) nr. 987/2009 in deze titel begrepen als verwijzingen naar respectievelijk Verordening (EEG) nr. 1408/71 van de Raad (16) en Verordening (EEG) nr. 574/72 van de Raad (17). Verwijzingen naar specifieke bepalingen van Verordening (EG) nr. 883/2004 en Verordening (EG) nr. 987/2009 worden begrepen als verwijzingen naar de corresponderende bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72.
```

### eu-uk-withdrawal-agreement-2020 p-ae3f23e21c8cde4fa319ae13 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 32
Bijzondere situaties
1. De volgende regels zijn van toepassing op de hierna genoemde situaties, in de mate die is vastgesteld in dit Artikel, voor zover zij betrekking hebben op personen op wie Artikel 30 niet of niet langer van toepassing is:
a) | deze titel is van toepassing op de volgende personen waar het gaat om de aanspraak op en de samentelling van tijdvakken van verzekering, van werkzaamheid in loondienst of anders dan in loondienst, of van verblijf, met inbegrip van de rechten en verplichtingen die overeenkomstig Verordening (EG) nr. 883/2004 uit dergelijke tijdvakken voortvloeien: i) | burgers van de Unie alsmede staatlozen en vluchtelingen die in een lidstaat wonen en onderdanen van derde landen die aan de voorwaarden van Verordening (EG) nr. 859/2003 voldoen, op wie de wetgeving van het Verenigd Koninkrijk voor het eind van de overgangsperiode van toepassing is geweest, alsmede hun familieleden en nabestaanden; ii) | onderdanen van het Verenigd Koninkrijk alsmede staatlozen en vluchtelingen die in het Verenigd Koninkrijk wonen en onderdanen van derde landen die aan de voorwaarden van Verordening (EG) nr. 859/2003 voldoen, op wie de wetgeving van een lidstaat voor het eind van de overgangsperiode van toepassing is geweest, alsmede hun familieleden en nabestaanden; voor de samentelling van tijdvakken wordt overeenkomstig Verordening (EG) nr. 883/2004 rekening gehouden met zowel de voor als na het eind van de overgangsperiode voltooide tijdvakken;
b) | de in de Artikelen 20 en 27 van Verordening (EG) nr. 883/2004 vervatte regels blijven op personen die voor het eind van de overgangsperiode uit hoofde van Verordening (EG) nr. 883/2004 om toestemming voor een reeks geplande behandelingen op het gebied van gezondheidszorg hadden verzocht, van toepassing totdat die behandeling is beëindigd. De daarmee samenhangende procedures voor vergoeding blijven ook na de beëindiging van de behandeling van toepassing. Deze personen en de personen die hen begeleiden, hebben het recht het land van behandeling binnen te komen en te verlaten in overeenstemming met Artikel 14 mutatis mutandis;
c) | de in de Artikelen 19 en 27 van Verordening (EG) nr. 883/2004 vervatte regels blijven van toepassing op personen die onder Verordening (EG) nr. 883/2004 vallen en die aan het eind van de overgangsperiode verblijf houden in een lidstaat of het Verenigd Koninkrijk, tot aan het eind van hun verblijf. De daarmee samenhangende procedures voor vergoeding blijven ook na de beëindiging van het verblijf of de behandeling van toepassing;
d) | zolang aan de voorwaarden wordt voldaan, blijven de in de Artikelen 67, 68 en 69 van Verordening (EG) nr. 883/2004 vervatte regels van toepassing op de toekenning van gezinsbijslagen waarop de volgende personen aan het eind van de overgangsperiode recht hebben: i) | burgers van de Unie, staatlozen en vluchtelingen die in een lidstaat wonen alsmede onderdanen van derde landen die aan de voorwaarden van Verordening (EG) nr. 859/2003 voldoen en in een lidstaat wonen, welke onder de wetgeving van een lidstaat vallen en familieleden hebben die aan het eind van de overgangsperiode in het Verenigd Koninkrijk wonen; ii) | onderdanen van het Verenigd Koninkrijk alsmede staatlozen en vluchtelingen die in het Verenigd Koninkrijk wonen en onderdanen van derde landen die aan de voorwaarden van Verordening (EG) nr. 859/2003 voldoen en in het Verenigd Koninkrijk wonen, op wie de wetgeving van het Verenigd Koninkrijk van toepassing is en die familieleden hebben die aan het eind van de overgangsperiode in een lidstaat wonen;
e) | in de in dit lid, onder d), punten i) en ii), genoemde situaties blijven voor personen die aan het eind van de overgangsperiode als familielid rechten genieten uit hoofde van Verordening (EG) nr. 883/2004, zoals afgeleide rechten op verstrekkingen in geval van ziekte, voornoemde verordening en de overeenkomstige bepalingen van Verordening (EG) nr. 987/2009 van toepassing zolang de daarin gestelde voorwaarden worden vervuld.
2. De bepalingen van titel III, hoofdstuk 1, van Verordening (EG) nr. 883/2004 met betrekking tot prestaties bij ziekte zijn van toepassing op personen die uit hoofde van lid 1, onder a), van dit Artikel prestaties ontvangen.
Dit lid is mutatis mutandis van toepassing op gezinsuitkeringen op grond van de Artikelen 67, 68 en 69 van Verordening (EG) nr. 883/2004.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-ca7511be35c6543ff4599218 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
02021A0430(01) — NL — 04.01.2025 — 004.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
HANDELS- EN SAMENWERKINGSOVEREENKOMST
tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds
(PB L 149 van 30.4.2021, blz. 10)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
BESLUIT nr. 1/2021 VAN HET GESPECIALISEERD COMITÉ DAT IS OPGERICHT BIJ ARTIKEL 8, LID 1, PUNT P), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 29 oktober 2021
L 429
155
1.12.2021
►M2
BESLUIT nr. 1/2023 VAN HET GESPECIALISEERD COMITÉ DAT IS OPGERICHT BIJ ARTIKEL 8, LID 1, PUNT R), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 19 juni 2023
L 199
103
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-1b89adca8cc4e020f8f2bb30 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
9.8.2023
►M3
BESLUIT nr. 1/2023 VAN HET GESPECIALISEERD COMITÉ VOOR DE DEELNAME AAN PROGRAMMA’S VAN DE UNIE, INGESTELD BIJ ARTIKEL 8, LID 1, PUNT S), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 4 december 2023
L 2731
1
5.12.2023
►M4
BESLUIT Nr. 1/2023 VAN DE PARTNERSCHAPSRAAD VASTGESTELD BIJ DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 21 december 2023
L 2891
1
28.12.2023
►M5
BESLUIT nr. 1/2024 VAN DE PARTNERSCHAPSRAAD DIE IS OPGERICHT BIJ DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS van 5 november 2024
L 2837
1
6.11.2024
►M6
BESLUIT NR. 1/2024 VAN HET GESPECIALISEERD COMITÉ VOOR COÖRDINATIE VAN DE SOCIALE ZEKERHEID, OPGERICHT BIJ ARTIKEL 8, LID 1, PUNT p), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 8 november 2024
L 3002
1
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-b0f81ef290a001311c34c6e7 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.69
Opzegging van dit protocol
Onverminderd artikel 779 van deze overeenkomst kan elke Partij dit protocol te allen tijde opzeggen door daarvan langs diplomatieke weg schriftelijk kennisgeving te doen. In dat geval houdt dit protocol op van kracht te zijn op de eerste dag van de negende maand volgende op de datum van kennisgeving.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-e3a647d249b0e0b1532b9521 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.70
Vervalbepaling
1. Dit protocol vervalt vijftien jaar na de inwerkingtreding van deze overeenkomst.
2. Uiterlijk 12 maanden voordat dit protocol overeenkomstig lid 1 ophoudt van toepassing te zijn, stelt een Partij de andere Partij in kennis van haar wens onderhandelingen te openen met het oog op de sluiting van een geactualiseerd protocol.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-59965b4bf4708456ed652849 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel SSC.71
Regelingen na opzegging
Wanneer dit protocol ophoudt van toepassing te zijn op grond van artikel SSC.69 of artikel SSC.70 van dit protocol of artikel 779 van deze overeenkomst, blijven de rechten van verzekerden die zijn gebaseerd op vervulde tijdvakken of feiten of gebeurtenissen die zich hebben voorgedaan voordat dit protocol niet meer van toepassing was, behouden. De Partnerschapsraad kan tijdig, voordat dit protocol ophoudt van toepassing te zijn, aanvullende regelingen vaststellen met passende vervolg- en overgangsregelingen.
▼M1
BIJLAGE SSC-1
BEPAALDE UITKERINGEN EN VERSTREKKINGEN WAAROP DIT PROTOCOL NIET VAN TOEPASSING IS
DEEL 1
BIJZONDERE, NIET OP PREMIE- OF BIJDRAGEBETALING BERUSTENDE UITKERINGEN
(artikel SSC.3, lid 4, punt a), van dit protocol)
i) VERENIGD KONINKRIJK
a)
Pensioenuitkering van de staat (State Pension Credit Act 2002 (Wet van 2002 op de pensioen-uitkeringen van de staat) en State Pension Credit Act (Northern Ireland) 2002 (Wet van 2002 op de pensioenuitkeringen van de staat (Noord-Ierland));
b)
Op het inkomen gebaseerde toelagen voor werkzoekenden (Jobseekers Act 1995 (Wet werkzoekenden 1995) en Jobseekers (Northern Ireland) Order 1995 (Besluit werkzoekenden (Noord-Ierland) 1995));
c)
Onderhoudsuitkering voor gehandicapten, mobiliteitscomponent (Social Security Contributions and Benefits Act 1992 (Wet van 1992 op de bijdragen en uitkeringen in het kader van de sociale zekerheid) en Social Security Contributions and Benefits (Northern Ireland) Act 1992 (Wet van 1992 op de bijdragen en uitkeringen in het kader van de sociale zekerheid (Noord-Ierland));
d)
Persoonlijke onafhankelijkheidsuitkering, mobiliteitscomponent (Welfare Reform Act 2012 (Part 4) (Bijstandsherzieningswet 2007 (deel 4)) en Welfare Reform (Northern Ireland) Order 2015 (Part 5) (Besluit bijstandsherziening (Noord-Ierland) 2015 (deel 5));
e)
Werk en inkomensgerelateerde steun (Welfare Reform Act 2007 (Bijstandsherzieningswet 2007) en Welfare Reform Act (Northern Ireland) 2007 (Bijstandsherzieningswet (Noord Ierland) 2007));
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-cc7b15357f9e5acaaf6da23d (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Voor de toepassing van de leden 1, 5 en 7 wordt onder "de instemming van de Unie in de Partnerschapsraad" verstaan:
a)
een besluit van de Partnerschapsraad als beschreven in lid 11; of
b)
een veronderstelde instemming als beschreven in lid 10.
9.
Wanneer het Verenigd Koninkrijk de Unie ervan in kennis stelt dat het voorstelt de aangewezen bevoegdheden uit te oefenen, of voorstelt de toepasselijke gegevensbeschermingsregeling te wijzigen, kan elk van de Partijen binnen vijf werkdagen verzoeken om een vergadering van de Partnerschapsraad die binnen twee weken na een dergelijk verzoek moet plaatsvinden.
10.
Indien niet om een dergelijke vergadering wordt verzocht, wordt de Unie geacht met die uitoefening of wijziging in de gespecificeerde periode te hebben ingestemd.
11.
Indien om een dergelijke vergadering wordt verzocht, neemt de Partnerschapsraad op die vergadering de voorgestelde uitoefening of wijziging in overweging en kan hij een besluit vaststellen waarin wordt verklaard dat hij met de uitoefening of wijziging in de gespecificeerde periode instemt.
12.
Het Verenigd Koninkrijk stelt de Unie, voor zover redelijkerwijs mogelijk, in kennis van het feit dat het in de gespecificeerde periode tot een nieuw instrument toetreedt waarop een beroep kan worden gedaan om persoonsgegevens door te geven aan een derde land uit hoofde van artikel 46(2)(a) van de UK GDPR of section 75(1)(a) van de UK Data Protection Act 2018 in de gespecificeerde periode. Na een kennisgeving door het Verenigd Koninkrijk uit hoofde van dit lid kan de Unie verzoeken om een vergadering van de Partnerschapsraad om het desbetreffende instrument te bespreken.
13.
Titel I van deel zes is niet van toepassing op geschillen inzake de uitlegging en de toepassing van dit artikel.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-0c055784a3919c832f2ebe37 (cited by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Artikel 783
Inwerkingtreding en voorlopige toepassing
1.
Deze overeenkomst treedt in werking op de eerste dag van de maand volgende op die waarin beide Partijen elkaar ervan in kennis hebben gesteld dat zij hun respectieve interne vereisten en procedures voor het vaststellen van hun instemming om gebonden te zijn, hebben vervuld.
2.
De partijen komen overeen deze overeenkomst met ingang van 1 januari 2021 voorlopig toe te passen, mits zij elkaar vóór die datum ervan in kennis hebben gesteld dat hun respectieve interne vereisten en procedures die voor voorlopige toepassing nodig zijn, vervuld zijn. De voorlopige toepassing eindigt op een van de volgende data, naargelang welke datum eerder valt:
a)
28 februari 2021 of een andere door de Partnerschapsraad vastgestelde datum; of
b)
de in lid 1 bedoelde dag.
3.
Vanaf de datum waarop deze overeenkomst voorlopig wordt toegepast, verstaan de partijen verwijzingen in deze overeenkomst naar "de datum van inwerkingtreding van deze overeenkomst" of naar "de inwerkingtreding van deze overeenkomst" als verwijzingen naar de datum met ingang waarvan deze overeenkomst voorlopig wordt toegepast.
Съставено в Брюксел и Лондон на тридесети декември две хиляди и двадесета година.
Hecho en Bruselas y Londres, el treinta de diciembre de dos mil veinte.
V Bruselu a v Londýně dne třicátého prosince dva tisíce dvacet.
Udfærdiget i Bruxelles og London, den tredivte december to tusind og tyve.
Geschehen zu Brüssel und London am dreißigsten Dezember zweitausendzwanzig.
Kahe tuhande kahekümnenda aasta detsembrikuu kolmekümnendal päeval Brüsselis ja Londonis.
Έγινε στις Βρυξέλλες και στο Λονδίνο, στις τριάντα Δεκεμβρίου δύο χιλιάδες είκοσι.
Done at Brussels and London on the thirtieth day of December in the year two thousand and twenty.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-1b1d18d86e0d77cc871de9b4 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
Fait à Bruxelles et à Londres, le trente décembre deux mille vingt.
Arna dhéanamh sa Bhruiséil agus i Londain, an tríochadú lá de mhí na Nollag an bhliain dhá mhíle fiche.
Sastavljeno u Bruxellesu i Londonu tridesetog prosinca godine dvije tisuće dvadesete.
Fatto a Bruxelles e Londra, addì trenta dicembre duemilaventi.
Briselē un Londonā, divi tūkstoši divdesmitā gada trīsdesmitajā decembrī.
Priimta du tūkstančiai dvidešimtų metų gruodžio trisdešimtą dieną Briuselyje ir Londone.
Kelt Brüsszelben és Londonban, a kétezer-huszadik év december havának harmincadik napján.
Magħmul fi Brussell u Londra, fit-tletin jum ta’ Diċembru fis-sena elfejn u għoxrin.
Gedaan te Brussel en Londen, dertig december tweeduizend twintig.
Sporządzono w Brukseli i Londynie dnia trzydziestego grudnia roku dwa tysiące dwudziestego.
Feito em Bruxelas e em Londres, em trinta de dezembro de dois mil e vinte.
Întocmit la Bruxelles și la Londra la treizeci decembrie două mii douăzeci.
V Bruseli a Londýne tridsiateho decembra dvetisícdvadsať.
V Bruslju in Londonu, tridesetega decembra dva tisoč dvajset.
Tehty Brysselissä ja Lontoossa kolmantenakymmenentenä päivänä joulukuuta vuonna kaksituhattakaksikymmentä.
Som skedde i Bryssel och i London den trettionde december år tjugohundratjugo.
BIJLAGE 1
REGLEMENT VAN ORDE VAN DE PARTNERSCHAPSRAAD EN DE COMITÉS
Regel 1
Voorzitters
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f09b208531bb2fb54e7e5742 (context by lk-47ed0478-ac66-4afc-aa97-2d08cd088bc0)

```text
f)
“Best Start”-voedingsbijstand (Welfare Foods (Best Start Foods) (Scotland) Regulations (Regeling voedingsbijstand (voeding voor jonge kinderen) (Schotland) 2019 (SSI 2019/193));
g)
“Best Start”-toelagen (zwangerschaps- en babytoelage, kinderopvangtoelage, schooltoelage) (The Early Years Assistance (Best Start Grants) (Scotland) Regulations 2018 (Regeling bijstand voor jonge kinderen (“Best Start”-toelagen) (Schotland) 2018) (SSI 2018/370));
h)
Uitvaartuitkering (Funeral Expense Assistance (Scotland) Regulations 2019 (Regeling inzake bijstand voor uitvaartkosten (Schotland) 2019) (SSI 2019/292));
i)
Scottish Child Payment (The Scottish Child Payment Regulations 2020 (Schotse regeling voor kinderbijslag 2020) (SSI 2020/351)).
▼M6
j)
Uitkering voor kinderen met een handicap, mobiliteitscomponent (The Disability Assistance for Children and Young People (Scotland) Regulations 2021 (Regeling bijstand voor kinderen en jongeren met een handicap (Schotland) 2021) (SSI 2021/174));
k)
Uitkering voor volwassenen met een handicap, mobiliteitscomponent (The Disability Assistance for Working Age People (Scotland) Regulations 2022 (Regeling bijstand voor personen in de werkende leeftijd met een handicap (Schotland) 2022) (SSI 2021/54)).
▼M1
ii) LIDSTATEN
OOSTENRIJK
Compenserende aanvulling (Federale wet van 9 september 1955 betreffende de algemene sociale verzekering — ASVG, Federale wet van 11 oktober 1978 betreffende de sociale verzekering voor personen werkzaam in de handel — GSVG, en Federale wet van 11 oktober 1978 betreffende de sociale verzekering voor landbouwers — BSVG).
BELGIË
a)
Inkomensvervangende tegemoetkoming (Wet van 27 februari 1987);
```

### fedris-accident-declaration-procedure-private-sector p-89462a497601aba8de3ce736 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
3.2 Arbeidsongeval waarvoor aangifte vereist is
Wanneer het ongeval niet als licht arbeidsongeval kan worden beschouwd, moet de werkgever het ongeval aangeven bij zijn arbeidsongevallenverzekeraar.
De aangifte:
moet gebeuren binnen 8 dagen, te rekenen vanaf de dag na het ongeval;
gebeurt via één van de aangiftekanalen (zie hieronder)
wordt aangevuld met een medisch attest van eerste vaststelling, dat naar de verzekeraar wordt gestuurd zodra dit beschikbaar is.
De aangifte kan worden gedaan door de werkgever zelf of door het sociaal secretariaat.
De verzekeringsonderneming onderzoekt vervolgens of het ongeval kan worden erkend als arbeidsongeval.
```

### fedris-accident-declaration-procedure-private-sector p-f011e9bb235d13734e7a55be (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
3.3 Ernstig arbeidsongeval
Wanneer het ongeval wordt beschouwd als een ernstig arbeidsongeval, volstaat een gewone aangifte bij de arbeidsongevallenverzekeraar niet.
Naast de aangifte bij de verzekeraar moet het ongeval onmiddellijk worden gemeld aan de arbeidsinspectie (Toezicht op het Welzijn op het Werk – FOD WASO). Een ernstig arbeidsongeval melden aan de arbeidsinspectie kan via de ASR-toepassing op de portaalsite van de sociale zekerheid. Meer informatie: https://www.socialsecurity.be/site_nl/employer/applics/drs/fat/index.htm
Let op: deze mogelijkheid om aangifte te doen via het Portaal van de Sociale Zekerheid verdwijnt vanaf 1 januari 2027. Vanaf die datum moet je arbeidsongevallen rechtstreeks aangeven bij je arbeidsongevallenverzekeraar. Lees meer over deze wijziging.
Voor ernstige arbeidsongevallen gelden bijkomende verplichtingen op het vlak van onderzoek en rapportering.
Een arbeidsongeval wordt als ernstig beschouwd wanneer het voldoet aan de criteria bepaald in de welzijnswetgeving.
Twijfel of het om een ernstig arbeidsongeval gaat?
Er bestaat een online tool waarmee kan worden nagegaan of een arbeidsongeval als ernstig moet worden beschouwd:
Meer informatie over ernstige ongevallen vindt u op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### fedris-accident-declaration-procedure-private-sector p-8944b7009570aea86b4ba040 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
En daarna?
Vanaf het moment dat de aangifte werd gedaan, wordt het dossier behandeld door de arbeidsongevallenverzekeraar.
De verdere stappen van die behandeling worden toegelicht op de pagina Procedure na aangifte van een arbeidsongeval – privésector.
```

### fedris-asr-leaves-social-security-portal p-d0f1d69657ae3aed42e1b51d (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Hoe geeft een werkgever vanaf 1 januari 2027 een arbeidsongeval aan?
Wanneer een werknemer het slachtoffer wordt van een arbeidsongeval, moet de werkgever dit aangeven bij zijn arbeidsongevallenverzekeraar.
Vanaf 1 januari 2027 gebeurt de aangifte rechtstreeks bij de arbeidsongevallenverzekeraar, op papier of via de elektronische toepassing van de verzekeraar. De aangifte kan ook worden bezorgd via een makelaar, verzekeringsagent of sociaal secretariaat.
Meer informatie over de aangifte van een arbeidsongeval en de stappen die werkgevers moeten volgen, vindt u op onze webpagina Aangifte arbeidsongeval – privésector.
```

### fedris-asr-leaves-social-security-portal p-7e1d632445ab2aa7730b9525 (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Wat met ernstige arbeidsongevallen?
De module waarmee werkgevers kunnen nagaan of een arbeidsongeval als ernstig moet worden beschouwd en aan de arbeidsinspectie moet worden gemeld, blijft ook na 1 januari 2027 beschikbaar via een link op het portaal van de Sociale Zekerheid.
Heeft u vragen over deze wijziging? Neem dan contact op met Fedris via inspect@fedris.be.
Back to news
```

### fedris-asr-leaves-social-security-portal p-594bf35437be6fd8e339f920 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Abonneer je op onze nieuwsbrief
Meld je hier aan
```

### fedris-accident-form-a4 p-44cdd56b368d19b98ba00953 (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
AANGIFTE VAN ARBEIDSONGEVAL
Verzekeringsonderneming
Nummer verzekeringspolis:            
Bijkomende onderverdeling van het polisnummer:    
Tariefcode van de getroffene (zie verzekeringspolis):     
Ongevallensteekkaart: jaar     nr. ………..
Nummer ongeval bij de verzekeraar: …………
ASR-nummer: xxxxxxxxxxxxxxxxxxxxx
Stuur dit formulier, binnen de 8 dagen na het ongeval naar de verzekeraar, samen met het medisch attest van eerste
verzorging (art. 62 van de arbeidsongevallenwet van 10 april 1971 en het KB van 12 maart 2003 tot vaststelling van de
wijze en van de termijn van aangifte van een arbeidsongeval).
Hoe en wanneer u Toezicht Welzijn op het Werk (FOD WASO) op de hoogte brengt van een ernstig ongeval, vindt u in
het artikel I.6-3 van de Codex over het welzijn op het werk.
WERKGEVER
1 Ondernemingsnummer:           RSZ:    -        -
 
en bij meerdere vestigingen, vestigingseenheidsnummer :          
2 Naam en voornaam of handelsnaam: …………………………………………………………………….………
3 Straat, nummer, bus: …………………………………………………..………………………….………………..
Postcode:     Gemeente: ………………………………………………….………………………….
```

### fedris-accident-form-a4 p-c5716650b89f3fdddafa7ca4 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
4 Activiteit van de onderneming: …………………………………………………………………………………….
5 Telefoonnummer van de contactpersoon:          
6 Bankrekeningnummer : IBAN                            
      Fin. instelling: BIC           
GETROFFENE
7 INSZ (identificatienummer sociale zekerheid) :       -   - 
8 Naam : ……………………....……………..……. Voornaam: …………….…………………….………………
9 Geboorteplaats: ………………………………… Geboortedatum:   -  -   
10 Geslacht:  man  vrouw Nationaliteit: …………………………….
11 Hoofdverblijfplaats –
Straat, nummer, bus: …………………….…………………………………….…………………….…………..
Postcode:     Gemeente: …………………………………….…………… Land: ……………..
Correspondentieadres (te vermelden indien verschillend van hoofdverblijfplaats) –
Straat, nummer, bus: …………………….…………………………………………………………..…………..
Postcode:     Gemeente: ……………………….………………………… Land: ……………..
Telefoonnummer: ………………………………………………
12 Taal van de correspondentie met de getroffene:  Nederlands  Frans  Duits
13 Verwantschap met de werkgever:  geen verwantschap  eerste graad (ouders en kinderen)
 andere (vb. oom, grootouders)
14 Bankrekeningnummer : IBAN                            
```

### wellbeing-at-work-code-2017 p-9cf3691478be5d4e346367b6 (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. I.6-2. Als een ernstig arbeidsongeval in de zin van artikel 94bis, 1�, van de wet wordt beschouwd :
1� een arbeidsongeval dat aanleiding heeft gegeven tot de dood;
2� een arbeidsongeval waarvan het gebeuren in direct verband staat met een gebeurtenis die afwijkt van de normale uitvoering van het werk en die voorkomt op de lijst opgenomen als bijlage I.6-1, of met het voorwerp dat bij het ongeval betrokken is en dat voorkomt op de lijst opgenomen als bijlage I.6-2, en dat aanleiding heeft gegeven tot :
a) hetzij een blijvend letsel;
b) hetzij een tijdelijk letsel dat voorkomt op de lijst opgenomen als bijlage I.6-3.
Afdeling 2. - Aangifte van ernstige arbeidsongevallen
```

### wellbeing-at-work-code-2017 p-3f877ed8226495ca3167a7f1 (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. I.6-3.De ernstige arbeidsongevallen bedoeld in artikel I.6-2, 1� en 2�, a) worden door de werkgever van het slachtoffer onmiddellijk aangegeven bij de met het toezicht belaste ambtenaren overeenkomstig artikel 94nonies van de wet.
De kennisgeving gebeurt aan de hand van een technologisch geschikt middel met vermelding van de naam [1 en het ondernemingsnummer bij de Kruispuntbank van Ondernemingen]1 van de werkgever van het slachtoffer, de naam van het slachtoffer, de datum en de plaats van het ongeval en zijn vermoedelijke gevolgen en met een korte beschrijving van de omstandigheden.
----------
(1)<KB 2024-05-12/20, art. 43, 029; Inwerkingtreding : 20-06-2024>
Afdeling 3. - Onderzoek door de preventiediensten
```

### wellbeing-at-work-code-2017 p-9142c973ab519ae51f0a8330 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. I.6-4. De persoon of de personen op wie de verplichtingen, bedoeld in artikel 94ter, � 1 en � 2, van de wet, rusten, brengen met toepassing van die wetsbepalingen, de dienst voor preventie en bescherming op het werk van wie zij zich de medewerking hebben verzekerd voor het onderzoek van arbeidsongevallen op de arbeidsplaats met vier of meer dagen arbeidsongeschiktheid, op de hoogte van het ernstig arbeidsongeval en dragen er zorg voor dat deze dienst het ongeval onmiddellijk onderzoekt, de oorzaken ervan vaststelt, preventiemaatregelen voorstelt om herhaling ervan te voorkomen en hen hierover een verslag bezorgt.
```

### wellbeing-at-work-code-2017 p-df56bb43394b3598c3ac2b2b (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. I.6-1. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 94ter, � 1 en � 2 van de wet.
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-9aebf9c2a9e70f7d959465fa (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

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

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-8998b17a9ba5eba30a82f93c (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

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

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-68ccb5f905bf4e4148011a54 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Inhoudstafel
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-a6aa759da617fa657273d33f (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. 42. Artikel I.5-11 van dezelfde codex wordt vervangen als volgt:
"Art. I.5-11. De aanvragen om opgenomen te worden in de lijst bedoeld in artikel I.5-9, evenals de erbij horende stukken, worden ingediend bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
Door het indienen van de aanvraag gaat de instelling de verbintenis aan om de voorwaarden bedoeld in artikel I.5-10 na te leven.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-e12f6505761e2d651ef5f548 (cited by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. 43. In artikel I.6-3, tweede lid van dezelfde codex worden de woorden "en het adres" vervangen door de woorden "en het ondernemingsnummer bij de Kruispuntbank van Ondernemingen".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-5e1a35c1f824fd50a3c57710 (context by lk-f9a7bb47-5767-4911-9086-b86a998a8fc4)

```text
Art. 44. In artikel I.6-8, § 2 van dezelfde codex wordt het eerste lid vervangen als volgt:
"Om opgenomen te kunnen worden op de lijst van deskundigen, richten de kandidaten hiertoe aan de algemene directie TWW een aanvraag, evenals de erbij horende stukken, aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
```


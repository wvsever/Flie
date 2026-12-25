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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8

- inputSha256: `e067c7c6b47861f0dadbf64b9de432ad622d1a67fad37f6376a846f321cb1dcd`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-21fd11cd0aef059717939bdf (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (cited), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8","kind":"definition","title":"Consumer sales of goods (old Civil Code art. 1649quater § 4, scope in art. 1649bis): a lack of conformity that appears within two years of delivery of consumer goods is presumed, until proof to the contrary, to have existed at delivery, unless the presumption is incompatible with the nature of the goods or of the lack of conformity, taking into account among other things whether the goods are new or second-hand","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"gegevensdragers die uitsluitend als drager van digitale inhoud dienen;"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"goederen die executoriaal of anderszins gerechtelijk worden verkocht;"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"Manifesteert zich een gebrek aan overeenstemming binnen een termijn van [1 twee jaar]1 vanaf de levering van [1 het consumptiegoed]1, dan geldt tot bewijs van het tegendeel het vermoeden dat dit gebrek bestond op het tijdstip van levering, tenzij dit vermoeden onverenigbaar is met de aard van [1 het consumptiegoed]1 of met de aard van het [1 conformiteitsgebrek]1, door onder andere rekening te houden met het feit of [1 het consumptiegoed]1 nieuw dan wel tweedehands is."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De verkoper is jegens de consument aansprakelijk voor elk conformiteitsgebrek dat bestaat bij de levering van de consumptiegoederen en dat zich manifesteert binnen een termijn van twee jaar te rekenen vanaf voornoemde levering."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e17","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"(1)<W 2022-03-20/05, art. 3, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e18","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"(1)<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller, natural or legal person, acting for its trade, business, craft or professional purposes, selling consumer goods (movable tangible things) to a consumer, a natural person acting outside such purposes. The presumption works in the consumer's favour against the seller.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"A lack of conformity that appears within two years of delivery of the consumer goods is presumed, until proof to the contrary, to have existed at the time of delivery.","evidenceIds":["e9"]},"conditions":[{"text":"The presumption matters for the seller's liability for a lack of conformity that exists at delivery (§ 1).","evidenceIds":["e10"]},{"text":"Scope (art. 1649bis § 2): the section applies to contracts for the sale of consumer goods between a consumer and a seller; contracts for the supply of consumer goods still to be manufactured or produced are also treated as sales.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The presumption does not apply where it is incompatible with the nature of the goods or with the nature of the lack of conformity, taking into account among other things whether the goods are new or second-hand.","evidenceIds":["e9"]},{"text":"The seller may rebut the presumption by proof to the contrary.","evidenceIds":["e9"]},{"text":"The section (arts. 1649bis to 1649octies) does not apply to goods sold by execution or otherwise by judicial authority, to contracts for the supply of digital content or digital services (subject to art. 1649bis § 2, second paragraph), or to tangible media serving only as carriers of digital content (art. 1649bis § 3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Two years from delivery of the goods (§ 4).","evidenceIds":["e9"]},{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 7°, of the Act of 22 July 2026 repeals these articles; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-408a2115709d8832aecb3210, p-9e3c6add11779a780a5daded, p-4a107b53078fd8ccf80a411e; art. 1649octies (p-47892035ea1b77ca16f1c3a8) read with them.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the Justel markers of arts. 1649bis, 1649quater and 1649octies name only the Acts of 20 March 2022 and 21 February 2024 as later amendments; other amendments, apart from the Act of 22 July 2026 (civil-code-book-7-act-2026, Dutch Justel text), were not searched.","Under art. 49 of the Act of 22 July 2026 (p-9b050d20d4c883a5b70e6267) the previous rules keep applying, unless the parties agree otherwise, to earlier contracts; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2; see lk-497125e0-792d-49f8-a72c-2a30b604658e).","Kind 'definition' is used for this rebuttable evidential presumption; the schema has no presumption kind. § 4 does not say whether a shorter period agreed for second-hand goods under § 1 also shortens the presumption period; that was not researched. § 4/1 (digital elements) and the one-year period for animals are omitted.","The seller's liability itself is lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd; the nullity of clauses reducing the consumer's rights under this section (art. 1649octies) is lk-65fc2123-f23e-431f-96ef-4e1dd3700d89.","For Flie: Flie can show the delivery date and the date a defect was reported; it must not decide whether the presumption applies or was rebutted.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-50a8bda0-117e-4e44-b703-1c628db46659, which modelled the § 4 presumption as a condition of the § 1 liability; this record states the presumption on its own with the section's scope and the transition of the Act of 22 July 2026."],"relationships":[{"type":"SPLIT_FROM","target":"lk-50a8bda0-117e-4e44-b703-1c628db46659","evidenceIds":["e9"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-06-01","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the Act of 20 March 2022 replaced the quoted parts of art. 1649bis and changed art. 1649quater § 4. The changes of 1 May 2024 (Act of 21 February 2024) concern animals and are not quoted. The start date comes from the Justel footnotes; the Act of 20 March 2022 itself, with any transitional rule for contracts concluded before that date, is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e11","e12","e13"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649quater. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e15","e16","e19","e20"]}],"verifiedOn":"2026-12-24"}}
```

## lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d

- inputSha256: `ff6e8399b3257c4cada924c32b076a410a96c0fa4a11f403717714ba169909b6`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-afbe236f1b26ffe8bb0b157e (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-6abe039b18d30bcf9ac223af (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f47701733a2d40dbdadd7615 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-ff160017e4fe7cdd94711b66 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-270648b9b1fac96c59be320f (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-44e17037c1a653c7cacf7409 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-5c3ed0c51279998d85a6ef18 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-5eb82931abe665c411d039b5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), fps-asbestos-amendment-guidance/p-709125ebd270c58bde7f4280 (cited), fps-asbestos-amendment-guidance/p-9bc77f7408d24f10ad4a7288 (context), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (context), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (cited), wellbeing-at-work-code-2017/p-8cb19f28e8b0de08efebca09 (context), wellbeing-at-work-code-2017/p-512e778690ac8240e2c423af (context), wellbeing-at-work-code-2017/p-8de25c285c035e6d6f17772e (cited), wellbeing-at-work-code-2017/p-cadf1d041f5b2d3aad3710cf (context), wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (context), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d","kind":"threshold","title":"Occupational exposure limit for asbestos fibres (8-hour time-weighted average): 0.01 fibre per cm3 from 21 December 2025 to 20 December 2029 and 0.002 fibre per cm3 from 21 December 2029; chrysotile now in the same Codex annex row as the amphiboles (royal decree of 19 December 2025 art. 4 and annex I, amending Codex arts. VI.3-2 and annex VI.1-1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-6abe039b18d30bcf9ac223af","quote":"grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-6abe039b18d30bcf9ac223af","quote":"tot en met 20 december 2025: de concentratie van asbestvezels in de lucht die gelijk is aan 0,1 vezel per cm3"},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-6abe039b18d30bcf9ac223af","quote":"met ingang van 21 december 2025 tot en met 20 december 2029: de concentratie van asbestvezels in de lucht die gelijk is aan 0,01 vezel per cm3"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-270648b9b1fac96c59be320f","quote":"ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2029."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5c3ed0c51279998d85a6ef18","quote":"Vezels (-asbest) (chrysotiel, actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet)"},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5c3ed0c51279998d85a6ef18","quote":"10.000 tot en met 20 december 2029"},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5c3ed0c51279998d85a6ef18","quote":"2.000 vanaf 21 december 2029"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-6abe039b18d30bcf9ac223af","quote":"die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld"},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e10","sourceId":"fps-asbestos-amendment-guidance","passageId":"p-709125ebd270c58bde7f4280","quote":"Vanaf 21 december 2029 wordt deze verder verlaagd naar 0,002 vezel per cm³;"},{"id":"e11","sourceId":"fps-asbestos-amendment-guidance","passageId":"p-709125ebd270c58bde7f4280","quote":"Dit KB zet de bepalingen van Richtlijn (EU) 2023/2668 tot wijziging van Richtlijn 2009/148/EG"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5c3ed0c51279998d85a6ef18","quote":"100.000 tot en met 20 december 2025"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cb23d4c0184f4d73c072cf3","quote":"De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8de25c285c035e6d6f17772e","quote":"(chrysotiel, actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet) * 10.000 tot en met 20 december 2029"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"(1)<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"Employer whose workers may be exposed to asbestos, including construction companies doing demolition, removal or maintenance on materials that may contain asbestos.","evidenceIds":["e1","e8"]},"action":{"text":"Ensures that no worker is exposed to an airborne asbestos concentration above the limit value (Codex art. VI.3-39), which is expressed as an 8-hour time-weighted average.","evidenceIds":["e13","e1","e3"]},"conditions":[{"text":"The fibrous silicates covered are those classified as category 1A carcinogens under part 3 of annex VI to Regulation (EC) 1272/2008; the annex VI.1-1 row now lists chrysotile together with actinolite, anthophyllite, crocidolite, tremolite and amosite.","evidenceIds":["e5","e8"]},{"text":"According to the FPS guidance, the decree transposes Directive (EU) 2023/2668 amending Directive 2009/148/EC.","evidenceIds":["e11"]}],"timing":[{"text":"0.1 fibre/cm3 up to 20 December 2025; 0.01 fibre/cm3 from 21 December 2025 to 20 December 2029; 0.002 fibre/cm3 from 21 December 2029, when the transitional provision is repealed. The decree is in force from 22 December 2025.","evidenceIds":["e2","e3","e4","e9","e10"]}],"quantities":[{"text":"Annex VI.1-1 row: 100,000 up to 20 December 2025, 10,000 up to 20 December 2029 and 2,000 from 21 December 2029 (unit not shown in the extract, consistent with fibres per m3).","evidenceIds":["e6","e7","e12"]},{"text":"Annex VI.1-1 was replaced as a whole by a royal decree of 25 May 2026 (in force 13 June 2026); the asbestos row in the archived consolidated Codex keeps 10,000 up to 20 December 2029 and 2,000 from 21 December 2029.","evidenceIds":["e14","e15"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Also cites the FPS Employment news item of 30 December 2025 (fps-asbestos-amendment-guidance), which is guidance, not law. It states that the decree transposes Directive (EU) 2023/2668.","The decree published on 30 December 2025 sets entry into force on 22 December 2025, one day after the first lowered value starts; the effect of that gap was not analysed.","The annex row's column headings and unit were not visible in the extracted text.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","The royal decree of 25 May 2026 that replaced annex VI.1-1 is read only through the archived consolidated Codex (wellbeing-at-work-code-2017) and its Justel footnote; the decree itself was not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e9","e3"],"note":"Art. 64 of the royal decree of 19 December 2025: in force from 22 December 2025. The text lets the limit of 0.01 start on 21 December 2025, one day earlier; the later date is used. Before that the limit was 0.1 fibre per cm3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the duty in the archived text. The value changes: 0.01 fibre per cm3 up to and including 20 December 2029, 0.002 from 21 December 2029; see the intervals. Later amendments not checked."},"intervals":[{"from":"2025-12-22","until":"2029-12-21","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"COMMENCEMENT","evidenceIds":["e3","e6","e9"]},{"from":"2029-12-21","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"TRANSITION_END","evidenceIds":["e1","e4","e7"]}],"verifiedOn":"2026-12-24"}}
```

## lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a

- inputSha256: `b9ad8a3e39b16bf672e003f2ea647de007fd3f3ca4b493585e5b0c2105e195d2`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (context), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (cited), civil-code-1804-contracts-part/p-b8d00bb785363e3cfaffbe1c (context), civil-code-book-7-act-2026/p-66a29535d176f1bf54f81d3a (context), civil-code-book-7-act-2026/p-30d5905b977c2bb2624577ed (cited), civil-code-book-7-act-2026/p-fa8bf4a3a138e9aae98f69aa (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a","kind":"exception","title":"Consumer remedies for non-conforming goods (old Civil Code art. 1649quinquies § 2, fourth paragraph, inserted by art. 15 of the Act of 22 July 2026, in force since 3 October 2026; scope in art. 1649bis): permission, not a duty: at the consumer's express request the seller may supply a refurbished good to meet its obligation to replace the goods","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"gegevensdragers die uitsluitend als drager van digitale inhoud dienen;"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"goederen die executoriaal of anderszins gerechtelijk worden verkocht;"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-30d5905b977c2bb2624577ed","quote":"worden, na het eerste lid, de drie volgende leden ingevoegd, luidende:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-30d5905b977c2bb2624577ed","quote":"De verkoper kan op uitdrukkelijk verzoek van de consument een opgeknapt goed verstrekken om aan zijn verbintenis tot vervanging van het goed te voldoen."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller acting for business purposes that is liable to a consumer under art. 1649quater for a lack of conformity of consumer goods (movable tangible things).","evidenceIds":["e1","e2","e3","e4","e9"]},"action":{"text":"May supply a refurbished good to meet its obligation to replace the goods (a permission, not a duty).","evidenceIds":["e16"]},"conditions":[{"text":"Scope (art. 1649bis § 2): the section applies to contracts for the sale of consumer goods between a consumer and a seller; contracts for the supply of consumer goods still to be manufactured or produced are also treated as sales.","evidenceIds":["e4","e5"]},{"text":"Only at the consumer's express request.","evidenceIds":["e16"]},{"text":"The seller has an obligation to replace the goods under the consumer's remedies of art. 1649quinquies.","evidenceIds":["e16","e9"]}],"exceptions":[{"text":"The section (arts. 1649bis to 1649octies) does not apply to goods sold by execution or otherwise by judicial authority, to contracts for the supply of digital content or digital services (subject to art. 1649bis § 2, second paragraph), or to tangible media serving only as carriers of digital content (art. 1649bis § 3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Inserted by art. 15 of the Act of 22 July 2026, which entered into force on the tenth day after the Act's publication on 23 September 2026, that is 3 October 2026 (art. 50, second paragraph).","evidenceIds":["e10","e11","e12"]},{"text":"Art. 45, 7°, of the same Act repeals arts. 1649bis to 1649octies, including these inserted paragraphs, when the Act's general commencement takes effect on 1 September 2027 (art. 50, first paragraph); unless the parties agree otherwise, the previous rules keep applying to earlier acts and facts and their future effects (art. 49).","evidenceIds":["e13","e14","e15"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Art. 15 of the Act of 22 July 2026 (p-30d5905b977c2bb2624577ed) read with art. 1649quinquies (p-1d6972401d357a000004fc3f) and the scope of art. 1649bis.","Sources: the Dutch Justel text of the Act of 22 July 2026 (civil-code-book-7-act-2026, Belgian Official Gazette 23 September 2026) and the old Civil Code consolidation (civil-code-1804-contracts-part, text updated to 28 May 2024), which predates the Act and does not show the inserted paragraphs. Justel texts are reading aids, not the Official Gazette text; the French text of the Act is not archived.","The Act has no transitional rule of its own for this amending article that was found (art. 49 speaks only of the provisions of Book 7), so whether it applies to contracts concluded before 3 October 2026 is not settled by the texts read.","The schema has no permission kind; 'exception' is used because the paragraph allows the seller to meet the replacement obligation with a refurbished good on the consumer's express request. The text does not define 'refurbished' or the form of the request; that was not researched.","The information duty inserted by the same article is lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15; the loan permission is lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c; the repair and replacement duty is lk-8be934ec-c61b-4500-b155-87346c701919.","For Flie: a warranty work order could record the customer's express request for a refurbished replacement, with date; Flie must not decide whether the replacement obligation is met.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5, which joined the information duty with two separate permissions inserted by art. 15 of the Act of 22 July 2026; this record keeps the permission to supply a refurbished good at the consumer's express request."],"relationships":[{"type":"SPLIT_FROM","target":"lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5","evidenceIds":["e16"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-03","evidenceIds":["e11","e12"],"note":"Art. 15 of the Act of 22 July 2026, which inserts this text, entered into force on the tenth day after publication on 23 September 2026 (art. 50, second paragraph), that is 3 October 2026. The Act has no transitional rule for this article that was found, so whether it covers contracts concluded before that date is not settled."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e13","e14","e12"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649quinquies § 2, fourth paragraph. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e17","e15","e18","e19"]}],"verifiedOn":"2026-12-24"}}
```

## lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff

- inputSha256: `5859cabd1c58e9480ef498817be1c5b6b7748bf741358748fdd4f5dea31acef7`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-21fd11cd0aef059717939bdf (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (cited), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (context), civil-code-book-7-act-2026/p-780b8d2593fd5bcd9b01ba19 (context), civil-code-book-7-act-2026/p-66a29535d176f1bf54f81d3a (cited), civil-code-book-7-act-2026/p-30d5905b977c2bb2624577ed (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff","kind":"deadline","title":"Consumer sales of goods (old Civil Code art. 1649quater § 1, first paragraph, as amended by art. 14 of the Act of 22 July 2026, in force since 3 October 2026): if the buyer chooses repair of a consumer good, the two-year warranty period is extended once by one year","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De verkoper is jegens de consument aansprakelijk voor elk conformiteitsgebrek dat bestaat bij de levering van de consumptiegoederen en dat zich manifesteert binnen een termijn van twee jaar te rekenen vanaf voornoemde levering."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-66a29535d176f1bf54f81d3a","quote":"wordt na de woorden \"voornoemde levering.\" de volgende zin ingevoegd:"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-66a29535d176f1bf54f81d3a","quote":"Als de koper kiest voor herstelling van een consumptiegoed, wordt de in de eerste zin bedoelde vrijwaringstermijn eenmaal met een jaar verlengd."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller, natural or legal person, acting for its trade, business, craft or professional purposes, selling consumer goods (movable tangible things) to a consumer.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Remains liable for a lack of conformity during the warranty period of § 1, first sentence, extended once by one year.","evidenceIds":["e5","e7"]},"conditions":[{"text":"The buyer chooses repair of the consumer good.","evidenceIds":["e7"]}],"timing":[{"text":"Art. 14 of the Act of 22 July 2026 inserts this sentence in § 1, first paragraph, after the two-year sentence. Art. 14 entered into force on the tenth day after the Act's publication on 23 September 2026, that is 3 October 2026 (art. 50, second paragraph).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Art. 45, 7°, of the same Act repeals arts. 1649bis to 1649octies, including this inserted sentence, when the Act's general commencement takes effect on 1 September 2027 (art. 50, first paragraph); unless the parties agree otherwise, the previous rules keep applying to earlier acts and facts and their future effects (art. 49).","evidenceIds":["e10","e11","e9","e13","e14","e15"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-408a2115709d8832aecb3210, p-9e3c6add11779a780a5daded, p-4a107b53078fd8ccf80a411e.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the Justel markers of arts. 1649bis, 1649quater and 1649octies name only the Acts of 20 March 2022 and 21 February 2024 as later amendments; other amendments, apart from the Act of 22 July 2026, were not searched. The archived consolidation predates the Act of 22 July 2026 (civil-code-book-7-act-2026) and does not show the sentence its art. 14 inserts (p-66a29535d176f1bf54f81d3a), which is stated here from the amending Act.","Book 7 of the Civil Code (Act of 22 July 2026, art. 45, passage p-231f8eb57d4d9d76bf27b425 of civil-code-book-7-act-2026) repeals, among others, arts. 1605 to 1649 and 1649bis to 1649octies of the old Civil Code, with general commencement on 1 September 2027 and transitional rules in its arts. 49 and 50 (see lk-497125e0-792d-49f8-a72c-2a30b604658e). Under art. 49 of that Act (p-9b050d20d4c883a5b70e6267), unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before its entry into force and to later acts and facts concerning an obligation that arose from them; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2).","The Act has no transitional rule of its own for this amending article that was found (art. 49 speaks only of the provisions of Book 7), so whether it applies to contracts concluded before 3 October 2026 is not settled by the texts read. The inserted sentence does not say how the one-year extension combines with the suspension during repair, with the shorter period for second-hand goods or with the two-year presumption of § 4, which art. 14 does not change.","The section does not apply to goods sold by execution or otherwise by judicial authority, to contracts for digital content or digital services (subject to art. 1649bis § 2, second paragraph) or to tangible media used only as carriers of digital content (art. 1649bis § 3; stated with evidence in lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd).","Art. 1649octies makes void clauses agreed before the consumer notified the lack of conformity that exclude, derogate from or change the consumer's rights under this section to the consumer's detriment; more favourable clauses are allowed (stated with evidence in lk-65fc2123-f23e-431f-96ef-4e1dd3700d89).","The underlying two-year liability with its suspension is lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd; the presumption is lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8.","For Flie: a note of whether the customer chose repair could be kept with the item's delivery date; Flie must not decide whether a defect is covered.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-5185076a-058d-4816-91ce-ef9da00ce6ad, which joined separate rules; this record keeps the one-year extension inserted by art. 14 of the Act of 22 July 2026, with its own commencement and unsettled transition."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5185076a-058d-4816-91ce-ef9da00ce6ad","evidenceIds":["e6","e7"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-03","evidenceIds":["e8","e9"],"note":"Art. 14 of the Act of 22 July 2026, which inserts this text, entered into force on the tenth day after publication on 23 September 2026 (art. 50, second paragraph), that is 3 October 2026. The Act has no transitional rule for this article that was found, so whether it covers contracts concluded before that date is not settled."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e10","e11","e9"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649quater § 1. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e12","e13","e14","e15"]}],"verifiedOn":"2026-12-24"}}
```

## lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c

- inputSha256: `f2acdcfcb33d55e522306f5b27360cbf2abb8fbf32b1fad9f4231a48c30cd995`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (context), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (cited), civil-code-1804-contracts-part/p-b8d00bb785363e3cfaffbe1c (context), civil-code-book-7-act-2026/p-66a29535d176f1bf54f81d3a (context), civil-code-book-7-act-2026/p-30d5905b977c2bb2624577ed (cited), civil-code-book-7-act-2026/p-fa8bf4a3a138e9aae98f69aa (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c","kind":"exception","title":"Consumer remedies for non-conforming goods (old Civil Code art. 1649quinquies § 2, third paragraph, inserted by art. 15 of the Act of 22 July 2026, in force since 3 October 2026; scope in art. 1649bis): permission, not a duty: during repair the seller may, depending on the specific features of the category of goods and in particular the consumer's need to have such goods permanently available, lend the consumer a replacement good, including a refurbished one, free of charge","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"gegevensdragers die uitsluitend als drager van digitale inhoud dienen;"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"goederen die executoriaal of anderszins gerechtelijk worden verkocht;"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-30d5905b977c2bb2624577ed","quote":"worden, na het eerste lid, de drie volgende leden ingevoegd, luidende:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-30d5905b977c2bb2624577ed","quote":"Tijdens de herstelling kan de verkoper, afhankelijk van de specifieke kenmerken van de desbetreffende categorie goederen, met name de noodzaak van de consument om dergelijke goederen permanent beschikbaar te hebben, aan de consument kosteloos een vervangend goed, met inbegrip van een opgeknapt goed, uitlenen."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller acting for business purposes that is liable to a consumer under art. 1649quater for a lack of conformity of consumer goods (movable tangible things).","evidenceIds":["e1","e2","e3","e4","e9"]},"action":{"text":"May lend the consumer a replacement good, including a refurbished good, free of charge during the repair (a permission, not a duty).","evidenceIds":["e16"]},"conditions":[{"text":"Scope (art. 1649bis § 2): the section applies to contracts for the sale of consumer goods between a consumer and a seller; contracts for the supply of consumer goods still to be manufactured or produced are also treated as sales.","evidenceIds":["e4","e5"]},{"text":"The permission applies during the repair of the goods.","evidenceIds":["e16"]},{"text":"It depends on the specific features of the category of goods concerned, in particular the consumer's need to have such goods permanently available.","evidenceIds":["e16"]}],"exceptions":[{"text":"The section (arts. 1649bis to 1649octies) does not apply to goods sold by execution or otherwise by judicial authority, to contracts for the supply of digital content or digital services (subject to art. 1649bis § 2, second paragraph), or to tangible media serving only as carriers of digital content (art. 1649bis § 3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Inserted by art. 15 of the Act of 22 July 2026, which entered into force on the tenth day after the Act's publication on 23 September 2026, that is 3 October 2026 (art. 50, second paragraph).","evidenceIds":["e10","e11","e12"]},{"text":"Art. 45, 7°, of the same Act repeals arts. 1649bis to 1649octies, including these inserted paragraphs, when the Act's general commencement takes effect on 1 September 2027 (art. 50, first paragraph); unless the parties agree otherwise, the previous rules keep applying to earlier acts and facts and their future effects (art. 49).","evidenceIds":["e13","e14","e15"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Art. 15 of the Act of 22 July 2026 (p-30d5905b977c2bb2624577ed) read with art. 1649quinquies (p-1d6972401d357a000004fc3f) and the scope of art. 1649bis.","Sources: the Dutch Justel text of the Act of 22 July 2026 (civil-code-book-7-act-2026, Belgian Official Gazette 23 September 2026) and the old Civil Code consolidation (civil-code-1804-contracts-part, text updated to 28 May 2024), which predates the Act and does not show the inserted paragraphs. Justel texts are reading aids, not the Official Gazette text; the French text of the Act is not archived.","The Act has no transitional rule of its own for this amending article that was found (art. 49 speaks only of the provisions of Book 7), so whether it applies to contracts concluded before 3 October 2026 is not settled by the texts read.","The schema has no permission kind; 'exception' is used because the paragraph allows, and does not require, a loan. The text does not say whether the consumer can demand a loan; that was not researched.","The information duty inserted by the same article is lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15; the refurbished-good permission is lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a; the repair and replacement duty is lk-8be934ec-c61b-4500-b155-87346c701919.","For Flie: a warranty work order could note that a replacement good was lent, with dates; Flie must not decide whether one is owed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5, which joined the information duty with two separate permissions inserted by art. 15 of the Act of 22 July 2026; this record keeps the permission to lend a replacement good during repair."],"relationships":[{"type":"SPLIT_FROM","target":"lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5","evidenceIds":["e16"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-03","evidenceIds":["e11","e12"],"note":"Art. 15 of the Act of 22 July 2026, which inserts this text, entered into force on the tenth day after publication on 23 September 2026 (art. 50, second paragraph), that is 3 October 2026. The Act has no transitional rule for this article that was found, so whether it covers contracts concluded before that date is not settled."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e13","e14","e12"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649quinquies § 2, third paragraph. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e17","e15","e18","e19"]}],"verifiedOn":"2026-12-24"}}
```

## lk-224c1701-d941-41e8-a171-5c97da768b9d

- inputSha256: `7c9f2c718324089ddf4cdf94f032e81e052bdc91f2c3b8b6ec19d5f11c0a56b8`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-ee4f90474f0f05cd16c10117 (context), civil-code-1804-contracts-part/p-623dcaf8e4bad772b3ed85a0 (cited), civil-code-1804-contracts-part/p-9597aa04ec2cf0f59afdbcb6 (cited), civil-code-1804-contracts-part/p-aed7086fec6f4a3646705ed0 (cited), civil-code-1804-contracts-part/p-a6d5f8605d833975b0a89ed5 (context), civil-code-1804-contracts-part/p-292950b6f91e0a4ce60a5e7d (context), civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (cited), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-224c1701-d941-41e8-a171-5c97da768b9d","kind":"obligation","title":"Warranty against hidden defects in a sale (old Civil Code arts. 1641 to 1643 and 1649): the seller warrants the buyer against hidden defects that make the thing unfit for its intended use or reduce that use so much that the buyer would not have bought it or would have paid less, even defects the seller did not know unless it then stipulated no warranty; no warranty for visible defects the buyer could see himself; the action is not available for sales by judicial authority","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-623dcaf8e4bad772b3ed85a0","quote":"De verkoper is gehouden tot vrijwaring voor de verborgen gebreken van de verkochte zaak, die deze ongeschikt maken tot het gebruik waartoe men ze bestemt, of die dit gebruik zodanig verminderen dat de koper, indien hij de gebreken gekend had, de zaak niet of slechts voor een mindere prijs zou hebben gekocht."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-9597aa04ec2cf0f59afdbcb6","quote":"De verkoper moet niet instaan voor de gebreken die zichtbaar zijn en die de koper zelf heeft kunnen waarnemen."},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-aed7086fec6f4a3646705ed0","quote":"Hij moet instaan voor de verborgen gebreken, zelfs wanneer hij die niet gekend heeft, tenzij hij in dat geval bedongen heeft dat hij tot geen vrijwaring zal zijn gehouden."},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-f5a1cbd5de4c265b3112fa72","quote":"Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1605 tot 1649;"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The seller of a thing, towards the buyer.","evidenceIds":["e1"]},"action":{"text":"Warrants the buyer against hidden defects of the thing sold.","evidenceIds":["e1"]},"conditions":[{"text":"The defect is hidden and makes the thing unfit for its intended use, or reduces that use so much that the buyer, had it known, would not have bought it or would have paid a lower price.","evidenceIds":["e1"]},{"text":"The warranty applies even if the seller did not know the defect.","evidenceIds":["e3"]}],"exceptions":[{"text":"No warranty for visible defects that the buyer could have seen himself.","evidenceIds":["e2"]},{"text":"A seller that did not know the defect may stipulate that it gives no warranty.","evidenceIds":["e3"]},{"text":"The hidden-defect action cannot be brought for sales made by judicial authority (art. 1649).","evidenceIds":["e4"]}],"timing":[{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-2b7437ab378f812c494891bf4ca85c31 and rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Passages p-623dcaf8e4bad772b3ed85a0 (art. 1641), p-9597aa04ec2cf0f59afdbcb6 (art. 1642), p-aed7086fec6f4a3646705ed0 (art. 1643) and p-f5a1cbd5de4c265b3112fa72 (art. 1649).","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; later amendments other than the Act of 22 July 2026 were not searched. The currency entry relies on that Act (civil-code-book-7-act-2026, Justel text): art. 45, 6°, repeals arts. 1605 to 1649 (art. 45 lists the repealed articles item by item, not one range from 1582 to 1688; art. 1595, for example, is not listed).","Whether a professional seller is presumed to know the defects, which bears on the non-warranty stipulation, is case law not researched here. The buyer's remedies are lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490 and lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1 and the short-time action lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d. For consumer sales the conformity rules of arts. 1649bis to 1649octies apply first, and art. 1649quater § 5 makes the hidden-defect rules apply after those periods (lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd). Case law on how the rules are applied was not researched.","For Flie: when a company finds a defect in materials it bought, the discovery date and the date the supplier was told can be recorded on a site or work order; Flie must not judge whether a defect is hidden or covered.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-9db876a9-04bf-4bee-8904-f39fead8f0bb, which joined separate rules; this record keeps the warranty and its scope (arts. 1641 to 1643) and adds the art. 1649 exclusion of judicial sales and the art. 49 transitional rule; the repeal reference is corrected to art. 45, 6° (arts. 1605 to 1649)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9db876a9-04bf-4bee-8904-f39fead8f0bb","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1807-09-13","evidenceIds":["e11"],"note":"Start date that the archived Justel header gives for this part of the old Civil Code. The quoted articles carry no amendment mark in the archived text, and art. 45, 6°, of the Act of 22 July 2026 names no amending act for the repealed range, unlike for amended articles. The Code itself dates from 1804, so the rule may have applied earlier; the Act that set the official Dutch wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the articles are repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise they keep applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e5","e6","e7"],"note":"Art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code, and so arts. 1641 to 1643 and 1649. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e9","e10","e12","e13"]}],"verifiedOn":"2026-12-24"}}
```

## lk-23480106-5ed8-4d56-b839-ffc4b7dc1708

- inputSha256: `fda8022d0aaa328ef11367616885efae5f6c5d5bc7d1e2c2e2fcf207a6fd1bdb`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-ee4f90474f0f05cd16c10117 (context), civil-code-1804-contracts-part/p-623dcaf8e4bad772b3ed85a0 (cited), civil-code-1804-contracts-part/p-9597aa04ec2cf0f59afdbcb6 (context), civil-code-1804-contracts-part/p-292950b6f91e0a4ce60a5e7d (context), civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (cited), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-aed7086fec6f4a3646705ed0 (cited), civil-code-1804-contracts-part/p-a6d5f8605d833975b0a89ed5 (cited), civil-code-1804-contracts-part/p-f52ff220ac6a18d7d154adac (context), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23480106-5ed8-4d56-b839-ffc4b7dc1708","kind":"obligation","title":"Buyer's remedies for hidden defects (old Civil Code art. 1644): where the seller is liable for hidden defects under arts. 1641 and 1643, the buyer chooses either to return the thing and have the price repaid, or to keep it and have part of the price repaid, that part being set by experts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-623dcaf8e4bad772b3ed85a0","quote":"De verkoper is gehouden tot vrijwaring voor de verborgen gebreken van de verkochte zaak, die deze ongeschikt maken tot het gebruik waartoe men ze bestemt, of die dit gebruik zodanig verminderen dat de koper, indien hij de gebreken gekend had, de zaak niet of slechts voor een mindere prijs zou hebben gekocht."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-f5a1cbd5de4c265b3112fa72","quote":"Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1605 tot 1649;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-a6d5f8605d833975b0a89ed5","quote":"heeft de koper de keus om ofwel de zaak terug te geven en zich de prijs te doen terugbetalen, ofwel de zaak te behouden en zich een gedeelte van de prijs te doen terugbetalen, welk gedeelte door deskundigen zal worden bepaald."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-aed7086fec6f4a3646705ed0","quote":"tenzij hij in dat geval bedongen heeft dat hij tot geen vrijwaring zal zijn gehouden."},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The buyer of a thing with a hidden defect covered by the warranty of arts. 1641 and 1643, and the seller bound by that warranty.","evidenceIds":["e1","e9"]},"action":{"text":"The buyer chooses either to return the thing and have the price repaid, or to keep the thing and have part of the price repaid, the part being set by experts.","evidenceIds":["e9"]},"conditions":[{"text":"Scope: the seller's warranty against hidden defects that make the thing unfit for its intended use, or reduce that use so much that the buyer would not have bought it or would have paid less had it known (art. 1641).","evidenceIds":["e1"]},{"text":"The thing has a hidden defect for which the seller is liable under arts. 1641 and 1643.","evidenceIds":["e9"]}],"exceptions":[{"text":"The hidden-defect action cannot be brought for sales made by judicial authority (art. 1649).","evidenceIds":["e2"]},{"text":"A seller that did not know the defects is not bound by the warranty if it stipulated that it would not be (art. 1643).","evidenceIds":["e10"]}],"timing":[{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 6°, of the Act of 22 July 2026 repeals these articles; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"quantities":[{"text":"The part of the price repaid when the buyer keeps the thing is set by experts.","evidenceIds":["e9"]}],"limitations":["Research package rq-2b7437ab378f812c494891bf4ca85c31 (civil-code-1804-contracts-part). Passage p-a6d5f8605d833975b0a89ed5 (art. 1644) read with arts. 1641, 1643 and 1649.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). Not the Official Gazette text; later amendments other than the Act of 22 July 2026 were not searched. The currency entry relies on that Act (civil-code-book-7-act-2026, Justel text): art. 45, 6°, repeals arts. 1605 to 1649 (art. 45 lists the repealed articles item by item, not one range from 1582 to 1688).","Under art. 49 of the Act of 22 July 2026 (p-9b050d20d4c883a5b70e6267) the previous rules keep applying, unless the parties agree otherwise, to earlier contracts; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2; see lk-497125e0-792d-49f8-a72c-2a30b604658e).","The warranty itself and its exceptions are lk-224c1701-d941-41e8-a171-5c97da768b9d; the short-time action is lk-9b5b5aa5-f55d-4072-8fbc-4fb9e40b068d. For consumer sales the conformity rules of arts. 1649bis to 1649octies apply first, and art. 1649quater § 5 makes the hidden-defect rules apply after those periods (lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd). Case law on how the rules are applied was not researched.","What the seller owes beyond the price depending on whether it knew the defects (arts. 1645-1646) is lk-ff1bba5d-b5ac-43f2-b7c0-c1d8c2fd6490; the loss of the defective thing (art. 1647) is lk-a0833d1f-55ad-48ec-a5bb-0a9b4850f3c1.","For Flie: a supplier claim for defective materials can be noted with dates on a site or work order; Flie must not decide the remedy or the amount.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-9b90c3bf-9c24-4d03-bce0-ee31de95d513, which joined the buyer's choice of art. 1644, the knowledge-dependent extent of arts. 1645-1646 and the risk-of-loss rule of art. 1647; this record keeps the buyer's choice of art. 1644."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9b90c3bf-9c24-4d03-bce0-ee31de95d513","evidenceIds":["e9"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1807-09-13","evidenceIds":["e11"],"note":"Start date that the archived Justel header gives for this part of the old Civil Code. The quoted articles carry no amendment mark in the archived text, and art. 45, 6°, of the Act of 22 July 2026 names no amending act for the repealed range, unlike for amended articles. The Code itself dates from 1804, so the rule may have applied earlier; the Act that set the official Dutch wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the articles are repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise they keep applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3","e4","e5"],"note":"Art. 45, 6°, of the Act of 22 July 2026 repeals arts. 1605 to 1649 of the old Civil Code, and so art. 1644, with arts. 1641, 1643 and 1649. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e12","e13"]}],"verifiedOn":"2026-12-24"}}
```

## lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15

- inputSha256: `11d81e5bdf9207dbc67451e0736d8a742d6f801696eaa61f11ca01e2ea540827`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (context), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (cited), civil-code-1804-contracts-part/p-b8d00bb785363e3cfaffbe1c (context), civil-code-book-7-act-2026/p-66a29535d176f1bf54f81d3a (context), civil-code-book-7-act-2026/p-30d5905b977c2bb2624577ed (cited), civil-code-book-7-act-2026/p-fa8bf4a3a138e9aae98f69aa (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15","kind":"obligation","title":"Consumer remedies for non-conforming goods (old Civil Code art. 1649quinquies § 2, second paragraph, inserted by art. 15 of the Act of 22 July 2026, in force since 3 October 2026; scope in art. 1649bis): before bringing the goods into conformity, the seller must inform the consumer of the consumer's right to choose between repair and replacement","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"gegevensdragers die uitsluitend als drager van digitale inhoud dienen;"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"goederen die executoriaal of anderszins gerechtelijk worden verkocht;"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-30d5905b977c2bb2624577ed","quote":"worden, na het eerste lid, de drie volgende leden ingevoegd, luidende:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-30d5905b977c2bb2624577ed","quote":"Voordat de verkoper de goederen in conformiteit brengt, informeert de verkoper de consument over zijn recht om te kiezen tussen herstelling en vervanging."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller acting for business purposes that is liable to a consumer under art. 1649quater for a lack of conformity of consumer goods (movable tangible things).","evidenceIds":["e1","e2","e3","e4","e9"]},"action":{"text":"Informs the consumer of the consumer's right to choose between repair and replacement.","evidenceIds":["e16"]},"conditions":[{"text":"Scope (art. 1649bis § 2): the section applies to contracts for the sale of consumer goods between a consumer and a seller; contracts for the supply of consumer goods still to be manufactured or produced are also treated as sales.","evidenceIds":["e4","e5"]},{"text":"The duty applies before the seller brings the goods into conformity, that is, before repair or replacement under the consumer's remedies of art. 1649quinquies.","evidenceIds":["e16","e9"]}],"exceptions":[{"text":"The section (arts. 1649bis to 1649octies) does not apply to goods sold by execution or otherwise by judicial authority, to contracts for the supply of digital content or digital services (subject to art. 1649bis § 2, second paragraph), or to tangible media serving only as carriers of digital content (art. 1649bis § 3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Inserted by art. 15 of the Act of 22 July 2026, which entered into force on the tenth day after the Act's publication on 23 September 2026, that is 3 October 2026 (art. 50, second paragraph).","evidenceIds":["e10","e11","e12"]},{"text":"Art. 45, 7°, of the same Act repeals arts. 1649bis to 1649octies, including these inserted paragraphs, when the Act's general commencement takes effect on 1 September 2027 (art. 50, first paragraph); unless the parties agree otherwise, the previous rules keep applying to earlier acts and facts and their future effects (art. 49).","evidenceIds":["e13","e14","e15"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Art. 15 of the Act of 22 July 2026 (p-30d5905b977c2bb2624577ed) read with art. 1649quinquies (p-1d6972401d357a000004fc3f) and the scope of art. 1649bis.","Sources: the Dutch Justel text of the Act of 22 July 2026 (civil-code-book-7-act-2026, Belgian Official Gazette 23 September 2026) and the old Civil Code consolidation (civil-code-1804-contracts-part, text updated to 28 May 2024), which predates the Act and does not show the inserted paragraphs. Justel texts are reading aids, not the Official Gazette text; the French text of the Act is not archived.","The Act has no transitional rule of its own for this amending article that was found (art. 49 speaks only of the provisions of Book 7), so whether it applies to contracts concluded before 3 October 2026 is not settled by the texts read.","The text does not state what follows if the seller does not inform the consumer, nor the form of the information; that was not researched. The repair and replacement duty itself is lk-8be934ec-c61b-4500-b155-87346c701919. The permissions inserted by the same article to lend a replacement good during repair and to supply a refurbished good at the consumer's express request are lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c and lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a.","Art. 1649octies makes void clauses agreed before the consumer notified the lack of conformity that, to the consumer's detriment, exclude, derogate from or change the consumer's rights under this section; more favourable clauses are allowed (lk-65fc2123-f23e-431f-96ef-4e1dd3700d89).","For Flie: a warranty work order could record, with date, that the customer was told of the choice between repair and replacement; Flie must not decide which remedy is owed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5, which joined the information duty with two separate permissions inserted by art. 15 of the Act of 22 July 2026; this record keeps the information duty only."],"relationships":[{"type":"SPLIT_FROM","target":"lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5","evidenceIds":["e16"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-03","evidenceIds":["e11","e12"],"note":"Art. 15 of the Act of 22 July 2026, which inserts this text, entered into force on the tenth day after publication on 23 September 2026 (art. 50, second paragraph), that is 3 October 2026. The Act has no transitional rule for this article that was found, so whether it covers contracts concluded before that date is not settled."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e13","e14","e12"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649quinquies § 2, second paragraph. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e17","e15","e18","e19"]}],"verifiedOn":"2026-12-24"}}
```

## lk-57e4f983-b001-41ef-90f2-f01e94f64314

- inputSha256: `d6e3c38754f3c3baa36b0fbb8c0c769d352d946f4ef58ef6e3a12b1f70b7fd7c`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-2e05546a013080460ade4e99 (context), civil-code-1804-contracts-part/p-a7c281267752e968cc9014c2 (cited), civil-code-1804-contracts-part/p-46ab9af1fdce6c2362742aab (context), civil-code-1804-contracts-part/p-df435af32a95c2ef8d7f6993 (context), civil-code-1804-contracts-part/p-59549ea35ddff5e0995298ac (cited), civil-code-1804-contracts-part/p-56366e2acf8ad83c930e29aa (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57e4f983-b001-41ef-90f2-f01e94f64314","kind":"prohibition","title":"Fixed-price building contract (old Civil Code art. 1793): an architect or contractor who undertook to construct a building at a fixed price on a plan agreed with the landowner cannot claim a price increase because wages or building materials became dearer, nor because of changes or extensions to the plan, unless written consent was given for those changes or extensions and their price was agreed with the owner","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-a7c281267752e968cc9014c2","quote":"Wanneer een architect of een aannemer het oprichten van een gebouw op zich heeft genomen tegen vaste prijs, volgens een met de eigenaar van de grond vastgelegd en overeengekomen plan"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-a7c281267752e968cc9014c2","quote":"kan hij geen vermeerdering van de prijs vorderen, noch onder voorwendsel van vermeerdering van de arbeidslonen of van de bouwstoffen, noch onder voorwendsel van verandering of vergrotingen die in het plan zijn aangebracht"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-a7c281267752e968cc9014c2","quote":"tenzij voor die veranderingen of vergrotingen schriftelijke toestemming is verleend, en de prijs ervan met de eigenaar is overeengekomen."},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-59549ea35ddff5e0995298ac","quote":"Inwerkingtreding : 13 september 1807"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"de artikelen 1787 tot 1797;"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"An architect or contractor who undertook to construct a building at a fixed price, on a plan settled and agreed with the owner of the land.","evidenceIds":["e1"]},"action":{"text":"May not claim an increase of the agreed price, whether on the ground of higher wages or building-material costs or on the ground of changes or extensions made to the plan.","evidenceIds":["e2"]},"conditions":[{"text":"The contract is a fixed-price contract for the construction of a building following a plan agreed with the landowner.","evidenceIds":["e1"]}],"exceptions":[{"text":"A price increase for changes or extensions is possible only if written consent was given for them and their price was agreed with the owner; the text does not name who gives the consent (read in context, the owner).","evidenceIds":["e3"]}],"timing":[{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 48°, of the Act of 22 July 2026 repeals arts. 1787 to 1797 of the old Civil Code; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-24da556d7282318174c7155c827009eb (civil-code-1804-contracts-part). Assigned passage p-a7c281267752e968cc9014c2.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; amendments other than the Act of 22 July 2026 were not searched.","From 1 September 2027 (see timing) Book 7 art. 7.4.8 (p-4895c52d1f0b3955bd301a8c) keeps the rule that a fixed price cannot be increased for more work or expense, but no written-consent rule for changes was found in it (D-3d147970-9957-4d08-84c1-506cae6512f2).","The text speaks of building a 'gebouw' at a 'vaste prijs'; whether and how it extends to renovation, partial works or unit-price contracts, and whether contractual price-revision clauses or other statutes (for example public-procurement rules) displace it, depends on case law and other sources not researched here.","Neighbouring art. 1794 (p-46ab9af1fdce6c2362742aab: the client may end a fixed-price contract at will, compensating the contractor's expenses, work and lost profit) and art. 1792 (ten-year liability) are outside this batch and were read as context only.","For Flie: a change order (extra work) on a fixed-price job could record the client's written approval and the agreed price before the work is planned; Flie must not decide whether a price increase is lawful.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1807-09-13","evidenceIds":["e4"],"note":"Start date that the archived Justel header gives for this part of the old Civil Code. Art. 1793 carries no amendment mark in the archived text, and art. 45, 48°, of the Act of 22 July 2026 names no amending act for the repealed range, unlike for amended articles. The Code itself dates from 1804, so the rule may have applied earlier; the Act that set the official Dutch wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e5","e6","e7"],"note":"Art. 45, 48°, of the Act of 22 July 2026 repeals arts. 1787 to 1797 of the old Civil Code, and so art. 1793. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e8","e9","e10","e11"]}],"verifiedOn":"2026-12-24"}}
```

## lk-65fc2123-f23e-431f-96ef-4e1dd3700d89

- inputSha256: `e8169a01e0353b3bc2600780cee0ce8facb8ff6e2d1bdc3cef2a10f8dce2b6e5`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-f530f270fbf81ae28f257e3b (context), civil-code-1804-contracts-part/p-47892035ea1b77ca16f1c3a8 (cited), civil-code-1804-contracts-part/p-82b5f6a50119ff5d8961add8 (context), civil-code-1804-contracts-part/p-21fd11cd0aef059717939bdf (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (cited), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (context), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (cited), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65fc2123-f23e-431f-96ef-4e1dd3700d89","kind":"prohibition","title":"Consumer sales of goods (old Civil Code art. 1649octies, first sentences; scope in art. 1649bis): contractual clauses or arrangements agreed before the consumer notified the seller of the lack of conformity that, to the consumer's detriment, exclude, derogate from or change the effects of the consumer's rights under arts. 1649bis to 1649octies are void; seller and consumer may agree clauses that go beyond the statutory protection","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"gegevensdragers die uitsluitend als drager van digitale inhoud dienen;"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"goederen die executoriaal of anderszins gerechtelijk worden verkocht;"},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-47892035ea1b77ca16f1c3a8","quote":"Zijn nietig, contractuele bedingen of afspraken overeengekomen vooraleer het [1 conformiteitsgebrek]1 aan de verkoper door de consument ter kennis is gebracht, en waardoor, [1 ten nadele van laatstgenoemde, de rechten die de consument uit deze afdeling put, worden uitgesloten, ervan wordt afgeweken of de gevolgen ervan worden gewijzigd."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-47892035ea1b77ca16f1c3a8","quote":"De verkoper en de consument kunnen evenwel contractuele bedingen overeenkomen die verder gaan dan de wettelijke bescherming"},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"kunnen de verkoper en de consument voor de tweedehandsgoederen een kortere termijn overeenkomen zonder dat die termijn korter dan ��n jaar mag zijn.\nDe verkoper informeert de consument op duidelijke en ondubbelzinnige wijze over deze kortere termijn. Wanneer dit niet het geval is, is naargelang van het geval de in het eerste of tweede lid bedoelde termijn van toepassing. De bewijslast van deze verplichting rust op de verkoper."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-231f8eb57d4d9d76bf27b425","quote":"de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e18","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"(1)<W 2022-03-20/05, art. 3, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e19","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"(1)<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e20","sourceId":"civil-code-1804-contracts-part","passageId":"p-47892035ea1b77ca16f1c3a8","quote":"(1)<W 2022-03-20/05, art. 9, 028; Inwerkingtreding : 01-06-2022>"},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A seller, natural or legal person, acting for its trade, business, craft or professional purposes, selling consumer goods (movable tangible things) to a consumer, a natural person acting outside such purposes.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Clauses or arrangements agreed before the consumer notified the lack of conformity to the seller, which to the consumer's detriment exclude the consumer's rights under the section, derogate from them or change their effects, are void.","evidenceIds":["e9"]},"conditions":[{"text":"The clause or arrangement was agreed before the consumer brought the lack of conformity to the seller's notice, and it works to the consumer's detriment.","evidenceIds":["e9"]},{"text":"Scope (art. 1649bis § 2): the section applies to contracts for the sale of consumer goods between a consumer and a seller; contracts for the supply of consumer goods still to be manufactured or produced are also treated as sales.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Seller and consumer may agree contractual clauses that go beyond the statutory protection.","evidenceIds":["e10"]},{"text":"The section itself allows seller and consumer to agree, for second-hand goods, a shorter liability period of not less than one year, if the seller informs the consumer clearly and unambiguously (art. 1649quater § 1).","evidenceIds":["e11"]},{"text":"The section (arts. 1649bis to 1649octies) does not apply to goods sold by execution or otherwise by judicial authority, to contracts for the supply of digital content or digital services (subject to art. 1649bis § 2, second paragraph), or to tangible media serving only as carriers of digital content (art. 1649bis § 3).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Old Civil Code law, in force until Book 7 takes effect: art. 45, 7°, of the Act of 22 July 2026 repeals these articles; the Act was published on 23 September 2026 and enters into force on 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-408a2115709d8832aecb3210, p-9e3c6add11779a780a5daded, p-4a107b53078fd8ccf80a411e; art. 1649octies (p-47892035ea1b77ca16f1c3a8) is this record's text.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the Justel markers of arts. 1649bis, 1649quater and 1649octies name only the Acts of 20 March 2022 and 21 February 2024 as later amendments; other amendments, apart from the Act of 22 July 2026 (civil-code-book-7-act-2026, Dutch Justel text), were not searched.","Under art. 49 of the Act of 22 July 2026 (p-9b050d20d4c883a5b70e6267) the previous rules keep applying, unless the parties agree otherwise, to earlier contracts; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2; see lk-497125e0-792d-49f8-a72c-2a30b604658e).","The last sentence of art. 1649octies, on a clause choosing the law of a State outside the European Union, is omitted. The text does not say whether arrangements made after notification are free; that was not researched.","The rights protected include the seller's liability (lk-a034a8d5-c8ea-46cd-8f8f-45179bbcf3cd), the presumption of § 4 (lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8), the notification and limitation periods (lk-bfde2f09-b798-408c-8e1f-4b4e77138f17, lk-434abf3e-0498-4e96-918e-ff1288424a9b) and the remedies of art. 1649quinquies (lk-8be934ec-c61b-4500-b155-87346c701919).","For Flie: Flie must not draft or judge warranty clauses in customer contracts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-50a8bda0-117e-4e44-b703-1c628db46659, which modelled the art. 1649octies nullity as a condition of the § 1 liability; this record states the nullity on its own with the section's scope and the transition of the Act of 22 July 2026."],"relationships":[{"type":"SPLIT_FROM","target":"lk-50a8bda0-117e-4e44-b703-1c628db46659","evidenceIds":["e9","e10"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-06-01","evidenceIds":["e18","e19","e20"],"note":"Start of the wording quoted in this record: the Act of 20 March 2022 replaced the quoted parts of art. 1649bis and changed art. 1649octies and the quoted parts of art. 1649quater § 1. The changes of 1 May 2024 (Act of 21 February 2024) concern animals and are not quoted. The start date comes from the Justel footnotes; the Act of 20 March 2022 itself, with any transitional rule for contracts concluded before that date, is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No single end date: the article is repealed from 1 September 2027 (see repeal), but unless the parties agree otherwise it keeps applying after that date to earlier contracts (see transitional)."},"repeal":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e12","e13","e14"],"note":"Art. 45, 7°, of the Act of 22 July 2026 repeals arts. 1649bis to 1649octies of the old Civil Code, and so art. 1649octies. The Act was published on 23 September 2026 and enters into force on the first day of the twelfth month after the month of publication (art. 50, first paragraph), that is 1 September 2027."},"transitional":[{"text":"Unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before the entry into force of the Act of 22 July 2026, and to later legal acts and facts that relate to an obligation that arose from an earlier act or fact (art. 49).","evidenceIds":["e16","e17","e21","e22"]}],"verifiedOn":"2026-12-24"}}
```

## lk-8ed02982-9ce2-4a39-8fc7-c392d497b816

- inputSha256: `85eb70430f7774d5262d64d53d1c73d29f1ffaf41adc25dc12d53fb2b8c2df08`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context), architect-profession-act-1939-02-20/p-be6b9043b17948e01a76cc64 (cited), architect-profession-act-1939-02-20/p-87223fdbb060612463d5769a (context), architect-exemption-royal-decree-1971-12-16/p-09be9ca3feb459f8368d0a8a (context), architect-exemption-royal-decree-1971-12-16/p-b4ad0d1b707d2278f80f0331 (cited), architect-exemption-royal-decree-1971-12-16/p-caf5b06ac549211932215c82 (context), architect-exemption-royal-decree-1971-12-16/p-c15f4e8d1114d19f7ff384fc (context), architect-exemption-royal-decree-1971-12-16/p-bc9eaeb935ff5da81da590d8 (cited), architect-exemption-royal-decree-1971-12-16/p-d13c1766bfe3b5df09c74b3f (context), flemish-architect-exemption-decree-2003-05-23/p-3682c76a19d926d6b406dabf (cited), flemish-architect-exemption-decree-2003-05-23/p-c3a8b03453680767ad0e6245 (cited), flemish-permit-function-changes-decree-2000-04-14/p-2389cf992d99fb6d0949a0ab (cited), flemish-permit-function-changes-decree-2000-04-14/p-f8dbe5de5e0e075477d1842e (cited), flemish-permit-function-changes-decree-2000-04-14/p-eddf9d6f2ce57bf83b2c3ef1 (cited), flemish-permit-function-changes-decree-2000-04-14/p-2ce78a5c1a1b0ae2edb69986 (cited), flemish-permit-function-changes-decree-2000-04-14/p-95e3bd8ef4dfb2aa1c35b644 (context), flemish-architect-exemption-decree-2003-05-23/p-c75b3720bc55f90e756b7e99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ed02982-9ce2-4a39-8fc7-c392d497b816","kind":"amendment","title":"Royal decree of 16 December 1971 (works and acts exempt from the architect's cooperation, from the building permit or from the delegated official's assenting opinion): no longer applies in Flanders, where the Flemish government decree of 23 May 2003 repealed it from 1 September 2003, nor in Brussels, where a Brussels decree of 29 June 1992 (published 1 July 1992) repealed it; whether it still applies in Wallonia was not established","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-be6b9043b17948e01a76cc64","quote":"Bij een koninklijk besluit worden de werken aangeduid waarvoor de medewerking van een architect niet verplichtend zal zijn."},{"id":"e2","sourceId":"architect-exemption-royal-decree-1971-12-16","passageId":"p-b4ad0d1b707d2278f80f0331","quote":"16 DECEMBER 1971. - KONINKLIJK BESLUIT tot bepaling van de werken en handelingen die vrijgesteld zijn ofwel van de bemoeiing van de architect, ofwel van de bouwvergunning ofwel van het eensluidend advies van de gemachtigde ambtenaar"},{"id":"e3","sourceId":"architect-exemption-royal-decree-1971-12-16","passageId":"p-b4ad0d1b707d2278f80f0331","quote":"Publicatie: 19 januari 1972"},{"id":"e4","sourceId":"architect-exemption-royal-decree-1971-12-16","passageId":"p-bc9eaeb935ff5da81da590d8","quote":"Besluit Vlaamse Regering van 23-05-2003 gepubliceerd op 16-07-2003\nGewijzigd artikel :OPHEFFING"},{"id":"e5","sourceId":"architect-exemption-royal-decree-1971-12-16","passageId":"p-bc9eaeb935ff5da81da590d8","quote":"Besluit Vlaamse Regering van 14-04-2000 gepubliceerd op 18-05-2000\nGewijzigd artikel :2"},{"id":"e6","sourceId":"architect-exemption-royal-decree-1971-12-16","passageId":"p-bc9eaeb935ff5da81da590d8","quote":"Besluit Vlaamse Regering van 16-07-1996 gepubliceerd op 01-08-1996"},{"id":"e7","sourceId":"architect-exemption-royal-decree-1971-12-16","passageId":"p-bc9eaeb935ff5da81da590d8","quote":"Besluit (brussel) van 29-06-1992 gepubliceerd op 01-07-1992\nGewijzigd artikel :OPHEFFING"},{"id":"e8","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-3682c76a19d926d6b406dabf","versionId":"1047865","quote":"(Heft het koninklijk besluit van 16 december 1971 tot bepaling van de werken en de handelingen die vrijgesteld zijn ofwel van de bemoeiing van de architect ofwel van de bouwvergunning ofwel van het eensluidend advies van de gemachtigde ambtenaar op)"},{"id":"e9","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-2389cf992d99fb6d0949a0ab","versionId":"1032481","quote":"(Heft artikel 2 van het koninklijk besluit van 16 december 1971 tot bepaling van de werken en handelingen die vrijgesteld zijn ofwel van de bemoeiing van de architect, ofwel van de bouwvergunning, ofwel van het eensluidend advies van de gemachtigde ambtenaar op)"},{"id":"e10","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-f8dbe5de5e0e075477d1842e","versionId":"1032481","quote":"(Heft het koninklijk besluit van 25 maart 1981 tot vaststelling, voor het Vlaamse Gewest, van de op openbaar domein door publiekrechtelijke rechtspersonen uit te voeren werken en te verrichten handelingen waarvoor wegens hun geringe omvang geen vergunning is vereist op)"},{"id":"e11","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-eddf9d6f2ce57bf83b2c3ef1","versionId":"1032481","quote":"(Heft het besluit van de Vlaamse regering van 17 juli 1984 houdende het vergunningsplichtig maken van sommige gebruikswijzigingen op)"},{"id":"e12","sourceId":"flemish-permit-function-changes-decree-2000-04-14","passageId":"p-2ce78a5c1a1b0ae2edb69986","versionId":"1032482","quote":"Dit besluit treedt in werking op 1 mei 2000."},{"id":"e13","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-c3a8b03453680767ad0e6245","versionId":"1047866","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt."}],"actor":{"text":"The King, who set the exemptions by the royal decree of 16 December 1971; the Brussels executive and the Flemish government, whose decrees the amendment list records as repealing it.","evidenceIds":["e1","e2","e4","e7"]},"action":{"text":"The royal decree of 16 December 1971 set works and acts exempt from the architect's cooperation, from the building permit or from the delegated official's assenting opinion; the Justel amendment list records its repeal by a Brussels decree of 29 June 1992 and by the Flemish government decree of 23 May 2003, whose art. 5 repeals it.","evidenceIds":["e1","e2","e4","e7","e8"]},"conditions":[{"text":"Before the full Flemish repeal, the Flemish government decree of 14 April 2000 repealed art. 2 of the 1971 decree (art. 5, § 1), and also the royal decree of 25 March 1981 on small works on the public domain by public-law legal persons in the Flemish Region (art. 5, § 2) and the Flemish government decree of 17 July 1984 making some changes of use subject to a permit (art. 5, § 3). Flemish amendments to the 1971 decree are listed from the decree of 16 July 1996.","evidenceIds":["e9","e10","e11","e5","e6"]}],"timing":[{"text":"The 1971 decree was published on 19 January 1972. The Brussels decree of 29 June 1992 was published on 1 July 1992; the Flemish decree of 14 April 2000 was published on 18 May 2000 and states that it enters into force on 1 May 2000; the Flemish decree of 23 May 2003 was published on 16 July 2003.","evidenceIds":["e3","e7","e5","e12","e4"]},{"text":"The Flemish decree of 23 May 2003 enters into force on the first day of the second month after the month of its publication (art. 6). Published on 16 July 2003, it repealed the 1971 decree from 1 September 2003.","evidenceIds":["e13","e4","e8"]}],"limitations":["9 December 2026 follow-up of lk-6d292207-ef99-486d-8fdc-0b5d02c312dc and lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd. Passages read: the title and amendment list of architect-exemption-royal-decree-1971-12-16 (p-b4ad0d1b707d2278f80f0331, p-bc9eaeb935ff5da81da590d8; the page holds no article text); art. 5, §§ 1-3, and art. 6 of flemish-permit-function-changes-decree-2000-04-14; arts. 5 and 6 of flemish-architect-exemption-decree-2003-05-23 (p-3682c76a19d926d6b406dabf, p-c3a8b03453680767ad0e6245); art. 4 of architect-profession-act-1939-02-20 (p-be6b9043b17948e01a76cc64).","Source: Justel page of the royal decree of 16 December 1971, title and amendment list only. Its articles, the content of its art. 2, the Flemish amendments of 1996 to 2000 to arts. 1 to 3 and the eight implementing decrees the page counts were not archived and not read. The amendment list records 'OPHEFFING' (repeal) for the Brussels and the 2003 Flemish decrees without saying whether the repeal is limited to the region; that it is regional follows from the authors, not from the list.","Wallonia: the amendment list names no Walloon act, so the status of the 1971 decree in the Walloon Region (including the German-speaking area) was not established. The Walloon exemptions now in CoDT arts. R.IV.1-1 and R.IV.1-2 are in lk-e03f1d26-d2d1-4660-a107-abad6710afed; whether they replaced the 1971 decree there was not researched. Brussels: the decree of 29 June 1992 is not archived; the current Brussels exemptions are in lk-74bd296f-1606-40b8-a761-b8ea6e159d91 and lk-0e443b7a-a838-49e6-bc39-aef11b96edf0. Flanders: lk-0b854c15-4ac4-4ebc-976f-31588df5be0b and lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd.","The Flemish decree of 14 April 2000 states that it enters into force on 1 May 2000 while the amendment list gives its publication as 18 May 2000; the difference was not researched. Its art. 2 (permit-requiring function changes) is in lk-e2c025ea-0afa-4b08-9f0f-b532009be713.","For Flie: Flie does not decide whether a permit or an architect is required, and the 1971 decree's status in a region is not a value Flie relies on. A project or site may record the company's or the architect's own assessment as office data.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The articles of the 1971 decree, including its start clause, are not archived. It was published on 19 January 1972."},"applicationUntil":{"status":"UNKNOWN","note":"No single end date for Belgium. Flanders: the last day was 31 August 2003 (arts. 5 and 6 of the Flemish decree of 23 May 2003). Brussels: repealed by the decree of 29 June 1992, whose start date is not archived. Wallonia: the amendment list names no repeal and the status was not established. Do not rely on the 1971 list in any region without checking the regional text."},"publication":{"status":"KNOWN","value":"1972-01-19","evidenceIds":["e3"],"note":"Publication date given by Justel."},"verifiedOn":"2026-12-24"}}
```

## lk-cb1c3afb-8d3a-4599-aca7-216e4814b012

- inputSha256: `31c01267eed85e2cfdc1e09c39edb0da0659872c6eb0c1c3acdc385d275eb8ed`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-2ff7f308878bf1748fbdc56b (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-1d6e007c77b9d4ce3a49fc49 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-e88be04237c25be99914dc4b (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-44e17037c1a653c7cacf7409 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-521d555cba5c97866f08f22b (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-76091c9e4c311b278c5bd5b0 (context), fps-asbestos-amendment-guidance/p-709125ebd270c58bde7f4280 (cited), fps-asbestos-amendment-guidance/p-9bc77f7408d24f10ad4a7288 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-4e4f01eb526b1ad531c43eb0 (cited), wellbeing-at-work-code-2017/p-2e65a4932c593fd34a3007b8 (cited), wellbeing-at-work-code-2017/p-02b0afdd69b184871f300396 (context), wellbeing-at-work-code-2017/p-bbd4b7ddd4c0b657838be53b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb1c3afb-8d3a-4599-aca7-216e4814b012","kind":"obligation","title":"Codex on well-being at work art. VI.3-19 (replaced by royal decree of 19 December 2025, art. 14; fourth paragraph repealed from 21 December 2027 by art. 61): airborne asbestos at the workplace is measured by NBN ISO 14966:2021 or another alternative method giving equivalent or more precise results, with sampling of at least 4 hours that is also sufficient for a quantification limit of 1,000 fibres/m3 (shorter only when the work is too short for 4 hours and an increased sampling flow is used); until 20 December 2027 inclusive also by NBN T96-102 or any other method giving equivalent results","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-1d6e007c77b9d4ce3a49fc49","quote":"De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert."},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-1d6e007c77b9d4ce3a49fc49","quote":"De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-1d6e007c77b9d4ce3a49fc49","quote":"is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-1d6e007c77b9d4ce3a49fc49","quote":"tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-521d555cba5c97866f08f22b","quote":"wordt het vierde lid opgeheven met ingang van 21 december 2027."},{"id":"e7","sourceId":"fps-asbestos-amendment-guidance","passageId":"p-709125ebd270c58bde7f4280","quote":"Vanaf 21 december 2027 worden metingen uitsluitend uitgevoerd aan de hand van elektronenmicroscopie, een meer performante techniek dan de momenteel gebruikte lichtmicroscopie."},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e65a4932c593fd34a3007b8","quote":"De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e4f01eb526b1ad531c43eb0","quote":"Afhankelijk van de resultaten van de risicoanalyse laat de werkgever, om de naleving van de grenswaarde te waarborgen, de concentratie aan asbestvezels in de lucht op de arbeidsplaats meten."},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-1d6e007c77b9d4ce3a49fc49","quote":"of elke andere methode die gelijkwaardige resultaten oplevert"}],"actor":{"text":"Employer who has the airborne asbestos concentration measured depending on the results of its risk analysis (art. VI.3-17), through a laboratory recognised for the art. VI.3-19 method (art. VI.3-18); art. VI.3-19 itself is worded passively and names no actor.","evidenceIds":["e13","e10","e1"]},"action":{"text":"Has the measurement performed according to NBN ISO 14966:2021 or another alternative method with equivalent or more precise results.","evidenceIds":["e1"]},"conditions":[{"text":"FPS guidance, not law: the FPS news item says that from 21 December 2027 measurements are carried out exclusively by electron microscopy. The binding rule after 20 December 2027 is art. VI.3-19, first paragraph: NBN ISO 14966:2021 or another alternative method giving equivalent or more precise results.","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"A shorter sampling time is allowed when 4 hours is not possible because of the limited duration of the work, provided an increased sampling flow rate is used.","evidenceIds":["e3"]}],"timing":[{"text":"Until 20 December 2027 inclusive, by derogation from the first paragraph, the measurement may still follow NBN T96-102 (membrane filter, phase-contrast optical microscopy) or any other method giving equivalent results; art. 61 of the decree repeals that fourth paragraph from 21 December 2027. The decree is in force from 22 December 2025.","evidenceIds":["e4","e14","e5","e9"]}],"quantities":[{"text":"Sampling duration at least 4 hours and sufficient for a quantification limit of 1,000 fibres/m3, unless the short-work exception applies.","evidenceIds":["e2","e3"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Also cites the FPS Employment news item of 30 December 2025 (fps-asbestos-amendment-guidance), guidance, not law.","Relevance for Flie: low; measurement reports are documents the company may attach to a site, not data Flie computes.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef. The individual sample duration of art. VI.3-25 is in lk-943f9b75-a7fa-4831-a465-2c9797f136e6; the accreditation of the laboratory (art. VI.3-18) is not stated here."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","actors":["Employer","Recognised laboratory"],"activities":["Airborne asbestos measurement"],"evidenceIds":["e1","e2","e3","e4","e13","e10"],"limits":"No independent verification of laboratory-recognition rules, technical standards or later amendments; specialist measurements are not decided by Flie."},"coverage":{"dependencies":{"status":"PARTIAL","justification":"The recognition requirements and referenced technical standards were not read in full."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef","evidenceIds":["e13"],"note":"Atomic successor: the art. VI.3-19 measurement method, sampling duration, quantification limit, short-work exception and its own transition (arts. 14 and 61 of the decree)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e9","e1"],"note":"Art. 64 of the royal decree of 19 December 2025, whose art. 14 replaces art. VI.3-19: in force from 22 December 2025. An earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the measuring method. Only the derogation for NBN T96-102 or an equivalent method ends: its last day is 20 December 2027; see transitional and the intervals. Later amendments not checked."},"transitional":[{"text":"Until 20 December 2027 inclusive the measurement may still follow NBN T96-102 or any other method giving equivalent results. Art. 61 repeals this derogation from 21 December 2027.","evidenceIds":["e4","e14","e5"]}],"intervals":[{"from":"2025-12-22","until":"2027-12-21","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"COMMENCEMENT","evidenceIds":["e1","e4","e9"]},{"from":"2027-12-21","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"TRANSITION_END","evidenceIds":["e1","e5"]}],"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-1804-contracts-part p-f5a1cbd5de4c265b3112fa72 (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 1649. Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden.
Afdeling IV. Bepalingen met betrekking tot de verkopen aan consumenten. <Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005>
```

### civil-code-1804-contracts-part p-408a2115709d8832aecb3210 (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-1804-contracts-part p-9e3c6add11779a780a5daded (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-1804-contracts-part p-19f3f6fe0c2ccca62234416a (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-1804-contracts-part p-21fd11cd0aef059717939bdf (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-1804-contracts-part p-4a107b53078fd8ccf80a411e (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-1804-contracts-part p-1d6972401d357a000004fc3f (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-book-7-act-2026 p-70a9addc495eb6389eccae37 (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 44. De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek.
HOOFDSTUK 4. - Opheffingsbepalingen
Afdeling 1. - Opheffingen in het oud Burgerlijk Wetboek
```

### civil-code-book-7-act-2026 p-231f8eb57d4d9d76bf27b425 (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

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

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-0470db77-fb6d-4295-b3e8-a05e4912ffd8, lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15, lk-57e4f983-b001-41ef-90f2-f01e94f64314, lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-afbe236f1b26ffe8bb0b157e (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. 3. Artikel VI.3-1 van dezelfde codex wordt aangevuld met de woorden "en op de ondernemingen opgenomen in de lijst bedoeld in artikel VI.4-23".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-6abe039b18d30bcf9ac223af (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. 4. In artikel VI.3-2 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 1° worden de woorden "de volgende vezelachtige silicaten" vervangen door de woorden "de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld";
2° de bepaling onder 1°, b) wordt vervangen als volgt:
"b) amosiet (bruine asbest), CAS-nummer 12172-73-5*;";
3° de bepaling onder 4° wordt vervangen als volgt:
"4° grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;";
4° de bepaling onder 4/1° wordt ingevoegd, luidende:
"4/1° in afwijking van het bepaalde onder 4°, gelden de volgende grenswaarden:
a) tot en met 20 december 2025: de concentratie van asbestvezels in de lucht die gelijk is aan 0,1 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;
b) met ingang van 21 december 2025 tot en met 20 december 2029: de concentratie van asbestvezels in de lucht die gelijk is aan 0,01 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;";
5° de bepaling onder 9° wordt ingevoegd, luidende:
"9° expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygiëne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f47701733a2d40dbdadd7615 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. 5. In artikel VI.3-3 van dezelfde codex worden de woorden ", voor zover er geen specifieke bepalingen zijn opgenomen in deze titel" vervangen door de woorden "wanneer zij een betere bescherming bieden voor het welzijn van de werknemers op het werk".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-ff160017e4fe7cdd94711b66 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. 58. In titel 4 van boek VI van dezelfde codex wordt een bijlage VI.4-3 ingevoegd die als bijlage IV is gevoegd bij dit besluit.
HOOFDSTUK V. - Opheffingsbepalingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-270648b9b1fac96c59be320f (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. 59. In artikel VI.3-2 van dezelfde codex, wordt de bepaling onder 4/1°, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2029.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-44e17037c1a653c7cacf7409 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d, lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 60. In artikel VI.3-18, tweede lid van dezelfde codex, vervangen door dit besluit, worden de woorden ", en dit uiterlijk op 20 december 2029" opgeheven met ingang van 21 december 2029.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d, lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-5c3ed0c51279998d85a6ef18 (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Wijzigingen in bijlage VI.1-1, punt A. bedoeld in artikel 2 van dit besluit.
1° De rij
"
-- -- Vezels (-asbest) (actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet) * 100.000 * * C,F
"
wordt vervangen door de rij:
"
-- -- Vezels (-asbest) (chrysotiel, actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet) * 100.000 tot en met 20 december 2025
10.000 tot en met 20 december 2029
2.000 vanaf 21 december 2029 * * C,F
"
2° De rij
"
-- -- Vezels (-asbest) (chrysotiel) * 100.000 * * C,F
wordt verwijderd.
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-5eb82931abe665c411d039b5 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. N2. Bijlage 2.
BIJLAGE II BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
"BIJLAGE VI.3-4
De techniek van de hermetisch afgesloten zone
zoals bedoeld in de artikelen VI.3-61 tot VI.3-66
1. De werkgever treft de volgende preventiemaatregelen
1.A De werkzone:
1° de werkzone wordt met een dubbele luchtdichte laag afgesloten. De twee lagen worden zo aangebracht dat ze makkelijk van elkaar kunnen verwijderd worden zonder de hermetische afsluiting teniet te doen. Een reeds bestaande luchtdichte afsluiting, zoals een muur, vloer of zoldering mag beschouwd worden als een buitenste laag.
Indien deze afsluiting om technische of veiligheidsredenen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2° alle apparatuur die zich in de werkzone bevindt wordt na uitschakeling en nadat ze is afgekoeld uit deze werkzone verwijderd of luchtdicht ingepakt;
3° het elektriciteitsnet wordt uitgeschakeld, tenzij dit om technische of veiligheidsredenen niet mogelijk is;
4° de toegang tot de werkzone wordt beperkt door een inkomsluis die uit minstens drie afzonderlijke afdelingen bestaat: een buitenste afdeling, een tussenafdeling, voorzien van een douchecel, en een binnenste afdeling;
5° er wordt een afzonderlijke materiaalsluis voorzien waarvan het gebruik in het punt 1.D, 3° wordt omschreven;
6° vóór het begin van de werken wordt met een rooktest of een evenwaardige test de luchtdichtheid van de afsluiting van de werkzone gecontroleerd.
Deze test wordt uitgevoerd vóór de werkzone in onderdruk wordt gebracht.
Voor het uitvoeren van de test worden de minst schadelijke producten gebruikt. De nodige maatregelen worden genomen om de blootstelling van de werknemers aan de rook te beperken;
7° de werkzone wordt 24 uur op 24 in blijvende onderdruk gehouden tussen min tien en min veertig Pascal, met één of meer centrale afzuiginrichtingen die de lucht filteren door middel van een absoluutfilter. Deze onderdruk wordt gedurende de werkzaamheden continu geregistreerd.
Het afzuigsysteem zorgt voor een totale verversing van de lucht in de werkruimte van minimum vier tot tien keer per uur. De werkgever bepaalt vooraf de luchtverversingssnelheid, rekening houdend met de beroepsblootstellingsgrenswaarde en het maximaal toelaatbare blootstellingsniveau in de afgesloten zone, dat varieert naargelang de beschermingsfactor van de gekozen adembescherming.
Hiervan kan om technische redenen afgeweken worden mits opname in het werkplan van een omstandige motivering, alsook een lijst van de bepalingen waarvan wordt afgeweken. De efficiëntie van de absoluutfilter en van de afzuiging wordt minstens dagelijks gecontroleerd aan de hand van luchtmetingen zoals bepaald in het punt 1.B. De afzuiginrichting voert de gefilterde lucht rechtstreeks naar de buitenlucht;
8° bij het betreden van de werkzone wordt in de buitenste afdeling de werkkledij gewisseld met de PBM waaronder de ademhalingstoestellen. Vervolgens wordt de werkzone betreden via de tussenafdeling en de binnenste afdeling;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d, lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d, lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### fps-asbestos-amendment-guidance p-709125ebd270c58bde7f4280 (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d, lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Aanpassing van de asbestregelgeving
Gepubliceerd op
30 december 2025
in
Theme
Welzijn op het werk
Het Koninklijk besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest werd op 30 december 2025 gepubliceerd in het Belgisch Staatsblad.
Dit KB zet de bepalingen van Richtlijn (EU) 2023/2668 tot wijziging van Richtlijn 2009/148/EG betreffende de bescherming van werknemers tegen de risico’s van blootstelling aan asbest op het werk, om in nationaal recht.
De belangrijkste wijzigingen zijn de stapsgewijze verlaging van de grenswaarde voor beroepsmatige blootstelling voor asbest en de verandering van de meettechniek:
De huidige beroepsblootstellingsgrenswaarde wordt in eerste instantie verlaagd naar 0,01 vezel per cm³;
Vanaf 21 december 2029 wordt deze verder verlaagd naar 0,002 vezel per cm³;
Vanaf 21 december 2027 worden metingen uitsluitend uitgevoerd aan de hand van elektronenmicroscopie, een meer performante techniek dan de momenteel gebruikte lichtmicroscopie.
De invoering van deze nieuwe grenswaarden en meetmethode vereiste verdere aanpassingen in de regelgeving, onder meer rond persoonlijke beschermingsmiddelen en meet-technische aspecten.
Naast deze wijzigingen zijn ook andere onderdelen van de regelgeving aangepast:
Er worden kwaliteitsvereisten ingevoerd voor inventariseerders, en bij het beheer van aanwezig asbest wordt expliciet benadrukt dat verwijdering prioriteit krijgt.
De meldingsprocedure voor werken wordt verder uitgewerkt, met gebruik van een online formulier.
Voor opleidingen wordt de focus op de kenmerken van het beroep expliciet vermeld, en organisatoren van opleidingen voor asbestverwijderaars worden opgenomen in een lijst op de FOD-website, mits ze voldoen aan voorwaarden i.v.m. inhoud, infrastructuur en expertise van de opleiders.
Ook ondernemingen die eenvoudige handelingen uitvoeren, worden opgenomen in een overzichtslijst op de FOD-website. De praktische aanbevelingen voor gezondheidstoezicht worden uitgebreid, onder meer met aanvullende asbestgerelateerde ziekten.
Tot slot voorziet een nieuw hoofdstuk ‘Aanpassing aan de stand van de techniek’ in de mogelijkheid om nieuwe, betere en eenvoudigere werkwijzen toe te kunnen passen, ook wanneer die (nog) niet volledig in de huidige regels passen, mits ze eerst grondig gevalideerd worden, bijvoorbeeld via een proefwerf.
Het KB trad in werking op 22 december 2025. Lees de volledige tekst van het KB op de website van het Belgisch Staatsblad.
```

### fps-asbestos-amendment-guidance p-9bc77f7408d24f10ad4a7288 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d, lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
De regelgevende teksten inzake asbest en de toelichting hierover op de website zullen zo snel mogelijk worden aangepast.
Om de implementering van deze regelgeving te faciliteren, heeft de Europese Commissie nieuwe richtsnoeren gepubliceerd. De tekst van de richtsnoeren kan geraadpleegd worden via de volgende link: Guidelines for managing asbestos related health and safety risks at work .
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
c) er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;
d) de passende werkkledij en beschermkledij die overeenkomstig de bepalingen van boek IX, titel 2 en 3 ter beschikking wordt gesteld van de werknemers, worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten.
Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen.
Indien het bedrijf niet zelf voor de reiniging ervan zorgt, wordt werkkledij en beschermkledij gewassen in daartoe bijzonder uitgeruste, buiten het bedrijf gelegen wasserijen. In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;
e) indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;
f) de PBM worden, overeenkomstig de desbetreffende bepalingen, op een daartoe aangewezen plaats bewaard, voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;
g) wanneer de blootstelling niet met andere middelen kan worden beperkt en de naleving van de grenswaarde het dragen van individuele ademhalingstoestellen vereist, mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt. Voor werkzaamheden waarbij het dragen van individuele ademhalingstoestellen vereist is, worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting. [2 De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]2
De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit� en van de [1 preventieadviseur-arbeidsarts]1 en in samenspraak met de betrokken werknemers.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9cb23d4c0184f4d73c072cf3 (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. VI.3-39.De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde.
Bij overschrijding van de grenswaarde wordt het werk onderbroken. De oorzaken van de overschrijding worden opgespoord en er worden zo snel mogelijk passende maatregelen genomen om deze situatie te verhelpen.
De werkgever vraagt het advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit� over deze maatregelen.
In spoedeisende gevallen informeert de werkgever het Comit� over de getroffen maatregelen.
Het is verboden het werk te hervatten zolang er geen passende maatregelen ter bescherming van de betrokken werknemers genomen zijn.
Om de doeltreffendheid van die maatregelen na te gaan, laat de werkgever het asbestgehalte in de lucht onmiddellijk opnieuw meten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK VIII.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8cb19f28e8b0de08efebca09 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. VI.3-40.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK IX. - Specifieke technische preventiemaatregelen bij herstel- of onderhoudswerkzaamheden waarbij verwacht wordt dat ondanks preventieve technische maatregelen de grenswaarde kan overschreden worden
```

### wellbeing-at-work-code-2017 p-512e778690ac8240e2c423af (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
204-428-0 00120-82-1 1,2,4-Trichloorbenzeen 2 15,1 5 37,8 D, M
200-756-3 00071-55-6 1,1,1-Trichloorethaan 100 555 200 1110
201-166-9 00079-00-5 1,1,2-Trichloorethaan 10 56 * * D
201-167-4 00079-01-6 Trichlooretheen 10 54,7 25 137 VI.2,D
200-149-3 00052-68-6 Trichloorfon * 1 * *
200-892-3 00075-69-4 Trichloormonofluormethaan * * 1000 5702 M
215-321-3 01321-65-9 Trichloornaftaleen * 5 * * D
202-486-1 00096-18-4 1,2,3-Trichloorpropaan 0,005 0,03 * * VI.2,D
200-936-1 00076-13-1 1,1,2-Trichloor-1,2,2-trifluorethaan 1000 7781 1250 9729
201-103-5 00078-30-8 Tri-o-cresylfosfaat (damp en a�rosol) * 0,02 * * VI.2 (N), D
203-049-8 00102-71-6 Tri-ethanolamine * 5 * *
204-469-4 00121-44-8 Tri-ethylamine 0,5 2,07 1 4,14 D
210-035-5 00603-34-9 Trifenylamine * 5 * *
204-112-2 00115-86-6 Trifenylfosfaat * 3 * *
200-887-6 00075-63-8 Trifluorbroomethaan 1000 6178 * *
219-514-3 02451-62-9 Triglycidylisocyanuraat * 0,05 * * VI.2
209-008-0 00552-30-7 Trimellietzuuranhydride (damp en a�rosol) 0,00006 0,0005 0,0002 0,002 D
200-875-0 00075-50-3 Trimethylamine 2 4,9 5 12,5
247-099-9 25551-13-7 Trimethylbenzeen (alle isomeren) 20 100 * *
204-471-5 00121-45-9 Trimethylfosfiet 2 10 * * VI.2 (N)
```

### wellbeing-at-work-code-2017 p-8de25c285c035e6d6f17772e (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
204-289-6 00118-96-7 2,4,6-Trinitrotolueen * 0,1 * * VI.2 (N), D
231-170-6 07440-61-1 Uraan (natuurlijk en - verbindingen) (als U) * 0,2 * 0,6
203-784-4 00110-62-3 n-Valeraldehyde 50 179 * *
215-239-8 01314-62-1 Vanadiumpentoxide (als V) * 0,005 (inadembare fractie)
0,03 * * VI.2
-- -- Vezels (amorfe synthetische anorganische vezels) * 1.000.000 * * F
-- -- Vezels: vuurvaste keramische vezels die kankerverwekkend zijn in de zin van artikel VI.2-2, � 1, punt 1� * 300.000 * * VI.2, F
-- -- Vezels: keramische refractaire vezels die niet kankerverwekkend zijn in de zin van artikel VI.2-2, � 1, punt 1� * 500.000 * * F
-- -- Vezels (-asbest)
(chrysotiel, actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet) * 10.000 tot en met 20 december 2029
2.000 vanaf 21 december 2029. * * VI.2, F
-- -- Vezels (koolstofvezels) * 2.000.000 * * F
-- -- Vezels (kristallijne synthetische anorganische vezels) * 500.000 * * F
206-991-8 00409-21-2 Vezels (Siliciumcarbidevezels, inclusief whiskers)
(inadembare fractie) * 100.000 * * VI.2, F
203-545-4 00108-05-4 Vinylacetaat 5 17,6 10 35,2
209-800-6 00593-60-2 Vinylbromide 0,5 2,2 * * VI.2
200-831-0 00075-01-4 Vinylchloride (monomeer van) 1 2,6 * * VI.2
202-848-9 00100-40-3 4-Vinylcyclohexeen 0,1 0,45 * * D
203-437-7 00106-87-6 4-Vinylcyclohexeendiepoxide 0,1 0,58 * * VI.2, D
```

### wellbeing-at-work-code-2017 p-cadf1d041f5b2d3aad3710cf (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
203-437-7 00106-87-6 4-Vinylcyclohexeendiepoxide 0,1 0,58 * * VI.2, D
200-832-6 00075-02-5 Vinylfluoride 1 2 * * VI.2 (N)
201-800-4 00088-12-0 N-vinyl-2-pyrrolidon 0,05 0,23 * *
246-562-2 25013-15-4 Vinyltolueen 50 246 100 490
201-377-6 00081-81-2 Warfarine * 0,01 * * VI.2, D
215-605-7 01333-74-0 Waterstof * * * * VI.2 (N), A
233-113-0 10035-10-6 Waterstofbromide * * 2 6,7 VI.2 (N)
231-595-7 07647-01-0 Waterstofchloride 5 8 10 15 VI.2 (N)
200-821-6 00074-90-8 Waterstofcyanide (als cyanide) 0,9 1 4,5 5 D, M
231-634-8 07664-39-3 Waterstoffluoride 1,8 1,5 3 2,5 M
231-765-0 07722-84-1 Waterstofperoxide 1 1,4 * *
231-978-9 07783-07-5 Waterstofselenide 0,02 0,07 0,05 0,17
231-977-3 07783-06-4 Waterstofsulfide 1,64 2,3 4 5,61
232-489-3 08052-41-3 White spirit 100 533 * * VI.2
231-143-9 07440-33-7 Wolfraam (onoplosb. verb. als W) * 5 * 10
231-143-9 07440-33-7 Wolfraam (oplosb. verb. als W) * 1 * 3
-- -- Wollastoniet (asbestvrij en <1% kristallijn siliciumdioxide) * 1 * *
215-535-7 01330-20-7 Xyleen, mengsel van isomeren, zuiver 50 221 100 442 VI.2 (N), D
203-576-3 00108-38-3 m-Xyleen 50 221 100 442 D
216-032-5 01477-55-0 m-Xyleen a%, a%'-diamine * * * 0,1 D, M
```

### wellbeing-at-work-code-2017 p-86aed881f92d52ad031b329a (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
NBN EN 45544-1 tot en met NBN EN 45544-4 Directe meting met elektrische apparatuur; 4 delen
C. Gebruik van pompen
Het debiet van de pompen wordt v��r de monsterneming geijkt en erna gecontroleerd, bij voorkeur met een zeepvliesmeter of een ander toestel waarbij de herleidbaarheid tot een nationale of internationale standaard kan worden aangetoond.
Bij de ijking en de controle van de pompen wordt een filterhouder, met een filter, die representatief is voor de filter gebruikt voor de monsterneming, in serie geplaatst met een debietmeter. De lengte en de diameter van de leidingen zijn van dezelfde grootteorde als die van de leidingen gebruikt voor de monsterneming.
Het debiet wordt bepaald aan de hand van minstens zes waarnemingen. De relatieve standaardafwijking voor deze reeks waarnemingen mag ten hoogste 2,5% bedragen, of minder naargelang de specificaties van de pomp.
Het verschil tussen het rekenkundig gemiddelde van de reeks waarnemingen v��r de monsterneming en die erna mag ten hoogste 5% bedragen, of minder naargelang de specificaties van de pomp.
De gebruikte apparatuur moet toelaten na te gaan of voldaan is aan de hierboven gestelde eisen.
Het voor de berekeningen gebruikte debiet is het rekenkundige gemiddelde van het debiet voor en na de monsterneming.
Wanneer voor de ijking gebruik wordt gemaakt van andere toestellen dan zeepvliesmeters moeten evaluatiecriteria vastgelegd worden die toelaten de variabiliteit op korte termijn (equivalent met de standaardafwijking) en de variabiliteit op lange termijn (equivalent met het verschil in debiet voor en na de monsterneming) te beoordelen.
Wanneer er belangrijke verschillen in temperatuur en/of druk zijn tussen de omstandigheden van de ijking en de monsterneming, dient, bij gebruik van een rotameter, een correctie uitgevoerd te worden volgens de formule:
(Beeld niet opgenomen om technische redenen, zie B.St. van 03-06-2026, p. 30022)
waarin: Qre�el het re�le debiet is; Qijking het debiet van de ijking; pijk en Tijk respectievelijk de atmosferische druk en temperatuur tijdens de ijking, pmon en Tmon respectievelijk de atmosferische druk en temperatuur tijdens de monsterneming.
In de praktijk zal slechts een correctie voor de temperatuur moeten uitgevoerd worden, tenzij extreme drukverschillen zouden optreden (extreme onderdruk of grote hoogteverschillen).
D. Inhoud van het meetverslag
Het meetverslag bevat:
1� een bondige beschrijving van het principe van de methode, met eventueel een verwijzing naar de procedure;
2� de naam en de kwalificatie van de persoon die de monsters heeft genomen en aan het laboratorium heeft toevertrouwd;
3� de datum, en het begin- en eindtijdstip van de monsterneming;
4� in het geval van een persoonlijke monsterneming, de functie van de bemonsterde werknemer en zijn activiteit tijdens de monsterneming;
5� in het geval van stationaire monsterneming, de plaats van monsterneming;
```

### wellbeing-at-work-code-2017 p-61ba61891c816dffa450336c (cited by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
6� indien meetresultaten van een stationaire monsterneming worden gebruikt voor het bepalen van de persoonlijke blootstelling, een verantwoording voor het niet gebruiken van een persoonlijke monsterneming;
7� een beschrijving van de omstandigheden waarin de monsterneming is verricht;
8� een bondige beschrijving van de monsternemingsapparatuur;
9� het beproevingsverslag van de monsteranalyse met vermelding van de gebruikte methode;
10� het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval. De werkgever die wil aantonen dat hij zijn werknemers niet blootstelt aan concentraties boven de grenswaarde, moet de bovenste grens van het betrouwbaarheidsinterval (meetonzekerheid opgeteld bij het meetresultaat) gebruiken. Om een overschrijding van de grenswaarde vast te stellen, dient de met toezicht belaste ambtenaar de onderste grens van het betrouwbaarheidsinterval te gebruiken (meetonzekerheid afgetrokken van het meetresultaat).
11� eventueel alle bijkomende gegevens die nodig zijn voor een correcte interpretatie van de resultaten.]1
----------
(1)<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-aad7eb694cd48c5cfc8c5ce4 (context by lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d)

```text
Art. NVI.1-2.[1 BIJLAGE II BIJ HET KONINKLIJK BESLUIT VAN 25 MEI 2026 TOT WIJZIGING VAN TITEL 1 BETREFFENDE CHEMISCHE AGENTIA EN TITEL 2 BETREFFENDE KANKERVERWEKKENDE, MUTAGENE EN REPROTOXISCHE AGENTIA EN AGENTIA MET HORMOONONTREGELENDE EIGENSCHAPPEN VAN BOEK VI VAN DE CODEX OVER HET WELZIJN OP HET WERK
"BIJLAGE VI.1-2
Bindende biologische grenswaarden en maatregelen voor gezondheidstoezicht
1� Lood en de anorganische verbindingen daarvan
a) Biomonitoring omvat meting van het bloedloodgehalte (PbB) aan de hand van absorptiespectrometrie of een methode die gelijkwaardige resultaten oplevert.
Tot en met 31 december 2028 is de bindende biologische grenswaarde 30 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 30 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 70 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 30 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
Vanaf 1 januari 2029 is de bindende biologische grenswaarde 15 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 15 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 30 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 15 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
b) Gezondheidstoezicht wordt uitgeoefend in de volgende gevallen:
- wanneer de blootstelling aan loodconcentratie in de lucht groter is dan 0,015 mg/m3, berekend als een tijdgewogen gemiddelde over 40 uur per week;
- wanneer een bloedloodgehalte van meer dan 9 �g Pb/100 ml bloed wordt gemeten bij individuele werknemers;
- bij werkneemsters in de vruchtbare leeftijd.
(*) Er wordt aanbevolen dat het loodgehalte in het bloed bij werkneemsters in de vruchtbare leeftijd niet hoger is dan de biologische richtwaarde van 4,5 �g Pb/100ml bloed. Als het loodgehalte in het bloed bij deze werkneemsters hoger is dan deze biologische richtwaarde:
1� neemt de werkgever passende technische, organisatorische en hygi�nische maatregelen om ervoor te zorgen dat het loodgehalte in het bloed bij deze werkneemsters daalt en
2� kan de arbeidsarts voorstellen om de frequentie van het gezondheidstoezicht voor deze werkneemsters te verhogen, en
3� informeert de arbeidsarts de werkneemster hierover, en vraagt hij haar toestemming om deze informatie, met inbegrip van een toelichting over de mogelijke gevolgen, aan haar behandelend arts te bezorgen.]1
----------
(1)<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>
```

### civil-code-1804-contracts-part p-b8d00bb785363e3cfaffbe1c (context by lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15)

```text
- driehonderd procent op de schijf van de aankoopprijs van het dier tussen 0,01 euro en 500 euro;
- tweehonderd procent op de schijf van de aankoopprijs van het dier tussen 500,01 euro en 1500 euro;
- honderd procent op de schijf van de aankoopprijs van het dier die meer bedraagt dan 1500,01 euro;
2� binnen een redelijke termijn na het tijdstip waarop de verkoper door de consument in kennis is gesteld van het conformiteitsgebrek, met dien verstande dat de verkoper in voorkomend geval zo snel als mogelijk de nodige maatregelen dient te nemen met het oog op de genezing van het dier; en
3� zonder ernstige overlast voor de consument of het dier.
De verkoper wijst de consument zowel in de overeenkomst als bij de uitoefening van het recht op herstelling van het dier op het bestaan van de in het tweede lid, 1�, bedoelde beperking.
De in het tweede lid, 1�, bedoelde beperking is niet van toepassing indien de verkoper te kwader trouw was of in voorkomend geval de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine- of kwekerijvoorwaarden niet heeft gerespecteerd.
Tenzij het dier is overleden als gevolg van een conformiteitsgebrek, stelt de consument het dier bij een herstelling of vervanging onverwijld ter beschikking van de verkoper. De verkoper neemt het te vervangen dier op zijn kosten terug.
In afwijking van het vijfde lid kan de consument, met het oog op de genezing van het dier, een dierenarts naar keuze consulteren indien diens onmiddellijke tussenkomst voor de gezondheid van het dier redelijkerwijze noodzakelijk is. In voorkomend geval heeft de consument recht op een schadevergoeding ten belope van de kosten die de verkoper redelijkerwijze zelf had moeten dragen met het oog op de genezing van het dier indien het dier hem ter beschikking zou zijn gesteld. Het komt aan de verkoper toe om, in voorkomend geval, de onredelijke aard van de ingeroepen kosten aan te tonen. De beperking en de uitzondering bedoeld in het tweede lid, 1�, zijn onverkort van toepassing.
De consument die zich op het zesde lid wenst te beroepen, maakt aannemelijk dat voor de gezondheid van het dier een onmiddellijke tussenkomst van een dierenarts redelijkerwijze noodzakelijk was. Hij stelt de verkoper onverwijld op de hoogte van de tussenkomst van de dierenarts. Op vraag van de verkoper, bezorgt de consument de relevante bewijsstukken die de gemaakte kosten staven.
De consument is niet gehouden om te betalen voor het normaal gebruik of genot van het vervangen dier tijdens de periode die aan de vervanging voorafgaat.
Een vervanging ontbindt automatisch de bestaande koopovereenkomst en doet een nieuwe koopovereenkomst ontstaan, met daarbij horende aansprakelijkheidsregeling zoals vervat in deze afdeling.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, overgaan tot de aanpassing van de bedragen of percentages van de beperking bedoeld in het tweede lid, 1�.]2
[1 � 4. De verkoper kan weigeren om het consumptiegoed conform te maken overeenkomstig paragraaf 2 als herstelling en vervanging onmogelijk zijn of voor de verkoper onevenredige kosten met zich zouden brengen, rekening houdend met alle omstandigheden, zoals met name de waarde die het consumptiegoed zonder het conformiteitsgebrek zou hebben of de omvang van het conformiteitsgebrek.
� 5. De consument heeft het recht van de verkoper een evenredige prijsvermindering te eisen overeenkomstig paragraaf 6 dan wel de ontbinding van de koopovereenkomst overeenkomstig paragraaf 7 in elk van de volgende gevallen:
1� de verkoper heeft de herstelling of vervanging niet voltooid of, indien van toepassing, niet voltooid overeenkomstig paragraaf 3, tweede en derde lid [2 , of, indien het consumptiegoed een dier is, overeenkomstig paragraaf 3/1, tweede lid]2, of de verkoper heeft geweigerd de goederen conform te maken overeenkomstig paragraaf 4;
2� er blijkt een conformiteitsgebrek te zijn ondanks de poging van de verkoper om de goederen conform te maken;
3� het conformiteitsgebrek is zo ernstig dat een onmiddellijke prijsvermindering of ontbinding van de koopovereenkomst gerechtvaardigd is;
4� de verkoper heeft verklaard of uit de omstandigheden blijkt duidelijk dat de verkoper de goederen door middel van herstelling of vervanging niet binnen een redelijke termijn of zonder ernstige overlast voor de consument [2 , of, in voorkomend geval, zonder ernstige overlast voor het dier,]2 conform de overeenkomst zal maken;
[2 5� het consumptiegoed is een dier en het dier is overleden als gevolg van een conformiteitsgebrek;
```

### civil-code-book-7-act-2026 p-66a29535d176f1bf54f81d3a (cited by lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15)

```text
Art. 14. In artikel 1649quater, § 1, eerste lid, van hetzelfde Wetboek, ingevoegd bij de wet van 1 september 2004, vervangen bij de wet van 20 maart 2022 en gewijzigd bij de wet van 21 februari 2024, wordt na de woorden "voornoemde levering." de volgende zin ingevoegd:
"Als de koper kiest voor herstelling van een consumptiegoed, wordt de in de eerste zin bedoelde vrijwaringstermijn eenmaal met een jaar verlengd.".
```

### civil-code-book-7-act-2026 p-30d5905b977c2bb2624577ed (cited by lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15)

```text
Art. 15. In artikel 1649quinquies, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 1 september 2004, vervangen bij de wet van 20 maart 2022 en gewijzigd bij de wet van 21 februari 2024, worden, na het eerste lid, de drie volgende leden ingevoegd, luidende:
"Voordat de verkoper de goederen in conformiteit brengt, informeert de verkoper de consument over zijn recht om te kiezen tussen herstelling en vervanging.
Tijdens de herstelling kan de verkoper, afhankelijk van de specifieke kenmerken van de desbetreffende categorie goederen, met name de noodzaak van de consument om dergelijke goederen permanent beschikbaar te hebben, aan de consument kosteloos een vervangend goed, met inbegrip van een opgeknapt goed, uitlenen.
De verkoper kan op uitdrukkelijk verzoek van de consument een opgeknapt goed verstrekken om aan zijn verbintenis tot vervanging van het goed te voldoen."
```

### civil-code-book-7-act-2026 p-fa8bf4a3a138e9aae98f69aa (context by lk-0e0b160e-e3f6-4667-a20b-6bb9460ee77a, lk-19cb1ca0-1afb-42b0-a75f-dc40a26c4f5c, lk-3ec4e38c-cc64-47a4-ae98-7403bd033f15)

```text
Art. 16. In artikel 1718 van hetzelfde Wetboek, vervangen bij de wet van 14 juli 1976, worden de woorden "Artikel 595, betreffende de verhuring door de vruchtgebruiker" vervangen door de woorden "Artikel 3.145 van het Burgerlijk Wetboek, betreffende het verlenen van gebruiksrechten door de vruchtgebruiker".
```

### civil-code-book-7-act-2026 p-780b8d2593fd5bcd9b01ba19 (context by lk-0e3e412f-1a3d-4c44-92a6-be18b6b5c5ff)

```text
Art. 13. In artikel 490/2, § 1, eerste lid, van het oud Burgerlijk Wetboek, ingevoegd bij de wet van 17 maart 2013, worden de woorden "1984 tot 2010" vervangen door de woorden "7.4.1 tot 7.4.46 van het Burgerlijk Wetboek".
```

### civil-code-1804-contracts-part p-ee4f90474f0f05cd16c10117 (context by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1640. De vrijwaring voor uitwinning houdt op wanneer de koper, zonder de verkoper op te roepen, zich heeft laten veroordelen bij een vonnis dat in laatste aanleg is gewezen of waartegen geen hoger beroep meer ontvankelijk is, indien de verkoper bewijst dat er voldoende middelen aanwezig waren om de eis te doen afwijzen.
� II. VRIJWARING VOOR GEBREKEN VAN DE VERKOCHTE ZAAK.
```

### civil-code-1804-contracts-part p-623dcaf8e4bad772b3ed85a0 (cited by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1641. De verkoper is gehouden tot vrijwaring voor de verborgen gebreken van de verkochte zaak, die deze ongeschikt maken tot het gebruik waartoe men ze bestemt, of die dit gebruik zodanig verminderen dat de koper, indien hij de gebreken gekend had, de zaak niet of slechts voor een mindere prijs zou hebben gekocht.
```

### civil-code-1804-contracts-part p-9597aa04ec2cf0f59afdbcb6 (cited by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1642. De verkoper moet niet instaan voor de gebreken die zichtbaar zijn en die de koper zelf heeft kunnen waarnemen.
```

### civil-code-1804-contracts-part p-aed7086fec6f4a3646705ed0 (cited by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1643. Hij moet instaan voor de verborgen gebreken, zelfs wanneer hij die niet gekend heeft, tenzij hij in dat geval bedongen heeft dat hij tot geen vrijwaring zal zijn gehouden.
```

### civil-code-1804-contracts-part p-a6d5f8605d833975b0a89ed5 (cited by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1644. In het geval van de artikelen 1641 en 1643, heeft de koper de keus om ofwel de zaak terug te geven en zich de prijs te doen terugbetalen, ofwel de zaak te behouden en zich een gedeelte van de prijs te doen terugbetalen, welk gedeelte door deskundigen zal worden bepaald.
```

### civil-code-1804-contracts-part p-292950b6f91e0a4ce60a5e7d (context by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1648. De rechtsvordering op grond van koopvernietigende gebreken moet door de koper worden ingesteld binnen een korte tijd, al naar de aard van de koopvernietigende gebreken en de gebruiken van de plaats waar de koop gesloten is.
```

### civil-code-1804-contracts-part p-df435af32a95c2ef8d7f6993 (context by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-57e4f983-b001-41ef-90f2-f01e94f64314)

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

### civil-code-1804-contracts-part p-59549ea35ddff5e0995298ac (cited by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-57e4f983-b001-41ef-90f2-f01e94f64314)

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

### civil-code-1804-contracts-part p-56366e2acf8ad83c930e29aa (context by lk-224c1701-d941-41e8-a171-5c97da768b9d, lk-23480106-5ed8-4d56-b839-ffc4b7dc1708, lk-57e4f983-b001-41ef-90f2-f01e94f64314)

```text
Inhoudstafel
TITEL VI. - KOOP.
HOOFDSTUK I. - AARD EN VORM VAN DE KOOP.
```

### civil-code-1804-contracts-part p-f52ff220ac6a18d7d154adac (context by lk-23480106-5ed8-4d56-b839-ffc4b7dc1708)

```text
Art. 1645. _ Indien de verkoper de gebreken van de zaak gekend heeft, is hij niet alleen gehouden tot teruggave van de prijs die hij ervoor ontvangen heeft, maar bovendien tot vergoeding van alle schade aan de koper.
```

### civil-code-1804-contracts-part p-2e05546a013080460ade4e99 (context by lk-57e4f983-b001-41ef-90f2-f01e94f64314)

```text
Art. 1792. Indien een gebouw dat tegen vaste prijs is opgericht, geheel of gedeeltelijk teniet gaat door een gebrek in de bouw, zelfs door de ongeschiktheid van de grond, zijn de architect en de aannemer daarvoor gedurende tien jaren aansprakelijk.
```

### civil-code-1804-contracts-part p-a7c281267752e968cc9014c2 (cited by lk-57e4f983-b001-41ef-90f2-f01e94f64314)

```text
Art. 1793. Wanneer een architect of een aannemer het oprichten van een gebouw op zich heeft genomen tegen vaste prijs, volgens een met de eigenaar van de grond vastgelegd en overeengekomen plan, kan hij geen vermeerdering van de prijs vorderen, noch onder voorwendsel van vermeerdering van de arbeidslonen of van de bouwstoffen, noch onder voorwendsel van verandering of vergrotingen die in het plan zijn aangebracht, tenzij voor die veranderingen of vergrotingen schriftelijke toestemming is verleend, en de prijs ervan met de eigenaar is overeengekomen.
```

### civil-code-1804-contracts-part p-46ab9af1fdce6c2362742aab (context by lk-57e4f983-b001-41ef-90f2-f01e94f64314)

```text
Art. 1794. De opdrachtgever kan de aanneming tegen vaste prijs door zijn enkele wil verbreken, ook al is het werk reeds begonnen, mits hij de aannemer schadeloos stelt voor al zijn uitgaven, al zijn arbeid, en alles wat hij bij die aanneming had kunnen winnen.
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-57e4f983-b001-41ef-90f2-f01e94f64314)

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

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-57e4f983-b001-41ef-90f2-f01e94f64314)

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

### civil-code-1804-contracts-part p-f530f270fbf81ae28f257e3b (context by lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 1649septies.[1 � 1. Een commerci�le garantie is bindend voor de garant onder de voorwaarden in het commerci�le garantiebewijs en in de daarmee samenhangende reclame die beschikbaar was ten tijde van of v��r de sluiting van de overeenkomst. Wanneer een producent de consument een commerci�le garantie van duurzaamheid voor een bepaald consumptiegoed gedurende een bepaalde periode biedt, is de producent rechtstreeks aansprakelijk jegens de consument tijdens de volledige duur van de commerci�le garantie van duurzaamheid, voor herstelling of vervanging van het consumptiegoed overeenkomstig artikel 1649quinquies, � 3, onder de in onderhavig artikel gestelde voorwaarden. Het staat de producent vrij de consument in het commerci�le duurzaamheidsgarantiebewijs gunstiger voorwaarden aan te bieden.
Indien de voorwaarden in het commerci�le garantiebewijs voor de consument minder gunstig zijn dan de voorwaarden in de desbetreffende reclame, is de commerci�le garantie bindend onder de voorwaarden die staan in de reclame betreffende de commerci�le garantie, tenzij die reclame voor de sluiting van de overeenkomst werd gecorrigeerd op dezelfde of vergelijkbare wijze waarop de reclame eerder was gemaakt.
� 2. Het commerci�le garantiebewijs wordt aan de consument verstrekt op een duurzame gegevensdrager, uiterlijk op het tijdstip van de levering van het consumptiegoed. Het commerci�le garantiebewijs wordt in duidelijke en begrijpelijke taal opgesteld en in een taal die de consument begrijpt. Het garantiebewijs bevat:
1� een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze remedies van de verkoper in geval van een conformiteitsgebrek van het consumptiegoed en dat die remedies niet worden aangetast door de commerci�le garantie;
2� de naam en het adres van de garant;
3� de procedure die de consument moet volgen om de uitvoering van de commerci�le garantie te verkrijgen;
4� de aanduiding van het onder de commerci�le garantie vallende consumptiegoed, en
5� de commerci�le garantievoorwaarden.
� 3. Niet-naleving van paragraaf 2 heeft geen invloed op de bindende aard van de commerci�le garantie voor de garant.]1
----------
(1)<W 2022-03-20/05, art. 8, 028; Inwerkingtreding : 01-06-2022>
```

### civil-code-1804-contracts-part p-47892035ea1b77ca16f1c3a8 (cited by lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 1649octies.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> Zijn nietig, contractuele bedingen of afspraken overeengekomen vooraleer het [1 conformiteitsgebrek]1 aan de verkoper door de consument ter kennis is gebracht, en waardoor, [1 ten nadele van laatstgenoemde, de rechten die de consument uit deze afdeling put, worden uitgesloten, ervan wordt afgeweken of de gevolgen ervan worden gewijzigd. De verkoper en de consument kunnen evenwel contractuele bedingen overeenkomen die verder gaan dan de wettelijke bescherming]1.
Een beding dat de wet van een Staat die geen lid is van de Europese Unie op een overeenkomst beheerst door deze afdeling toepasselijk verklaart, is nietig wat betreft de in deze afdeling geregelde aangelegenheden, wanneer bij gebreke van dat beding de wet van een lidstaat van de Europese Unie toepasselijk zou zijn en die wet de consument in genoemde aangelegenheden een hogere bescherming verleent.
----------
(1)<W 2022-03-20/05, art. 9, 028; Inwerkingtreding : 01-06-2022>
```

### civil-code-1804-contracts-part p-82b5f6a50119ff5d8961add8 (context by lk-65fc2123-f23e-431f-96ef-4e1dd3700d89)

```text
Art. 1649nonies. [1 De inbreuken op de bepalingen van deze afdeling en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2022-03-20/05, art. 10, 028; Inwerkingtreding : 01-06-2022>
HOOFDSTUK V. - VERPLICHTINGEN VAN DE KOPER.
```

### architect-profession-act-1939-02-20 p-7dc524ad72e237ef25b30b1c (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Art. 3. (opgeheven) <W 18-02-1977, art. 13>
```

### architect-profession-act-1939-02-20 p-be6b9043b17948e01a76cc64 (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Art. 4. De Staat, de provincies, de gemeenten, de openbare instellingen en de particulieren moeten een beroep doen op de medewerking van een architect voor het opmaken van de plans en de contrôle op de uitvoering der werken, voor welke door de wetten, besluiten en reglementen een voorafgaande aanvraag om toelating tot bouwen is opgelegd.
Wat betreft de openbare instellingen en de particulieren, mogen er afwijkingen toegestaan worden door den Gouverneur, op voorstel van het Schepencollege der gemeente, waar de werken moeten uitgevoerd worden.
Bij een koninklijk besluit worden de werken aangeduid waarvoor de medewerking van een architect niet verplichtend zal zijn.
```

### architect-profession-act-1939-02-20 p-87223fdbb060612463d5769a (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Art. 5. <W12-06-69, Enig artikel> De ambtenaars en beambten van de Staat, de provincies, de gemeenten en de openbare instellingen mogen, buiten hun functies niet als architect optreden.
Van die bepaling wordt afgeweken ten behoeve van de architecten die een der voornoemde hoedanigheden slechts verkrijgen op grond van een onderwijstaak voor een vak dat verband houdt met de architectuur of de bouwtechniek.
(Van die bepaling wordt eveneens afgeweken ten voordele van de architecten-ambtenaren die de plannen van hun persoonlijke woning willen opstellen en ondertekenen en toezicht willen uitoefenen op de desbetreffende bouwwerken.) <W02-04-76, Enig artikel>
```

### architect-exemption-royal-decree-1971-12-16 p-09be9ca3feb459f8368d0a8a (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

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
Numac : 1971121601
Naar boven
Naar boven
```

### architect-exemption-royal-decree-1971-12-16 p-b4ad0d1b707d2278f80f0331 (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Titel
1971121601
16 DECEMBER 1971. - KONINKLIJK BESLUIT tot bepaling van de werken en handelingen die vrijgesteld zijn ofwel van de bemoeiing van de architect, ofwel van de bouwvergunning ofwel van het eensluidend advies van de gemachtigde ambtenaar
Publicatie: 19 januari 1972
Nummer: 1971121601
bladzijde: 728
Dossiernummer: 1971-12-16/30
8 uitvoeringbesluiten
```

### architect-exemption-royal-decree-1971-12-16 p-caf5b06ac549211932215c82 (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Inhoudstafel
```

### architect-exemption-royal-decree-1971-12-16 p-c15f4e8d1114d19f7ff384fc (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Tekst
```

### architect-exemption-royal-decree-1971-12-16 p-bc9eaeb935ff5da81da590d8 (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Wijziging(en)
Besluit Vlaamse Regering van 23-05-2003 gepubliceerd op 16-07-2003
Gewijzigd artikel :OPHEFFING
Besluit Vlaamse Regering van 05-05-2000 gepubliceerd op 19-05-2000
Gewijzigd artikel :3
Besluit Vlaamse Regering van 14-04-2000 gepubliceerd op 18-05-2000
Gewijzigd artikel :2
Besluit Vlaamse Regering van 16-03-1999 gepubliceerd op 28-05-1999
Gewijzigde artikelen :
2; 3
Besluit Vlaamse Regering van 04-11-1997 gepubliceerd op 07-02-1998
Gewijzigd artikel :1
Besluit Vlaamse Regering van 07-01-1997 gepubliceerd op 10-01-1997
Gewijzigd artikel :3
Besluit Vlaamse Regering van 16-07-1996 gepubliceerd op 01-08-1996
Gewijzigde artikelen :
2; 3
Besluit (brussel) van 29-06-1992 gepubliceerd op 01-07-1992
Gewijzigd artikel :OPHEFFING
```

### architect-exemption-royal-decree-1971-12-16 p-d13c1766bfe3b5df09c74b3f (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1971/12/16/1971121601/justel Link kopiëren
Beeld van de officiële publicatie
```

### flemish-architect-exemption-decree-2003-05-23 p-3682c76a19d926d6b406dabf (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
(niet opgenomen)
(Heft het koninklijk besluit van 16 december 1971 tot bepaling van de werken en de handelingen die vrijgesteld zijn ofwel van de bemoeiing van de architect ofwel van de bouwvergunning ofwel van het eensluidend advies van de gemachtigde ambtenaar op)
```

### flemish-architect-exemption-decree-2003-05-23 p-c3a8b03453680767ad0e6245 (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Dit besluit treedt in werking op de eerste dag van de tweede maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt.
```

### flemish-permit-function-changes-decree-2000-04-14 p-2389cf992d99fb6d0949a0ab (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
§ 1. (niet opgenomen)
(Heft artikel 2 van het koninklijk besluit van 16 december 1971 tot bepaling van de werken en handelingen die vrijgesteld zijn ofwel van de bemoeiing van de architect, ofwel van de bouwvergunning, ofwel van het eensluidend advies van de gemachtigde ambtenaar op)
```

### flemish-permit-function-changes-decree-2000-04-14 p-f8dbe5de5e0e075477d1842e (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
§ 2. (niet opgenomen)
(Heft het koninklijk besluit van 25 maart 1981 tot vaststelling, voor het Vlaamse Gewest, van de op openbaar domein door publiekrechtelijke rechtspersonen uit te voeren werken en te verrichten handelingen waarvoor wegens hun geringe omvang geen vergunning is vereist op)
```

### flemish-permit-function-changes-decree-2000-04-14 p-eddf9d6f2ce57bf83b2c3ef1 (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
§ 3. (niet opgenomen)
(Heft het besluit van de Vlaamse regering van 17 juli 1984 houdende het vergunningsplichtig maken van sommige gebruikswijzigingen op)
```

### flemish-permit-function-changes-decree-2000-04-14 p-2ce78a5c1a1b0ae2edb69986 (cited by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
Dit besluit treedt in werking op 1 mei 2000.
```

### flemish-permit-function-changes-decree-2000-04-14 p-95e3bd8ef4dfb2aa1c35b644 (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### flemish-architect-exemption-decree-2003-05-23 p-c75b3720bc55f90e756b7e99 (context by lk-8ed02982-9ce2-4a39-8fc7-c392d497b816)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2ff7f308878bf1748fbdc56b (context by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 13. In artikel VI.3-18 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1d6e007c77b9d4ce3a49fc49 (cited by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 14. Artikel VI.3-19 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-19.- De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e88be04237c25be99914dc4b (context by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 15. In artikel VI.3-20, tweede lid, van dezelfde codex wordt het woord "ploeg" vervangen door het woord "ploegdienst".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-521d555cba5c97866f08f22b (cited by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 61. In artikel VI.3-19 van dezelfde codex, vervangen door dit besluit, wordt het vierde lid opgeheven met ingang van 21 december 2027.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-76091c9e4c311b278c5bd5b0 (context by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. 62. In artikel VI.3-25 van dezelfde codex, wordt het vierde lid, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2027.
```

### wellbeing-at-work-code-2017 p-4e4f01eb526b1ad531c43eb0 (cited by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. VI.3-17.Afhankelijk van de resultaten van de risicoanalyse laat de werkgever, om de naleving van de grenswaarde te waarborgen, de concentratie aan asbestvezels in de lucht op de arbeidsplaats meten.
[1 Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.]1
----------
(1)<KB 2025-12-19/29, art. 12, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e65a4932c593fd34a3007b8 (cited by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. VI.3-18.De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-18.TOEKOMSTIG_RECHT.
De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025 [3 ...]3.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
(3)<KB 2025-12-19/29, art. 60, 033; Inwerkingtreding : 21-12-2029>
```

### wellbeing-at-work-code-2017 p-02b0afdd69b184871f300396 (context by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. VI.3-19.[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-19.TOEKOMSTIG_RECHT.
[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
[2 ...]2]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 61, 033; Inwerkingtreding : 21-12-2027>
```

### wellbeing-at-work-code-2017 p-bbd4b7ddd4c0b657838be53b (context by lk-cb1c3afb-8d3a-4599-aca7-216e4814b012)

```text
Art. VI.3-16. De betrokken werknemers en het Comit� worden om advies gevraagd over de risicoanalyse, die hen onder geschreven vorm wordt voorgelegd.
In geval het toegelaten werkzaamheden, bedoeld in artikel VI.3-13, tweede lid, op vaste werkplaatsen betreft, wordt het Comit� voorafgaandelijk om advies gevraagd.
De betwistingen en geschillen omtrent de analyse of haar herziening worden beslecht door de met het toezicht belaste ambtenaar.
HOOFDSTUK VI. - Metingen
```

